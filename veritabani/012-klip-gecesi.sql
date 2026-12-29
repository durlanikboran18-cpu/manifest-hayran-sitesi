-- 12. sürüm. Klip gecesi: herkes aynı klibi aynı saniyede izler. Saati veritabanı söyler, izleyen sayısı ve emojiler buradan dağıtılır.
-- Yalnız yeni tablo ve işlev ekler; iki kez çalıştırılabilir. Sürekli bağlantı (Realtime) kullanmaz, tarayıcı birkaç saniyede bir sorar.
begin;

create table if not exists public.manifest_klip (
  id int generated always as identity primary key,
  ad text not null check (length(ad) between 1 and 80),
  -- Klip henüz çıkmadıysa boş kalır, çıkınca yönetim sayfasından eklenir
  video text check (video ~ '^[A-Za-z0-9_-]{11}$'),
  bas timestamptz not null,
  sure int not null check (sure between 10 and 3600),
  izledi int
);
-- gece 0: sayfanın deneme odası (?klipdene), manifest_klip içinde satırı yoktur
create table if not exists public.manifest_klip_izleyen (
  gece int not null,
  kisi text not null,
  zaman timestamptz not null default now(),
  izledi boolean not null default false,
  primary key (gece, kisi)
);
create table if not exists public.manifest_klip_emoji (
  gece int not null,
  dilim bigint not null,
  e smallint not null check (e between 1 and 6),
  adet int not null,
  primary key (gece, dilim, e)
);
alter table public.manifest_klip enable row level security;
alter table public.manifest_klip_izleyen enable row level security;
alter table public.manifest_klip_emoji enable row level security;
revoke all on public.manifest_klip, public.manifest_klip_izleyen, public.manifest_klip_emoji from public, anon, authenticated;

-- Biten gecenin yalnız toplam sayısı kalır, izleyen kayıtları bir gün sonra silinir
create or replace function public.manifest_ic_klip_temizle() returns void language plpgsql volatile set search_path to '' as $$
begin
  if exists (select 1 from public.manifest_klip k where k.izledi is null and k.bas < now() - interval '1 day') then
    update public.manifest_klip k set izledi = (select count(*) from public.manifest_klip_izleyen i where i.gece = k.id and i.izledi)
      where k.izledi is null and k.bas < now() - interval '1 day';
  end if;
  if exists (select 1 from public.manifest_klip_izleyen i where i.zaman < now() - interval '2 days') then
    delete from public.manifest_klip_izleyen i where i.zaman < now() - interval '1 day' and not exists (select 1 from public.manifest_klip k where k.id = i.gece and k.izledi is null);
    delete from public.manifest_klip_emoji e where e.dilim < extract(epoch from now() - interval '1 day') / 2;
  end if;
end $$;

create or replace function public.manifest_klip_oku() returns jsonb language plpgsql volatile security definer set search_path to '' as $$
begin
  perform public.manifest_ic_klip_temizle();
  return jsonb_build_object(
    'simdi', floor(extract(epoch from clock_timestamp()) * 1000),
    'siradaki', (select jsonb_build_object('id', k.id, 'ad', k.ad, 'video', k.video, 'bas', floor(extract(epoch from k.bas) * 1000), 'sure', k.sure,
        'salonda', (select count(*) from public.manifest_klip_izleyen i where i.gece = k.id and i.zaman > now() - interval '45 seconds'))
      from public.manifest_klip k where k.bas + make_interval(secs => k.sure + 600) > now() order by k.bas limit 1),
    'gecmis', coalesce((select jsonb_agg(jsonb_build_object('ad', g.ad, 'video', g.video, 'bas', floor(extract(epoch from g.bas) * 1000),
        'izledi', coalesce(g.izledi, (select count(*) from public.manifest_klip_izleyen i where i.gece = g.id and i.izledi))) order by g.bas desc)
      from (select * from public.manifest_klip k where k.bas + make_interval(secs => k.sure) < now() order by k.bas desc limit 12) g), '[]'));
end $$;

-- Sayfa açıkken birkaç saniyede bir çağrılır: "buradayım" der, biriken emojileri bırakır, başkalarınınkini alır.
-- p_emoji: altı emojinin adedi. p_son: en son alınan iki saniyelik dilim. ara: bir sonraki sorguya kadar beklenecek saniye, kalabalıkta uzar.
create or replace function public.manifest_klip_nabiz(p_anahtar text, p_gece int, p_emoji int[], p_son bigint) returns jsonb
language plpgsql volatile security definer set search_path to '' as $$
declare
  k text := public.manifest_kisi(p_anahtar); n timestamptz := clock_timestamp(); d bigint := floor(extract(epoch from n) / 2);
  g public.manifest_klip; oynuyor boolean := true; onceki timestamptz; ip text; say int; kalan int := 30; a int;
