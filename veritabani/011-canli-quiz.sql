-- 11. sürüm: canlı 1'e 1 quiz. Yeni bir tablo ve işlevler ekler, eski kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Soruların metni burada durmaz: soru numarası kategori*1000+sıra, cevap 0 doğru şık, 1-3 yanlış şıklar (site.js'teki sıra).
-- Saati ve puanı veritabanı tutar. Oyuncular arasında yazışma yoktur; rastgele maçta takma ad da gösterilmez, yalnız hazır ad numarası gider.
begin;

create table if not exists public.manifest_mac (
  kod text primary key,
  tur text not null check (tur in ('arkadas','rastgele')),
  durum text not null default 'bekliyor' check (durum in ('bekliyor','hazir','oyun','bitti')),
  adet int[] not null,
  el int not null default 1,
  sorular int[] not null,
  gecmis int[] not null default '{}',
  a_kisi text not null, b_kisi text,
  a_ad text, b_ad text,
  a_no int not null, b_no int,
  robot boolean not null default false, robot_an timestamptz, robot_sik smallint,
  a_cevap smallint[] not null, b_cevap smallint[] not null,
  a_puan int[] not null, b_puan int[] not null,
  a_gor timestamptz not null default now(), b_gor timestamptz,
  a_tepki int not null default 0, b_tepki int not null default 0,
  a_rov boolean not null default false, b_rov boolean not null default false,
  a_gal int not null default 0, b_gal int not null default 0,
  soru int not null default 0, soru_bas timestamptz, soru_bit timestamptz, son_cevap timestamptz,
  sonuc text check (sonuc in ('a','b','esit')), ayrilan text check (ayrilan in ('a','b')),
  zaman timestamptz not null default now()
);
alter table public.manifest_mac enable row level security;
revoke all on public.manifest_mac from public, anon, authenticated;
create index if not exists manifest_mac_bekleyen on public.manifest_mac(zaman) where durum = 'bekliyor';
create index if not exists manifest_mac_zaman on public.manifest_mac(zaman);

-- Üç kategoriden karışık 10 soru; aynı rakiple rövanşta çıkmış sorular tekrar gelmez
create or replace function public.manifest_ic_mac_soru(p_adet int[], p_gecmis int[]) returns int[] language sql volatile set search_path to '' as $$
  select array_agg(z.s order by random()) from (
    select (k.i - 1) * 1000 + g.n as s from generate_subscripts(p_adet, 1) k(i), generate_series(0, p_adet[k.i] - 1) g(n)
    order by ((k.i - 1) * 1000 + g.n) = any(p_gecmis), random() limit 10) z
$$;
create or replace function public.manifest_ic_mac_adet(p int[]) returns void language plpgsql immutable set search_path to '' as $$
begin
  if p is null or array_ndims(p) is distinct from 1 or array_length(p, 1) not between 1 and 6 or array_lower(p, 1) <> 1
    or exists (select 1 from unnest(p) x where x is null or x < 10 or x > 500) then raise exception 'gecersiz havuz'; end if;
end $$;
create or replace function public.manifest_ic_mac_ad(p text) returns text language sql immutable set search_path to '' as $$
  select nullif(left(trim(regexp_replace(coalesce(left(p, 200), ''), '[[:cntrl:]\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>]', '', 'g')), 20), '')
$$;

