-- 11. sürüm: konser videoları. Yalnız yeni tablo ve işlevler ekler, eski kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Video dosyaları burada değil, S3 uyumlu özel depodadır. Dosya bağlantılarını yalnız "video" işlevi (veritabani/video-islevi) üretir.
-- Video onaylanana kadar yalnız ekleyen üye ve yönetim görür.
begin;

create table if not exists public.manifest_video (
  id uuid primary key default gen_random_uuid(),
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  konser date not null,
  yol text not null unique,
  yukleme text,
  tur text not null check (tur in ('video/mp4','video/quicktime')),
  boyut bigint not null check (boyut > 0),
  kapak boolean not null default false,
  sure int check (sure between 0 and 86400),
  en int check (en between 1 and 20000),
  boy int check (boy between 1 and 20000),
  yazi text not null default '' check (length(yazi) <= 100),
  durum text not null default 'yukleniyor' check (durum in ('yukleniyor','bekliyor','yayinda')),
  zaman timestamptz not null default now()
);
create index if not exists manifest_video_konser on public.manifest_video(konser, zaman desc);
create index if not exists manifest_video_uye on public.manifest_video(uye);

-- Silinen videonun dosyası depoda kalmasın: kayıt silinince (hesap silinse bile) yolu buraya düşer, işlev dosyayı siler
create table if not exists public.manifest_video_cop (
  yol text primary key,
  yukleme text,
  boyut bigint not null,
  zaman timestamptz not null default now()
);
alter table public.manifest_video enable row level security;
alter table public.manifest_video_cop enable row level security;
revoke all on public.manifest_video, public.manifest_video_cop from public, anon, authenticated;

create or replace function public.manifest_ic_video_cop() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  insert into public.manifest_video_cop(yol, yukleme, boyut) values (old.yol, case when old.durum = 'yukleniyor' then old.yukleme end, old.boyut) on conflict (yol) do nothing;
  return null;
end $$;
create or replace trigger manifest_video_cop after delete on public.manifest_video for each row execute function public.manifest_ic_video_cop();

-- Hesap kapatılınca videoları da yayından kalkar
create or replace function public.manifest_ic_video_kapat() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  update public.manifest_video set durum = 'bekliyor' where uye = new.id and durum = 'yayinda';
  return null;
end $$;
create or replace trigger manifest_uye_video_kapat after update of kapali on public.manifest_uye for each row when (new.kapali and not old.kapali) execute function public.manifest_ic_video_kapat();

-- Sınırlar tek yerde. Toplam, ücretsiz 10 GB'ın altında tutulur; böylece fatura çıkmaz
create or replace function public.manifest_ic_video_sinir() returns table(dosya bigint, kisi bigint, toplam bigint) language sql immutable set search_path to '' as $$
  select 1000000000::bigint, 3000000000::bigint, 9500000000::bigint
$$;

-- Aşağıdaki dört işlevi yalnız "video" işlevi çağırır
create or replace function public.manifest_video_basla(p_jeton text, p_konser date, p_boyut bigint, p_tur text, p_yazi text, p_sure int, p_en int, p_boy int) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); s record; v_id uuid := gen_random_uuid(); v_yol text; y text := trim(coalesce(p_yazi, ''));
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  select * into s from public.manifest_ic_video_sinir();
  if p_konser is null or p_konser < date '2025-02-16' or p_konser > (now() at time zone 'Europe/Istanbul')::date
    or p_boyut is null or p_boyut < 1000 or coalesce(p_tur, '') not in ('video/mp4','video/quicktime') or length(y) > 100
    or p_sure not between 0 and 86400 or p_en not between 1 and 20000 or p_boy not between 1 and 20000 then return '{"hata":"video_uygun_degil"}'; end if;
  if p_boyut > s.dosya then return '{"hata":"video_buyuk"}'; end if;
  if public.manifest_ic_dolu('video:' || u, 10, interval '1 day') then return '{"hata":"video_gunluk"}'; end if;
  -- Aynı anda gelen iki istek alanı birlikte aşamasın
  perform pg_advisory_xact_lock(hashtext('manifest_video'));
  delete from public.manifest_video where durum = 'yukleniyor' and zaman < now() - interval '1 day';
  if (select coalesce(sum(v.boyut), 0) from public.manifest_video v where v.uye = u) + p_boyut > s.kisi then return '{"hata":"video_kisi_dolu"}'; end if;
  if (select coalesce(sum(v.boyut), 0) from public.manifest_video v) + (select coalesce(sum(c.boyut), 0) from public.manifest_video_cop c) + p_boyut > s.toplam then return '{"hata":"video_alan_dolu"}'; end if;
  perform public.manifest_ic_say('video:' || u);
  v_yol := p_konser || '/' || v_id || case p_tur when 'video/mp4' then '.mp4' else '.mov' end;
  insert into public.manifest_video(id, uye, konser, yol, tur, boyut, yazi, sure, en, boy) values (v_id, u, p_konser, v_yol, p_tur, p_boyut, y, p_sure, p_en, p_boy);
  return jsonb_build_object('id', v_id, 'yol', v_yol);
end $$;

create or replace function public.manifest_video_yukleme(p_jeton text, p_id uuid, p_yukleme text default null) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); r jsonb;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  update public.manifest_video v set yukleme = coalesce(p_yukleme, v.yukleme) where v.id = p_id and v.uye = u and v.durum = 'yukleniyor'
    returning jsonb_build_object('yol', v.yol, 'yukleme', v.yukleme, 'boyut', v.boyut) into r;
  return coalesce(r, '{"hata":"video_yok"}');
end $$;

