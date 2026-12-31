# manifest hayran sitesi

Kız grubu manifest için hazırlanmış, resmî olmayan hayran sitesi. Derleme adımı yok; `index.html` bir web sunucusunda doğrudan açılır.

- `index.html`: sayfaların iskeleti; `site.js`: veriler (şarkılar, konserler, quiz soruları) ve kod; `ek.css`: yeni arayüzün stilleri
- `dil.js`, `dil2.js`: İngilizce, Almanca ve Fransızca çeviriler
- `photos/`: üye görselleri. Sayfa ve paylaşım kartı aynı dosyaları kullanır; görseller koda gömülmez, gerektiğinde yüklenir
- `depo.js`: oylar, duvar, puanlar ve öneriler için Supabase bağlantısı
- `veritabani/001-temel.sql`: Supabase tarafında bir kez çalıştırılacak tablo ve işlevler

## Sonradan eklenenler

- `acilis.js`, `acilis/`: yarış açılışı. 3B çizilmiş video ve üretilmiş ses, klipten parça içermez. `garaj.mp4` anasayfanın üstünde döner.
- `acilis/` içindeki sürümler: `-av1` (Chrome, Firefox, yeni iPhone), `-hevc` (AV1 açamayan iPhone ve Mac), eki olmayan garaj ve `-hafif` dosyaları H.264 (herkes). `-hafif` olanlar 720p; yavaş bağlantı ve küçük ekran için. Seçim `acilis.js` içindeki `secenek`'te. Yeni video koyarken bütün sürümleri birlikte değiştir.
- Üye kartları direksiyon sahnesinde döner. `photos/neon/`: parlaması resme işlenmiş kart yüzleri; telefonda canlı filtre çalıştırmamak için.
- `yonetim.html`: duvar mesajlarını onaylama ve önerileri okuma. Şifresi Supabase'deki `manifest_ayar` tablosunda durur, bu depoya yazılmaz.
- `takvim/`: konserlerin takvim dosyaları. `site.js` içindeki `konser` listesi değişirse bunlar da değişmeli. Listede `konuk` alanı olan satır turne konseri değildir: turne haritasına, kasete ve durak sayısına girmez, "Ben de geliyorum" ve şehir rehberi göstermez.
- `veritabani/002-onay-ve-oylamalar.sql`: onay, katılım, setlist ve düello için ikinci veritabanı adımı.

## Neon tünel sürümü (25 Aralık 2026)

