-- 7. sürüm: konser defteri. Yalnız yeni tablo ve üç işlev ekler, eski kayıtlara dokunmaz; iki kez çalıştırılabilir.
-- Notu yalnız sahibi alır. Herkese giden bilgi konser başına kişi sayısı, en az üç puan varsa ortalamadır.
begin;

create table if not exists public.manifest_ani (
  uye uuid not null references public.manifest_uye(id) on delete cascade,
  konser date not null,
  puan smallint check (puan between 1 and 5),
  nota text not null default '' check (length(nota) <= 500),
  zaman timestamptz not null default now(),
  primary key (uye, konser)
);
create index if not exists manifest_ani_konser on public.manifest_ani(konser);
alter table public.manifest_ani enable row level security;
revoke all on public.manifest_ani from public, anon, authenticated;

create or replace function public.manifest_anilar(p_jeton text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  return jsonb_build_object(
    'benim', coalesce((select jsonb_agg(jsonb_build_object('konser', a.konser, 'puan', a.puan, 'nota', a.nota)) from public.manifest_ani a where a.uye = u), '[]'),
    'say', coalesce((select jsonb_object_agg(s.konser, jsonb_build_object('n', s.n, 'ort', s.ort)) from (
      select a.konser, count(*) n, case when count(a.puan) >= 3 then round(avg(a.puan), 1) end ort from public.manifest_ani a group by a.konser) s), '{}'));
end $$;

-- Konser listesi site.js içindedir; burada yalnız ilk konserden bugüne kadar olan tarihler ve hesap başına 100 kayıt kabul edilir.
create or replace function public.manifest_ani_yaz(p_jeton text, p_konser date, p_puan int, p_nota text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); n text := trim(coalesce(p_nota, ''));
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  if p_konser is null or p_konser < date '2025-02-16' or p_konser > (now() at time zone 'Europe/Istanbul')::date or length(n) > 500 or p_puan not between 1 and 5 then return '{"hata":"ani_uygun_degil"}'; end if;
  if public.manifest_ic_dolu('ani:' || u, 200, interval '1 hour') then return '{"hata":"cok_deneme"}'; end if;
  if not exists (select 1 from public.manifest_ani a where a.uye = u and a.konser = p_konser) and (select count(*) from public.manifest_ani a where a.uye = u) >= 100 then return '{"hata":"ani_uygun_degil"}'; end if;
  perform public.manifest_ic_say('ani:' || u);
  insert into public.manifest_ani(uye, konser, puan, nota) values (u, p_konser, p_puan, n)
    on conflict (uye, konser) do update set puan = excluded.puan, nota = excluded.nota, zaman = now();
  return '{"tamam":true}';
end $$;

create or replace function public.manifest_ani_sil(p_jeton text, p_konser date) returns jsonb language plpgsql security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton);
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  delete from public.manifest_ani where uye = u and konser = p_konser;
  return '{"tamam":true}';
end $$;

revoke all on function public.manifest_anilar(text), public.manifest_ani_yaz(text, date, int, text), public.manifest_ani_sil(text, date) from public, anon, authenticated;
grant execute on function public.manifest_anilar(text), public.manifest_ani_yaz(text, date, int, text), public.manifest_ani_sil(text, date) to anon;

commit;
