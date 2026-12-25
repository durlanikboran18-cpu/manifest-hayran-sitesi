# manifest hayran sitesi

Kız grubu manifest için hazırlanmış, resmî olmayan hayran sitesi. Derleme adımı yok; `index.html` bir web sunucusunda doğrudan açılır.

- `index.html`: sayfalar, veriler (şarkılar, konserler, quiz soruları) ve kod
- `dil.js`: İngilizce, Almanca ve Fransızca çeviriler
- `kartfoto.js`, `photos/`: üye görselleri
- `depo.js`: oylar, duvar, puanlar ve öneriler için Supabase bağlantısı
- `veritabani/veritabani.sql`: Supabase tarafında bir kez çalıştırılacak tablo ve işlevler

## Sonradan eklenenler

- `acilis.js`, `acilis/`: yarış açılışı. 3B çizilmiş video ve üretilmiş ses, klipten parça içermez. `garaj.mp4` anasayfanın üstünde döner.
- Üye kartları direksiyon sahnesinde döner. `photos/neon/`: parlaması resme işlenmiş kart yüzleri; telefonda canlı filtre çalıştırmamak için.
- `yonetim.html`: duvar mesajlarını onaylama ve önerileri okuma. Şifresi Supabase'deki `manifest_ayar` tablosunda durur, bu depoya yazılmaz.
- `takvim/`: konserlerin takvim dosyaları. `index.html` içindeki `konser` listesi değişirse bunlar da değişmeli.
- `veritabani/002-onay-ve-oylamalar.sql`: onay, katılım, setlist ve düello için ikinci veritabanı adımı.
