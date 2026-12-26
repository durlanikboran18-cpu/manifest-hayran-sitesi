-- 9. sürüm: botla oy basmaya karşı daha sıkı sınır. Kayıtlı oylara dokunmaz; iki kez çalıştırılabilir.
-- Bir bağlantıdan her oylamada saatte en çok 10, günde en çok 30 yeni kişi oy verebilir (önce saatte 60'tı).
-- Sıfıra yakın yapılmaz: aynı evden, okuldan ya da mobil ağdan giren hayranlar aynı bağlantıyı paylaşır.
begin;

create or replace function public.manifest_ic_yeni_siniri(p_tur text) returns void language plpgsql volatile set search_path to '' as $$
declare i text := 'kayit-yeni:' || p_tur || ':' || public.manifest_ic_adres();
begin
  if public.manifest_ic_dolu(i, 10, interval '1 hour') or public.manifest_ic_dolu(i, 30, interval '1 day') then raise exception 'cok fazla istek'; end if;
  perform public.manifest_ic_say(i);
end $$;
revoke all on function public.manifest_ic_yeni_siniri(text) from public, anon, authenticated;

create or replace function public.manifest_ic_kayit_siniri() returns trigger language plpgsql set search_path to '' as $$
declare ip text := public.manifest_ic_adres();
begin
  if ip = 'yok' then return new; end if;
  if public.manifest_ic_dolu('kayit-yaz:' || ip, 600, interval '1 hour') then raise exception 'cok fazla istek'; end if;
  if not exists (select 1 from public.manifest_kayit k where k.tur = new.tur and k.kisi = new.kisi) then
    perform public.manifest_ic_yeni_siniri(new.tur);
  end if;
  perform public.manifest_ic_say('kayit-yaz:' || ip);
  return new;
end $$;

create or replace function public.manifest_hafta_yaz(p_anahtar text, p_sarki text) returns void language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); h int := public.manifest_ic_hafta(); ip text := public.manifest_ic_adres(); s text := left(trim(p_sarki), 60);
begin
  if coalesce(s, '') = '' then raise exception 'bos secim'; end if;
  if ip <> 'yok' then
    if public.manifest_ic_dolu('kayit-yaz:' || ip, 600, interval '1 hour') then raise exception 'cok fazla istek'; end if;
    if not exists (select 1 from public.manifest_hafta_oy o where o.hafta = h and o.kisi = k) then
      perform public.manifest_ic_yeni_siniri('hafta');
    end if;
    perform public.manifest_ic_say('kayit-yaz:' || ip);
  end if;
  insert into public.manifest_hafta_oy as o (hafta, kisi, sarki) values (h, k, s)
  on conflict (hafta, kisi) do update set sarki = excluded.sarki, zaman = now() where o.sarki <> excluded.sarki;
end $$;

commit;
select 'Oy sınırı hazır' as sonuc;
