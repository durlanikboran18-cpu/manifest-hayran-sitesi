-- 6. sürüm: hayran haritası. Var olan kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Kişi başına tek satır ve yalnız şehir tutulur: ad, saat, konum ya da bağlantı adresi yazılmaz.
begin;

create table if not exists public.manifest_sehir (
  -- Tarayıcı anahtarının özeti. Oy ve duvar kayıtlarındaki özetten bilerek farklıdır: iki tablo yan yana konup kimin nerede yaşadığı çıkarılamaz
  kisi text primary key check (kisi ~ '^[0-9a-f]{64}$'),
  sehir text not null check (length(sehir) <= 40)
);
alter table public.manifest_sehir enable row level security;
revoke all on public.manifest_sehir from public, anon, authenticated;

create or replace function public.manifest_ic_harita_kisi(p_anahtar text) returns text language plpgsql immutable set search_path to '' as $$
begin
  if p_anahtar is null or p_anahtar !~ '^[0-9a-f]{64}$' then raise exception 'gecersiz anahtar'; end if;
  return encode(sha256(convert_to('harita:' || p_anahtar, 'UTF8')), 'hex');
end $$;

-- Şehir başına sayı. 5 kişiden az olan şehirde sayı yerine 0 döner: ışık yanar ama kaç kişi olduğu söylenmez.
-- Toplam da beşin katına yuvarlanır, yoksa aradaki farktan küçük şehirler hesaplanabilirdi
create or replace function public.manifest_harita(p_anahtar text) returns jsonb language sql stable security definer set search_path to '' as $$
  with s as (select m.sehir, count(*) n from public.manifest_sehir m group by m.sehir)
  select jsonb_build_object(
    'toplam', coalesce((select (sum(s.n)::bigint / 5) * 5 from s), 0),
    'sehir', coalesce((select jsonb_object_agg(s.sehir, case when s.n < 5 then 0 else s.n end) from s), '{}'),
    'benim', (select m.sehir from public.manifest_sehir m where m.kisi = public.manifest_ic_harita_kisi(p_anahtar)))
$$;

-- Şehir seçme ve değiştirme; boş şehir kaydı siler
create or replace function public.manifest_harita_sec(p_anahtar text, p_sehir text) returns void language plpgsql security definer set search_path to '' as $$
declare k text := public.manifest_ic_harita_kisi(p_anahtar); a text := 'harita:' || public.manifest_ic_adres();
begin
  if p_sehir is null then delete from public.manifest_sehir where kisi = k; return; end if;
  if p_sehir <> all (array['tr-adana','tr-adiyaman','tr-afyonkarahisar','tr-agri','tr-aksaray','tr-amasya','tr-ankara','tr-antalya','tr-ardahan','tr-artvin','tr-aydin','tr-balikesir','tr-bartin','tr-batman','tr-bayburt','tr-bilecik','tr-bingol','tr-bitlis','tr-bolu','tr-burdur','tr-bursa','tr-canakkale','tr-cankiri','tr-corum','tr-denizli','tr-diyarbakir','tr-duzce','tr-edirne','tr-elazig','tr-erzincan','tr-erzurum','tr-eskisehir','tr-gaziantep','tr-giresun','tr-gumushane','tr-hakkari','tr-hatay','tr-igdir','tr-isparta','tr-istanbul','tr-izmir','tr-kahramanmaras','tr-karabuk','tr-karaman','tr-kars','tr-kastamonu','tr-kayseri','tr-kilis','tr-kirikkale','tr-kirklareli','tr-kirsehir','tr-kocaeli','tr-konya','tr-kutahya','tr-malatya','tr-manisa','tr-mardin','tr-mersin','tr-mugla','tr-mus','tr-nevsehir','tr-nigde','tr-ordu','tr-osmaniye','tr-rize','tr-sakarya','tr-samsun','tr-sanliurfa','tr-siirt','tr-sinop','tr-sivas','tr-sirnak','tr-tekirdag','tr-tokat','tr-trabzon','tr-tunceli','tr-usak','tr-van','tr-yalova','tr-yozgat','tr-zonguldak','de-aachen','de-augsburg','de-berlin','de-bielefeld','de-bochum','de-bonn','de-braunschweig','de-bremen','de-dortmund','de-dresden','de-duisburg','de-dusseldorf','de-essen','de-frankfurt','de-freiburg','de-gelsenkirchen','de-hamburg','de-hannover','de-heilbronn','de-karlsruhe','de-kassel','de-kiel','de-koln','de-krefeld','de-leipzig','de-mainz','de-mannheim','de-munih','de-munster','de-nurnberg','de-oberhausen','de-saarbrucken','de-stuttgart','de-ulm','de-wiesbaden','de-wuppertal','be-anvers','be-bruksel','be-brugge','be-charleroi','be-gent','be-hasselt','be-genk','be-leuven','be-liege','be-mechelen','be-mons','be-namur','nl-amsterdam','nl-arnhem','nl-deventer','nl-eindhoven','nl-enschede','nl-lahey','nl-rotterdam','nl-tilburg','nl-utrecht','at-graz','at-innsbruck','at-linz','at-salzburg','at-viyana','ch-basel','ch-bern','ch-cenevre','ch-lozan','ch-zurih','fr-bordeaux','fr-lille','fr-lyon','fr-marsilya','fr-metz','fr-mulhouse','fr-nantes','fr-nice','fr-paris','fr-strazburg','fr-toulouse','gb-birmingham','gb-bristol','gb-edinburgh','gb-glasgow','gb-leeds','gb-liverpool','gb-londra','gb-manchester','ie-dublin','lu-luksemburg','dk-aarhus','dk-kopenhag','se-goteborg','se-malmo','se-stockholm','no-bergen','no-oslo','fi-helsinki','it-milano','it-napoli','it-roma','it-torino','es-barselona','es-madrid','es-valensiya','pt-lizbon','pt-porto','pl-krakow','pl-varsova','cz-prag','sk-bratislava','hu-budapeste','si-ljubljana','hr-zagreb','ba-saraybosna','rs-belgrad','rs-novi-pazar','me-podgorica','xk-pristine','xk-prizren','al-tiran','mk-uskup','gr-atina','gr-gumulcine','gr-selanik','bg-filibe','bg-kircaali','bg-sofya','bg-varna','ro-bukres','ro-kostence','md-kisinev','ua-kiev','ua-odessa','ru-moskova','cy-gazimagusa','cy-girne','cy-lefkosa','cy-limasol','ge-batum','ge-tiflis','az-baku','az-gence','az-nahcivan','diger']) then raise exception 'gecersiz sehir'; end if;
  if public.manifest_ic_dolu(a, 60, interval '1 hour') then raise exception 'cok fazla istek'; end if;
  perform public.manifest_ic_say(a);
  insert into public.manifest_sehir as m (kisi, sehir) values (k, p_sehir) on conflict (kisi) do update set sehir = excluded.sehir;
end $$;

revoke all on function public.manifest_ic_harita_kisi(text), public.manifest_harita(text), public.manifest_harita_sec(text, text) from public, anon, authenticated;
grant execute on function public.manifest_harita(text), public.manifest_harita_sec(text, text) to anon;

commit;
select 'Hayran haritası hazır' as sonuc;
