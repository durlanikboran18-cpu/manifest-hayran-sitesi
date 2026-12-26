-- 3. sürüm. Üyelik, blog ve "Ben de geliyorum". Tablolar dışarıya kapalıdır, erişim yalnız aşağıdaki işlevlerledir.
create extension if not exists pgcrypto with schema extensions;

create table public.manifest_uye (
  id uuid primary key default gen_random_uuid(),
  ad text not null check (ad ~ '^[A-Za-z0-9ÇĞİÖŞÜçğıöşüÄäßÉÈÀÂÊÎÔÛéèàâêîôû_.]{3,20}$'),
  ad_kucuk text not null unique,
  sifre text not null,
  kurtarma text not null,
  dogum_yili smallint not null check (dogum_yili between 1920 and 2100),
  kapali boolean not null default false,
  zaman timestamptz not null default now()
);
create table public.manifest_oturum (
  ozet bytea primary key,
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  bitis timestamptz not null
);
create index manifest_oturum_uye on public.manifest_oturum(uye);
create table public.manifest_deneme (
  id bigint generated always as identity primary key,
  anahtar bytea not null,
  zaman timestamptz not null default now()
);
create index manifest_deneme_ara on public.manifest_deneme(anahtar, zaman);
create index manifest_deneme_zaman on public.manifest_deneme(zaman);
create table public.manifest_yazi (
  id uuid primary key default gen_random_uuid(),
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  baslik text not null check (length(baslik) between 3 and 90),
  metin text not null check (length(metin) between 40 and 5000),
  konu text not null check (konu in ('Konser anısı','Şarkı ve klip','Üyeler','Diğer')),
  anonim boolean not null,
  onay boolean not null default false,
  zaman timestamptz not null default now()
);
create index manifest_yazi_uye on public.manifest_yazi(uye);
create index manifest_yazi_yayin on public.manifest_yazi(zaman desc) where onay;
create table public.manifest_gelen (
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  konser date not null,
  primary key (uye, konser)
);
create index manifest_gelen_konser on public.manifest_gelen(konser);

alter table public.manifest_uye enable row level security;
alter table public.manifest_oturum enable row level security;
alter table public.manifest_deneme enable row level security;
alter table public.manifest_yazi enable row level security;
alter table public.manifest_gelen enable row level security;
revoke all on public.manifest_uye, public.manifest_oturum, public.manifest_deneme, public.manifest_yazi, public.manifest_gelen from public, anon, authenticated;

alter table public.manifest_ayar add column tuz text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');

-- Deneme sayacı: adres ve ad düz yazılmaz, gizli tuzla özetlenir. Sınır aşıldıysa true döner.
create function public.manifest_ic_adres() returns text language sql stable set search_path to '' as $$
  select coalesce(nullif(current_setting('request.headers', true), '')::json->>'cf-connecting-ip', 'yok')
$$;
create function public.manifest_ic_ozet(p text) returns bytea language sql stable set search_path to '' as $$
  select sha256(convert_to((select a.tuz from public.manifest_ayar a limit 1) || p, 'UTF8'))
$$;
create function public.manifest_ic_dolu(p text, p_sinir int, p_sure interval) returns boolean language sql stable set search_path to '' as $$
  select count(*) >= p_sinir from public.manifest_deneme d where d.anahtar = public.manifest_ic_ozet(p) and d.zaman > now() - p_sure
$$;
create function public.manifest_ic_say(p text) returns void language sql set search_path to '' as $$
  delete from public.manifest_deneme where zaman < now() - interval '1 day';
  insert into public.manifest_deneme(anahtar) values (public.manifest_ic_ozet(p));
$$;
create function public.manifest_ic_uye(p_jeton text) returns uuid language sql stable set search_path to '' as $$
  select o.uye from public.manifest_oturum o join public.manifest_uye u on u.id = o.uye
  where p_jeton ~ '^[0-9a-f]{64}$' and o.ozet = sha256(convert_to(p_jeton, 'UTF8')) and o.bitis > now() and not u.kapali
