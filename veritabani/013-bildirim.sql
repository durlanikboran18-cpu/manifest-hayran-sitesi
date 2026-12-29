-- 13. sürüm: yeni şarkı, konser ve bilet satışı bildirimleri. Kayıtlı verilere dokunmaz; iki kez çalıştırılabilir.
-- Gönderen sunucu işlevi: veritabani/bildirim-islevi.ts (Supabase'de adı "bildirim").
begin;

-- Bildirim isteyen cihazlar. Ad, hesap ya da oy kaydıyla bağı yoktur; uc, tarayıcının verdiği teslim adresidir
create table if not exists public.manifest_bildirim_abone (
  id bigint generated always as identity primary key,
  uc text not null unique check (length(uc) <= 1000),
  p256dh text not null, auth text not null,
  turler text[] not null, dil text not null default 'tr',
  zaman timestamptz not null default now());
create table if not exists public.manifest_bildirim (
  id bigint generated always as identity primary key,
  tur text not null, baslik text not null, metin text not null, baslik_en text, metin_en text,
  deneme_uc text, imlec bigint not null default 0, son bigint not null default 0,
  giden int not null default 0, bitti boolean not null default false,
  anahtar text, anahtar_son timestamptz, zaman timestamptz not null default now());
-- Bildirimleri imzalayan anahtar çifti. İlk çalışmada sunucu işlevi üretir, buradan başka yerde durmaz
create table if not exists public.manifest_bildirim_ayar (tek boolean primary key default true check (tek), vapid jsonb not null);
alter table public.manifest_bildirim_abone enable row level security;
alter table public.manifest_bildirim enable row level security;
alter table public.manifest_bildirim_ayar enable row level security;
revoke all on public.manifest_bildirim_abone, public.manifest_bildirim, public.manifest_bildirim_ayar from public, anon, authenticated;

-- ---- Ziyaretçinin çağırdıkları ----
create or replace function public.manifest_bildirim_abone(p_uc text, p_p256dh text, p_auth text, p_turler text[], p_dil text, p_eski text default null) returns void language plpgsql security definer set search_path to '' as $$
declare ip text := 'bildirim:' || public.manifest_ic_adres(); t text[];
begin
  -- Sunucu yalnız bilinen bildirim hizmetlerine istek atsın
  if p_uc is null or length(p_uc) > 1000 or p_uc !~ '^https://(fcm\.googleapis\.com|jmt17\.google\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)/[!-~]+$'
    or p_p256dh is null or p_p256dh !~ '^[A-Za-z0-9_-]{87}$' or p_auth is null or p_auth !~ '^[A-Za-z0-9_-]{22}$' then raise exception 'gecersiz abonelik'; end if;
  select array_agg(distinct x) into t from unnest(p_turler) x where x in ('sarki','konser','bilet');
  if t is null then raise exception 'bos secim'; end if;
  if public.manifest_ic_dolu(ip, 60, interval '1 hour') then raise exception 'cok fazla istek'; end if;
  perform public.manifest_ic_say(ip);
  if p_eski is distinct from p_uc then delete from public.manifest_bildirim_abone where uc = p_eski; end if;
  insert into public.manifest_bildirim_abone as a (uc, p256dh, auth, turler, dil) values (p_uc, p_p256dh, p_auth, t, case when p_dil in ('en','de','fr') then p_dil else 'tr' end)
  on conflict (uc) do update set p256dh = excluded.p256dh, auth = excluded.auth, turler = excluded.turler, dil = excluded.dil;
end $$;

create or replace function public.manifest_bildirim_birak(p_uc text) returns void language sql security definer set search_path to '' as $$
  delete from public.manifest_bildirim_abone where uc = p_uc;
$$;

-- Herkese gönderilmiş son bildirimler: sitedeki liste ve telefon uygulaması bunu okur. Denemeler görünmez
create or replace function public.manifest_bildirim_son() returns jsonb language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'tur', b.tur, 'baslik', b.baslik, 'metin', b.metin, 'baslik_en', b.baslik_en, 'metin_en', b.metin_en, 'zaman', b.zaman) order by b.id desc), '[]')
  from (select * from public.manifest_bildirim z where z.bitti and z.deneme_uc is null and z.zaman > now() - interval '60 days' order by z.id desc limit 5) b;
