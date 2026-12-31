-- 16. sürüm: haritada listede olmayan şehri bize gönderme. Var olan kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Kim gönderdiği hiç yazılmaz: aynı şehri isteyenler tek satırda sayılır. Yalnız gün tutulur, 180 günü geçen istek silinir.
begin;

create table if not exists public.manifest_sehir_istek (
  ulke text not null check (ulke ~ '^[a-z]{2}$'),
  ad text not null check (length(ad) between 2 and 60),
  sayi int not null default 1,
  gun date not null default current_date
);
create unique index if not exists manifest_sehir_istek_tek on public.manifest_sehir_istek (ulke, lower(ad));
alter table public.manifest_sehir_istek enable row level security;
revoke all on public.manifest_sehir_istek from public, anon, authenticated;

create or replace function public.manifest_harita_istek(p_anahtar text, p_ulke text, p_ad text) returns void language plpgsql security definer set search_path to '' as $$
declare v text := trim(regexp_replace(p_ad, '\s+', ' ', 'g')); a text := 'sehir-istek:' || public.manifest_ic_adres();
begin
  perform public.manifest_ic_harita_kisi(p_anahtar);
  -- Rakam, bağlantı ve e-posta yazılamaz: buraya yalnız yer adı gelsin
  if p_ulke is null or p_ulke !~ '^[a-z]{2}$' or v is null or length(v) not between 2 and 60 or v ~ '[0-9@/\\<>:;_=#"{}\[\]|[:cntrl:]]' then raise exception 'gecersiz sehir'; end if;
  if public.manifest_ic_dolu(a, 5, interval '1 hour') or public.manifest_ic_dolu(a, 15, interval '1 day') then raise exception 'cok fazla istek'; end if;
  perform public.manifest_ic_say(a);
  delete from public.manifest_sehir_istek i where i.gun < current_date - 180;
  if (select count(*) from public.manifest_sehir_istek) >= 2000 then raise exception 'liste dolu'; end if;
  insert into public.manifest_sehir_istek as i (ulke, ad) values (p_ulke, v) on conflict (ulke, lower(ad)) do update set sayi = i.sayi + 1, gun = current_date;
end $$;

create or replace function public.manifest_yonet_sehir(p_sifre text, p_is text, p_ulke text default null, p_ad text default null) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  if p_is = 'sil' then delete from public.manifest_sehir_istek i where i.ulke = p_ulke and i.ad = p_ad;
  elsif p_is <> 'liste' then raise exception 'gecersiz is'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('ulke', i.ulke, 'ad', i.ad, 'sayi', i.sayi, 'gun', i.gun) order by i.gun desc, i.sayi desc, i.ad), '[]') from public.manifest_sehir_istek i);
end $$;

revoke all on function public.manifest_harita_istek(text, text, text), public.manifest_yonet_sehir(text, text, text, text) from public, anon, authenticated;
grant execute on function public.manifest_harita_istek(text, text, text), public.manifest_yonet_sehir(text, text, text, text) to anon;

commit;
select 'Şehir istekleri hazır' as sonuc;
