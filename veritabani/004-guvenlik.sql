-- 4. sürüm: güvenlik sıkılaştırması. Kayıtlı üyelere, yazılara ve oylara dokunmaz; iki kez çalıştırılabilir.
begin;

-- 1) Aynı anda yüzlerce istek göndererek deneme sınırını aşmak engellenir: aynı anahtarın istekleri sıraya girer
create or replace function public.manifest_ic_dolu(p text, p_sinir int, p_sure interval) returns boolean language plpgsql volatile set search_path to '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p, 0));
  return (select count(*) >= p_sinir from public.manifest_deneme d where d.anahtar = public.manifest_ic_ozet(p) and d.zaman > now() - p_sure);
end $$;

-- 2) Çok bilinen şifreler ve tekrar eden, sıralı şifreler kabul edilmez
create or replace function public.manifest_ic_sifre_uygun(p_ad text, p_sifre text) returns boolean language sql immutable set search_path to '' as $$
  select coalesce(length(p_sifre) >= 10 and octet_length(p_sifre) <= 72 and position(lower(p_ad) in lower(p_sifre)) = 0
    and (select count(distinct x) from regexp_split_to_table(p_sifre, '') x) >= 5
    and lower(p_sifre) !~ '^(0?123456789?0?|1234567890|0987654321|9876543210|qwertyuıop|qwertyuiop|asdfghjkl|zxcvbnm|1q2w3e4r|abcdefgh|abc123|password|passw0rd|parola|sifre|şifre|iloveyou|seniseviyorum|galatasaray|fenerbahce|fenerbahçe|besiktas|beşiktaş|trabzonspor|manifest|istanbul|turkiye|türkiye)[a-z0-9]{0,6}[.!?*@#_-]{0,3}$', false)
$$;

-- 3) Kimse site yöneticisi, grup ya da üye gibi görünen bir adla hesap açamaz
create or replace function public.manifest_ic_ad_denetle() returns trigger language plpgsql set search_path to '' as $$
declare s text := translate(lower(new.ad), 'çğıİöşü0134._', 'cgiiosuoiea');
begin
  if s ~ '(admin|yonetici|yonetim|moderator|resmi|official|destek|support|hypers)' or s in ('manifest','manifestgrup','manifestmusic','suedauluca','hilalyelekci','lidyapinar','minasolak','zeynepoktay','zeynepsudeoktay','esinbahat') then
    raise exception using errcode = 'P0001', message = 'ad ayrilmis';
  end if;
  return new;
end $$;
drop trigger if exists manifest_ad_denetle on public.manifest_uye;
create trigger manifest_ad_denetle before insert on public.manifest_uye for each row execute function public.manifest_ic_ad_denetle();

-- 4) Oy, duvar, puan ve öneriye bağlantı başına sınır: bot veritabanını dolduramaz, oylamayı şişiremez.
--    Mobil hatlarda çok kişi aynı adresi paylaştığı için sınır geniş tutulur.
create or replace function public.manifest_ic_kayit_siniri() returns trigger language plpgsql set search_path to '' as $$
declare ip text := public.manifest_ic_adres();
begin
  if ip = 'yok' then return new; end if;
  if public.manifest_ic_dolu('kayit-yaz:' || ip, 600, interval '1 hour') then raise exception 'cok fazla istek'; end if;
  if not exists (select 1 from public.manifest_kayit k where k.tur = new.tur and k.kisi = new.kisi) then
    if public.manifest_ic_dolu('kayit-yeni:' || new.tur || ':' || ip, 60, interval '1 hour') then raise exception 'cok fazla istek'; end if;
    perform public.manifest_ic_say('kayit-yeni:' || new.tur || ':' || ip);
  end if;
  perform public.manifest_ic_say('kayit-yaz:' || ip);
  return new;
end $$;
drop trigger if exists manifest_kayit_siniri on public.manifest_kayit;
create trigger manifest_kayit_siniri before insert on public.manifest_kayit for each row execute function public.manifest_ic_kayit_siniri();

-- 5) Yönetici şifresi en az 20 karakter olur
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'manifest_ayar_uzun') then
    alter table public.manifest_ayar add constraint manifest_ayar_uzun check (length(yonetici_sifresi) >= 20) not valid;
  end if;
end $$;

-- 6) Kullanılmayan "authenticated" rolünün yetkileri kalkar; bundan sonra eklenecek tablo ve işlevler kapalı doğar
do $$ declare f record; begin
  for f in select p.oid::regprocedure x, p.proname n from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'manifest%' loop
    execute format('revoke all on function %s from public, authenticated', f.x);
    if f.n like 'manifest\_ic\_%' then execute format('revoke all on function %s from anon', f.x); end if;
  end loop; end $$;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;

commit;
select 'Güvenlik güncellemesi tamam' as sonuc;
