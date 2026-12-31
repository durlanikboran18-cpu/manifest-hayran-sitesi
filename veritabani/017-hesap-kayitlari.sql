-- 17. sürüm: üyenin cihazlar arasında ortak kayıtları. Genel bir (üye, tür, veri) tablosudur: 'kartlar' günlük kart koleksiyonu; rozet, rekor ve benzerleri kendi tür adıyla aynı tabloyu kullanır.
-- Yalnız yeni tablo ve iki işlev ekler, eski kayıtlara dokunmaz; iki kez çalıştırılabilir. Kaydı yalnız sahibi okur ve yazar.
-- Birleştirme tarayıcıdadır (ör. koleksiyon.js). Burada yalnız sürüm denetlenir: iki cihaz aynı anda yazarsa ikincisi yeni kaydı geri alır, birleştirip yeniden dener.
begin;

create table if not exists public.manifest_uye_kayit (
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  tur text not null check (tur ~ '^[a-z][a-z0-9-]{1,23}$'),
  veri jsonb not null check (jsonb_typeof(veri) = 'object' and length(veri::text) <= 30000),
  surum int not null default 1,
  zaman timestamptz not null default now(),
  primary key (uye, tur)
);
alter table public.manifest_uye_kayit enable row level security;
revoke all on public.manifest_uye_kayit from public, anon, authenticated;

create or replace function public.manifest_uye_kayit_oku(p_jeton text, p_tur text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  return coalesce((select jsonb_build_object('surum', k.surum, 'veri', k.veri) from public.manifest_uye_kayit k where k.uye = u and k.tur = p_tur), '{"surum":0,"veri":null}');
end $$;

-- p_surum: cihazın son okuduğu sürüm, hiç kayıt yoksa 0. Tutmazsa hiçbir şey yazılmaz, güncel kayıt döner
create or replace function public.manifest_uye_kayit_yaz(p_jeton text, p_tur text, p_surum int, p_veri jsonb) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); s int;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_surum is null or p_veri is null or jsonb_typeof(p_veri) <> 'object' or length(p_veri::text) > 30000 or p_tur is null or p_tur !~ '^[a-z][a-z0-9-]{1,23}$' then return '{"hata":"kayit_uygun_degil"}'; end if;
  if public.manifest_ic_dolu('uyekayit:' || u, 300, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  perform public.manifest_ic_say('uyekayit:' || u);
  if p_surum = 0 then
    -- Bir üyede en çok 12 tür
    if (select count(*) from public.manifest_uye_kayit k where k.uye = u and k.tur <> p_tur) >= 12 then return '{"hata":"kayit_uygun_degil"}'; end if;
    insert into public.manifest_uye_kayit as k (uye, tur, veri) values (u, p_tur, p_veri) on conflict (uye, tur) do nothing returning k.surum into s;
  else
    update public.manifest_uye_kayit k set veri = p_veri, surum = k.surum + 1, zaman = now() where k.uye = u and k.tur = p_tur and k.surum = p_surum returning k.surum into s;
  end if;
  if s is null then
    return jsonb_build_object('cakisma', true) || coalesce((select jsonb_build_object('surum', k.surum, 'veri', k.veri) from public.manifest_uye_kayit k where k.uye = u and k.tur = p_tur), '{"surum":0,"veri":null}');
  end if;
  return jsonb_build_object('surum', s);
end $$;

revoke all on function public.manifest_uye_kayit_oku(text, text), public.manifest_uye_kayit_yaz(text, text, int, jsonb) from public, anon, authenticated;
grant execute on function public.manifest_uye_kayit_oku(text, text), public.manifest_uye_kayit_yaz(text, text, int, jsonb) to anon;

commit;
select 'Kayıtlar hesaba bağlanabilir' as sonuc;