- `tunel.js`: ana sayfanın açılışındaki, kaydırdıkça ilerleyen yol (WebGL2, kütüphanesiz). Kare süresi uzarsa çözünürlüğü düşürür (`akici.js`); WebGL2 yoksa ya da hareket azaltma açıksa düz liste gösterir.
- `icerik.js`: tünel durakları, biyografiler, Big5 günlüğü, galeri albümleri ve şarkı bölümlerini kimin söylediği. Dağılım hayran etiketlerinden derlendi.
- `sarki-tunel.js`, `sarki-kapak.js`, `sarki-tunel.css`: şarkılar sayfası. Kapaklar tünelde gelir, seçilenin plağı çıkıp döner; aynı şarkılar liste olarak da açılır. Şarkılar ve bağlantılar `site.js` içindeki `tekli`, `album` ve `remiks` listelerinden okunur, kapakların çizimi ve renkleri `sarki-kapak.js` içinde. Gerçek kapaklar siteye kopyalanmaz, `kapak` alanındaki resmî YouTube kaydından gösterilir. `sarki-tunel.js` başındaki `GERCEK` false yapılırsa hepsi çizimlere döner. Yan tutulan telefonda `kisaEkran` düzeni çalışır: yazı solda, kapak sağda.
- `haftanin.js`, `haftanin.css`, `veritabani/005-haftanin-sarkisi.sql`: haftanın şarkısı oylaması (`#haftanin`) ve çevirileri. Hafta pazartesi 00.00'da (Türkiye) değişir. Kazanan, `sarki-tunel.js` içinde girişteki ilk yere konur; kazanan yoksa orada oylamaya çağıran kapak durur. Düellodan ayrıdır.
- `koleksiyon.js`, `koleksiyon-kart.js`, `koleksiyon.css`: günlük kart koleksiyonu (#koleksiyon) ve ana sayfadaki şeridi. Üye değilken kayıt tarayıcıda (`kartlarim`); giriş yapınca hesaba geçer ve cihazlar arasında birleşir (`depo.js` içinde `kartlarHesapta`, tablo `veritabani/017-hesap-kayitlari.sql`). 24 kartın çizimi kod içinde, fotoğraf yok; çıkma oranları `koleksiyon.js` içinde `YENI` ve `PARLAK`.
- `soz.js`: "Kim söylüyor?" oyunu. Nakaratlar (N) sorulmaz.
- Yenilemede süren oyunlar: `site.js` içindeki `oturum('yarim-…')` kayıtları (quiz, 60 saniye, kart eşleştirme, duvar ve öneri yazıları). Sekme kapanınca silinir. Yeni oyun ya da form eklenince aynı yolla saklanmalı.
- `erken.js`: yenilenen ya da bölüm adresiyle açılan sayfa, kod inerken ana sayfayı göstermeden kendisi görünür. `depo.js` ondan önce yüklenir (gizli sayfalar listesi). Yenilemede kalınan yer `site.js` içindeki `yerineDon` ile gelir.
- Geri düğmesi (`.back`): `site.js` içindeki `geriYaz` ve `geriGit`. Gelinen sayfaya döner, yazısını kendisi seçer; bağlantı elle ana sayfaya çevrilmemeli. Üyeler ve hukuk metinleri kendi aralarında gezilince çıkış yeri değişmez (`GERIGRUP`).
- `uyelik.js`: giriş, blog ve girişli konser işaretleme. `depo.js` içindeki `uyelikAcik` true olana kadar görünmez. Önce `veritabani/003-uyelik-blog.sql` çalıştırılmalı. Yarım kalan üyelik ve blog formu form yeniden çizilince ve sayfa yenilenince geri gelir (`YARIM`, sessionStorage). Şifre ve kurtarma alanı (`GIZLI`) kayda yazılmaz.
- Sayfada satır içi betik yok; `index.html` başındaki içerik güvenlik kuralı yalnız sitenin kendi betiklerine izin verir.
- `demo-bilet.html`, `demo-bilet.js`, `demo-bilet-veri.js`, `jsqr.js`: bilet okutmalı mesajlaşmanın demosu. Menüde yer almaz, ağ isteği yapmaz. `jsqr.js` dışarıdan alındı (Apache-2.0).

## Hangi manifest kızısın? (31 Aralık 2026)

- `kisilik.js`, `kisilik.css`: `#test` sayfasının 30 sorusu, karakter yazıları ve dört dildeki çevirileri. Her şık bir üyeye yazılır, başındaki kod (`e+d-` gibi) dört ölçüyü besler; sonuç `KISILIK.hesap` içinde çıkar. Çizim `site.js` içindeki `testSonuc`.
- Soru eklerken altı şık üye sırasıyla yazılmalı. Ziyaretçi 10, 18 ya da 30 soru seçer (`site.js` içindeki `TSTBOY`), sorular havuzdan karışık gelir. Yarım kalan test `sessionStorage` içinde (`test-cevap`) durur. "Neden" yazılarına yalnız röportajda ya da Big5'te geçen bilgi konur; aile ve sağlık konuları yazılmaz.

## Işık çubuğu (26 Aralık 2026)

- `isik.html`, `isik.js`, `isik.css`: konserde telefonu üyenin renginde ışığa çeviren ayrı sayfa. `isik.html#sueda` gibi bir adres o üyeyi seçili açar.
- `isik-sw.js`: sayfayı internetsiz açar. Yalnız `isik.html`'i yönetir. İçindeki listede geçen dosyalardan biri değişince `SURUM` artırılmalı.
- `isik-dil.js`: çeviriler. `isik-tanit.css`: anasayfadaki tanıtım bölümü.
- Şarkı listesi ve tempolar `isik.js` içindeki `SARKI`'da. Yeni şarkı çıkınca oraya da eklenmeli.
- Parlama saniyede en çok iki kez olur (`ARALIK`). Işığa duyarlı epilepsi yüzünden bu sınır yükseltilmemeli.

## Konser defteri

- `anilar.js`, `anilar.css`: konser defteri ve yıl kartı, çevirileriyle birlikte. Tablosu `veritabani/007-konser-defteri.sql`. `depo.js` içinde `defterAcik:false` yapmak gizler.

## Hayran haritası (26 Aralık 2026)

- `harita.js`, `harita.css`: `#harita` sayfası ve ana sayfadaki küçük harita, çevirileri de içinde. Ziyaretçi yalnız şehrini seçer; konum izni istenmez.
- `harita-veri.js`: kıyılar, sınırlar (Natural Earth, kamu malı), 223 ana şehir ve ülke listesi. Betikle üretilir, elle değiştirilmez.
- `sehir/xx.json`: ülkenin kalan bütün şehirleri (GeoNames, CC BY 4.0), ülke seçilince iner. Avrupa ve çevresinde nüfusu 5000, başka yerde 20000 üstü. Türkiye'de 81 il. `sehir/dunya.json`: dünya haritası.
- `veritabani/015-harita-sehirler.sql`: her ülkenin şehrini kabul eder, yalnız kimliğin biçimini denetler.
- `veritabani/006-harita.sql`: şehir tablosu. Beş kişiden az olan şehirde sayı dönmez, şehir oy ve duvar kayıtlarıyla eşleştirilemez.

## Efektler (26 Aralık 2026)

- `efekt.js`, `efekt.css`: vites geçişi, üye rengi, kutlama, far ışığı, neon başlıklar, eğilen kartlar ve konser gecesi. Çevirileri `efekt.js` içinde.
- `efekt.js` sayfanın başında yüklenir, seçilen üye rengi böylece ilk karede görünür. Renkler `efekt.css` başındaki `data-uye` satırlarında; yeni stillerde pembe yazmak yerine `--neon`, `--vurgu`, `--hot` (yazısı `--hot-y`) ve `--parlak` kullanılmalı.
- Konser günü site kendiliğinden konser gecesine geçer; tarih ve saat `site.js` içindeki `konser` listesinden, Orta Avrupa saatiyle okunur. Önizleme: adresin sonuna `?konser` eklenir.
- Menüdeki "Efektler" düğmesi ve cihazın hareketi azaltma ayarı hepsini durdurur. Yanıp sönme saniyede ikiyi geçmemeli.

## Alt menü ve uygulama gibi açılma (26 Aralık 2026)

- `alt-menu.js`, `alt-menu.css`: 760 pikselden dar ekranda altta duran neon menü, çevirileri de içinde. Yeni bir sayfa hangi düğmeyi yakacaksa `alt-menu.js` içindeki `GRUP` listesine eklenir; listede olmayan sayfalar Menü düğmesini yakar.
- `--alt`: menünün kapladığı yükseklik (geniş ekranda 0). Ekranın altına sabitlenen ya da `100svh` boyunda olan her yeni parça bunu hesaba katmalı.
- `site-sw.js`: siteyi internetsiz de açar. İnternet varken hep yeni dosya gelir, dosya eklenince burada değişiklik gerekmez. `isik.html` kendi `isik-sw.js` dosyasını kullanır.
- `simge/neon.svg`: uygulama simgesinin kaynağı; `simge/neon-*.png` bundan üretildi.
- Ana ekrandan açılınca yarış açılışı yalnız ilk sefer oynar (`acilis.js`).

## Atari salonu (26 Aralık 2026)

- `atari.js`, `atari.css`: ana sayfadaki Oyunlar bölümü. Her oyun bir makine; ekranlardaki piksel gösterileri, jeton, "Rastgele oyun" ve çeviriler `atari.js` içinde.
- Yeni oyun eklerken `index.html`'deki `.at-salon` listesine bir satır, `atari.js` içindeki `EKRAN`'a aynı `data-o` adıyla bir çizim eklenmeli. Sütun sayıları (6, 4, 2) 12 makineye göre; sayı değişirse son sıra eksik kalır. Görünen makine 13 olunca "Rastgele oyun" kendiliğinden kalkar.
- Işıklı satırdaki rekorlar `site.js` içindeki `skorlar` işlevinden gelir, tarayıcıdaki kayıtlardan okunur.
- Ekranlar yalnız görünürken, saniyede 8 kare çizilir.

## Biletler ve turne yolu (26 Aralık 2026)

- `turne.js`, `turne.css`: `#biletler` sayfasındaki koparılan hatıra biletleri, arkalarındaki salon ve geri sayım, kaydırdıkça ilerleyen araba ve gece haritası. Çevirileri de içinde.
- Konserler `site.js` içindeki `konser` listesinden, harita `harita-veri.js` içinden okunur. Yeni şehirde isteğe bağlı olarak `SILUET` (biletteki çizim) ve `ARA` (yolun ara noktaları) eklenir; yoksa genel çizim ve düz kavis kullanılır. Şehir `harita-veri.js` içinde de bulunmalı.
- Biletlere barkod, karekod ya da koltuk numarası eklenmemeli; üstlerindeki "girişte geçmez" yazısı kalmalı.
- Geri sayım Orta Avrupa saatiyledir. Harita yalnız kaydırırken çizilir, dururken iş yapmaz.

## Hikâye kaseti (26 Aralık 2026)

- `kaset.js`, `kaset.css`: ana sayfada tünelin altındaki kaset (`#yolculuk`), çevirileri de içinde. Grubun yolculuğu dokuz dönem; ilk dördü A yüzünde, kalanı B yüzünde. Eski "Şarkı şarkı yolculuk" kartlarının yerine geçti.
- Yeni dönem ya da kayıt `kaset.js` içindeki `DONEM` listesine eklenir. `iz` satırındaki ad `site.js` şarkı listelerinde aynen geçiyorsa o şarkıya bağlanır. Turne bittiğinde "Boş bant" dönemi yeniden yazılmalı; şehirleri `site.js` içindeki `konser` listesinden gelir.

## Karanlık oda (26 Aralık 2026)

- `karanlik.js`, `karanlik.css`: galeri. Fotoğraflar ipte asılı durur, ilk dokunuşta yavaşça belirir, sonrakinde açılır. Çevirileri `karanlik.js` içinde, belirenler yalnız tarayıcıda (`karanlik`) saklanır.
- Fotoğraf eklemek: dosyayı en çok 1600 piksel WebP yapıp konum bilgisini silerek `photos/galeri/` klasörüne koy (`cwebp -q 80 -metadata none`). Konser fotoğrafı ise `icerik.js` içindeki albüme `foto:[{yol:'photos/galeri/ad.webp',yazi:'Alt yazı'}]` ekle; ilk fotoğraf albümün ipteki kapağı olur. Ayrı albüm için `site.js` içindeki `galeri` listesine satır ekle. Dikey fotoğrafa `dik:1`, kırpılınca üstü görünsün diye `konum:0` yaz. Alt yazıların çevirisi `dil3.js` içine eklenir.
- Lambanın rengi kırmızıdır, üye rengi seçilince o renge, bütün fotoğraflar belirince sıcak beyaza döner (`--lamba`).

## Üye sayfalarının neon dünyaları (26 Aralık 2026)

- `dunya.js`, `dunya.css`: her üyenin mekânı (`MEKAN`: ses dalgaları, hilalli şehir, buz pisti, kırmızı sahne, yağmurlu sokak, dans pisti), yanan ad tabelası ve kaydırdıkça akan hikâye. Metinler `icerik.js` içindeki `bio` listesinden gelir.
- `TABELA`: her üye için dört neon çizim, `bio` bölümleriyle aynı sırada. Bir bölümün metni değişirse çizimi hâlâ uyuyor mu diye bakılmalı; bölüm eklenirse çizim de eklenmeli.
- Katmanlar tuvale bir kez çizilir, sonra yalnız transform ve opacity değişir. Sayfadan çıkınca tuvaller boşaltılır.

## Güvenlik güncellemesi (26 Aralık 2026)

- Veritabanı dosyaları numara sırasıyla, 001'den başlayarak çalıştırılır. Her numara bir kez kullanılır; yeni dosya son numaradan devam eder.
- `veritabani/008-guvenlik.sql`: yönetim şifresine deneme sınırı, IPv6 bağlantılarında ağ başına sınır, öneri saatinin denetimi. Yeni yönetim işlevi eklenirse şifreyi `manifest_ic_yonetici` ile denetlemeli.
- `yonetim.js` şifreyi karşılaştırmaz ve saklamaz: yazılan şifre yalnız sayfa açıkken bellekte durur, her istekte veritabanına gider, kararı `manifest_ic_yonetici` verir.
- `veritabani/009-oy-siniri.sql`: bir bağlantıdan her oylamada saatte en çok 10, günde en çok 30 yeni kişi oy verebilir. Sayılar `manifest_ic_yeni_siniri` işlevinde.

## Zayıf telefonlarda akıcılık (26 Aralık 2026)

- `akici.js`, `akici.css`: `efekt.js`'ten önce yüklenir. Donanımı zayıf olan ya da kaydırırken kare düşüren cihazda `<html>` `hafif` sınıfını alır; tuvaller daha az pikselle çizilir, uzaktaki kar ve yağmur gibi ikinci katmanlar kalkar. Güçlü cihazda görünüm değişmez. Denemek için adresin sonuna `?hafif` eklenir.
- Sonsuz dönen CSS animasyonları ekran dışında kendiliğinden durur (`uyku` sınıfı kapsayıcıya konur). Yeni animasyonda bir şey yapmak gerekmez.
- Yeni tuvalde piksel oranı için `AKICI.oran(güçlü, zayıf)`, sürekli çizilen WebGL için `AKICI.kalite()` kullanılmalı. Uzun süren çizim sayfa açılırken değil, `AKICI.bosta()` ile parça parça yapılmalı.

## Şimdilik gizli bölümler (28 Aralık 2026)

- `depo.js` içindeki `gizli` listesi: listedeki sayfa menüden, aramadan, ana sayfadan ve oyunlardan kalkar, adresi de ana sayfayı açar. Şu an `galeri` ve `kimsoyluyor` gizli. Yeniden açmak için adı listeden silmek yeter.
- Galeriye fotoğraf eklemek yukarıdaki "Karanlık oda" bölümünde anlatılıyor. "Kim söylüyor?" bölümlerinin söyleyenleri `icerik.js` içindeki `parca` listesinde `b` alanındadır.

## Arka plan temaları (29 Aralık 2026)

- `tema.js`, `tema.css`: arka plan temaları. Site siyah açılır; ziyaretçi menüdeki "Arka plan" bölümünden gün batımı, konser ya da gündüzü seçer (`efekt.js` içindeki `ARKA`). Seçim yalnız tarayıcıda (`arka-plan`) saklanır. `?tema=gunbatimi`, `?tema=konser`, `?tema=gunduz` bağlantıları o temayı kaydetmeden gösterir. Tuvalini kendi boyayan parça `temadegisti` olayını dinlemeli.
- Yeni tema: `tema.js` içindeki `TEMALAR` listesine bir satır, `tema.css` içine `:root[data-tema=ad]` renkleri. Gökyüzü ekrana sabit tek katmandır; bölümlerin zemini saydamdır.
- Yeni stilde zemin rengini elle yazmak yerine `--yuzey`, `--koyu`, `--soft`, `--pink` kullan; tuvalde `TEMA.zemin`. Yoksa o parça öbür temalarda siyah kalır.
- `photos/tema/`: karşılama manzaraları (betikle çizildi, fotoğraf değil).

## Klip gecesi (29 Aralık 2026)

- `klip.js`, `klip.css`, `veritabani/012-klip-gecesi.sql`: `#klip` sayfası, ana sayfadaki davet (yalnız iki hafta içinde gece varsa görünür) ve çevirileri. Geceler `yonetim.html` içindeki "Klip geceleri" bölümünden eklenir; klip çıkmadıysa bağlantı boş bırakılıp sonra eklenebilir.
- Klip, resmî YouTube oynatıcısında çalar ve oynatıcıyla `postMessage` üzerinden konuşulur; dışarıdan betik yüklenmez. Saat veritabanından gelir, fark 0,8 saniyeyi geçince sarılır. YouTube kuralları gereği videonun önüne hiçbir şey konmamalı; emojiler bu yüzden perdenin arkasından geçer.
- Sürekli bağlantı yoktur: sayfa 4 ile 15 saniyede bir `manifest_klip_nabiz` çağırır, aralık kalabalıkta uzar. Bağlantı başına saatte en çok 60 yeni izleyen sayılır.
- Denemek için `?klipdene#klip`: her beş dakikada bir Tralala ile yeniden başlar. İki cihazda açılınca ikisi aynı salonda olur.

## Dans stüdyosu (29 Aralık 2026)

- `dans.js`, `dans.css`: `#dans` sayfası ve çevirileri. Resmî dans videosu YouTube oynatıcısında çalar; hız, bölüm tekrarı, her turda hızlanma, geri sayım ve "öğrendim" işaretleri burada. Kayıt yalnız tarayıcıda (`dans`).
- Yeni şarkı `dans.js` içindeki `SARKI` listesine eklenir (`ad` site.js'teki adla aynı olmalı, `v` video numarası, `sn` süre, `bpm` tempo). Bölümler tempoya göre tam sekizliklerden hesaplanır, elle ölçülmedi; ziyaretçi başını ve sonunu saniye saniye kaydırabilir. Süre ya da tempo değişirse eski işaretler başka bölüme kayar.
- Oynatıcının üstüne bir şey konmaz, görüntüsü aynalanmaz: YouTube kuralı.
- `video.js`, iPhone uygulamasında bu sayfanın komutlarını oynatıcıya aktarır.

## Haber bildirimleri (29 Aralık 2026)

- `bildirim.js`, `bildirim.css`: `#bildirim` ("Haber ver") sayfası, çevirileri de içinde. Ziyaretçi haber türünü (şarkı, konser, bilet) seçip telefonunda bildirimi açar. Bildirimi gösteren ve dokununca sayfayı açan kod `site-sw.js` sonunda. iPhone'da yalnız ana ekrana eklenen sitede çalışır, sayfa bunu anlatır.
- Yazma ve gönderme `yonetim.html` içinde: "Önce bu cihaza dene" yalnız o cihaza, "Herkese gönder" iki basıştan sonra o türü seçen herkese gider. Aynı metin bir günde iki kez gönderilemez. Yeni kaydolanlara eski bildirim gitmez.
- `veritabani/013-bildirim.sql`: tablolar ve işlevler. `veritabani/bildirim-islevi.ts`: Supabase'deki `bildirim` sunucu işlevinin kaynağı (JWT denetimi kapalı; onun yerine `manifest_yonet_bildirim_hazirla`'nın verdiği 15 dakikalık anahtarı ister). Değişirse Supabase'e yeniden yüklenmeli. Ücretli hizmet kullanılmaz.
- İmza anahtarının herkese açık yarısı `depo.js` içindeki `bildirimAnahtari`'nda, gizli yarısı yalnız `manifest_bildirim_ayar` tablosunda. Anahtar değişirse bütün aboneler kaybolur. `bildirimAnahtari` boşsa sayfa ve düğmeleri görünmez.
- Yeni haber türü eklenecekse: `bildirim.js` (`TUR`), `yonetim.html`/`yonetim.js`, `013` içindeki tür listeleri (yeni numaralı dosyayla) ve sunucu işlevindeki `HEDEF` birlikte değişmeli.

## Canlı 1'e 1 quiz (29 Aralık 2026)

- `canli.js`, `canli.css`: `#canli` sayfası, çevirileri de içinde. Davet bağlantısı `#canli-KOD`. Üç kip: arkadaşınla (bağlantıyla), rastgele biriyle, rakip çıkmazsa robotla.
- `veritabani/011-canli-quiz.sql`: eşleştirme, süre ve puan. Sayfa yarış sürerken saniyede bir `manifest_mac_bak` çağırır; ücretli bir hizmet ya da sürekli bağlantı kullanmaz.
- Sorular `site.js` içindeki `quiz` listesinden gelir, veritabanına yalnız numaraları gider. Listeye soru eklemek yeterlidir; araya eklemek yerine kategorinin sonuna eklenmeli, yoksa eski sayfası açık olan oyuncu başka soru görür.
- Siteye 14 yaşındakiler de girebildiği için oyuncular arasında yazışma yoktur. Rastgele rakibe yazılan ad gösterilmez, `canli.js` içindeki `AD` listesinden hazır ad verilir. Bu iki kural korunmalı.
- Süreler iki yerde aynı olmalı: soru 15 saniye, sorular arası 3,5 saniye (`canli.js` içinde `SURE` ve `ARA`, veritabanında `manifest_ic_mac_ilerle`).

## Haftalık lig ve Şampiyon paketi (29 Aralık 2026)

- `lig.js`, `lig.css`: `#lig` sayfası, ana sayfadaki şampiyon sahnesi (`#lig-sahne`), Oyunlar'daki satır, şampiyon kartları ve çevirileri. `depo.js` içindeki `gizli` listesine `lig` yazılırsa hepsi kalkar.
- `veritabani/014-lig.sql`: puan, sıralama, haftanın kapanışı ve ödüller. Hafta pazartesi 00.00'da (Türkiye) değişir; biten hafta, sayfayı ilk açan kişinin isteğiyle kapanır, zamanlanmış iş yoktur.
- Yalnız lige katılan üyenin puanı tutulur. Oyunların günlük tur hakkı ve puanı iki yerde aynı olmalı: `lig.js` içindeki `OYUN` ve `014` içindeki `manifest_ic_lig_hak` ile `manifest_lig_bitir`.
- Canlı 1'e 1 puanı maç kaydından okunur. Quiz, 60 saniye, kart eşleştirme ve günün sorusu tarayıcıda oynanır, cevapları da sayfadadır; bu yüzden tam doğrulanamaz. Süre denetimi ve günlük üst sınır hilenin kazancını sınırlar, kalanı `yonetim.html` içindeki "Haftalık lig" bölümünden çıkarılır.
- Şampiyon paketi, kazanılan haftadan sonraki hafta boyunca açıktır. Bitişi tarayıcıda (`lig-paket`) durur; `tema.js` içindeki `PAKET()` okur. Altın tema `tema.js` ve `tema.css`, günde iki kart `koleksiyon.js`, altın araba `canli.js`, ışık desenleri `isik.js` içinde. Ödüller öbür ziyaretçilerin site görünümünü değiştirmez.
- Üst üste iki hafta elmas çerçeve, üç hafta "Efsane" (kalıcı çerçeve) verir.
- `photos/tema/altin-*.webp`: `konser-*` manzaralarının altın tona çevrilmiş hali.

## Kayıtların hesaba bağlanması (31 Aralık 2026)

- `hesap-kayit.js`: rozetler, rekorlar, çözülen sorular, günün sorusu, canlı quiz galibiyetleri, dans ve ışık çubuğu kayıtları üye giriş yapınca hesapta durur ve cihazlar arasında birleşir. Sayfalar eskisi gibi `localStorage`'a yazar; eşitleme bu dosyadadır. `depo.js` içindeki `hesapKaydi` false iken hiçbiri çalışmaz.
- Açmadan önce `veritabani/017-hesap-kayitlari.sql` ve `veritabani/018-hesap-oylari.sql` canlıya kurulmalı.
- Yeni bir oyun ya da kalıcı kayıt eklenince adı ve birleştirme kuralı `hesap-kayit.js` içindeki `ILERLEME` listesine yazılmalı, yoksa yalnız o cihazda kalır. Kaydını bellekte tutan sayfa `kayitgeldi` olayını dinlemeli.
- Çıkış yapınca bu kayıtlar tarayıcıdan kalkar, hesapta durur. Gönderilememiş kayıt `hesap-bekleyen:` altında o üye dönene kadar bekler.
- `018`: her üyenin gizli oy anahtarı olur. Oylar, setlist, düello, duvar, öneri ve puan tablosu girişten sonra bu anahtarla yazılır (`depo.js` içindeki `HESAPLI`), tarayıcıdaki eski kayıtlar ilk girişte hesaba taşınır. Harita, canlı quiz ve klip gecesi tarayıcı anahtarında kalır; haritadaki şehir hesaba bağlanmamalı.
- Cihazda kalanlar: dil, üye rengi, arka plan, efekt tercihi, bildirim aboneliği, sekme kapanınca silinen yarım oyunlar.
