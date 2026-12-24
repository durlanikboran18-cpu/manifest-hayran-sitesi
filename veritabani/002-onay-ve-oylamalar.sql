-- 2. sürüm: duvarda onay, yönetim sayfası, konsere katılım, setlist tahmini ve haftanın düellosu
alter table public.manifest_kayit drop constraint if exists manifest_kayit_tur_check;
alter table public.manifest_kayit add constraint manifest_kayit_tur_check
  check (tur in ('oylar','duvar','puanlar','oneriler','katilim','setlist','duello'));
alter table public.manifest_kayit add column if not exists onay boolean not null default false;

-- Yönetim sayfasının şifresi. Supabase panelinden okunur ve değiştirilir, siteden okunamaz. En az 12 karakter olmalı.
create table if not exists public.manifest_ayar (
  tek boolean primary key default true check (tek),
  yonetici_sifresi text not null default replace(gen_random_uuid()::text, '-', '') check (length(yonetici_sifresi) >= 12)
);
alter table public.manifest_ayar enable row level security;
revoke all on public.manifest_ayar from public, anon, authenticated;
insert into public.manifest_ayar default values on conflict do nothing;

-- Duvarda yalnız onaylı mesajlar ve kişinin kendi mesajı görünür. Önerilerde herkes yalnız kendininkini okur.
create or replace function public.manifest_oku(p_tur text, p_anahtar text) returns table (id text, veri jsonb)
language plpgsql stable security definer set search_path = '' as $$
declare k text := public.manifest_kisi(p_anahtar);
begin
  if p_tur not in ('duvar','puanlar','oneriler') then raise exception 'gecersiz tur'; end if;
  return query
    select m.kisi, case when m.tur = 'duvar' then m.veri || jsonb_build_object('onay', m.onay) else m.veri end
    from public.manifest_kayit m
    where m.tur = p_tur and (m.kisi = k or p_tur = 'puanlar' or (p_tur = 'duvar' and m.onay))
    order by (m.kisi = k) desc,
      case when p_tur = 'puanlar' then coalesce((m.veri->>'sarki')::int,0)+coalesce((m.veri->>'uye')::int,0)+coalesce((m.veri->>'genel')::int,0) end desc nulls last,
      m.zaman desc
    limit 500;
end $$;

