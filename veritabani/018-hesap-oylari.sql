-- 18. sürüm: üyenin oyları, setlist tahmini, düellosu, duvar mesajı, önerileri ve puan tablosu kaydı hesabına bağlanır.
-- Her üyenin gizli bir oy anahtarı olur; giriş yapınca site, tarayıcının anahtarı yerine bunu kullanır. Oy işlevleri değişmez.
-- Hayran haritası, canlı quiz ve klip gecesi eski tarayıcı anahtarıyla sürer: haritadaki şehir hesapla eşleştirilemez.
-- Kayıtlı oyları silmez, yalnız giriş yapan üyenin o tarayıcıdaki kayıtlarını hesabına taşır; iki kez çalıştırılabilir.
begin;

alter table public.manifest_uye add column if not exists oy_anahtari text not null default encode(extensions.gen_random_bytes(32), 'hex');

-- Giriş yapan üyenin oy anahtarını verir. p_anahtar tarayıcının anahtarıdır: üye olmadan verilen oylar hesaba geçer, iki yerde de kayıt varsa birleşir.
create or replace function public.manifest_oy_bagla(p_jeton text, p_anahtar text) returns jsonb language plpgsql volatile security definer set search_path to '' as $$
declare u uuid := public.manifest_ic_uye(p_jeton); a text; y text; e text := public.manifest_kisi(p_anahtar); r record; h record;
begin
  if u is null then return '{"hata":"giris_gerek"}'; end if;
  -- Aynı hesabın iki cihazı aynı anda bağlanırsa sıraya girer
  select m.oy_anahtari into a from public.manifest_uye m where m.id = u for update;
  y := public.manifest_kisi(a);
  if y = e then return jsonb_build_object('anahtar', a); end if;
  for r in select * from public.manifest_kayit k where k.kisi = e and k.tur <> 'katilim' for update loop
    select * into h from public.manifest_kayit k where k.tur = r.tur and k.kisi = y;
    if not found then
      update public.manifest_kayit k set kisi = y where k.tur = r.tur and k.kisi = e;
      continue;
    end if;
    if r.tur = 'puanlar' then
      update public.manifest_kayit k set veri = h.veri || coalesce((select jsonb_object_agg(x, greatest(coalesce((h.veri->>x)::int, 0), (r.veri->>x)::int))
        from unnest(array['sarki','uye','genel']) x where r.veri ? x), '{}') where k.tur = r.tur and k.kisi = y;
    elsif r.tur = 'duello' then
      -- Hesapta oy olan haftada hesaptaki kalır, öbür haftalar eklenir
      update public.manifest_kayit k set veri = jsonb_build_object('secim', (h.veri->'secim') || coalesce((select jsonb_agg(x) from jsonb_array_elements_text(r.veri->'secim') x
        where not exists (select 1 from jsonb_array_elements_text(h.veri->'secim') z where split_part(z, ':', 1) = split_part(x, ':', 1))), '[]')) where k.tur = r.tur and k.kisi = y;
    elsif r.tur = 'oneriler' then
      -- Yirmi sınırına sığmıyorsa eski kayıt yerinde kalır, hiçbir öneri kaybolmaz
      if jsonb_array_length(h.veri->'liste') + jsonb_array_length(r.veri->'liste') > 20 then continue; end if;
      update public.manifest_kayit k set veri = jsonb_build_object('liste', (h.veri->'liste') || (r.veri->'liste')) where k.tur = r.tur and k.kisi = y;
    elsif r.zaman > h.zaman then
      -- Kişi başı tek olan oy, setlist ve duvar mesajında yeni olan kalır, onayı da onunla gelir
      update public.manifest_kayit k set veri = r.veri, zaman = r.zaman, onay = r.onay where k.tur = r.tur and k.kisi = y;
    end if;
    delete from public.manifest_kayit k where k.tur = r.tur and k.kisi = e;
  end loop;
  for r in select * from public.manifest_hafta_oy o where o.kisi = e for update loop
    insert into public.manifest_hafta_oy as o (hafta, kisi, sarki, zaman) values (r.hafta, y, r.sarki, r.zaman)
      on conflict (hafta, kisi) do update set sarki = excluded.sarki, zaman = excluded.zaman where excluded.zaman > o.zaman;
    delete from public.manifest_hafta_oy o where o.hafta = r.hafta and o.kisi = e;
  end loop;
  return jsonb_build_object('anahtar', a);
end $$;
revoke all on function public.manifest_oy_bagla(text, text) from public, anon, authenticated;
grant execute on function public.manifest_oy_bagla(text, text) to anon;

-- Hesap silinince ona bağlı oylar ve yazılar da silinir
create or replace function public.manifest_ic_uye_oy_sil() returns trigger language plpgsql set search_path to '' as $$
begin
  delete from public.manifest_kayit where kisi = public.manifest_kisi(old.oy_anahtari);
  delete from public.manifest_hafta_oy where kisi = public.manifest_kisi(old.oy_anahtari);
  return old;
end $$;
revoke all on function public.manifest_ic_uye_oy_sil() from public, anon, authenticated;
create or replace trigger manifest_uye_oy_sil before delete on public.manifest_uye for each row execute function public.manifest_ic_uye_oy_sil();

commit;
select 'Oylar hesaba bağlanabilir' as sonuc;
