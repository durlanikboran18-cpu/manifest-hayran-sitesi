-- 10. sürüm: isteğe bağlı e-posta ile şifre yenileme. Kayıtlı verilere dokunmaz; iki kez çalıştırılabilir.
-- E-posta yalnız kodla onaylanınca kullanılır. Kodu "eposta" Edge Function'ı gönderir (veritabani/eposta-islevi/index.ts).
begin;

create table if not exists public.manifest_eposta (
  uye uuid primary key references public.manifest_uye(id) on delete cascade,
  eposta text,
  yeni text,
  kod bytea,
  kod_is text check (kod_is in ('onay','kurtar')),
  kod_son timestamptz,
  kod_deneme smallint not null default 0,
  zaman timestamptz not null default now(),
  check (length(eposta) <= 254 and length(yeni) <= 254)
);
alter table public.manifest_eposta enable row level security;
revoke all on public.manifest_eposta from public, anon, authenticated;

-- Onaylanmayan adres saklanmaz, süresi dolan kod silinir
create or replace function public.manifest_ic_posta_temizle() returns void language sql set search_path to '' as $$
  update public.manifest_eposta set yeni = null, kod = null, kod_is = null, kod_son = null where kod_son < now();
  delete from public.manifest_eposta where eposta is null and yeni is null;
$$;
-- Sitede herhangi bir giriş, oy ya da mesaj olunca süresi dolanlar da temizlenir
create or replace function public.manifest_ic_posta_supur() returns trigger language plpgsql set search_path to '' as $$
begin perform public.manifest_ic_posta_temizle(); return null; end $$;
create or replace trigger manifest_deneme_posta after insert on public.manifest_deneme for each statement execute function public.manifest_ic_posta_supur();
create or replace function public.manifest_ic_maske(p text) returns text language sql immutable set search_path to '' as $$
  select left(p, 1) || '•••@' || split_part(p, '@', 2)
$$;
-- Edge Function'ın bildirdiği bağlantı adresi. IPv6'da bağlantının tamamı (/64) sayılır
create or replace function public.manifest_ic_ip(p text) returns text language plpgsql immutable set search_path to '' as $$
begin
  if p is null or position(':' in p) = 0 then return coalesce(left(p, 60), 'yok'); end if;
  return host(network(set_masklen(p::inet, 64)));
exception when others then return left(p, 60);
end $$;
-- Kod üretir. Kişi başına saatte 3, günde 6; adres başına günde 6; bağlantı başına saatte 10; toplam günde 400 (Gmail sınırı 500)
create or replace function public.manifest_ic_posta_kod(p_uye uuid, p_eposta text, p_is text, p_ip text) returns text language plpgsql set search_path to '' as $$
declare k text; a text := 'posta-adres:' || lower(p_eposta); u text := 'posta-uye:' || p_uye; i text := 'posta-ip:' || public.manifest_ic_ip(p_ip);
begin
  if public.manifest_ic_dolu(u, 3, interval '1 hour') or public.manifest_ic_dolu(u, 6, interval '1 day') or public.manifest_ic_dolu(a, 6, interval '1 day')
    or public.manifest_ic_dolu(i, 10, interval '1 hour') or public.manifest_ic_dolu('posta-hepsi', 400, interval '1 day') then return null; end if;
  perform public.manifest_ic_say(u), public.manifest_ic_say(a), public.manifest_ic_say(i), public.manifest_ic_say('posta-hepsi');
  -- 24 bitin 16 milyona yakın değerinden 1.000.000'un katını aşanlar atılır, böylece her kod eşit olasılıklıdır
  loop
    k := (('x' || encode(extensions.gen_random_bytes(3), 'hex'))::bit(24)::int)::text;
    exit when k::int < 16000000;
  end loop;
  k := lpad((k::int % 1000000)::text, 6, '0');
  insert into public.manifest_eposta(uye, yeni, kod, kod_is, kod_son) values (p_uye, case when p_is = 'onay' then p_eposta end, public.manifest_ic_ozet('kod:' || p_uye || ':' || k), p_is, now() + interval '15 minutes')
    on conflict (uye) do update set yeni = excluded.yeni, kod = excluded.kod, kod_is = excluded.kod_is, kod_son = excluded.kod_son, kod_deneme = 0;
  return k;
end $$;
-- Kodu denetler, her kodun beş deneme hakkı vardır
create or replace function public.manifest_ic_posta_bak(p_uye uuid, p_kod text, p_is text) returns boolean language plpgsql set search_path to '' as $$
declare e public.manifest_eposta;
begin
  update public.manifest_eposta set kod_deneme = kod_deneme + 1 where uye = p_uye and kod_is = p_is and kod_son > now() and kod_deneme < 5 returning * into e;
  return e.uye is not null and e.kod = public.manifest_ic_ozet('kod:' || p_uye || ':' || regexp_replace(coalesce(p_kod, ''), '\D', '', 'g'));
end $$;

