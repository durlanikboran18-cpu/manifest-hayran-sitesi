-- 1. sürüm. manifest hayran sitesi: oylar, duvar, puan tablosu ve öneriler (Supabase / Postgres)
-- Tabloya doğrudan erişim yoktur; site yalnız aşağıdaki üç işlevi çağırabilir.
-- Her ziyaretçinin tarayıcısı rastgele bir anahtar üretir. Tabloda anahtarın kendisi değil özeti durur,
-- böylece kimse başkasının kaydını değiştiremez. Uygunsuz mesajı silmek için Supabase panelinden satırı sil.
create table if not exists public.manifest_kayit (
  tur text not null check (tur in ('oylar','duvar','puanlar','oneriler')),
  kisi text not null,
  veri jsonb not null,
  zaman timestamptz not null default now(),
  primary key (tur, kisi)
);
alter table public.manifest_kayit enable row level security;
revoke all on public.manifest_kayit from public, anon, authenticated;

create or replace function public.manifest_kisi(p_anahtar text) returns text
language plpgsql immutable set search_path = '' as $$
begin
  if p_anahtar is null or p_anahtar !~ '^[0-9a-f]{64}$' then raise exception 'gecersiz anahtar'; end if;
  return encode(sha256(convert_to(p_anahtar, 'UTF8')), 'hex');
end $$;

-- Oylar, duvar ve puanlar herkese görünür. Önerilerde herkes yalnız kendininkini okur.
create or replace function public.manifest_oku(p_tur text, p_anahtar text) returns table (id text, veri jsonb)
language sql stable security definer set search_path = '' as $$
  select k.kisi, k.veri from public.manifest_kayit k
  where k.tur = p_tur and (p_tur <> 'oneriler' or k.kisi = public.manifest_kisi(p_anahtar))
  order by k.zaman desc limit 1000
$$;

create or replace function public.manifest_yaz(p_tur text, p_anahtar text, p_veri jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v jsonb; k text := public.manifest_kisi(p_anahtar);
begin
  if p_veri is null or jsonb_typeof(p_veri) <> 'object' or length(p_veri::text) > 20000 then raise exception 'gecersiz veri'; end if;
  -- Yalnız bilinen alanlar, sınırlı uzunlukta saklanır
  if p_tur = 'oylar' then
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
  else raise exception 'gecersiz tur';
  end if;
  insert into public.manifest_kayit as m (tur, kisi, veri) values (p_tur, k, v)
  on conflict (tur, kisi) do update set veri = excluded.veri, zaman = now();
end $$;

create or replace function public.manifest_sil(p_tur text, p_anahtar text) returns void
language sql security definer set search_path = '' as $$
  delete from public.manifest_kayit where tur = p_tur and kisi = public.manifest_kisi(p_anahtar)
$$;

revoke all on function public.manifest_kisi(text), public.manifest_oku(text, text), public.manifest_yaz(text, text, jsonb), public.manifest_sil(text, text) from public, anon, authenticated;
grant execute on function public.manifest_oku(text, text), public.manifest_yaz(text, text, jsonb), public.manifest_sil(text, text) to anon, authenticated;