-- Maçın saatini ilerletir. Satır çağıran işlevde kilitlenmiş olmalı
create or replace function public.manifest_ic_mac_ilerle(m public.manifest_mac) returns public.manifest_mac language plpgsql volatile set search_path to '' as $$
declare n timestamptz := clock_timestamp(); s int; pa int; pb int;
begin
  if m.durum = 'hazir' then
    if m.robot or (m.a_gor > n - interval '5 seconds' and m.b_gor > n - interval '5 seconds') then
      m.durum := 'oyun'; m.soru := 0; m.soru_bas := n + interval '4 seconds'; m.soru_bit := null; m.robot_an := null;
    elsif (m.tur = 'rastgele' or m.el > 1) and least(m.a_gor, m.b_gor) < n - interval '15 seconds' then
      m.durum := 'bitti'; m.ayrilan := case when m.a_gor < m.b_gor then 'a' else 'b' end; m.sonuc := null;
    end if;
  end if;
  if m.durum = 'oyun' and not m.robot and least(m.a_gor, m.b_gor) < n - interval '25 seconds' then
    m.durum := 'bitti'; m.ayrilan := case when m.a_gor < m.b_gor then 'a' else 'b' end;
    m.sonuc := case m.ayrilan when 'a' then 'b' else 'a' end;
    if m.sonuc = 'a' then m.a_gal := m.a_gal + 1; else m.b_gal := m.b_gal + 1; end if;
  end if;
  while m.durum = 'oyun' loop
    s := m.soru + 1;
    if m.robot and m.robot_an is null then
      m.robot_an := m.soru_bas + make_interval(secs => 3 + random() * 8);
      m.robot_sik := case when random() < .6 then 0 else 1 + floor(random() * 3)::int end;
    end if;
    if m.soru_bit is null then
      if m.robot and m.b_cevap[s] is null and n >= m.robot_an then
        m.b_cevap[s] := m.robot_sik;
        m.b_puan[s] := case when m.robot_sik = 0 then 100 + round(50 * (1 - extract(epoch from m.robot_an - m.soru_bas) / 15))::int else 0 end;
        m.son_cevap := greatest(m.robot_an, case when m.a_cevap[s] is not null then m.son_cevap end);
      end if;
      if m.a_cevap[s] is not null and m.b_cevap[s] is not null then m.soru_bit := m.son_cevap;
      elsif n > m.soru_bas + interval '15.8 seconds' then m.soru_bit := m.soru_bas + interval '15.8 seconds';
      else exit; end if;
    end if;
    exit when n < m.soru_bit + interval '3.5 seconds';
    if m.soru >= 9 then
      select coalesce(sum(x), 0) into pa from unnest(m.a_puan) x; select coalesce(sum(x), 0) into pb from unnest(m.b_puan) x;
      m.durum := 'bitti'; m.sonuc := case when pa > pb then 'a' when pb > pa then 'b' else 'esit' end;
      if pa > pb then m.a_gal := m.a_gal + 1; elsif pb > pa then m.b_gal := m.b_gal + 1; end if;
    else
      m.soru := m.soru + 1; m.soru_bas := m.soru_bit + interval '3.5 seconds'; m.soru_bit := null; m.son_cevap := null; m.robot_an := null;
    end if;
  end loop;
  return m;
end $$;

-- Satırı kilitler, oyuncunun "buradayım" saatini yazar, maçı ilerletir. Oyuncu değilse boş döner
create or replace function public.manifest_ic_mac_al(p_kisi text, p_kod text) returns public.manifest_mac language plpgsql volatile set search_path to '' as $$
declare m public.manifest_mac;
begin
  select * into m from public.manifest_mac x where x.kod = p_kod and p_kisi in (x.a_kisi, x.b_kisi) for update;
  if not found then return null; end if;
  -- Rakibin yokluğuna, bu oyuncu da uzun süredir yoksa yeniden bağlanınca bakılır
  if m.a_kisi = p_kisi then
    if m.durum = 'oyun' and m.a_gor < clock_timestamp() - interval '25 seconds' and m.b_gor > m.a_gor then m := public.manifest_ic_mac_ilerle(m); end if;
    m.a_gor := clock_timestamp();
  else
    if m.durum = 'oyun' and m.b_gor < clock_timestamp() - interval '25 seconds' and m.a_gor > m.b_gor then m := public.manifest_ic_mac_ilerle(m); end if;
    m.b_gor := clock_timestamp();
  end if;
  return public.manifest_ic_mac_ilerle(m);
end $$;
create or replace function public.manifest_ic_mac_koy(m public.manifest_mac) returns void language sql volatile set search_path to '' as $$
  update public.manifest_mac x set durum = m.durum, el = m.el, sorular = m.sorular, gecmis = m.gecmis, a_cevap = m.a_cevap, b_cevap = m.b_cevap, a_puan = m.a_puan, b_puan = m.b_puan,
    a_gor = m.a_gor, b_gor = m.b_gor, b_kisi = m.b_kisi, b_ad = m.b_ad, b_no = m.b_no, robot = m.robot, robot_an = m.robot_an, robot_sik = m.robot_sik, a_tepki = m.a_tepki, b_tepki = m.b_tepki,
    a_rov = m.a_rov, b_rov = m.b_rov, a_gal = m.a_gal, b_gal = m.b_gal, soru = m.soru, soru_bas = m.soru_bas, soru_bit = m.soru_bit, son_cevap = m.son_cevap, sonuc = m.sonuc, ayrilan = m.ayrilan
  where x.kod = m.kod