-- Aşağıdaki iki işlevi yalnız Edge Function çağırabilir, çünkü gönderilecek kodu döndürürler
create or replace function public.manifest_ic_posta_ekle(p_jeton text, p_sifre text, p_eposta text, p_ip text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); e text := trim(coalesce(p_eposta, '')); k text;
begin
  perform public.manifest_ic_posta_temizle();
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if length(e) > 254 or e !~ '^[A-Za-z0-9._%+-]{1,64}@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$' then return '{"hata":"eposta_uygun_degil"}'; end if;
  if public.manifest_ic_dolu('posta-sifre:' || u, 8, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  -- Açık kalmış bir oturumla başkası kendi adresini ekleyip hesabı alamasın
  if not exists (select 1 from public.manifest_uye m where m.id = u and m.sifre = extensions.crypt(left(coalesce(p_sifre, ''), 72), m.sifre)) then
    perform public.manifest_ic_say('posta-sifre:' || u); return '{"hata":"sifre_yanlis"}'; end if;
  k := public.manifest_ic_posta_kod(u, e, 'onay', p_ip);
  if k is null then return '{"hata":"cok_deneme"}'; end if;
  return jsonb_build_object('kod', k, 'eposta', e);
end $$;
create or replace function public.manifest_ic_posta_kurtar(p_ad text, p_ip text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid; e text; k text;
begin
  perform public.manifest_ic_posta_temizle();
  select m.id, p.eposta into u, e from public.manifest_uye m join public.manifest_eposta p on p.uye = m.id where m.ad_kucuk = lower(p_ad) and not m.kapali and p.eposta is not null;
  if u is null then return null; end if;
  k := public.manifest_ic_posta_kod(u, e, 'kurtar', p_ip);
  if k is null then return null; end if;
  return jsonb_build_object('kod', k, 'eposta', e);
end $$;
revoke all on function public.manifest_ic_posta_temizle(), public.manifest_ic_posta_supur(), public.manifest_ic_maske(text), public.manifest_ic_ip(text), public.manifest_ic_posta_kod(uuid,text,text,text), public.manifest_ic_posta_bak(uuid,text,text),
  public.manifest_ic_posta_ekle(text,text,text,text), public.manifest_ic_posta_kurtar(text,text) from public, anon, authenticated;
grant execute on function public.manifest_ic_posta_ekle(text,text,text,text), public.manifest_ic_posta_kurtar(text,text) to service_role;

-- Tarayıcının çağırdıkları
create or replace function public.manifest_posta_durum(p_jeton text) returns jsonb language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('eposta', (select public.manifest_ic_maske(p.eposta) from public.manifest_eposta p where p.uye = public.manifest_ic_uye(p_jeton)),
    'bekleyen', (select public.manifest_ic_maske(p.yeni) from public.manifest_eposta p where p.uye = public.manifest_ic_uye(p_jeton) and p.kod_is = 'onay' and p.kod_son > now()))
$$;
create or replace function public.manifest_posta_onayla(p_jeton text, p_kod text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if not public.manifest_ic_posta_bak(u, p_kod, 'onay') then return '{"hata":"kod_yanlis"}'; end if;
  update public.manifest_eposta set eposta = yeni, yeni = null, kod = null, kod_is = null, kod_son = null, zaman = now() where uye = u;
  return public.manifest_posta_durum(p_jeton);
end $$;
create or replace function public.manifest_posta_sil(p_jeton text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  -- Onay bekleyen adres varsa yalnız ondan vazgeçilir
  update public.manifest_eposta set yeni = null, kod = null, kod_is = null, kod_son = null, eposta = case when kod_is = 'onay' and kod_son > now() then eposta end where uye = u;
  delete from public.manifest_eposta where uye = u and eposta is null;
  return public.manifest_posta_durum(p_jeton);
end $$;
create or replace function public.manifest_sifre_kodla(p_ad text, p_kod text, p_sifre text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare i text := 'kurtar:' || public.manifest_ic_adres(); u uuid; k text;
begin
  if public.manifest_ic_dolu(i, 10, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  if not public.manifest_ic_sifre_uygun(p_ad, p_sifre) then return '{"hata":"sifre_zayif"}'; end if;
  select m.id into u from public.manifest_uye m where m.ad_kucuk = lower(p_ad) and not m.kapali;
  if u is null or not public.manifest_ic_posta_bak(u, p_kod, 'kurtar') then perform public.manifest_ic_say(i); return '{"hata":"kod_yanlis"}'; end if;
  k := encode(extensions.gen_random_bytes(10), 'hex');
  update public.manifest_uye set sifre = extensions.crypt(p_sifre, extensions.gen_salt('bf', 11)), kurtarma = encode(sha256(convert_to(k, 'UTF8')), 'hex') where id = u;
  update public.manifest_eposta set kod = null, kod_is = null, kod_son = null where uye = u;
  delete from public.manifest_oturum where uye = u;
  return public.manifest_ic_kim(u) || jsonb_build_object('jeton', public.manifest_ic_oturum(u), 'kurtarma', k);
end $$;
revoke all on function public.manifest_posta_durum(text), public.manifest_posta_onayla(text,text), public.manifest_posta_sil(text), public.manifest_sifre_kodla(text,text,text) from public, authenticated;
grant execute on function public.manifest_posta_durum(text), public.manifest_posta_onayla(text,text), public.manifest_posta_sil(text), public.manifest_sifre_kodla(text,text,text) to anon;

commit;
select 'E-posta ile kurtarma hazır' as sonuc;