$$;
create function public.manifest_ic_oturum(p_uye uuid) returns text language plpgsql set search_path to '' as $$
declare j text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from public.manifest_oturum where bitis < now();
  -- En fazla beş açık oturum, en eskisi kapanır
  delete from public.manifest_oturum where ozet in (select o.ozet from public.manifest_oturum o where o.uye = p_uye order by o.bitis desc offset 4);
  insert into public.manifest_oturum values (sha256(convert_to(j, 'UTF8')), p_uye, now() + interval '30 days');
  return j;
end $$;
create function public.manifest_ic_sifre_uygun(p_ad text, p_sifre text) returns boolean language sql immutable set search_path to '' as $$
  select coalesce(length(p_sifre) >= 10 and octet_length(p_sifre) <= 72 and position(lower(p_ad) in lower(p_sifre)) = 0
    and (select count(distinct x) from regexp_split_to_table(p_sifre, '') x) >= 5, false)
$$;
-- 18 yaş: yalnız yıl tutulduğu için doğum günü gelmemiş olabilir, o yüzden sınır güvenli tarafta tutulur
create function public.manifest_ic_kim(p_uye uuid) returns jsonb language sql stable set search_path to '' as $$
  select jsonb_build_object('ad', u.ad, 'yetiskin', extract(year from now()) - u.dogum_yili > 18) from public.manifest_uye u where u.id = p_uye
$$;