begin
  if p_gece <> 0 then
    select * into g from public.manifest_klip x where x.id = p_gece;
    if g.id is null or n < g.bas - interval '1 hour' or n > g.bas + make_interval(secs => g.sure + 600) then return null; end if;
    oynuyor := g.video is not null and n between g.bas and g.bas + make_interval(secs => g.sure);
  end if;
  select i.zaman into onceki from public.manifest_klip_izleyen i where i.gece = p_gece and i.kisi = k;
  if onceki is null then
    -- Bir bağlantıdan saatte en çok 60 yeni izleyen sayılır. Sınırı aşan da izler, yalnız sayıya ve emojilere katılmaz
    ip := 'klip:' || public.manifest_ic_adres();
    if not public.manifest_ic_dolu(ip, 60, interval '1 hour') then
      perform public.manifest_ic_say(ip);
      insert into public.manifest_klip_izleyen (gece, kisi, zaman, izledi) values (p_gece, k, n, oynuyor) on conflict do nothing;
      onceki := n - interval '1 minute';
    end if;
  -- Peş peşe istek atan sayılmaz
  elsif onceki < n - interval '2 seconds' then
    update public.manifest_klip_izleyen i set zaman = n, izledi = i.izledi or oynuyor where i.gece = p_gece and i.kisi = k;
  else onceki := null;
  end if;
  if onceki is not null then
    for sira in 1..6 loop
      a := least(greatest(coalesce(p_emoji[sira], 0), 0), kalan); kalan := kalan - a;
      if a > 0 then
        insert into public.manifest_klip_emoji as m (gece, dilim, e, adet) values (p_gece, d, sira, a)
          on conflict (gece, dilim, e) do update set adet = m.adet + excluded.adet;
      end if;
    end loop;
  end if;
  select count(*) into say from public.manifest_klip_izleyen i where i.gece = p_gece and i.zaman > n - interval '45 seconds';
  return jsonb_build_object('simdi', floor(extract(epoch from clock_timestamp()) * 1000), 'izleyen', greatest(say, 1), 'son', d - 1,
    'emoji', (select jsonb_agg(coalesce(s.n, 0) order by x.e) from generate_series(1, 6) x(e) left join
      (select m.e, sum(m.adet) n from public.manifest_klip_emoji m where m.gece = p_gece and m.dilim > greatest(p_son, d - 15) and m.dilim < d group by m.e) s on s.e = x.e),
    'ara', case when say <= 60 then 4 when say <= 200 then 6 when say <= 500 then 10 else 15 end);
end $$;

-- Yönetim: geceleri listeler, ekler, değiştirir, siler. Yanlış şifrede null döner, HTTP kodu manifest_ic_yonetici'den gelir
create or replace function public.manifest_yonet_klip(p_sifre text, p_is text, p_id int default null, p_ad text default null, p_video text default null, p_bas timestamptz default null, p_sure int default null) returns jsonb
language plpgsql volatile security definer set search_path to '' as $$
begin
  if not public.manifest_ic_yonetici(p_sifre) then return null; end if;
  if p_is = 'ekle' then
    insert into public.manifest_klip (ad, video, bas, sure) values (trim(p_ad), nullif(p_video, ''), p_bas, p_sure);
  elsif p_is = 'degistir' then
    update public.manifest_klip set ad = trim(p_ad), video = nullif(p_video, ''), bas = p_bas, sure = p_sure where id = p_id;
  elsif p_is = 'sil' then
    delete from public.manifest_klip_izleyen where gece = p_id;
    delete from public.manifest_klip_emoji where gece = p_id;
    delete from public.manifest_klip where id = p_id;
  elsif p_is <> 'liste' then raise exception 'gecersiz is';
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'ad', k.ad, 'video', k.video, 'bas', k.bas, 'sure', k.sure,
      'izledi', coalesce(k.izledi, (select count(*) from public.manifest_klip_izleyen i where i.gece = k.id and i.izledi))) order by k.bas desc), '[]')
    from (select * from public.manifest_klip z order by z.bas desc limit 50) k);
end $$;

revoke all on function public.manifest_ic_klip_temizle(), public.manifest_klip_oku(), public.manifest_klip_nabiz(text, int, int[], bigint),
  public.manifest_yonet_klip(text, text, int, text, text, timestamptz, int) from public, anon, authenticated;
grant execute on function public.manifest_klip_oku(), public.manifest_klip_nabiz(text, int, int[], bigint),
  public.manifest_yonet_klip(text, text, int, text, text, timestamptz, int) to anon;

commit;
select 'Klip gecesi hazır' as sonuc;
