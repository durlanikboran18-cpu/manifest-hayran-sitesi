-- 14. sürüm. Haftalık lig ve Şampiyon paketi: üyelerin oyun puanları tek tabloda toplanır, her pazartesi 00.00'da (Türkiye) sıfırlanır.
-- Yeni tablo ve işlevler ekler; canlı quizin tablosuna iki sütun ekler ve görünüm işlevini yeniler. İki kez çalıştırılabilir.
-- Puanı tarayıcı değil burası hesaplar. Canlı 1'e 1 maçın sonucu doğrudan maç kaydından okunur. Öbür oyunlar tarayıcıda oynandığı için
-- sonuçları tam doğrulanamaz; bu yüzden tur burada başlatılır, süresi denetlenir, bir günde sayılan tur ve en çok alınabilecek puan sınırlıdır.
begin;

-- Lige katılan üyeler. Katılmayanın puanı tutulmaz, adı hiçbir yerde görünmez
create table if not exists public.manifest_lig_uye (
  uye uuid primary key references public.manifest_uye(id) on delete cascade,
  zaman timestamptz not null default now()
);
create table if not exists public.manifest_lig_tur (
  id bigint generated always as identity primary key,
  uye uuid not null references public.manifest_lig_uye(uye) on delete cascade,
  oyun text not null check (oyun in ('quiz','sureli','kartlar','gunun','canli')),
  bas timestamptz not null default now(),
  -- Tur bitene kadar boş
  bit timestamptz, hafta int, gun date, sonuc int, puan int check (puan between 0 and 150),
  -- Canlı maç: kod:el ve oyuncunun tarafı
  mac text, taraf text
);
create index if not exists manifest_lig_tur_hafta on public.manifest_lig_tur(hafta) where bit is not null;
create unique index if not exists manifest_lig_tur_acik on public.manifest_lig_tur(uye, oyun) where bit is null;
create unique index if not exists manifest_lig_tur_gunun on public.manifest_lig_tur(uye, gun) where oyun = 'gunun';
create unique index if not exists manifest_lig_tur_mac on public.manifest_lig_tur(uye, mac) where mac is not null;
create unique index if not exists manifest_lig_tur_taraf on public.manifest_lig_tur(mac, taraf) where mac is not null;
create table if not exists public.manifest_lig_hafta (hafta int primary key, zaman timestamptz not null default now());
-- Biten haftaların ilk üçü. Hesap silinince ya da ligden çıkılınca satır da silinir
create table if not exists public.manifest_lig_sampiyon (
  hafta int not null, sira int not null check (sira between 1 and 3),
  uye uuid not null references public.manifest_lig_uye(uye) on delete cascade,
  puan int not null,
  primary key (hafta, sira), unique (hafta, uye)
);
-- Yönetimin ligden çıkardığı üyeler. hafta 0: bütün haftalar
create table if not exists public.manifest_lig_ceza (
  uye uuid not null references public.manifest_uye(id) on delete cascade, hafta int not null, primary key (uye, hafta)
);
create table if not exists public.manifest_lig_alkis (
  hafta int not null, kisi text not null, adet int not null check (adet between 1 and 50), primary key (hafta, kisi)
);
do $$ declare x text; begin
  foreach x in array array['uye','tur','hafta','sampiyon','ceza','alkis'] loop
    execute format('alter table public.manifest_lig_%s enable row level security', x);
    execute format('revoke all on public.manifest_lig_%s from public, anon, authenticated', x);
  end loop; end $$;

-- Bir oyunun bir günde sayılan tur sayısı: günün en yüksek puanlı turları alınır. lig.js içindeki OYUN listesiyle aynı olmalı
create or replace function public.manifest_ic_lig_hak(p_oyun text) returns int language sql immutable set search_path to '' as $$
  select case p_oyun when 'quiz' then 3 when 'sureli' then 3 when 'kartlar' then 2 when 'canli' then 5 when 'gunun' then 1 else 0 end
