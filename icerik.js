// Sitenin uzun içerikleri: hikâye tünelinin durakları, üye biyografileri, Big5 günlüğü, galeri albümleri, şarkı bölümleri.
// Metinler Türkçe yazılır, çevirileri dil.js ve dil2.js içindedir.
window.ICERIK={
// Üyelerin ekranda parlayan renkleri, kizlar listesindeki sırayla
neon:['#93d321','#9d66ff','#ff8dec','#ff4053','#3f97ff','#f3d021'],
// Tünel durakları. kose: halkanın kenar sayısı, don: halkadan halkaya dönüş, renk: üye sırası (0-5), 'alti' ya da boş (pembe)
durak:[
 {tarih:'Hikâye',dev:'manifest',ad:'Bir yarışmadan arenalara',yazi:'Kaydır ve yola çık. Her kapı, hikâyenin bir durağı.',kose:4,don:0,renk:''},
 {tarih:'Nisan 2024',dev:'BIG5',ad:'Fikir duyuruluyor',yazi:'Tolga Akış, medya şirketi Hypers’ta yeni bir kız grubu kuracağını açıkladı. Yarışmanın adı Big5 Türkiye oldu, binlerce kişi başvurdu.',kose:3,don:.05,renk:4},
 {tarih:'8 Ekim 2024',dev:'KAMP',ad:'15 aday kampta',yazi:'Kamp YouTube’da yayına girdi. Adaylar aylarca ses, dans ve sahne eğitimi aldı. Öndeki ışıklar onlar.',kose:4,don:.045,renk:1,git:'#big5',dugme:'Big5 günlüğünü aç'},
 {tarih:'30 Ocak 2025',dev:'BIG 6',ad:'Beş değil, altı',yazi:'Final gecesi plan değişti. Beş kişilik grup altı kişi oldu: Sueda, Hilal, Lidya, Zeynep, Mina ve Esin.',kose:6,don:0,renk:'alti',git:'#kizlar',dugme:'Kızlarla tanış'},
 {tarih:'7 Şubat 2025',dev:'1. ŞARKI',ad:'Zamansızdık',yazi:'İlk şarkı finalden sekiz gün sonra çıktı. 16 Şubat’ta İstanbul’da, Jolly Joker Arena’da ilk konserlerini verdiler.',kose:20,don:0,renk:0},
 {tarih:'13 Haziran 2025',dev:'1 NUMARA',ad:'İlk albüm: Manifestival',yazi:'Albüm Türkiye ve Azerbaycan’da listeye zirveden girdi.',kose:3,don:.1,renk:5,git:'#sarkilar',dugme:'Şarkılara bak'},
 {tarih:'28 Haziran 2025',dev:'25.000',ad:'Kendi festivalleri',yazi:'İstanbul’daki iki günlük Manifestival için yaklaşık 25.000 bilet satıldı.',kose:5,don:.06,renk:2,seyirci:1},
 {tarih:'19 Temmuz 2025',dev:'BURS',ad:'Manifest Kızları Burs Fonu',yazi:'Türk Eğitim Vakfı ile kurdukları fonu Harbiye’deki konserde duyurdular.',kose:20,don:0,renk:4},
 {tarih:'2026',dev:'3 x 1',ad:'Yılın liste birincileri',yazi:'“Daha İyi”, Ajda Pekkan’la söyledikleri “Hileli” ve “Toz Pembe” Türkiye listesinde bir numara oldu.',kose:3,don:-.08,renk:3},
 {tarih:'16 Ekim 2026',dev:'WEMBLEY',ad:'İlk İngiltere konseri',yazi:'Londra’daki OVO Arena Wembley’de çaldılar. İlk İngilizce şarkıları “Tralala” da setteydi.',kose:8,don:.03,renk:1,seyirci:1,git:'#album-wembley',dugme:'Wembley albümünü aç'},
 {tarih:'Mayıs 2027',dev:'6 ŞEHİR',ad:'Sırada Avrupa turnesi var',yazi:'Hamburg, Köln, Frankfurt, Berlin, Amsterdam ve Brüksel.',kose:6,don:.04,renk:'alti',git:'#biletler',dugme:'Biletlere bak'}],

// Biyografi: [bölüm, metin]
bio:{
 sueda:[
  ['Çocukluk ve okul','Anaokulunda şarkı söyleyip dans etmeye başladı. Önce bale yaptı, sonra modern dans ve hip hop’a geçti. Magma Gençlik Korosu’nda söyledi, Özyeğin Üniversitesi’nde İletişim Tasarımı okudu.'],
  ['Big5’ten hemen önce','Yaklaşık on yıldır dans ediyor, son üç yıldır da dans dersi veriyordu.'],
  ['Big5 günleri','Yarışmaya diğerlerinden sonra katıldı, yine de sesiyle kısa sürede öne çıktı. Jüri üyesi Gülçin Ergül’ün “Hoş Geldin” şarkısını akustik söyledi. Gruba gireceğini ilk final gecesinden sonra hissettiğini anlattı. Kampı az uyku ve yoğun tempoyla, ama iyi arkadaşlıklarla hatırlıyor.'],
  ['manifest’te bugün','Grubun ana vokali. Birçok şarkının nakaratında onun sesi var. Wembley’de çalmayı gerçek olan bir hayal diye anlattı, birlikte şarkı yapmak istediği isim Beyoncé.']],
 hilal:[
  ['Çocukluk ve okul','Dansa ilgisi çocuklukta başladı, K-pop’la büyüdü. İstanbul Teknik Üniversitesi’nde Bilgisayar Mühendisliği okudu ve 2025’te mezun oldu.'],
  ['Big5’ten hemen önce','K-pop dans grubu CHOS7N’de yer aldı, K-pop dans dersi verdi. Pinkeu adıyla solo şarkılar çıkardı.'],
  ['Big5 günleri','En büyük hayali bir kız grubunda olmaktı ve başvurduğu günden beri yerinin orası olduğunu düşündü. Akustik söylediği Tarkan şarkısı çok beğenildi. Kampı zor ama değer diye anlatıyor.'],
  ['manifest’te bugün','Grubun lider dansçısı. “Zamansızdık”ın girişinde ilk onu duyarsın. İlk İngilizce şarkıda en çok doğal duyulmaya uğraştıklarını söyledi.']],
 lidya:[
  ['Çocukluk ve okul','Küçük yaşta piyano ve solfej dersi aldı, müzikallerde sahneye çıktı ve uzun yıllar buz pateni yaptı. Yeditepe Üniversitesi’nde Rus Dili ve Edebiyatı okuyor.'],
  ['Big5’ten hemen önce','En büyük hayali sahnede hem şarkı söyleyip hem dans etmekti. Müzikal geçmişi onu buna hazırladı.'],
  ['Big5 günleri','Ses elemesini Hepsi grubunun bir şarkısıyla geçti ve o andan sonra gruba gireceğine inandı. Kampın kendisini değiştirdiğini, duygularını yönetmeyi orada öğrendiğini anlattı.'],
  ['manifest’te bugün','Grubun lider vokali. “Arıyo”, “Manifest” ve “Tralala” onun sesiyle açılır. Herkese verdiği öğüt, köklerini unutmamak.']],
 mina:[
  ['Çocukluk ve okul','İzmirli. 15 yaşında bale ve modern dansla başladı, sonra Latin danslarına geçti ve salsa yarışmalarında derece aldı. 2018’de İstanbul’a taşındı, Bilgi Üniversitesi’nde Sanat ve Kültür Yönetimi bitirdi.'],
  ['Big5’ten hemen önce','Beş yıl boyunca konserlerde, reklamlarda ve kliplerde profesyonel dansçı olarak çalıştı.'],
  ['Big5 günleri','Kampın ortasında sakatlandı, iki hafta sonra geri döndü. Elendikten sonra 134.000 oyla finale çağrıldı. Finalde “Espresso” ile yaptığı solo dans çok konuşuldu. Adı okunduğunda şaşırıp ağladı.'],
  ['manifest’te bugün','Yardımcı vokal. “Amatör”, “Zehir” ve “Manifest”in nakarattan önceki bölümlerinde onu dinlersin. Londra’da müze gezmeyi seviyor, Harry Styles hayranı.']],
 zeynep:[
  ['Çocukluk ve okul','Resim, müzik ve voleybolla büyüdü, dansa lisede başladı. Müzik dinlerken kendini klipte hayal ederdi. Marmara Üniversitesi’nde Halkla İlişkiler ve Tanıtım okudu.'],
  ['Big5’ten hemen önce','2018’den beri Elements of Dans Co. ile dans ediyordu. Edis, Zeynep Bastık ve İrem Derici ile aynı sahneye çıktı.'],
  ['Big5 günleri','Yarışmaya profesyonel dansçı olarak girdi ve “Obsession” performansıyla dikkat çekti. Finalde üç ayrı koreografi yaptı. Adı okunana kadar seçildiğine inanmadı.'],
  ['manifest’te bugün','Yardımcı vokal ve grubun rap sesi. Hayranlar ona Zoktay diyor. Hedefini, dünyaya açılırken kendi kültürlerini de taşımak diye özetliyor.']],
 esin:[
  ['Çocukluk ve okul','İlkokulda halk oyunları, lisede salsa ve bachata yaptı. Dört yıl piyano dersi aldı, gitar da çalıyor. Doğuş Üniversitesi’nde Psikoloji bitirdi.'],
  ['Big5’ten hemen önce','Lisanslı sporcu olarak uluslararası dans sporunda yarıştı, dans eğitmenliği yaptı.'],
  ['Big5 günleri','Onuncu bölümde Özden’le düelloya çıktı ve kampta kaldı. Final gecesi hem sevindi hem de giremeyen arkadaşlarına üzüldü. On yaşından beri kurduğu hayali yaşadığını söyledi.'],
  ['manifest’te bugün','Grubun ana dansçısı. “Manifest”in köprüsü ve “Tralala”da nakarattan önceki bölüm onun. Başarının sırrını kendin olmak ve birbirine güvenmek diye anlatıyor.']]},

// Big5 günlüğü: [tarih, bölüm, başlık, metin, adı geçen üyeler]
big5:[
 ['9 Nisan 2024','Duyuru','Yeni bir kız grubu aranıyor','Tolga Akış projeyi duyurdu. 11 gün sonra yarışmanın adı da belli oldu: Big5 Türkiye.',''],
 ['8 Ekim 2024','1. bölüm','Kapı açılıyor','15 aday stüdyoyu ve kalacakları yeri ilk kez gördü. Jüride Tolga Akış, Gülçin Ergül ve Enes Abdulla vardı.',''],
 ['15 Ekim 2024','3. bölüm','Big Yes, Big No','Her hafta öne çıkan ve riske giren adaylar bu iki sözle açıklanmaya başladı.',''],
 ['29 Ekim 2024','6. bölüm','İlk büyük performans gecesi','Adaylar Zeynep Bastık’ın “Ara” şarkısıyla sahneye çıktı.',''],
 ['7 Kasım 2024','9. bölüm','Rap haftası','“Rampapapam” ile ilk rap görevi geldi. Bir aday kamptan kendi isteğiyle ayrıldı.',''],
 ['12 Kasım 2024','10. bölüm','Esin düelloda','Esin ve Özden düelloya çıktı, Esin kampta kaldı.','esin'],
 ['14 Kasım 2024','11. bölüm','Kendi sözlerini yazdılar','Adaylar “Savaştım Harbiden” için kendi rap sözlerini yazdı.',''],
 ['26 Kasım 2024','14. bölüm','Sakatlık ve yeni adaylar','Mina ve Ayça sakatlandı, kampa üç yeni aday katıldı.','mina'],
 ['10 Aralık 2024','18. bölüm','Mina geri döndü','Mina ve Ayça kampa döndü. O hafta iki aday elendi.','mina'],
 ['17 Aralık 2024','21. bölüm','Yalnız ses','12 aday tek başına, akustik söyledi. Bu haftalarda dans yoktu, yalnız ses vardı.',''],
 ['20 Aralık 2024','24. bölüm','Seyirci oyu','Elenenlerden birini finale seyirci çağırdı. En çok oyu Mina aldı.','mina'],
 ['16 Ocak 2025','1. final','Puanlar 1’den 12’ye','Üç hafta süren final başladı. Performansların arasında Atiye’nin “Salla”sı da vardı.',''],
 ['30 Ocak 2025','3. final','Altı isim okundu','Beş kişilik plan son anda değişti. Sueda, Hilal, Lidya, Zeynep, Mina ve Esin grup oldu.','sueda hilal lidya mina zeynep esin'],
 ['16 Şubat 2025','Sonrası','İlk konser','Finalden 17 gün sonra manifest adıyla ilk konserlerini verdiler.','sueda hilal lidya mina zeynep esin']],

// Galeri: v listesindeki videolar YouTube'dan gömülür. Albüme fotoğraf eklemek için satıra foto:[{yol,yazi}] yaz (README, "Karanlık oda").
album:[
 {id:'wembley',ad:'Wembley',tarih:'16 Ekim 2026',yer:'OVO Arena Wembley, Londra',ani:'Wembley konserinden bir anı',c:1,v:[['xZGDIMGd0zw','Tralala'],['3llakrvC5fo','Wannabe'],['pGA-Fn44PlQ','Hileli, davul kamerası'],['v7aVuN7NTlU','Bir hayranın Wembley günlüğü'],['25y1kkRpQn8','Wembley Arena’da ilk kez']]},
 {id:'sunnyhill',ad:'Sunny Hill',tarih:'31 Temmuz 2026',yer:'Priştine, Kosova',ani:'Sunny Hill Festivali’nden bir anı',c:2,v:[['sf5d_cBXADM','Festival günlüğü'],['anCfzA9ggFc','Festival yolculuğu ve Dua Lipa ile buluşma']]},
 {id:'rotterdam',ad:'Rotterdam',tarih:'13 Haziran 2026',yer:'Ahoy, RTM Stage',ani:'Rotterdam konserinden bir anı',c:4,v:[['Y-5uBT9bgTw','Giriş ve Hileli'],['CiPy3h2AYcA','Rotterdam konserinden'],['zpCD6xo60DM','Rotterdam konserinden, ikinci video']]},
 {id:'ulker',ad:'Ülker Arena',tarih:'15 Mayıs 2026',yer:'Dört gece, İstanbul',ani:'Ülker Arena gecelerinden bir anı',c:3,v:[['J87CWQTum6Q','Manifest, 16 Mayıs gecesi'],['y-cYup4QeEU','Ülker Arena performansı']]},
 {id:'yenikapi',ad:'İstanbul Festivali',tarih:'1 Ağustos 2025',yer:'Festival Park Yenikapı',ani:'Yenikapı’daki açılış gecesinden bir anı',c:5,v:[['QhxQhUiMeYM','Konser özeti'],['VZVWHpt5_2w','Sahneye çıkış']]},
 {id:'harbiye',ad:'Harbiye',tarih:'19 Temmuz 2025',yer:'Cemil Topuzlu Açıkhava Tiyatrosu',ani:'Harbiye konserinden bir anı',c:0,v:[['K0SFVSWhWC0','KTS, canlı']]},
 {id:'ilk',ad:'İlk konser',tarih:'16 Şubat 2025',yer:'Jolly Joker Arena, İstanbul',ani:'İlk konserden bir anı',c:2,v:[['HBD16PG2Ip0','Kulisten ilk konser günlüğü'],['L_jZlQN44_M','İlk konserden kısa görüntü']]},
 {id:'canli',ad:'Canlı performanslar',tarih:'',yer:'Farklı sahnelerden',ani:'Sahneden bir an',c:1,v:[['4OlFc3dYMOE','Açılış gösterisi ve Toz Pembe'],['Y5sJo76ZORg','Zamansızdık, Arıyo ve Hayır karışımı'],['JKnMqwZRi_M','Kenan Doğulu ile Çakkıdı'],['Bru0JU3W4zk','Toz Pembe'],['Z8kB4gTUto4','Daha İyi']]},
 {id:'big5',ad:'Big5 günleri',tarih:'30 Ocak 2025',yer:'Yarışmadan',ani:'Big5 günlerinden bir anı',c:4,v:[['3jKQ6qzu_tY','Sueda ve Zeynep’ten canlı rap'],['2xEd8SOX-jA','Salla, B grubu'],['XJa_GYmC_jk','Speed Up']]}],

// Hangi bölümü kim söylüyor. Harfler: S Sueda, H Hilal, L Lidya, M Mina, Z Zeynep, E Esin, * hep birlikte, - bilinmiyor.
// Bölümler: G giriş, B bölüm, O ön nakarat, N nakarat, A arka nakarat, K köprü, C çıkış. v: renk kodlu video.
// Başında ? olan bölüm, kaynaklar birbirini tutmadığı için sorulmaz.
parca:[
 {ad:'Zamansızdık',y:'2Xw-W9h-l0g',z:'1-11 10-30 30-50 50-68 68-87 - 98-117 117-136 135-154 -',v:'El7qiugi6as',b:'G:H N:LS B:ZE O:SH N:MS A:- B:ZH O:ML N:HLS C:S'},
 {ad:'Arıyo',y:'-Ti_L7lG_io',z:'0-4 4-13 13-30 30-50 50-59 59-74 74-96 96-113 -',v:'wh99gPP1dTs',b:'G:L O:LS N:SHML B:MES O:LS N:SHML B:ZHS N:SHML C:-'},
 {ad:'KTS',y:'YKO78iqqtDE',z:'0-9 9-26 26-43 43-61 61-79 79-95 95-113 113-143',b:'G:HL B:L O:SM N:LSZ B:ZH O:SEM K:HME N:LS'},
 {ad:'Snap',y:'PauIcvh7cfY',z:'0-27 27-40 39-66 65-83 83-96 95-122 122-150',v:'NAPooQBcviA',b:'B:ZL O:M N:SH* K:Z O:EM N:LS* C:*'},
 {ad:'Manifest',y:'N2WchAwoIR8',z:'0-9 9-26 26-44 44-62 61-78 78-96 - 114-131 131-150',v:'C8fI8IiUY0U',b:'G:L N:L B:S O:M N:H B:Z K:E O:S N:L'},
 {ad:'Zehir',y:'nRD6KzZqDzM',z:'0-16 16-31 30-47 47-76 76-91 91-107 106-138 137-168',v:'gnIckVA-lfY',b:'G:LZ O:M K:Z N:LSM B:H K:S O:E N:LSM'},
 {ad:'Hayır',y:'Ykch34xeNCU',z:'0-2 2-23 22-43 42-62 62-84 83-114',b:'G:- N:S B:L N:M B:ZES N:HS'},
 {ad:'Yaşanacaksa',y:'B42fXNlLxvQ',z:'0-9 9-28 28-48 48-69 69-87 87-105 105-125 124-145 -',b:'G:* B:ML O:SE N:* A:L* B:HZ O:LS N:* C:*'},
 {ad:'Durma',y:'OiTlcpUtY7I',z:'15-29 29-58 57-87 87-100 100-129 128-159',v:'3_wXOjf0NY4',b:'B:Z O:MH N:LM B:S O:EL N:SH'},
 {ad:'Rüya',y:'10UVCijc96s',z:'1-12 12-47 47-72 - 75-87 87-122 122-147 - 170-195',v:'3LLFUzuEvRw',b:'B:?LS O:SHM N:?LH K:- B:Z O:MEH N:S* K:?S C:?ZL'},
 {ad:'Amatör',y:'4MlZDSTUu5w',z:'0-10 10-19 18-30 30-47 47-56 56-74 74-86 85-103 103-112 112-135 135-152 152-164',v:'e4SUP0qc6ss',b:'G:EL B:L O:Z N:LS A:S B:ZE O:M N:LM A:S K:HS N:HS A:S'},
 {ad:'Başrol Sensin',y:'o0uIFQsmS0I',z:'0-9 9-28 27-45 45-82 82-101 100-118 118-156 156-173 173-194',v:'vxA-RdMLfDI',b:'G:S B:MH O:EMS N:LS B:Z O:SE N:HS K:L N:*'},
 {ad:'Toz Pembe',y:'h1Zn0aHceVM',z:'0-7 6-28 28-68 68-80 80-96 96-109 109-141 141-161',v:'XESqxJivyrA',b:'G:?S B:ZMS N:LS B:HEZ B:Z K:LS N:MH C:EM'},
 {ad:'Tralala',y:'2VxBaVF8t4o',z:'0-16 16-32 31-47 46-62 62-78 77-93 92-110 110-126 125-141 140-171',b:'G:L B:SH O:M N:S B:LM O:E N:H B:Z O:E N:SZL'}]
};
