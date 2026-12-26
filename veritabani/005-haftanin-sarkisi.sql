-- 5. sürüm. Haftanın şarkısı: hayranlar her hafta bir şarkıya oy verir, kazanan sonraki hafta şarkılar tünelinin girişinde durur.
-- Yalnız yeni tablo ve işlev ekler, öbür oylamalara dokunmaz; iki kez çalıştırılabilir.
begin;

create table if not exists public.manifest_hafta_oy (
  hafta int not null,
  kisi text not null,
  sarki text not null check (length(sarki) between 1 and 60),
  zaman timestamptz not null default now(),
  primary key (hafta, kisi)
);
alter table public.manifest_hafta_oy enable row level security;
revoke all on public.manifest_hafta_oy from public, anon, authenticated;

-- Hafta her pazartesi 00.00'da (Türkiye) değişir; 1. hafta 21 Aralık 2026'da başladı
create or replace function public.manifest_ic_hafta() returns int
language sql stable set search_path = '' as $$
  select ((now() at time zone 'Europe/Istanbul')::date - date '2026-12-21') / 7 + 1
$$;

-- Kişi listesi değil yalnız toplamlar döner. gecen: biten haftalar, yeniden eskiye, her birinin en çok oy alan beş şarkısı.
-- Eşitlikte son oyunu daha erken alan şarkı önde sayılır; biten haftanın oyları değişmediği için sonuç da değişmez.
create or replace function public.manifest_hafta_oku(p_anahtar text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare k text := public.manifest_kisi(p_anahtar); h int := public.manifest_ic_hafta(); r jsonb;
begin
  with c as (
    select o.hafta, o.sarki, count(*) n, max(o.zaman) son from public.manifest_hafta_oy o where o.hafta > h - 13 group by 1, 2
  ), s as (
    select c.*, row_number() over (partition by c.hafta order by c.n desc, c.son, c.sarki) sira from c
  ), g as (
    select s.hafta, jsonb_agg(jsonb_build_array(s.sarki, s.n) order by s.sira) ilk from s where s.hafta < h and s.sira <= 5 group by 1
  )
  select jsonb_build_object(
    'hafta', h,
    'say', coalesce((select jsonb_agg(jsonb_build_array(s.sarki, s.n) order by s.sira) from s where s.hafta = h and s.sira <= 100), '[]'),
    'benim', (select o.sarki from public.manifest_hafta_oy o where o.hafta = h and o.kisi = k),
    'gecen', coalesce((select jsonb_agg(jsonb_build_object('hafta', g.hafta, 'ilk', g.ilk) order by g.hafta desc) from g), '[]')) into r;
  return r;
end $$;

-- Kişi başı haftada bir oy; hafta bitene kadar değiştirilebilir. Bağlantı başına sınırlar 004-guvenlik.sql ile aynı.
create or replace function public.manifest_hafta_yaz(p_anahtar text, p_sarki text) returns void
language plpgsql security definer set search_path = '' as $$
declare k text := public.manifest_kisi(p_anahtar); h int := public.manifest_ic_hafta(); ip text := public.manifest_ic_adres(); s text := left(trim(p_sarki), 60);
begin
  if coalesce(s, '') = '' then raise exception 'bos secim'; end if;
  if ip <> 'yok' then
    if public.manifest_ic_dolu('kayit-yaz:' || ip, 600, interval '1 hour') then raise exception 'cok fazla istek'; end if;
    if not exists (select 1 from public.manifest_hafta_oy o where o.hafta = h and o.kisi = k) then
      if public.manifest_ic_dolu('kayit-yeni:hafta:' || ip, 60, interval '1 hour') then raise exception 'cok fazla istek'; end if;
      perform public.manifest_ic_say('kayit-yeni:hafta:' || ip);
    end if;
    perform public.manifest_ic_say('kayit-yaz:' || ip);
  end if;
  insert into public.manifest_hafta_oy as o (hafta, kisi, sarki) values (h, k, s)
  on conflict (hafta, kisi) do update set sarki = excluded.sarki, zaman = now() where o.sarki <> excluded.sarki;
end $$;

revoke all on function public.manifest_ic_hafta(), public.manifest_hafta_oku(text), public.manifest_hafta_yaz(text, text) from public, anon, authenticated;
grant execute on function public.manifest_hafta_oku(text), public.manifest_hafta_yaz(text, text) to anon;

commit;