$$;

-- Haftanın sıralaması. Eşitlikte puanına önce ulaşan önde
create or replace function public.manifest_ic_lig_tablo(p_hafta int) returns table(uye uuid, puan int, sira int) language sql stable set search_path to '' as $$
  with s as (
    select t.uye, t.puan, t.bit, row_number() over (partition by t.uye, t.gun, t.oyun order by t.puan desc, t.bit, t.id) n, public.manifest_ic_lig_hak(t.oyun) hak
    from public.manifest_lig_tur t join public.manifest_uye u on u.id = t.uye
    where t.hafta = p_hafta and t.bit is not null and t.puan > 0 and not u.kapali
      and not exists (select 1 from public.manifest_lig_ceza c where c.uye = t.uye and c.hafta in (0, p_hafta))
  ), p as (select s.uye, sum(s.puan)::int puan, max(s.bit) son from s where s.n <= s.hak group by s.uye)
  select p.uye, p.puan, row_number() over (order by p.puan desc, p.son, p.uye)::int from p
$$;

-- Biten haftaları kapatır: ilk üç kalıcı olarak yazılır, dört haftadan eski turlar silinir
create or replace function public.manifest_ic_lig_kapat() returns void language plpgsql volatile set search_path to '' as $$
declare h int := public.manifest_ic_hafta(); w int;
begin
  for w in select distinct t.hafta from public.manifest_lig_tur t where t.hafta < h and t.bit is not null
      and not exists (select 1 from public.manifest_lig_hafta k where k.hafta = t.hafta) order by 1 loop
    insert into public.manifest_lig_hafta(hafta) values (w) on conflict do nothing;
    if found then
      insert into public.manifest_lig_sampiyon(hafta, sira, uye, puan) select w, x.sira, x.uye, x.puan from public.manifest_ic_lig_tablo(w) x where x.sira <= 3;
      delete from public.manifest_lig_tur t where t.hafta < h - 4;
      delete from public.manifest_lig_alkis a where a.hafta < h - 1;
    end if;
  end loop;
end $$;

-- p_hafta'da biten, üst üste kazanılmış hafta sayısı
create or replace function public.manifest_ic_lig_seri(p_uye uuid, p_hafta int) returns int language sql stable set search_path to '' as $$
  select count(*)::int from (select s.hafta + row_number() over (order by s.hafta desc) g from public.manifest_lig_sampiyon s
    where s.uye = p_uye and s.sira = 1 and s.hafta <= p_hafta) x where x.g = p_hafta + 1
$$;
-- Üç hafta üst üste kazanan "Efsane" olur ve öyle kalır
create or replace function public.manifest_ic_lig_efsane(p_uye uuid) returns boolean language sql stable set search_path to '' as $$
  select exists (select 1 from public.manifest_lig_sampiyon s where s.uye = p_uye and s.sira = 1 and public.manifest_ic_lig_seri(p_uye, s.hafta) >= 3)
$$;
-- Şampiyon paketi, kazanılan haftadan sonraki hafta boyunca açıktır
create or replace function public.manifest_ic_lig_sampiyon_mu(p_uye uuid) returns boolean language sql stable set search_path to '' as $$
  select exists (select 1 from public.manifest_lig_sampiyon s join public.manifest_uye u on u.id = s.uye
    where s.uye = p_uye and s.sira = 1 and s.hafta = public.manifest_ic_hafta() - 1 and not u.kapali)
$$;