$$;

-- Maçın bir oyuncuya görünen hali. Rakibin açık sorudaki cevabı ve puanı soru kapanana kadar gönderilmez
create or replace function public.manifest_ic_mac_gor(m public.manifest_mac, p_kisi text) returns jsonb language plpgsql volatile set search_path to '' as $$
declare a boolean := m.a_kisi = p_kisi; n timestamptz := clock_timestamp(); kapali int := m.soru + case when m.soru_bit is null and m.durum <> 'bitti' then 0 else 1 end;
  rc smallint[] := case when a then m.b_cevap else m.a_cevap end; rp int[] := case when a then m.b_puan else m.a_puan end;
begin
  return jsonb_build_object('kod', m.kod, 'tur', m.tur, 'durum', m.durum, 'el', m.el, 'soru', m.soru,
    'ms', floor(extract(epoch from n - m.soru_bas) * 1000), 'bit', floor(extract(epoch from n - m.soru_bit) * 1000),
    'sorular', case when m.durum = 'bekliyor' then null else to_jsonb(m.sorular) end,
    'sonuc', case m.sonuc when 'esit' then 'esit' when 'a' then case when a then 'ben' else 'rakip' end when 'b' then case when a then 'rakip' else 'ben' end end,
    'ayrilan', case when m.ayrilan is null then null when (m.ayrilan = 'a') = a then 'ben' else 'rakip' end,
    'ben', jsonb_build_object('ad', case when a then m.a_ad else m.b_ad end, 'cevap', to_jsonb(case when a then m.a_cevap else m.b_cevap end), 'puan', to_jsonb(case when a then m.a_puan else m.b_puan end),
      'gal', case when a then m.a_gal else m.b_gal end, 'rov', case when a then m.a_rov else m.b_rov end),
    'rakip', case when m.b_no is null then null else jsonb_build_object('ad', case when a then m.b_ad else m.a_ad end, 'no', case when a then m.b_no else m.a_no end, 'robot', m.robot,
      'cevap', to_jsonb(rc[1:kapali]), 'puan', to_jsonb(rp[1:kapali]), 'cevapladi', rc[m.soru + 1] is not null, 'gal', case when a then m.b_gal else m.a_gal end, 'rov', case when a then m.b_rov else m.a_rov end,
      'tepki', case when a then m.b_tepki else m.a_tepki end,
      'yok', case when m.robot then 0 else floor(extract(epoch from n - case when a then m.b_gor else m.a_gor end) * 1000) end) end);
end $$;

create or replace function public.manifest_ic_mac_yeni(p_kisi text, p_tur text, p_ad text, p_adet int[]) returns public.manifest_mac language plpgsql volatile set search_path to '' as $$
declare m public.manifest_mac; h text := 'abcdefghjkmnpqrstuvwxyz23456789'; b bytea := extensions.gen_random_bytes(10); k text;
begin
  delete from public.manifest_mac where zaman < now() - interval '1 day';
  delete from public.manifest_mac where a_kisi = p_kisi and durum = 'bekliyor';
  select string_agg(substr(h, 1 + get_byte(b, i) % 31, 1), '' order by i) into k from generate_series(0, 9) i;
  insert into public.manifest_mac(kod, tur, adet, sorular, a_kisi, a_ad, a_no, a_cevap, b_cevap, a_puan, b_puan)
    values (k, p_tur, p_adet, public.manifest_ic_mac_soru(p_adet, '{}'), p_kisi, p_ad, floor(random() * 12)::int,
      array_fill(null::smallint, array[10]), array_fill(null::smallint, array[10]), array_fill(null::int, array[10]), array_fill(null::int, array[10])) returning * into m;
  return m;
end $$;
-- Bir bağlantıdan saatte en çok 120 maç aranabilir ya da kurulabilir (aynı okuldan ya da mobil ağdan girenler bağlantıyı paylaşır)
create or replace function public.manifest_ic_mac_sinir() returns boolean language plpgsql volatile set search_path to '' as $$
declare i text := 'mac:' || public.manifest_ic_adres();
begin
  if public.manifest_ic_dolu(i, 120, interval '1 hour') then return false; end if;
  perform public.manifest_ic_say(i); return true;
end $$;

