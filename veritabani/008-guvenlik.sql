-- 8. sürüm: yönetim şifresine deneme sınırı ve küçük sıkılaştırmalar. Kayıtlı verilere dokunmaz; iki kez çalıştırılabilir.
begin;

-- 1) IPv6 kullanan biri tek bağlantıdan milyarlarca adres üretebilir. Sınırlar tek adrese değil, bağlantının tamamına (/64) uygulanır
create or replace function public.manifest_ic_adres() returns text language plpgsql stable set search_path to '' as $$
declare a text := coalesce(nullif(current_setting('request.headers', true), '')::json->>'cf-connecting-ip', 'yok');
begin
  if position(':' in a) = 0 then return a; end if;
  return host(network(set_masklen(a::inet, 64)));
exception when others then return a;
end $$;

-- 2) Yönetim şifresi: bir bağlantıdan 15 dakikada en çok 10 yanlış deneme.
-- Yanlışta hata fırlatılmaz, çünkü hata sayacı da geri alır. Sonuç HTTP koduyla bildirilir: 403 yanlış şifre, 429 çok deneme
create or replace function public.manifest_ic_yonetici(p_sifre text) returns boolean language plpgsql volatile set search_path to '' as $$
declare i text := 'yonetim:' || public.manifest_ic_adres();
begin
  if public.manifest_ic_dolu(i, 10, interval '15 minutes') then perform set_config('response.status', '429', true); return false; end if;
  if exists (select 1 from public.manifest_ayar a where sha256(convert_to(a.yonetici_sifresi, 'UTF8')) = sha256(convert_to(p_sifre, 'UTF8'))) then return true; end if;
  perform public.manifest_ic_say(i);
  perform set_config('response.status', '403', true);
  return false;
end $$;
revoke all on function public.manifest_ic_yonetici(text) from public, anon, authenticated;

create or replace function public.manifest_yonet_liste(p_sifre text) returns table(tur text, id text, veri jsonb, onay boolean, zaman timestamptz) language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return; end if;
  return query select m.tur, m.kisi, m.veri, m.onay, m.zaman from public.manifest_kayit m
    where m.tur in ('duvar','oneriler','puanlar') order by m.zaman desc limit 1000;
end $$;

create or replace function public.manifest_yonet_yazilar(p_sifre text) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', y.id, 'baslik', y.baslik, 'metin', y.metin, 'konu', y.konu, 'ad', m.ad, 'anonim', y.anonim, 'onay', y.onay, 'zaman', y.zaman) order by y.zaman desc), '[]')
    from (select * from public.manifest_yazi z order by z.onay, z.zaman desc limit 500) y join public.manifest_uye m on m.id = y.uye);
end $$;

create or replace function public.manifest_yonet_yazi(p_sifre text, p_is text, p_id uuid) returns boolean language plpgsql security definer set search_path to '' as $$
declare v_uye uuid;
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  select z.uye into v_uye from public.manifest_yazi z where z.id = p_id;
  if v_uye is null then return false; end if;
  if p_is in ('onayla','gizle') then update public.manifest_yazi set onay = (p_is = 'onayla') where id = p_id;
  elsif p_is = 'sil' then delete from public.manifest_yazi where id = p_id;
  elsif p_is = 'kapat' then
    -- Kötüye kullanan hesap: yazıları gizlenir, oturumları kapanır, bir daha giremez
    update public.manifest_uye set kapali = true where id = v_uye;
    update public.manifest_yazi set onay = false where uye = v_uye;
    delete from public.manifest_oturum where uye = v_uye;
  else raise exception 'gecersiz is'; end if;
  return true;
end $$;

create or replace function public.manifest_yonet(p_sifre text, p_is text, p_tur text, p_id text, p_zaman timestamptz, p_t bigint default null) returns boolean language plpgsql security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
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

-- 3) Önerinin saati yalnız tam sayı olabilir. Başka bir şey yazılınca öneri yönetim sayfasından silinemiyordu.
create or replace function public.manifest_ic_oneri_duzelt() returns trigger language plpgsql set search_path to '' as $$
begin
  new.veri := jsonb_build_object('liste', coalesce((select jsonb_agg(e.x || jsonb_build_object('t',
      case when jsonb_typeof(e.x->'t') = 'number' and (e.x->>'t')::numeric between 0 and 9999999999999 then floor((e.x->>'t')::numeric)
           else floor(extract(epoch from now()) * 1000) + e.n end) order by e.n)
    from jsonb_array_elements(new.veri->'liste') with ordinality e(x, n)), '[]'));
  return new;
end $$;
revoke all on function public.manifest_ic_oneri_duzelt() from public, anon, authenticated;
create or replace trigger manifest_kayit_oneri before insert or update on public.manifest_kayit for each row when (new.tur = 'oneriler') execute function public.manifest_ic_oneri_duzelt();

-- 4) Kullanılmayan yetki kalmasın
revoke all on all sequences in schema public from anon, authenticated;

commit;
select 'Güvenlik güncellemesi hazır' as sonuc;