create or replace function public.manifest_ic_lig_ben(p_uye uuid) returns jsonb language sql stable set search_path to '' as $$
  select jsonb_build_object(
    'katildi', exists (select 1 from public.manifest_lig_uye l where l.uye = p_uye),
    'ceza', exists (select 1 from public.manifest_lig_ceza c where c.uye = p_uye and c.hafta in (0, public.manifest_ic_hafta())),
    'sira', x.sira, 'puan', coalesce(x.puan, 0),
    'bugun', coalesce((select jsonb_object_agg(b.oyun, b.p) from (select t.oyun, jsonb_agg(t.puan order by t.puan desc) p from public.manifest_lig_tur t
      where t.uye = p_uye and t.bit is not null and t.gun = (now() at time zone 'Europe/Istanbul')::date group by t.oyun) b), '{}'),
    'kartlar', coalesce((select jsonb_agg(jsonb_build_array(s.hafta, s.sira, s.puan, case when s.sira = 1 then public.manifest_ic_lig_seri(p_uye, s.hafta) else 0 end) order by s.hafta desc)
      from public.manifest_lig_sampiyon s where s.uye = p_uye), '[]'),
    'sampiyon', public.manifest_ic_lig_sampiyon_mu(p_uye), 'seri', public.manifest_ic_lig_seri(p_uye, public.manifest_ic_hafta() - 1), 'efsane', public.manifest_ic_lig_efsane(p_uye))
  from (select 1) b left join public.manifest_ic_lig_tablo(public.manifest_ic_hafta()) x on x.uye = p_uye
$$;

create or replace function public.manifest_lig_oku(p_jeton text default null) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); h int := public.manifest_ic_hafta(); r jsonb;
begin
  perform public.manifest_ic_lig_kapat();
  with tablo as materialized (select x.sira, m.ad, x.puan from public.manifest_ic_lig_tablo(h) x join public.manifest_uye m on m.id = x.uye),
  gecmis as materialized (select s.hafta, s.sira, s.puan, s.uye, m.ad from public.manifest_lig_sampiyon s join public.manifest_uye m on m.id = s.uye where not m.kapali)
  select jsonb_build_object('hafta', h,
    'bitis', floor(extract(epoch from (date '2026-12-21' + h * 7)::timestamp at time zone 'Europe/Istanbul') * 1000),
    'simdi', floor(extract(epoch from now()) * 1000),
    'kisi', (select count(*) from tablo),
    'tablo', coalesce((select jsonb_agg(jsonb_build_array(t.sira, t.ad, t.puan) order by t.sira) from tablo t where t.sira <= 30), '[]'),
    'gecmis', coalesce((select jsonb_agg(jsonb_build_array(g.hafta, g.sira, g.ad, g.puan) order by g.hafta desc, g.sira) from gecmis g where g.hafta >= h - 52), '[]'),
    'efsane', coalesce((select jsonb_agg(distinct g.ad) from gecmis g where g.sira = 1 and public.manifest_ic_lig_seri(g.uye, g.hafta) >= 3), '[]'),
    'sampiyon', (select jsonb_build_object('ad', g.ad, 'puan', g.puan, 'hafta', g.hafta, 'seri', public.manifest_ic_lig_seri(g.uye, g.hafta),
      'alkis', (select coalesce(sum(a.adet), 0) from public.manifest_lig_alkis a where a.hafta = g.hafta)) from gecmis g where g.hafta = h - 1 and g.sira = 1),
    'ben', case when u is null then null else public.manifest_ic_lig_ben(u) end) into r;
  return r;
end $$;

-- Katılmak ve ayrılmak. Ayrılınca puanlar, kazanılmış haftalar ve kartlar silinir
create or replace function public.manifest_lig_katil(p_jeton text, p_var boolean) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_var then insert into public.manifest_lig_uye(uye) values (u) on conflict do nothing;
  else delete from public.manifest_lig_uye where uye = u; end if;
  return public.manifest_ic_lig_ben(u);
end $$;