-- Oylamalarda kişi listesi değil yalnız toplamlar ve kişinin kendi seçimi döner
create or replace function public.manifest_say(p_tur text, p_anahtar text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare k text := public.manifest_kisi(p_anahtar); r jsonb;
begin
  if p_tur not in ('oylar','katilim','setlist','duello') then raise exception 'gecersiz tur'; end if;
  with s as (
    select m.kisi, case when p_tur = 'oylar' then jsonb_build_array(m.veri->'sarki') else m.veri->'secim' end a
    from public.manifest_kayit m where m.tur = p_tur
  ), c as (
    select e.x, count(*) n from s, jsonb_array_elements_text(s.a) e(x) group by e.x order by 2 desc limit 300
  )
  select jsonb_build_object(
    'toplam', (select count(*) from s where jsonb_array_length(s.a) > 0),
    'say', coalesce((select jsonb_object_agg(c.x, c.n) from c), '{}'),
    'benim', coalesce((select s.a from s where s.kisi = k), '[]')) into r;
  return r;
end $$;

-- Düello her pazartesi 00.00'da (Türkiye) değişir, 21 Aralık 2026'da başladı, 15 eşleşme sürer
create or replace function public.manifest_duello_no() returns int
language sql stable set search_path = '' as $$
  select ((now() at time zone 'Europe/Istanbul')::date - date '2026-12-21') / 7 + 1
$$;

create or replace function public.manifest_yaz(p_tur text, p_anahtar text, p_veri jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v jsonb; k text := public.manifest_kisi(p_anahtar); h int; s text;
begin
  if p_veri is null or jsonb_typeof(p_veri) <> 'object' or length(p_veri::text) > 20000 then raise exception 'gecersiz veri'; end if;
  -- Yalnız bilinen alanlar, sınırlı uzunlukta saklanır
  if p_tur = 'oylar' then
    if coalesce(p_veri->>'sarki', '') = '' then raise exception 'bos secim'; end if;
    v := jsonb_build_object('sarki', left(p_veri->>'sarki', 60));
  elsif p_tur = 'duvar' then
    if coalesce(trim(p_veri->>'ad'), '') = '' or coalesce(trim(p_veri->>'mesaj'), '') = '' then raise exception 'bos mesaj'; end if;
    v := jsonb_build_object('ad', left(p_veri->>'ad', 24), 'mesaj', left(p_veri->>'mesaj', 200), 't', floor(extract(epoch from now()) * 1000));
  elsif p_tur = 'puanlar' then
    v := jsonb_build_object('ad', left(p_veri->>'ad', 24));
    select v || coalesce(jsonb_object_agg(a, least(10, greatest(0, floor((p_veri->>a)::numeric)))), '{}') into v
      from unnest(array['sarki','uye','genel']) a where jsonb_typeof(p_veri->a) = 'number';
  elsif p_tur = 'oneriler' then
    if jsonb_typeof(p_veri->'liste') is distinct from 'array' or jsonb_array_length(p_veri->'liste') > 20 then raise exception 'gecersiz liste'; end if;
    select jsonb_build_object('liste', coalesce(jsonb_agg(jsonb_build_object('tur', left(x->>'tur', 40), 'metin', left(x->>'metin', 500), 't', x->'t') order by n), '[]')) into v
      from jsonb_array_elements(p_veri->'liste') with ordinality e(x, n);
  elsif p_tur in ('katilim','setlist') then
    if jsonb_typeof(p_veri->'secim') is distinct from 'array' then raise exception 'gecersiz secim'; end if;
    select jsonb_build_object('secim', coalesce(jsonb_agg(q.x), '[]')) into v from (
      select distinct left(e.x, 60) x from jsonb_array_elements_text(p_veri->'secim') e(x)
      where e.x <> '' and (p_tur = 'setlist' or e.x ~ '^\d{4}-\d{2}-\d{2}$') limit 10) q;
  elsif p_tur = 'duello' then
    -- Yalnız bu haftanın eşleşmesine oy verilir, eski haftaların oyları değişmez
    h := public.manifest_duello_no(); s := left(p_veri->>'sarki', 60);
    if h not between 1 and 15 or coalesce(s, '') = '' then raise exception 'oylama kapali'; end if;
    select jsonb_build_object('secim', coalesce(jsonb_agg(e.x), '[]') || jsonb_build_array(h || ':' || s)) into v
      from public.manifest_kayit m, jsonb_array_elements_text(m.veri->'secim') e(x)
      where m.tur = 'duello' and m.kisi = k and e.x not like h || ':%';
  else raise exception 'gecersiz tur';
  end if;
  insert into public.manifest_kayit as m (tur, kisi, veri) values (p_tur, k, v)
  on conflict (tur, kisi) do update set veri = excluded.veri, zaman = now(), onay = false;
end $$;

create or replace function public.manifest_sifre_bak(p_sifre text) returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.manifest_ayar a where a.yonetici_sifresi = p_sifre) then raise exception 'sifre yanlis'; end if;
end $$;

create or replace function public.manifest_yonet_liste(p_sifre text) returns table (tur text, id text, veri jsonb, onay boolean, zaman timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.manifest_sifre_bak(p_sifre);
  return query select m.tur, m.kisi, m.veri, m.onay, m.zaman from public.manifest_kayit m
    where m.tur in ('duvar','oneriler','puanlar') order by m.zaman desc limit 1000;
end $$;

-- p_is: onayla, gizle, sil. Öneride p_t verilirse kişinin yalnız o önerisi silinir.
-- p_zaman, ekranda görülen kaydın zamanı: mesaj o arada değiştiyse yeni hali yanlışlıkla onaylanmaz.
create or replace function public.manifest_yonet(p_sifre text, p_is text, p_tur text, p_id text, p_zaman timestamptz, p_t bigint default null) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  perform public.manifest_sifre_bak(p_sifre);
  if p_tur not in ('duvar','oneriler','puanlar') then raise exception 'gecersiz tur'; end if;
  if p_is in ('onayla','gizle') then
    update public.manifest_kayit m set onay = (p_is = 'onayla') where m.tur = p_tur and m.kisi = p_id and m.zaman = p_zaman;
  elsif p_is = 'sil' and p_tur = 'oneriler' and p_t is not null then
    update public.manifest_kayit m set veri = jsonb_build_object('liste', coalesce(
      (select jsonb_agg(e.x) from jsonb_array_elements(m.veri->'liste') e(x) where e.x->>'t' is distinct from p_t::text), '[]'))
      where m.tur = p_tur and m.kisi = p_id;
  elsif p_is = 'sil' then
    delete from public.manifest_kayit m where m.tur = p_tur and m.kisi = p_id and m.zaman = p_zaman;
  else raise exception 'gecersiz is';
  end if;
  return found;
end $$;

revoke all on function public.manifest_oku(text, text), public.manifest_say(text, text), public.manifest_duello_no(), public.manifest_yaz(text, text, jsonb),
  public.manifest_sifre_bak(text), public.manifest_yonet_liste(text), public.manifest_yonet(text, text, text, text, timestamptz, bigint) from public, anon, authenticated;
grant execute on function public.manifest_oku(text, text), public.manifest_say(text, text), public.manifest_yaz(text, text, jsonb),
  public.manifest_yonet_liste(text), public.manifest_yonet(text, text, text, text, timestamptz, bigint) to anon, authenticated;