create or replace function public.manifest_mac_kur(p_anahtar text, p_ad text, p_adet int[]) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar);
begin
  perform public.manifest_ic_mac_adet(p_adet);
  if not public.manifest_ic_mac_sinir() then return '{"durum":"cok"}'; end if;
  return public.manifest_ic_mac_gor(public.manifest_ic_mac_yeni(k, 'arkadas', public.manifest_ic_mac_ad(p_ad), p_adet), k);
end $$;

create or replace function public.manifest_mac_esles(p_anahtar text, p_adet int[]) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac;
begin
  perform public.manifest_ic_mac_adet(p_adet);
  if not public.manifest_ic_mac_sinir() then return '{"durum":"cok"}'; end if;
  -- Aynı anda arayan iki kişi birbirini kaçırmasın diye eşleştirme sıraya girer
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('mac-esles', 0));
  select * into m from public.manifest_mac x where x.durum = 'bekliyor' and x.tur = 'rastgele' and x.a_kisi <> k and x.adet = p_adet and x.a_gor > clock_timestamp() - interval '6 seconds'
    order by x.zaman limit 1 for update skip locked;
  if not found then return public.manifest_ic_mac_gor(public.manifest_ic_mac_yeni(k, 'rastgele', null, p_adet), k); end if;
  delete from public.manifest_mac x where x.a_kisi = k and x.durum = 'bekliyor';
  m.b_kisi := k; m.b_no := (m.a_no + 1 + floor(random() * 11)::int) % 12; m.b_gor := clock_timestamp(); m.durum := 'hazir';
  m := public.manifest_ic_mac_ilerle(m); perform public.manifest_ic_mac_koy(m);
  return public.manifest_ic_mac_gor(m, k);
end $$;