create or replace function public.manifest_video_bitti(p_id uuid, p_tamam boolean, p_kapak boolean) returns void language plpgsql security definer set search_path to '' as $$
begin
  if p_tamam then update public.manifest_video set durum = 'bekliyor', kapak = coalesce(p_kapak, false), zaman = now() where id = p_id and durum = 'yukleniyor';
  else delete from public.manifest_video where id = p_id and durum = 'yukleniyor'; end if;
end $$;

create or replace function public.manifest_videolar(p_jeton text, p_konser date) returns jsonb language sql stable security definer set search_path to '' as $$
  with b as (select public.manifest_ic_uye(p_jeton) u)
  select coalesce(jsonb_agg(jsonb_build_object('id', v.id, 'yol', v.yol, 'tur', v.tur, 'boyut', v.boyut, 'kapak', v.kapak, 'sure', v.sure, 'en', v.en, 'boy', v.boy, 'yazi', v.yazi,
    'ad', m.ad, 'onay', v.durum = 'yayinda', 'benim', v.uye is not distinct from b.u, 'zaman', v.zaman) order by v.zaman desc), '[]')
  from b, lateral (select * from public.manifest_video z where z.konser = p_konser and (z.durum = 'yayinda' or (z.uye = b.u and z.durum = 'bekliyor')) order by z.zaman desc limit 200) v
  join public.manifest_uye m on m.id = v.uye
$$;

-- Herkese açık: konser başına yayındaki video sayısı
create or replace function public.manifest_video_say() returns jsonb language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_object_agg(s.konser, s.n), '{}') from (select v.konser, count(*) n from public.manifest_video v where v.durum = 'yayinda' group by v.konser) s
$$;
create or replace function public.manifest_video_sil(p_jeton text, p_id uuid) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  delete from public.manifest_video where id = p_id and uye = u;
  return '{"tamam":true}';
end $$;

-- Yönetim. Şifre "video" işlevine hiç gitmez: liste, on dakika geçerli imzalı bir bilet verir, işlev izleme bağlantılarını bu biletle üretir
create or replace function public.manifest_ic_video_imza(p_bitis bigint) returns text language sql stable set search_path to '' as $$
  select encode(extensions.hmac('video-yonet:' || p_bitis, (select a.tuz from public.manifest_ayar a limit 1), 'sha256'), 'hex')
$$;
create or replace function public.manifest_yonet_videolar(p_sifre text) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare b bigint := floor(extract(epoch from now()))::bigint + 600;
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  return jsonb_build_object('bilet', b || '.' || public.manifest_ic_video_imza(b),
    'dolu', (select coalesce(sum(v.boyut), 0) from public.manifest_video v), 'sinir', (select s.toplam from public.manifest_ic_video_sinir() s),
    'liste', (select coalesce(jsonb_agg(jsonb_build_object('id', v.id, 'konser', v.konser, 'boyut', v.boyut, 'yazi', v.yazi, 'ad', m.ad, 'onay', v.durum = 'yayinda', 'zaman', v.zaman) order by v.zaman desc), '[]')
      from (select * from public.manifest_video z where z.durum <> 'yukleniyor' order by z.durum, z.zaman desc limit 300) v join public.manifest_uye m on m.id = v.uye));
end $$;
create or replace function public.manifest_video_bilet(p_bilet text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare b bigint;
begin
  if p_bilet is null or p_bilet !~ '^[0-9]{10}\.[0-9a-f]{64}$' then return null; end if;
  b := split_part(p_bilet, '.', 1)::bigint;
  if b < extract(epoch from now()) or public.manifest_ic_video_imza(b) <> split_part(p_bilet, '.', 2) then return null; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', v.id, 'yol', v.yol, 'kapak', v.kapak)), '[]') from (select * from public.manifest_video z where z.durum <> 'yukleniyor' order by z.durum, z.zaman desc limit 300) v);
end $$;
create or replace function public.manifest_yonet_video(p_sifre text, p_is text, p_id uuid) returns boolean language plpgsql security definer set search_path to '' as $$
declare v_uye uuid;
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  select v.uye into v_uye from public.manifest_video v where v.id = p_id and v.durum <> 'yukleniyor';
  if v_uye is null then return false; end if;
  if p_is in ('onayla','gizle') then update public.manifest_video set durum = case p_is when 'onayla' then 'yayinda' else 'bekliyor' end where id = p_id;
  elsif p_is = 'sil' then delete from public.manifest_video where id = p_id;
  elsif p_is = 'kapat' then
    update public.manifest_uye set kapali = true where id = v_uye;
    update public.manifest_yazi set onay = false where uye = v_uye;
    delete from public.manifest_oturum where uye = v_uye;
  else raise exception 'gecersiz is'; end if;
  return true;
end $$;

-- Çöpteki dosyalar: işlev listeyi alır, depodan siler, silinenleri bildirir
create or replace function public.manifest_video_cop_oku() returns jsonb language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('yol', c.yol, 'yukleme', c.yukleme)), '[]') from (select * from public.manifest_video_cop order by zaman limit 50) c
$$;
create or replace function public.manifest_video_cop_sil(p_yollar text[]) returns void language sql security definer set search_path to '' as $$
  delete from public.manifest_video_cop where yol = any(p_yollar)
$$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure x, p.proname n from pg_proc p join pg_namespace s on s.oid = p.pronamespace
    where s.nspname = 'public' and (p.proname like 'manifest\_video%' or p.proname like 'manifest\_ic\_video%' or p.proname like 'manifest\_yonet\_video%') loop
    execute format('revoke all on function %s from public, anon, authenticated', f.x);
    if f.n in ('manifest_video_say','manifest_video_sil','manifest_yonet_videolar','manifest_yonet_video') then execute format('grant execute on function %s to anon', f.x);
    elsif f.n not like 'manifest\_ic\_%' then execute format('grant execute on function %s to service_role', f.x); end if;
  end loop; end $$;

commit;