-- Tur başlar: saati burası tutar. Aynı oyunda yarım kalan tur yenisiyle değişir. Bir oyunda günde en çok 40 tur yazılır
create or replace function public.manifest_lig_basla(p_jeton text, p_oyun text) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_oyun is null or p_oyun not in ('quiz','sureli','kartlar') then raise exception 'gecersiz oyun'; end if;
  if not exists (select 1 from public.manifest_lig_uye l where l.uye = u) then return '{"tamam":false}'; end if;
  if (select count(*) from public.manifest_lig_tur t where t.uye = u and t.oyun = p_oyun and t.gun = (now() at time zone 'Europe/Istanbul')::date) >= 40 then return '{"tamam":false}'; end if;
  insert into public.manifest_lig_tur(uye, oyun) values (u, p_oyun) on conflict (uye, oyun) where bit is null do update set bas = now();
  return '{"tamam":true}';
end $$;

-- Tur biter. quiz: p_sonuc 10 sorudaki doğru. sureli: 60 saniyedeki doğru. kartlar: hamle sayısı
create or replace function public.manifest_lig_bitir(p_jeton text, p_oyun text, p_sonuc int) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); t public.manifest_lig_tur; sn numeric; p int;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  select * into t from public.manifest_lig_tur x where x.uye = u and x.oyun = p_oyun and x.bit is null for update;
  if not found then return '{"puan":null}'; end if;
  sn := extract(epoch from now() - t.bas);
  p := case p_oyun
    when 'quiz' then case when p_sonuc between 0 and 10 and sn between 15 and 86400 then p_sonuc * 10 end
    when 'sureli' then case when p_sonuc between 0 and 60 and sn between 50 and 120 then least(p_sonuc, 25) * 4 end
    when 'kartlar' then case when p_sonuc between 6 and 500 and sn between greatest(8, p_sonuc * 0.7) and 86400 then greatest(10, 60 - greatest(0, p_sonuc - 8) * 4) end end;
  if p is null then delete from public.manifest_lig_tur x where x.id = t.id; return '{"puan":null}'; end if;
  update public.manifest_lig_tur x set bit = now(), hafta = public.manifest_ic_hafta(), gun = (now() at time zone 'Europe/Istanbul')::date, sonuc = p_sonuc, puan = p where x.id = t.id;
  return public.manifest_ic_lig_ben(u) || jsonb_build_object('son', p);
end $$;

-- Günün sorusu: günde bir kez. Doğru 50, yanlış 10 puan
create or replace function public.manifest_lig_gunun(p_jeton text, p_dogru boolean) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); p int := case when p_dogru then 50 else 10 end;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if not exists (select 1 from public.manifest_lig_uye l where l.uye = u) then return '{"puan":null}'; end if;
  insert into public.manifest_lig_tur(uye, oyun, bit, hafta, gun, sonuc, puan)
    values (u, 'gunun', now(), public.manifest_ic_hafta(), (now() at time zone 'Europe/Istanbul')::date, p_dogru::int, p) on conflict do nothing;
  if not found then return '{"puan":null}'; end if;
  return public.manifest_ic_lig_ben(u) || jsonb_build_object('son', p);
end $$;

-- Canlı maç: puan maç kaydından okunur. Maç puanının yirmide biri (en çok 75); sonuna kadar oynanan galibiyette rastgele rakibe 50, robota 20 ek.
-- Arkadaşla oynanan maçta ek puan yoktur, yoksa iki arkadaş sırayla birbirine kazandırırdı
create or replace function public.manifest_lig_mac(p_jeton text, p_anahtar text, p_kod text, p_el int) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); k text := public.manifest_kisi(p_anahtar); m public.manifest_mac; a boolean; s int; p int;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if not exists (select 1 from public.manifest_lig_uye l where l.uye = u) then return '{"puan":null}'; end if;
  select * into m from public.manifest_mac x where x.kod = p_kod and k in (x.a_kisi, x.b_kisi) for share;
  if not found or m.durum <> 'bitti' or m.el is distinct from p_el or m.a_kisi = m.b_kisi then return '{"puan":null}'; end if;
  if (select count(*) from public.manifest_lig_tur t where t.uye = u and t.oyun = 'canli' and t.gun = (now() at time zone 'Europe/Istanbul')::date) >= 40 then return '{"puan":null}'; end if;
  a := m.a_kisi = k;
  select coalesce(sum(x), 0) into s from unnest(case when a then m.a_puan else m.b_puan end) x;
  p := least(75, round(s / 20.0)::int) + case when m.ayrilan is null and m.sonuc = (case when a then 'a' else 'b' end) then case when m.robot then 20 when m.tur = 'rastgele' then 50 else 0 end else 0 end;
  insert into public.manifest_lig_tur(uye, oyun, bas, bit, hafta, gun, sonuc, puan, mac, taraf)
    values (u, 'canli', m.zaman, now(), public.manifest_ic_hafta(), (now() at time zone 'Europe/Istanbul')::date, s, p, m.kod || ':' || m.el, case when a then 'a' else 'b' end) on conflict do nothing;
  if not found then return '{"puan":null}'; end if;
  return public.manifest_ic_lig_ben(u) || jsonb_build_object('son', p);