$$;

-- ---- Yönetim sayfası ----
create or replace function public.manifest_yonet_bildirim(p_sifre text) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  return jsonb_build_object(
    'say', (select jsonb_build_object('hepsi', count(*), 'sarki', count(*) filter (where 'sarki' = any(turler)), 'konser', count(*) filter (where 'konser' = any(turler)), 'bilet', count(*) filter (where 'bilet' = any(turler))) from public.manifest_bildirim_abone),
    'liste', (select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'tur', b.tur, 'baslik', b.baslik, 'metin', b.metin, 'giden', b.giden, 'bitti', b.bitti, 'zaman', b.zaman) order by b.id desc), '[]')
      from (select * from public.manifest_bildirim z where z.deneme_uc is null order by z.id desc limit 20) b));
end $$;

-- Bildirimi yazar ve gönderme işlevine verilecek 15 dakikalık tek seferlik anahtarı döner. Şifre sunucu işlevine hiç gitmez.
-- p_id verilirse yarıda kalmış gönderim sürdürülür. p_deneme_uc verilirse yalnız o cihaza gider.
create or replace function public.manifest_yonet_bildirim_hazirla(p_sifre text, p_tur text default null, p_baslik text default null, p_metin text default null, p_baslik_en text default null, p_metin_en text default null, p_deneme_uc text default null, p_id bigint default null) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare a text := encode(extensions.gen_random_bytes(32), 'hex'); v_id bigint;
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  if p_id is not null then
    update public.manifest_bildirim set anahtar = encode(sha256(convert_to(a, 'UTF8')), 'hex'), anahtar_son = now() + interval '15 minutes' where id = p_id and not bitti returning id into v_id;
    if v_id is null then return jsonb_build_object('hata', 'bitmis'); end if;
    return jsonb_build_object('id', v_id, 'anahtar', a);
  end if;
  p_baslik := trim(p_baslik); p_metin := trim(p_metin); p_baslik_en := nullif(trim(p_baslik_en), ''); p_metin_en := nullif(trim(p_metin_en), '');
  if p_tur is null or p_tur not in ('sarki','konser','bilet') or coalesce(length(p_baslik), 0) not between 1 and 60 or coalesce(length(p_metin), 0) not between 1 and 160
    or coalesce(length(p_baslik_en), 0) > 60 or coalesce(length(p_metin_en), 0) > 160 then return jsonb_build_object('hata', 'eksik'); end if;
  -- İngilizce ya tam olur ya hiç olmaz
  if (p_baslik_en is null) <> (p_metin_en is null) then return jsonb_build_object('hata', 'ingilizce'); end if;
  if p_deneme_uc is null then
    -- Çift tıklama ya da sayfa yenileme aynı haberi iki kez göndermesin
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('bildirim-gonder', 0));
    if exists (select 1 from public.manifest_bildirim b where b.deneme_uc is null and b.baslik = p_baslik and b.metin = p_metin and b.zaman > now() - interval '1 day') then return jsonb_build_object('hata', 'ayni'); end if;
  elsif not exists (select 1 from public.manifest_bildirim_abone where uc = p_deneme_uc) then return jsonb_build_object('hata', 'cihaz');
  end if;
  delete from public.manifest_bildirim where deneme_uc is not null and zaman < now() - interval '1 day';
  insert into public.manifest_bildirim (tur, baslik, metin, baslik_en, metin_en, deneme_uc, son, anahtar, anahtar_son)
  values (p_tur, p_baslik, p_metin, p_baslik_en, p_metin_en, p_deneme_uc, (select coalesce(max(id), 0) from public.manifest_bildirim_abone), encode(sha256(convert_to(a, 'UTF8')), 'hex'), now() + interval '15 minutes')
  returning id into v_id;
  return jsonb_build_object('id', v_id, 'anahtar', a);
