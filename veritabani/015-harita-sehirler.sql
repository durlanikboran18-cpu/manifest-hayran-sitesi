-- 15. sürüm: hayran haritasında bütün ülkelerin şehirleri. Var olan kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Şehir listesi artık sitede (sehir/xx.json, 34 bin satır), burada yalnız kimliğin biçimi denetlenir: iki harfli ülke kodu, tire, küçük harf ve rakam.
-- Site listede olmayan bir kimliği hiç göstermez, bu yüzden uydurma bir kayıt haritada görünmez.
begin;

create or replace function public.manifest_harita_sec(p_anahtar text, p_sehir text) returns void language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_ic_harita_kisi(p_anahtar); a text := 'harita:' || public.manifest_ic_adres();
begin
  if p_sehir is null then delete from public.manifest_sehir where kisi = k; return; end if;
  if length(p_sehir) > 40 or p_sehir !~ '^(diger|[a-z]{2}(-[a-z0-9]+)+)$' then raise exception 'gecersiz sehir'; end if;
  if public.manifest_ic_dolu(a, 60, interval '1 hour') then raise exception 'cok fazla istek'; end if;
  perform public.manifest_ic_say(a);
  insert into public.manifest_sehir as m (kisi, sehir) values (k, p_sehir) on conflict (kisi) do update set sehir = excluded.sehir;
end $$;

commit;
select 'Bütün ülkelerin şehirleri açıldı' as sonuc;