end $$;

-- Alkış: bir ziyaretçi bir şampiyona en çok 50 kez. Bir bağlantıdan saatte en çok 30 yeni kişi
create or replace function public.manifest_lig_alkis(p_anahtar text, p_adet int) returns int language plpgsql volatile security definer set search_path to '' as $$
declare k text := public.manifest_kisi(p_anahtar); h int := public.manifest_ic_hafta() - 1; n int := least(greatest(coalesce(p_adet, 0), 0), 50); i text;
begin
  if n > 0 and exists (select 1 from public.manifest_lig_sampiyon s where s.hafta = h and s.sira = 1) then
    if not exists (select 1 from public.manifest_lig_alkis a where a.hafta = h and a.kisi = k) then
      i := 'alkis:' || public.manifest_ic_adres();
      if public.manifest_ic_dolu(i, 30, interval '1 hour') then n := 0; else perform public.manifest_ic_say(i); end if;
    end if;
    if n > 0 then insert into public.manifest_lig_alkis as a (hafta, kisi, adet) values (h, k, n) on conflict (hafta, kisi) do update set adet = least(50, a.adet + excluded.adet); end if;
  end if;
  return (select coalesce(sum(a.adet), 0)::int from public.manifest_lig_alkis a where a.hafta = h);
end $$;

-- Altın araba: şampiyonun arabası maçta iki oyuncuya da altın görünür
alter table public.manifest_mac add column if not exists a_altin boolean not null default false, add column if not exists b_altin boolean not null default false;
create or replace function public.manifest_lig_araba(p_jeton text, p_anahtar text, p_kod text) returns boolean language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); k text := public.manifest_kisi(p_anahtar);
begin
  if u is null or not public.manifest_ic_lig_sampiyon_mu(u) then return false; end if;
  update public.manifest_mac x set a_altin = x.a_altin or x.a_kisi = k, b_altin = x.b_altin or coalesce(x.b_kisi = k, false) where x.kod = p_kod and k in (x.a_kisi, x.b_kisi);
  return found;
end $$;
-- 011'deki işlevin aynısı; yalnız iki 'altin' alanı eklendi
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
      'gal', case when a then m.a_gal else m.b_gal end, 'rov', case when a then m.a_rov else m.b_rov end, 'altin', case when a then m.a_altin else m.b_altin end),
    'rakip', case when m.b_no is null then null else jsonb_build_object('ad', case when a then m.b_ad else m.a_ad end, 'no', case when a then m.b_no else m.a_no end, 'robot', m.robot,
      'cevap', to_jsonb(rc[1:kapali]), 'puan', to_jsonb(rp[1:kapali]), 'cevapladi', rc[m.soru + 1] is not null, 'gal', case when a then m.b_gal else m.a_gal end, 'rov', case when a then m.b_rov else m.a_rov end, 'altin', case when a then m.b_altin else m.a_altin end,
      'tepki', case when a then m.b_tepki else m.a_tepki end,
      'yok', case when m.robot then 0 else floor(extract(epoch from n - case when a then m.b_gor else m.a_gor end) * 1000) end) end);