end $$;

-- Listeden kaldırır. Telefonlara ulaşmış bildirim geri alınamaz
create or replace function public.manifest_yonet_bildirim_sil(p_sifre text, p_id bigint) returns boolean language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  delete from public.manifest_bildirim where id = p_id;
  return found;
end $$;

-- ---- Yalnız sunucu işlevinin çağırdıkları ----
create or replace function public.manifest_ic_bildirim_vapid(p_yeni jsonb default null) returns jsonb language plpgsql volatile set search_path to '' as $$
begin
  if p_yeni is not null then insert into public.manifest_bildirim_ayar (vapid) values (p_yeni) on conflict do nothing; end if;
  return (select vapid from public.manifest_bildirim_ayar);
end $$;

-- Sıradaki cihazları verir ve imleci hemen ilerletir: aynı cihaza iki kez gitmez
create or replace function public.manifest_ic_bildirim_al(p_id bigint, p_anahtar text, p_adet int) returns jsonb language plpgsql volatile set search_path to '' as $$
declare b public.manifest_bildirim; l jsonb; v_son bigint; n int;
begin
  select * into b from public.manifest_bildirim z where z.id = p_id and not z.bitti and z.anahtar = encode(sha256(convert_to(p_anahtar, 'UTF8')), 'hex') and z.anahtar_son > now() for update;
  if b.id is null then return null; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'uc', a.uc, 'p', a.p256dh, 'a', a.auth, 'dil', a.dil) order by a.id), '[]'), max(a.id), count(*) into l, v_son, n from (
    select * from public.manifest_bildirim_abone x where x.id > b.imlec and x.id <= b.son
      and case when b.deneme_uc is null then b.tur = any(x.turler) else x.uc = b.deneme_uc end order by x.id limit p_adet) a;
  update public.manifest_bildirim z set imlec = coalesce(v_son, z.son), bitti = n < p_adet, anahtar_son = now() + interval '15 minutes' where z.id = p_id;
  return jsonb_build_object('tur', b.tur, 'baslik', b.baslik, 'metin', b.metin, 'baslik_en', b.baslik_en, 'metin_en', b.metin_en, 'bitti', n < p_adet, 'liste', l);
end $$;

-- Teslim sayısını yazar, artık var olmayan cihazları siler
create or replace function public.manifest_ic_bildirim_sonuc(p_id bigint, p_giden int, p_olen bigint[]) returns void language plpgsql volatile set search_path to '' as $$
begin
  update public.manifest_bildirim set giden = giden + p_giden where id = p_id;
  delete from public.manifest_bildirim_abone where id = any(p_olen);
end $$;

revoke all on function public.manifest_bildirim_abone(text, text, text, text[], text, text), public.manifest_bildirim_birak(text), public.manifest_bildirim_son(),
  public.manifest_yonet_bildirim(text), public.manifest_yonet_bildirim_hazirla(text, text, text, text, text, text, text, bigint), public.manifest_yonet_bildirim_sil(text, bigint),
  public.manifest_ic_bildirim_vapid(jsonb), public.manifest_ic_bildirim_al(bigint, text, int), public.manifest_ic_bildirim_sonuc(bigint, int, bigint[]) from public, anon, authenticated;
grant execute on function public.manifest_bildirim_abone(text, text, text, text[], text, text), public.manifest_bildirim_birak(text), public.manifest_bildirim_son(),
  public.manifest_yonet_bildirim(text), public.manifest_yonet_bildirim_hazirla(text, text, text, text, text, text, text, bigint), public.manifest_yonet_bildirim_sil(text, bigint) to anon;
grant execute on function public.manifest_ic_bildirim_vapid(jsonb), public.manifest_ic_bildirim_al(bigint, text, int), public.manifest_ic_bildirim_sonuc(bigint, int, bigint[]) to service_role;

commit;
select 'Bildirimler hazır' as sonuc;