create or replace function public.manifest_mac_bak(p_anahtar text, p_kod text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac; i text;
begin
  m := public.manifest_ic_mac_al(k, p_kod);
  if m.kod is not null then perform public.manifest_ic_mac_koy(m); return public.manifest_ic_mac_gor(m, k); end if;
  i := 'mac-yok:' || public.manifest_ic_adres();
  if public.manifest_ic_dolu(i, 120, interval '1 hour') then return '{"durum":"cok"}'; end if;
  select * into m from public.manifest_mac x where x.kod = p_kod and x.tur = 'arkadas';
  if not found then perform public.manifest_ic_say(i); return '{"durum":"yok"}'; end if;
  if m.durum <> 'bekliyor' then return '{"durum":"dolu"}'; end if;
  return jsonb_build_object('durum', 'davet', 'ad', m.a_ad);
end $$;

create or replace function public.manifest_mac_katil(p_anahtar text, p_kod text, p_ad text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac;
begin
  if not public.manifest_ic_mac_sinir() then return '{"durum":"cok"}'; end if;
  select * into m from public.manifest_mac x where x.kod = p_kod and x.tur = 'arkadas' for update;
  if not found then return '{"durum":"yok"}'; end if;
  if k in (m.a_kisi, coalesce(m.b_kisi, '')) then return public.manifest_ic_mac_gor(m, k); end if;
  if m.durum <> 'bekliyor' then return '{"durum":"dolu"}'; end if;
  m.b_kisi := k; m.b_ad := public.manifest_ic_mac_ad(p_ad); m.b_no := (m.a_no + 1) % 12; m.b_gor := clock_timestamp(); m.durum := 'hazir';
  m := public.manifest_ic_mac_ilerle(m); perform public.manifest_ic_mac_koy(m);
  return public.manifest_ic_mac_gor(m, k);
end $$;

-- Rakip çıkmazsa bekleyen, kendi isteğiyle robota karşı oynar
create or replace function public.manifest_mac_robot(p_anahtar text, p_kod text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac;
begin
  m := public.manifest_ic_mac_al(k, p_kod);
  if m.kod is null then return '{"durum":"yok"}'; end if;
  if m.durum = 'bekliyor' and m.tur = 'rastgele' then
    m.robot := true; m.b_no := 12; m.b_gor := clock_timestamp(); m.durum := 'hazir'; m := public.manifest_ic_mac_ilerle(m);
  end if;
  perform public.manifest_ic_mac_koy(m); return public.manifest_ic_mac_gor(m, k);
end $$;

create or replace function public.manifest_mac_cevap(p_anahtar text, p_kod text, p_el int, p_soru int, p_sik int) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac; n timestamptz; s int; p int; v_a boolean;
begin
  if p_sik is null or p_sik not between 0 and 3 then raise exception 'gecersiz cevap'; end if;
  m := public.manifest_ic_mac_al(k, p_kod);
  if m.kod is null then return '{"durum":"yok"}'; end if;
  n := clock_timestamp(); s := m.soru + 1; v_a := m.a_kisi = k;
  if m.durum = 'oyun' and m.el = p_el and m.soru = p_soru and m.soru_bit is null and n >= m.soru_bas - interval '0.5 seconds'
    and (case when v_a then m.a_cevap[s] else m.b_cevap[s] end) is null then
    p := case when p_sik = 0 then 100 + round(50 * (1 - least(15, greatest(0, extract(epoch from n - m.soru_bas))) / 15))::int else 0 end;
    if v_a then m.a_cevap[s] := p_sik; m.a_puan[s] := p; else m.b_cevap[s] := p_sik; m.b_puan[s] := p; end if;
    m.son_cevap := n; m := public.manifest_ic_mac_ilerle(m);
  end if;
  perform public.manifest_ic_mac_koy(m); return public.manifest_ic_mac_gor(m, k);
end $$;

-- Hazır altı tepkiden biri. Son hane tepkinin kendisi, önü sayaçtır
create or replace function public.manifest_mac_tepki(p_anahtar text, p_kod text, p_t int) returns void language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar);
begin
  if p_t is null or p_t not between 0 and 5 then raise exception 'gecersiz tepki'; end if;
  update public.manifest_mac x set a_tepki = case when x.a_kisi = k then (x.a_tepki / 10 + 1) % 10000000 * 10 + p_t else x.a_tepki end,
    b_tepki = case when x.b_kisi = k then (x.b_tepki / 10 + 1) % 10000000 * 10 + p_t else x.b_tepki end
  where x.kod = p_kod and k in (x.a_kisi, x.b_kisi) and x.durum in ('oyun','bitti');
end $$;

create or replace function public.manifest_mac_rovans(p_anahtar text, p_kod text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac;
begin
  m := public.manifest_ic_mac_al(k, p_kod);
  if m.kod is null then return '{"durum":"yok"}'; end if;
  if m.durum = 'bitti' and m.ayrilan is null then
    if m.a_kisi = k then m.a_rov := true; else m.b_rov := true; end if;
    if m.a_rov and (m.b_rov or m.robot) then
      m.gecmis := m.gecmis || m.sorular; m.sorular := public.manifest_ic_mac_soru(m.adet, m.gecmis);
      m.el := m.el + 1; m.durum := 'hazir'; m.a_rov := false; m.b_rov := false; m.sonuc := null; m.soru := 0; m.soru_bas := null; m.soru_bit := null; m.son_cevap := null; m.robot_an := null;
      m.a_cevap := array_fill(null::smallint, array[10]); m.b_cevap := m.a_cevap; m.a_puan := array_fill(null::int, array[10]); m.b_puan := m.a_puan;
      m := public.manifest_ic_mac_ilerle(m);
    end if;
  end if;
  perform public.manifest_ic_mac_koy(m); return public.manifest_ic_mac_gor(m, k);
end $$;

create or replace function public.manifest_mac_ayril(p_anahtar text, p_kod text) returns void language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); m public.manifest_mac;
begin
  m := public.manifest_ic_mac_al(k, p_kod);
  if m.kod is null then return; end if;
  if m.durum = 'bekliyor' or m.robot then delete from public.manifest_mac x where x.kod = p_kod; return; end if;
  if m.ayrilan is null then
    m.ayrilan := case when m.a_kisi = k then 'a' else 'b' end;
    if m.durum = 'oyun' then
      if m.ayrilan = 'a' then m.sonuc := 'b'; m.b_gal := m.b_gal + 1; else m.sonuc := 'a'; m.a_gal := m.a_gal + 1; end if;
    end if;
    m.durum := 'bitti';
  end if;
  perform public.manifest_ic_mac_koy(m);
end $$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure x, p.proname n from pg_proc p where p.pronamespace = 'public'::regnamespace and (p.proname like 'manifest\_mac\_%' or p.proname like 'manifest\_ic\_mac\_%') loop
    execute format('revoke all on function %s from public, anon, authenticated', f.x);
    if f.n like 'manifest\_mac\_%' then execute format('grant execute on function %s to anon', f.x); end if;
  end loop; end $$;

commit;
select 'Canlı quiz hazır' as sonuc;