create function public.manifest_uye_ol(p_ad text, p_sifre text, p_yil int) returns jsonb language plpgsql security definer set search_path to '' as $$
declare i text := 'kayit:' || public.manifest_ic_adres(); b text := 'ad:' || public.manifest_ic_adres(); k text; u uuid;
begin
  if public.manifest_ic_dolu(i, 10, interval '1 day') or public.manifest_ic_dolu(b, 30, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  if p_ad is null or p_ad !~ '^[A-Za-z0-9ÇĞİÖŞÜçğıöşüÄäßÉÈÀÂÊÎÔÛéèàâêîôû_.]{3,20}$' then return '{"hata":"ad_uygun_degil"}'; end if;
  if not public.manifest_ic_sifre_uygun(p_ad, p_sifre) then return '{"hata":"sifre_zayif"}'; end if;
  if p_yil is null or p_yil < 1920 or p_yil > extract(year from now()) then return '{"hata":"yil"}'; end if;
  if extract(year from now()) - p_yil < 15 then return '{"hata":"yas"}'; end if;
  if exists (select 1 from public.manifest_uye m where m.ad_kucuk = lower(p_ad)) then perform public.manifest_ic_say(b); return '{"hata":"ad_alinmis"}'; end if;
  k := encode(extensions.gen_random_bytes(10), 'hex');
  insert into public.manifest_uye(ad, ad_kucuk, sifre, kurtarma, dogum_yili)
    values (p_ad, lower(p_ad), extensions.crypt(p_sifre, extensions.gen_salt('bf', 11)), encode(sha256(convert_to(k, 'UTF8')), 'hex'), p_yil)
    on conflict (ad_kucuk) do nothing returning id into u;
  if u is null then return '{"hata":"ad_alinmis"}'; end if;
  perform public.manifest_ic_say(i);
  return public.manifest_ic_kim(u) || jsonb_build_object('jeton', public.manifest_ic_oturum(u), 'kurtarma', k);
end $$;

create function public.manifest_giris(p_ad text, p_sifre text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare a text := lower(left(coalesce(p_ad, ''), 40)); ip text := public.manifest_ic_adres(); v_id uuid; v_sifre text; v_kapali boolean; tamam boolean;
begin
  if public.manifest_ic_dolu('giris:' || ip, 30, interval '15 minutes') or public.manifest_ic_dolu('giris:' || a || ':' || ip, 8, interval '15 minutes')
    or public.manifest_ic_dolu('ad-giris:' || a, 60, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  select u.id, u.sifre, u.kapali into v_id, v_sifre, v_kapali from public.manifest_uye u where u.ad_kucuk = a;
  -- Ad yoksa da aynı hesap yapılır, böylece süreye bakıp hangi adların kayıtlı olduğu anlaşılmaz
  tamam := extensions.crypt(left(coalesce(p_sifre, ''), 72), coalesce(v_sifre, '$2a$11$C6UzMDMAH6dfIAfAIKcEee')) = v_sifre;
  if tamam is not true or v_kapali then
    perform public.manifest_ic_say('giris:' || ip), public.manifest_ic_say('giris:' || a || ':' || ip), public.manifest_ic_say('ad-giris:' || a);
    return '{"hata":"giris_yanlis"}';
  end if;
  return public.manifest_ic_kim(v_id) || jsonb_build_object('jeton', public.manifest_ic_oturum(v_id));
end $$;

create function public.manifest_ben(p_jeton text) returns jsonb language sql stable security definer set search_path to '' as $$
  select public.manifest_ic_kim(public.manifest_ic_uye(p_jeton))
$$;
create function public.manifest_cikis(p_jeton text) returns void language sql security definer set search_path to '' as $$
  delete from public.manifest_oturum where ozet = sha256(convert_to(p_jeton, 'UTF8'))
$$;

create function public.manifest_sifre_yenile(p_ad text, p_kurtarma text, p_sifre text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare i text := 'kurtar:' || public.manifest_ic_adres(); u uuid; k text;
begin
  if public.manifest_ic_dolu(i, 10, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  if not public.manifest_ic_sifre_uygun(p_ad, p_sifre) then return '{"hata":"sifre_zayif"}'; end if;
  k := encode(extensions.gen_random_bytes(10), 'hex');
  update public.manifest_uye m set sifre = extensions.crypt(p_sifre, extensions.gen_salt('bf', 11)), kurtarma = encode(sha256(convert_to(k, 'UTF8')), 'hex')
    where m.ad_kucuk = lower(p_ad) and m.kurtarma = encode(sha256(convert_to(lower(trim(p_kurtarma)), 'UTF8')), 'hex') and not m.kapali returning m.id into u;
  if u is null then perform public.manifest_ic_say(i); return '{"hata":"kurtarma_yanlis"}'; end if;
  delete from public.manifest_oturum where uye = u;
  return public.manifest_ic_kim(u) || jsonb_build_object('jeton', public.manifest_ic_oturum(u), 'kurtarma', k);
end $$;

create function public.manifest_uye_sil(p_jeton text, p_sifre text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if public.manifest_ic_dolu('sil:' || u, 8, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  delete from public.manifest_uye m where m.id = u and m.sifre = extensions.crypt(left(coalesce(p_sifre, ''), 72), m.sifre);
  if not found then perform public.manifest_ic_say('sil:' || u); return '{"hata":"giris_yanlis"}'; end if;
  return '{"tamam":true}';
end $$;

-- Blog. Yazı onaylanınca görünür. Anonim yazıda ad hiçbir ziyaretçiye gönderilmez.
create function public.manifest_yazilar(p_jeton text default null) returns jsonb language sql stable security definer set search_path to '' as $$
  with b as (select public.manifest_ic_uye(p_jeton) u)
  select coalesce(jsonb_agg(jsonb_build_object('id', y.id, 'baslik', y.baslik, 'metin', y.metin, 'konu', y.konu, 'ad', case when y.anonim then null else m.ad end,
    'zaman', y.zaman, 'onay', y.onay, 'benim', y.uye is not distinct from b.u) order by y.zaman desc), '[]')
  from b, lateral (select * from public.manifest_yazi z where z.onay or z.uye = b.u order by z.zaman desc limit 200) y join public.manifest_uye m on m.id = y.uye
$$;
create function public.manifest_yazi_yaz(p_jeton text, p_baslik text, p_metin text, p_konu text, p_anonim boolean) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_anonim is null or coalesce(p_konu, '') not in ('Konser anısı','Şarkı ve klip','Üyeler','Diğer') or length(trim(coalesce(p_baslik,''))) not between 3 and 90 or length(trim(coalesce(p_metin,''))) not between 40 and 5000 then return '{"hata":"yazi_uygun_degil"}'; end if;
  -- Silip yeniden yazarak sınır aşılmasın diye sayaçtan bakılır
  if public.manifest_ic_dolu('yazi:' || u, 3, interval '1 day') then return '{"hata":"gunluk_sinir"}'; end if;
  perform public.manifest_ic_say('yazi:' || u);
  insert into public.manifest_yazi(uye, baslik, metin, konu, anonim) values (u, trim(p_baslik), trim(p_metin), p_konu, p_anonim);
  return '{"tamam":true}';
end $$;
create function public.manifest_yazi_sil(p_jeton text, p_id uuid) returns void language sql security definer set search_path to '' as $$
  delete from public.manifest_yazi where id = p_id and uye = public.manifest_ic_uye(p_jeton)
$$;

-- Ben de geliyorum: yalnız üyeler işaretler, herkes yalnız sayıyı görür. Yeni konser eklenince aşağıdaki tarih listesi de güncellenir.
create function public.manifest_gelenler(p_jeton text default null) returns jsonb language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('say', coalesce((select jsonb_object_agg(s.konser, s.n) from (select g.konser, count(*) n from public.manifest_gelen g group by g.konser) s), '{}'),
    'benim', coalesce((select jsonb_agg(g.konser) from public.manifest_gelen g where g.uye = public.manifest_ic_uye(p_jeton)), '[]'))
$$;
create function public.manifest_gel(p_jeton text, p_konser date, p_var boolean) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_konser is null or p_konser not in (date '2027-05-16', date '2027-05-17', date '2027-05-20', date '2027-05-23', date '2027-05-25', date '2027-05-26') then return '{"hata":"konser_yok"}'; end if;
  if p_var then insert into public.manifest_gelen values (u, p_konser) on conflict do nothing;
  else delete from public.manifest_gelen where uye = u and konser = p_konser; end if;
  return '{"tamam":true}';
end $$;

create function public.manifest_yonet_yazilar(p_sifre text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
  perform public.manifest_sifre_bak(p_sifre);
  return (select coalesce(jsonb_agg(jsonb_build_object('id', y.id, 'baslik', y.baslik, 'metin', y.metin, 'konu', y.konu, 'ad', m.ad, 'anonim', y.anonim, 'onay', y.onay, 'zaman', y.zaman) order by y.zaman desc), '[]')
    from (select * from public.manifest_yazi z order by z.onay, z.zaman desc limit 500) y join public.manifest_uye m on m.id = y.uye);
end $$;
create function public.manifest_yonet_yazi(p_sifre text, p_is text, p_id uuid) returns boolean language plpgsql security definer set search_path to '' as $$
declare v_uye uuid;
begin
  perform public.manifest_sifre_bak(p_sifre);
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

do $$ declare f record; begin
  for f in select p.oid::regprocedure x, p.proname n from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname like 'manifest%' loop
    if f.n like 'manifest\_ic\_%' then execute format('revoke all on function %s from public, anon, authenticated', f.x);
    elsif f.n in ('manifest_uye_ol','manifest_giris','manifest_ben','manifest_cikis','manifest_sifre_yenile','manifest_uye_sil','manifest_yazilar','manifest_yazi_yaz','manifest_yazi_sil','manifest_gelenler','manifest_gel','manifest_yonet_yazilar','manifest_yonet_yazi') then
      execute format('revoke all on function %s from public, authenticated', f.x); execute format('grant execute on function %s to anon', f.x);
    end if;
  end loop; end $$;