end $$;

-- Yönetim: son iki haftanın sıralaması ve ligden çıkarma. Biten haftanın üyesi çıkarılınca sonrakiler bir sıra yükselir
create or replace function public.manifest_yonet_lig(p_sifre text, p_is text, p_hafta int default null, p_uye uuid default null) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare h int := public.manifest_ic_hafta(); w int;
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  perform public.manifest_ic_lig_kapat();
  if p_is in ('cikar','engelle','geri') then
    if p_hafta is null or p_hafta not between h - 1 and h or not exists (select 1 from public.manifest_uye u where u.id = p_uye) then raise exception 'gecersiz kayit'; end if;
    if p_is = 'geri' then delete from public.manifest_lig_ceza c where c.uye = p_uye and c.hafta in (0, p_hafta);
    else insert into public.manifest_lig_ceza(uye, hafta) values (p_uye, case when p_is = 'engelle' then 0 else p_hafta end) on conflict do nothing; end if;
    w := h - 1;
    if exists (select 1 from public.manifest_lig_hafta k where k.hafta = w) then
      -- Şampiyon değiştiyse alkışlar yenisine kalmaz
      if (select s.uye from public.manifest_lig_sampiyon s where s.hafta = w and s.sira = 1) is distinct from (select x.uye from public.manifest_ic_lig_tablo(w) x where x.sira = 1) then
        delete from public.manifest_lig_alkis a where a.hafta = w; end if;
      delete from public.manifest_lig_sampiyon s where s.hafta = w;
      insert into public.manifest_lig_sampiyon(hafta, sira, uye, puan) select w, x.sira, x.uye, x.puan from public.manifest_ic_lig_tablo(w) x where x.sira <= 3;
    end if;
  elsif p_is <> 'liste' then raise exception 'gecersiz is'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('hafta', x.hafta, 'uye', x.uye, 'ad', u.ad, 'sira', x.sira, 'puan', x.puan, 'ceza', x.sira is null,
      'tur', (select count(*) from public.manifest_lig_tur t where t.uye = x.uye and t.hafta = x.hafta and t.bit is not null),
      'tam', (select count(*) from public.manifest_lig_tur t where t.uye = x.uye and t.hafta = x.hafta and (t.oyun = 'quiz' and t.puan = 100 or t.oyun = 'sureli' and t.puan = 100 or t.oyun = 'kartlar' and t.puan = 60)),
      'hizli', (select min(round(extract(epoch from t.bit - t.bas))) from public.manifest_lig_tur t where t.uye = x.uye and t.hafta = x.hafta and t.oyun = 'quiz' and t.bit is not null)) order by x.hafta desc, x.sira nulls last), '[]')
    from (select w.h hafta, y.uye, y.sira, y.puan from (values (h), (h - 1)) w(h), lateral (select * from public.manifest_ic_lig_tablo(w.h) z where z.sira <= 15) y
      union all select w.h, c.uye, null, null from (values (h), (h - 1)) w(h) join public.manifest_lig_ceza c on c.hafta in (0, w.h)
        where exists (select 1 from public.manifest_lig_tur t where t.uye = c.uye and t.hafta = w.h)) x join public.manifest_uye u on u.id = x.uye);
end $$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure x, p.proname n from pg_proc p where p.pronamespace = 'public'::regnamespace and (p.proname like 'manifest\_lig\_%' or p.proname like 'manifest\_ic\_lig\_%' or p.proname in ('manifest_yonet_lig','manifest_ic_mac_gor')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.x);
    if f.n not like 'manifest\_ic\_%' then execute format('grant execute on function %s to anon', f.x); end if;
  end loop; end $$;

commit;
select 'Haftalık lig hazır' as sonuc;
