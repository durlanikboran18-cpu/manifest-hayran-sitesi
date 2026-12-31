{
const $=i=>document.getElementById(i);
window.YOL?.bitti();

// Diller. Sayfadaki her metin Türkçe yazılır, çevirisi dil.js içinde Türkçe metnin karşısında durur: "metin":["İngilizce","Almanca","Fransızca"].
// Çevirisi olmayan metin Türkçe görünür. {0}, {1} yerine değerler gelir.
const DIL=window.DIL||{},yerel={tr:'tr-TR',en:'en-GB',de:'de-DE',fr:'fr-FR'},aylar=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const sakla=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}};
let dil=[sakla('dil'),(navigator.language||'').slice(0,2)].find(d=>yerel[d])||'tr';
const TARIH=new RegExp(`^(?:(\\d+) )?(${aylar.join('|')})(?: (\\d{4}))?(?=$|, |\\. )(, |\\. )?`);
const t=(s,...a)=>{
 let v=s;
 if(dil!=='tr'){
  const d=DIL[s],m=!d&&TARIH.exec(s);
  if(d)v=d[['en','de','fr'].indexOf(dil)];
  // "3 Temmuz 2026, ..." gibi metinlerin tarihi kendiliğinden çevrilir
  else if(m)v=new Date(m[3]||2024,aylar.indexOf(m[2]),m[1]||1).toLocaleDateString(yerel[dil],{month:'long',...m[1]&&{day:'numeric'},...m[3]&&{year:'numeric'}})+(m[4]?m[4]+t(s.slice(m[0].length)):'');
 }
 if(dil!=='tr'&&/^\d+\.\d{3}$/.test(v))v=(+v.replace('.','')).toLocaleString(yerel[dil]);
 return v.replace(/\{(\d)\}/g,(_,i)=>a[i]);
};
const adet=(n,s)=>t(n===1?'1 '+s:'{0} '+s,n);
// Sonradan değişen durum yazıları: dil değişince yeniden yazılabilsin diye parçaları saklanır
const canli=new Map();
const yz=(el,...p)=>{canli.set(el,p);el.textContent=p.map(x=>Array.isArray(x)?t(...x):t(x)).join(' ')};
// HTML'deki sabit metinler
const sabit=[];
{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,n=>n.parentElement.closest('script,style,svg,#dil,#acilis,.tn-sahne ol,#galeribas')||!n.nodeValue.trim()?2:1);while(w.nextNode()){const n=w.currentNode,v=n.nodeValue.trim();sabit.push(()=>{n.nodeValue=t(v)})}
for(const a of['aria-label','placeholder','alt'])document.querySelectorAll(`[${a}]:not([${a}=""],#dil *,#acilis,#acilis *)`).forEach(e=>{const v=e.getAttribute(a);sabit.push(()=>e.setAttribute(a,t(v)))})}

// Her üyenin sayfası adresin sonundaki id ile açılır: #sueda, #hilal ...
const kizlar=[
 {id:'sueda',ad:'Sueda Uluca',rol:'Ana vokal',c:'#93d321',t:'#1d2b00',
  yazi:'Sahneyle bale sayesinde tanıştı, sonra modern dans ve hip hop’a yöneldi. Yaklaşık on yıllık dans geçmişi var, 2023’ten beri dans eğitmenliği de yapıyor. Magma Gençlik Korosu’nda şarkı söyledi. Big5 Türkiye’nin finalinden grubun ana vokali olarak çıktı.',
  bilgi:{'Doğum':'23 Ağustos 2004, İstanbul','Eğitim':'Özyeğin Üniversitesi, İletişim Tasarımı','Rengi':'Yeşil','Stili':'Street chic','En çok dinlediği':'R&amp;B ve pop','Dans geçmişi':'Bale, modern dans, hip hop'}},
 {id:'hilal',ad:'Hilal Yelekçi',rol:'Lider dansçı',c:'#6a35b5',t:'#fff',
  yazi:'Sahneyle bağını dans üzerinden kurdu. Gruptan önce Pinkeu adıyla K-pop tarzında solo şarkılar yaptı. O dönemki kliplerinde dans eden Mina ve Zeynep ile bugün aynı grupta. Moru güç, özgürlük ve nadirlikle özdeşleştiriyor.',
  bilgi:{'Doğum':'20 Mayıs 2001, İstanbul','Eğitim':'İstanbul Teknik Üniversitesi, Bilgisayar Mühendisliği','Rengi':'Mor','Solo adı':'Pinkeu','En çok dinlediği':'R&amp;B ve hip hop','Dans geçmişi':'High heels, street jazz, hip hop, K-pop'}},
 {id:'lidya',ad:'Lidya Pınar',rol:'Lider vokal',c:'#f093e8',t:'#43061f',
  yazi:'Küçük yaşta piyano ve solfej eğitimi aldı, çocuk oyunculuğu yaptı ve müzikallerde sahneye çıktı. Çocukluğundan beri buz pateniyle de ilgileniyor. Pembeyi, kendini en rahat hissettiği renk olarak anlatıyor.',
  bilgi:{'Doğum':'24 Haziran 2003, İstanbul','Eğitim':'Yeditepe Üniversitesi, Rus Dili ve Edebiyatı','Rengi':'Pembe','Stili':'Pastel tonlar, fırfır ve dantel','Müzik geçmişi':'Piyano, solfej, müzikal','İlgi alanı':'Buz pateni'}},
 {id:'mina',ad:'Mina Solak',rol:'Yardımcı vokal',c:'#a5141d',t:'#fff',
  yazi:'Dansa 15 yaşında bale ve modern dansla başladı, ardından Latin danslarına geçti ve salsa eğitimi aldı. Gruptan önce kliplerde ve konserlerde profesyonel dansçı olarak çalıştı. Dolabının vazgeçilmezleri siyah, beyaz ve kırmızı.',
  bilgi:{'Doğum':'16 Mayıs 2000, İzmir','Eğitim':'İstanbul Bilgi Üniversitesi, Sanat ve Kültür Yönetimi','Rengi':'Kırmızı','Stili':'Eforsuz iddialı','En çok dinlediği':'Pop, alternatif rock, Latin pop, R&amp;B','Dans geçmişi':'Bale, modern dans, salsa'}},
 {id:'zeynep',ad:'Zeynep Sude Oktay',rol:'Yardımcı vokal',c:'#1660ad',t:'#fff',
  yazi:'2018’den beri Elements of Dans Co. ile profesyonel olarak dans ediyor. Ana tarzı hip hop ve sokak dansları. Gruptan önce kliplerde ve konserlerde dansçı olarak yer aldı. Mavi ona özgürlüğü ve doğallığı çağrıştırıyor.',
  bilgi:{'Doğum':'18 Nisan 2001, İstanbul','Eğitim':'Marmara Üniversitesi, Halkla İlişkiler ve Tanıtım','Rengi':'Mavi','Stili':'Rahat ve salaş sokak stili','Dans topluluğu':'Elements of Dans Co.','Dans geçmişi':'Hip hop, street jazz, high heels'}},
 {id:'esin',ad:'Esin Bahat',rol:'Ana dansçı',c:'#f3d021',t:'#43061f',
  yazi:'Dansa ilkokulda halk oyunlarıyla başladı, lisede salsa ve bachata yaptı. Üniversitede dört yıl uluslararası dans sporu eğitimi aldı ve lisanslı sporcu olarak yarıştı. Gruptan önce profesyonel dansçı ve eğitmendi.',
  bilgi:{'Doğum':'9 Ağustos 2000, İstanbul','Eğitim':'Doğuş Üniversitesi, Psikoloji','Rengi':'Sarı','Stili':'Sade ama cesur','En çok dinlediği':'Alternatif R&amp;B ve pop','Sevdiği kitap':'Nietzsche Ağladığında'}}];
// konuk: turnenin parçası olmayan, konuk sahne aldıkları etkinlik; biletinde bu ad yazar, turne haritasına ve durak sayısına girmez.
// Yeni konser eklemek için listeye bir satır ekle. Tarihi geçen konserler kendiliğinden kalkar.
const konser=[
 {gun:'2027-05-16',sehir:'Hamburg',ulke:'Almanya',salon:'Barclays Arena',saat:'Kapı 18.00, konser 20.00',satici:'Barclays Arena',link:'https://www.barclays-arena.de/events/manifest',c:'#d6006c',t:'#fff'},
 {gun:'2027-05-17',sehir:'Köln',ulke:'Almanya',salon:'LANXESS Arena',saat:'Kapı 18.00, konser 20.00',fiyat:'60 € ve hizmet bedelinden başlıyor',satici:'Eventim',link:'https://www.eventim.de/event/manifest-lanxess-arena-22482289/',c:'#fff0a3',t:'#43061f'},
 {gun:'2027-05-20',sehir:'Frankfurt',ulke:'Almanya',salon:'Festhalle',saat:'',satici:'Eventim',link:'https://www.eventim.de/event/manifest-festhalle-frankfurt-22482409/',c:'#43061f',t:'#fff'},
 {gun:'2027-05-23',sehir:'Berlin',ulke:'Almanya',salon:'Uber Arena',saat:'Kapı 18.00, konser 20.00',satici:'AXS',link:'https://www.axs.com/events/1734531',c:'#ff8dbb',t:'#43061f'},
 {gun:'2027-05-25',sehir:'Amsterdam',ulke:'Hollanda',salon:'Ziggo Dome',saat:'Kapı 18.30, konser 20.00',fiyat:'66 €’dan başlıyor',satici:'Eventim',link:'https://www.eventim.nl/en/event/manifest-ziggo-dome-22474761/',c:'#d6006c',t:'#fff'},
 {gun:'2027-05-26',sehir:'Brüksel',ulke:'Belçika',salon:'ING Arena',saat:'Konser 20.00',satici:'ING Arena',link:'https://ing.arena.brussels/en/show/manifest/',c:'#fff0a3',t:'#43061f'},
 {gun:'2027-01-23',sehir:'İstanbul',ulke:'Türkiye',salon:'Ora Arena',saat:'',konuk:'M8 Dünya Şampiyonası finali',fiyat:'1.000 TL’den başlıyor. Bilet için en az 8. seviye MLBB hesabı gerekiyor.',satici:'MLBB Esports',link:'https://mlbbesports.com/tickets',c:'#43061f',t:'#fff'}];
// Geçmiş konserler: [ilk gün, son gün (tek günse boş), şehir, ülke, salon, not]. Yukarıdaki listede tarihi geçenler buraya kendiliğinden eklenir.
const gecmis=[
 ['2026-12-24','','Münih','Almanya','Zenith',''],
 ['2026-12-12','','Düsseldorf','Almanya','Mitsubishi Electric Halle',''],
 ['2026-11-28','2026-11-29','Girne','Kıbrıs','Concorde Aria',''],
 ['2026-10-16','','Londra','İngiltere','OVO Arena Wembley','İlk İngiltere konseri.'],
 ['2026-08-28','2026-08-30','İzmir','Türkiye','Kültürpark','Manifestival. Belediyeye göre yaklaşık 30.000 kişi.'],
 ['2026-08-14','','Kuşadası','Türkiye','Jade Beach Club',''],
 ['2026-08-08','','Bodrum','Türkiye','Gümbet Dolgu Alanı',''],
 ['2026-07-31','','Priştine','Kosova','Sunny Hill Festival Park','Sunny Hill Festivali.'],
 ['2026-07-10','2026-07-12','İstanbul','Türkiye','Festival Park Yenikapı','Manifestival XL.'],
 ['2026-06-13','','Rotterdam','Hollanda','Ahoy, RTM Stage',''],
 ['2026-06-06','2026-06-07','Ankara','Türkiye','Atatürk Orman Çiftliği','Manifestival.'],
 ['2026-06-05','','Bursa','Türkiye','AS Merkez',''],
 ['2026-06-03','','Eskişehir','Türkiye','Vecihi Hürkuş Havacılık ve Teknoloji Parkı',''],
 ['2026-05-29','2026-05-30','Antalya','Türkiye','Dido Beach',''],
 ['2026-05-20','','Samsun','Türkiye','NYXA Beach',''],
 ['2026-05-15','2026-05-18','İstanbul','Türkiye','Ülker Arena','Dört gecede toplam 50.000’den fazla kişi.'],
 ['2026-05-09','','Gaziantep','Türkiye','Odeon Performans Sanatları Merkezi',''],
 ['2026-05-08','','Mersin','Türkiye','Palmcity AVM',''],
 ['2026-05-07','','Adana','Türkiye','Mimar Sinan Açık Hava Tiyatrosu',''],
 ['2026-05-03','','İzmir','Türkiye','İzmir Arena',''],
 ['2026-04-25','','Lefkoşa','Kıbrıs','NEU Event Park',''],
 ['2025-09-06','','İstanbul','Türkiye','KüçükÇiftlik Park','Yaklaşık 12.000 kişi.'],
 ['2025-08-30','2025-08-31','İstanbul','Türkiye','Life Park','Manifestival 2.'],
 ['2025-08-28','','Ankara','Türkiye','Etimesgut','Zafer Konserleri.'],
 ['2025-08-03','','Edirne','Türkiye','Trakya Fest',''],
 ['2025-08-01','','İstanbul','Türkiye','Festival Park Yenikapı','İstanbul Festivali’nin açılış gecesi.'],
 ['2025-07-19','','İstanbul','Türkiye','Harbiye Cemil Topuzlu Açıkhava Tiyatrosu','Burs fonu bu konserde duyuruldu.'],
 ['2025-06-28','2025-06-29','İstanbul','Türkiye','Life Park','İlk Manifestival. Yaklaşık 25.000 bilet.'],
 ['2025-02-16','2025-02-17','İstanbul','Türkiye','Jolly Joker Arena','İlk konser.']];
// Turne rehberi, konser tarihine göre: adres, ulaşım, çanta, bilinmesi iyi olanlar, salonun sayfaları
const rehber={
 '2027-05-16':{adres:'Hellgrundweg 50, 22525 Hamburg',yol:'S3 veya S5 ile Stellingen durağına git, oradan arenaya servis otobüsü kalkıyor. Konser biletin o gün toplu taşımada da geçerli.',canta:'En uzun kenarı 29,7 cm’yi (A4) geçen çanta ve sırt çantası giremez. Büyükler için E2 girişinin önünde 4 €’luk emanet var, yeri sınırlı.',ek:'Bavul, kask ve bebek arabası hiç alınmıyor.',site:[['Ulaşım','https://www.barclays-arena.de/besuch-planen/anreise'],['Giriş kuralları','https://www.barclays-arena.de/besuch-planen/einlass-sicherheit']]},
 '2027-05-17':{adres:'Willy-Brandt-Platz 1, 50679 Köln',yol:'Köln Messe/Deutz garında in. S-Bahn, bölge trenleri ve hızlı trenler burada duruyor. Tramvayda Bahnhof Deutz/LANXESS arena durağını kullan.',canta:'A4’ten (21 x 29,7 cm) büyük çanta, sırt çantası ve bez torba giremez. Çoğu etkinlikte Kuzey girişinin karşısında ücretli emanet oluyor.',ek:'Arenanın büyük bölümünde nakit geçmiyor, kart getir. Vestiyer 3 €.',site:[['Giriş kuralları','https://www.lanxess-arena.de/besucherinfos/hinweise-zum-einlass'],['Sık sorulanlar','https://www.lanxess-arena.de/besucherinfos/faq']]},
 '2027-05-20':{adres:'Friedrich-Ebert-Anlage, 60308 Frankfurt, Messeturm’un yanı',yol:'Merkez garından U4 ile tek durak: Festhalle/Messe. 16 ve 17 numaralı tramvaylar da gidiyor, yürüyerek yaklaşık 10 dakika.',canta:'Sırt çantası ve A4’ten büyük çanta giremez. Salonda kilitli dolap yok.',ek:'Vestiyer 3 €. Kapı ve konser saati henüz bulunamadı, biletini kontrol et.',site:[['Ulaşım','https://festhalle.messefrankfurt.com/frankfurt/en/arrival.html'],['Ziyaretçi bilgisi','https://festhalle.messefrankfurt.com/frankfurt/en/visitors.html']]},
 '2027-05-23':{adres:'Mildred-Harnack-Straße, 10243 Berlin',yol:'S+U Warschauer Straße durağından yürüyerek yaklaşık 5 dakika (S3, S5, S7, S9, S75, U1, U3). Ostbahnhof yaklaşık 12 dakika.',canta:'Yanına en fazla A4 boyunda tek bir küçük çanta al, sırt çantası giremez. Büyükler için 6 €’luk emanet var, yeri sınırlı.',ek:'Yiyecek, vestiyer ve ürün satışında yalnız kart geçiyor.',site:[['Sık sorulanlar','https://www.uber-arena.de/en/faqs']]},
 '2027-05-25':{adres:'De Passage 100, 1101 AX Amsterdam',yol:'Tren veya metroyla Amsterdam Bijlmer ArenA durağına git, salon durağın yakınında.',canta:'Büyük çanta getirme. Başka bir konserde A4 boyunu ve 10 cm kalınlığı geçen çantalar alınmamıştı, kural değişebilir.',ek:'Nakit yerine kart getir. Ücretli kilitli dolap var.',site:[['Bilmen gerekenler','https://www.ziggodome.nl/belangrijk/'],['Dolaplar','https://www.ziggodome.nl/belangrijk/lockers/']]},
 '2027-05-26':{adres:'Avenue de Miramar, 1020 Bruxelles',yol:'Metro 6 ile Heysel durağında in. 7 ve 62 numaralı tramvaylar da Heysel’de duruyor, 83 numaralı otobüs salonun önüne (Palais 12) gidiyor.',canta:'Sırt çantası, bavul ve seyahat çantası giremez.',ek:'Fotoğraf makinesi ve dışarıdan yiyecek içecek yasak. Dolaplar 1 € depozitoyla çalışıyor, sayısı az.',site:[['Ulaşım','https://ing.arena.brussels/plan-dacces/'],['Sık sorulanlar','https://ing.arena.brussels/helpdesk-faq/']]}};
const gunu=k=>{const[y,a,g]=k.gun.split('-');return new Date(y,a-1,g)};
const bugun=new Date();bugun.setHours(0,0,0,0);
const sirada=konser.filter(k=>gunu(k)>=bugun).sort((a,b)=>gunu(a)-gunu(b));
const yaz=(k,o)=>gunu(k).toLocaleDateString(yerel[dil],o);
// Bağlantı eklemek için: yt alanına YouTube, sp alanına Spotify adresini yaz. Boş olan buton kesik çizgili durur.
// kapak: şarkının YouTube’daki resmî ses kaydının numarası. Gerçek kapak oradan gösterilir, siteye kopyalanmaz. Silinirse sitenin kendi çizimi görünür.
const tekli=[
 {ad:'Tralala',not:'9 Ekim 2026. İlk İngilizce şarkıları.',yt:'https://www.youtube.com/watch?v=0rW7Fbm4S7g',sp:'https://open.spotify.com/track/6hPPwiXH4Y4kmc121v9Fdg',kapak:'2VxBaVF8t4o'},
 {ad:'Toz Pembe',not:'3 Temmuz 2026',yt:'https://www.youtube.com/watch?v=0pg0raFMNIU',sp:'https://open.spotify.com/track/24CSPGkF9QB1zW07dgtZhr',kapak:'h1Zn0aHceVM'},
 {ad:'Hileli',not:'8 Mayıs 2026, Ajda Pekkan ile',yt:'https://www.youtube.com/watch?v=kXKhNI4DLHM',sp:'https://open.spotify.com/track/4eBE6hpwm7aJxIY4iwgwU8',kapak:'XyiTiiXSpZs'},
 {ad:'Daha İyi',not:'3 Nisan 2026',yt:'https://www.youtube.com/watch?v=vso1LpaQRbo',sp:'https://open.spotify.com/track/2AhfH5OG1o12XEqGZUgEPT',kapak:'WjGeH0BBrVs'},
 {ad:'Başrol Sensin',not:'13 Şubat 2026, birinci yıla özel',yt:'https://www.youtube.com/watch?v=ICfGdpZCE1Q',sp:'https://open.spotify.com/track/7JOZ88jJbmx9TIzpPJBCqi',kapak:'o0uIFQsmS0I'},
 {ad:'Amatör',not:'5 Aralık 2025',yt:'https://www.youtube.com/watch?v=JzH6uWBtC3I',sp:'https://open.spotify.com/track/4yHSp3OunMQmvSbIgy2Hhm',kapak:'4MlZDSTUu5w'},
 {ad:'Rüya',not:'2 Ekim 2025, Winx Club için',yt:'https://www.youtube.com/watch?v=nB0Kdt_QQ-w',sp:'https://open.spotify.com/track/67AMcEV9GTOlxs1NAvUDiU',kapak:'10UVCijc96s'}];
const album=[
 {ad:'Intro',sure:'1:10',yt:'https://www.youtube.com/watch?v=DxC98ouZLyk',sp:'https://open.spotify.com/track/33FtAlhNqBJspxmF8hf4vv',kapak:'N2WchAwoIR8'},
 {ad:'Snap',sure:'2:57',yt:'https://www.youtube.com/watch?v=KyQCrV-z4_A',sp:'https://open.spotify.com/track/2mW1SMo4VbI2MFCTKOBZ6W',kapak:'N2WchAwoIR8'},
 {ad:'KTS',sure:'2:46',yt:'https://www.youtube.com/watch?v=yRqJ6gbkBA0',sp:'https://open.spotify.com/track/0rFE7maWOD4JFeG1wukeiB',kapak:'N2WchAwoIR8'},
 {ad:'Arıyo',sure:'2:23',yt:'https://www.youtube.com/watch?v=yQ9lXHfv9Yg',sp:'https://open.spotify.com/track/2tn5ROyAtMeBg4NCQMTTnD',kapak:'N2WchAwoIR8'},
 {ad:'Manifest',sure:'2:55',yt:'https://www.youtube.com/watch?v=fbelrTRlls8',sp:'https://open.spotify.com/track/6FGbxOWr2PhOHd6N06nafP',kapak:'N2WchAwoIR8'},
 {ad:'Zehir',sure:'3:03',yt:'https://www.youtube.com/watch?v=xM4Msflqxi0',sp:'https://open.spotify.com/track/1bV9ZIvvlsv68FFX5pBNk7',kapak:'N2WchAwoIR8'},
 {ad:'Hayır',sure:'2:16',yt:'https://www.youtube.com/watch?v=dCkigRZ9HxM',sp:'https://open.spotify.com/track/6p0FgOOuvcXcmTM5ZcESDY',kapak:'N2WchAwoIR8'},
 {ad:'Zamansızdık',sure:'2:56',yt:'https://www.youtube.com/watch?v=TWo7ktEPxSg',sp:'https://open.spotify.com/track/7qrXYKwZWOMdnrxN0HKm5x',kapak:'N2WchAwoIR8'},
 {ad:'Yaşanacaksa',sure:'2:58',yt:'https://www.youtube.com/watch?v=zuP6l1oA3Ro',sp:'https://open.spotify.com/track/4j2rg6pHWZJVpJy1AwRpdl',kapak:'N2WchAwoIR8'},
 {ad:'Durma',sure:'3:11',yt:'https://www.youtube.com/watch?v=kW9n1gj67LI',sp:'https://open.spotify.com/track/7DdaOC7YluLkwzSrpkPfA5',kapak:'N2WchAwoIR8'},
 {ad:'Outro',sure:'1:31',yt:'https://www.youtube.com/watch?v=ME-aw9zFMiw',sp:'https://open.spotify.com/track/0vEYBkV3DplIMNE3TSDg7Z',kapak:'N2WchAwoIR8'}];
const remiks=[
 {ad:'pVg (manifest Live Remix)',not:'24 Temmuz 2026, Motive ve Pango ile',yt:'https://www.youtube.com/watch?v=EQQNb4iJVIk',sp:'https://open.spotify.com/track/2cUZpjUvGWtVrMMEUrx1YP',kapak:'qRKUM9k0ntY'},
 {ad:'Zehir (Arem & Arman Remix)',not:'6 Mart 2026',yt:'https://www.youtube.com/watch?v=KyQnG5DHk2Q',sp:'https://open.spotify.com/track/7sqVyROuBW4xQc2ANlCLHJ',kapak:'NprfJu-sXLw'},
 {ad:'Manifest (Arem & Arman Remix)',not:'27 Şubat 2026',yt:'https://www.youtube.com/watch?v=Tb8tp104XAc',sp:'https://open.spotify.com/track/4pILSItkwkqcWhrOrtuoYB',kapak:'J1iiva1T3gM'},
 {ad:'Amateur',not:'19 Aralık 2025, Amatör’ün İngilizcesi',yt:'https://www.youtube.com/watch?v=l6mhoQvoKE8',sp:'https://open.spotify.com/track/1LJ8ODaoio5lJMgtXzALMw',kapak:'lQOwYR1Bm3Y'},
 {ad:'Rampapapam (Arem & Arman Remix)',not:'5 Eylül 2025, Manifestival (deluxe)',yt:'https://www.youtube.com/watch?v=oufzkdej2OA',sp:'https://open.spotify.com/track/34qxgccEwlGGQpcjQu85nu',kapak:'YWBN3vBrenA'},
 {ad:'Arıyo (Zeki Arkun Remix)',not:'5 Eylül 2025, Manifestival (deluxe)',yt:'https://www.youtube.com/watch?v=ARmwemnsAFE',sp:'https://open.spotify.com/track/2BxB3WQ5hCsGvwkAxhnNNI',kapak:'YWBN3vBrenA'},
 {ad:'Zehir (Motive Remix)',not:'5 Eylül 2025, Manifestival (deluxe)',yt:'https://www.youtube.com/watch?v=FlhZsk9ZU3E',sp:'https://open.spotify.com/track/2OCqhgRAssguuVopUMfGL8',kapak:'YWBN3vBrenA'},
 {ad:'Hayır (AYDEED Remix)',not:'5 Eylül 2025, Manifestival (deluxe)',yt:'https://www.youtube.com/watch?v=wvzXUBmOs8Q',sp:'https://open.spotify.com/track/2mr8pfdWBahxZHGyyB9xdu',kapak:'YWBN3vBrenA'},
 {ad:'Outro (Extended Version)',not:'5 Eylül 2025, Manifestival (deluxe)',yt:'https://www.youtube.com/watch?v=Gzgik5eAPrY',sp:'https://open.spotify.com/track/658uSzuSa48lcD6fiWFwjT',kapak:'YWBN3vBrenA'}];
// Soru eklemek için ilgili kategorinin sorular listesine satır ekle: [soru, doğru cevap, [üç yanlış], açıklama]
// Her oyunda 10 soru gelir, önce çözülmemiş olanlar. Soru ve cevaplar düz metindir.
const gizli=[...DEPO.gizli||[],...DEPO.bildirimAnahtari?[]:['bildirim']];
if(gizli.includes('bildirim'))document.querySelectorAll('[data-bildirim]').forEach(e=>e.remove());
if(!DEPO.uyelikAcik&&!gizli.includes('lig'))gizli.push('lig');
let lig=null;
const sayfalar=['lig','harita','kimsoyluyor','big5','blog','hesap','gizlilik','cerezler','kosullar','telif','guvenlik','sarkilar','biletler','quiz','canli','test','kartlar','koleksiyon','gunun','sureli','rozetler','hayranlar','galeri','haberler','bildirim','oneri','ara','rehber','duello','setlist','haftanin','klip','dans',...DEPO.defterAcik?['anilar']:[]].filter(s=>!gizli.includes(s));
// Galeri gizliyken hikâyedeki ve Big5 sayfasındaki albüm düğmeleri de kalkar
if(gizli.includes('galeri')){document.querySelectorAll('a[href^="#album-"]').forEach(a=>a.remove());for(const d of ICERIK.durak)if(d.git?.startsWith('#album-'))delete d.git}
gizli.forEach(s=>document.querySelectorAll(`a[href="#${s}"]`).forEach(a=>(a.closest('li')||a).remove()));
const quiz=[
 {id:'sarki',ad:'Şarkıyı tamamla',alt:'Boşluğu doldur, hikâyesinden şarkıyı bul.',c:'#d6006c',t:'#fff',sorular:[
  ['KTS’nin açılımını tamamla: “Kalbimin Tek ___”','Sahibi',['Sırrı','Sesi','Sözü'],'KTS, “Kalbimin Tek Sahibi” demek.'],
  ['Birinci yıla özel çıkan şarkıyı tamamla: “Başrol ___”','Sensin',['Benim','Bizim','Kimin'],'“Başrol Sensin” 13 Şubat 2026’da çıktı.'],
  ['Şarkının adını tamamla: “Toz ___”','Pembe',['Duman','Mavi','Bulutu'],'“Toz Pembe” 3 Temmuz 2026’da çıktı.'],
  ['Nisan 2026’da çıkan şarkıyı tamamla: “Daha ___”','İyi',['Güzel','Yakın','Erken'],'“Daha İyi” Türkiye listesinde bir numara oldu.'],
  ['“Yaşanacaksa”, Çıtır Kızlar’ın bir şarkısından bölüm içeriyor. O şarkının adını tamamla: “Yaşanacaksa ___”','Yaşanacak',['Yaşansın','Yaşarız','Yaşandı'],'Çıtır Kızlar’ın şarkısı “Yaşanacaksa Yaşanacak”.'],
  ['“Amatör”ün İngilizce sürümünün adı ne?','Amateur',['Beginner','Rookie','Lover'],'“Amateur” 19 Aralık 2025’te çıktı.'],
  ['Hangi şarkı, uzak duramadığı birini zar ve oyun benzetmesiyle anlatıyor?','Hileli',['Snap','Durma','Tralala'],'“Hileli”de Ajda Pekkan da var.'],
  ['Hangi şarkıda eski sevgili geceleri hâlâ onu arıyor, o ise çoktan yoluna bakmış?','Arıyo',['Toz Pembe','Snap','Başrol Sensin'],'“Arıyo” 11 Nisan 2025’te çıktı.'],
  ['Hangi şarkıda, terk eden eski sevgili şimdi onu düşlerinde arıyor?','Rüya',['KTS','Hayır','Tralala'],'“Rüya” Winx Club için hazırlandı.'],
  ['Hangi şarkı, umutla başlayıp sönen bir aşkı anlatıyor?','Zamansızdık',['Hileli','Snap','Manifest'],'“Zamansızdık” grubun ilk şarkısı.'],
  ['Hangisi Manifestival albümünde yer almıyor?','Amatör',['Snap','Zehir','Durma'],'“Amatör” albümden sonra, Aralık 2025’te çıktı.'],
  ['Bu şarkılardan hangisi önce çıktı?','Daha İyi',['Hileli','Toz Pembe','Tralala'],'“Daha İyi” 3 Nisan 2026’da çıktı.'],
  ['Manifestival’de “Intro”dan hemen sonra hangi şarkı geliyor?','Snap',['KTS','Arıyo','Durma'],'“Snap” albümün ikinci parçası.'],
  ['Hangisi daha uzun?','Durma',['Zehir','Snap','Hayır'],'“Durma” 3 dakika 11 saniye.'],
  ['Hangisi daha kısa?','Hayır',['Arıyo','KTS','Zamansızdık'],'“Hayır” 2 dakika 16 saniye.'],
  ['Hangi şarkı Winx Club için hazırlandı?','Rüya',['Toz Pembe','Snap','Daha İyi'],'“Rüya” 2 Ekim 2025’te çıktı.'],
  ['Tamamla: “pVg” şarkısında gruba Motive ve ___ eşlik ediyor.','Pango',['Zeki Arkun','AYDEED','Ajda Pekkan'],'Canlı remiks 24 Temmuz 2026’da çıktı.'],
  ['Tamamla: “Arıyo (___ Remix)”','Zeki Arkun',['Motive','AYDEED','Pango'],'Remiks, albümün deluxe sürümünde.'],
  ['Tamamla: “Hayır (___ Remix)”','AYDEED',['Motive','Zeki Arkun','Pango'],'Remiks, albümün deluxe sürümünde.'],
  ['Deluxe albümü düşün ve tamamla: “Zehir (___ Remix)”','Motive',['AYDEED','Zeki Arkun','Ajda Pekkan'],'Arem & Arman’ın remiksi ise ayrı tekli olarak çıktı.'],
  ['Tamamla: “Rampapapam (___ Remix)”','Arem & Arman',['Motive','AYDEED','Zeki Arkun'],'Remiks, albümün deluxe sürümünde.'],
  ['16 Mayıs 2025’te hangi şarkı çıktı?','KTS',['Snap','Arıyo','Rüya'],'“Snap” iki hafta sonra geldi.'],
  ['30 Mayıs 2025’te hangi şarkı çıktı?','Snap',['KTS','Amatör','Rüya'],'Albümden önceki son tekliydi.'],
  ['Aralık 2025’in başında hangi şarkı çıktı?','Amatör',['Rüya','Daha İyi','Başrol Sensin'],'“Amatör” 5 Aralık 2025’te çıktı.'],
  ['“Hileli”den sonra gelen tekli hangisi?','Toz Pembe',['Daha İyi','Amatör','Başrol Sensin'],'“Hileli” mayısta, “Toz Pembe” temmuzda çıktı.'],
  ['Hangi şarkıda Çıtır Kızlar’ın 90’lardaki yorumundan bir bölüm var?','Yaşanacaksa',['Zehir','Durma','Hayır'],'“Yaşanacaksa” Manifestival’in dokuzuncu parçası.'],
  ['Hangisinin Arem & Arman remiksi ayrı tekli olarak çıktı?','Manifest',['Durma','Snap','Tralala'],'Remiks 27 Şubat 2026’da çıktı.'],
  ['Hangisi Türkiye listesinde bir numaraya çıktı?','Toz Pembe',['Snap','KTS','Amatör'],'“Daha İyi” ve “Hileli” de zirveyi gördü.'],
  ['“Yaşanacaksa” Türkiye listesinde en fazla kaçıncı oldu?','2',['1','5','8'],'Zirveyi bir sırayla kaçırdı.'],
  ['Deluxe albümde hangi parçanın uzatılmış sürümü var?','Outro',['Intro','Snap','KTS'],'Adı “Outro (Extended Version)”.'],
  ['Manifestival’in üçüncü parçası hangisi?','KTS',['Snap','Zehir','Durma'],'“KTS” albümde “Snap”ten sonra geliyor.'],
  ['Albümde “Arıyo”dan hemen sonra hangi şarkı geliyor?','Manifest',['KTS','Hayır','Zehir'],'“Manifest” albümün beşinci parçası.'],
  ['Albümde “Outro”dan hemen önce hangi şarkı var?','Durma',['Yaşanacaksa','Hayır','Zehir'],'“Durma” onuncu, “Outro” on birinci parça.'],
  ['Manifestival’in sekizinci parçası hangisi?','Zamansızdık',['Arıyo','Snap','KTS'],'Grubun ilk şarkısı albümde sekizinci sırada.'],
  ['Albümde üç dakikayı geçen iki parça var: “Durma” ve hangisi?','Zehir',['Snap','Manifest','KTS'],'“Zehir” 3 dakika 3 saniye.'],
  ['Manifestival’in en kısa parçası hangisi?','Intro',['Outro','Hayır','Arıyo'],'“Intro” 1 dakika 10 saniye.'],
  ['“Snap” ne kadar sürüyor?','2:57',['1:31','2:16','3:11'],'“Snap” üç dakikanın hemen altında.'],
  ['Wembley konserinden bir hafta önce hangi şarkı çıktı?','Tralala',['Toz Pembe','Rüya','Amatör'],'“Tralala” 9 Ekim 2026’da, konser 16 Ekim’deydi.'],
  ['8 Mayıs 2026’da hangi şarkı çıktı?','Hileli',['Daha İyi','Toz Pembe','Başrol Sensin'],'Şarkıda Ajda Pekkan da söylüyor.'],
  ['2026’nın ilk yeni şarkısı hangisiydi?','Başrol Sensin',['Daha İyi','Hileli','Toz Pembe'],'“Başrol Sensin” 13 Şubat 2026’da geldi.'],
  ['Bu şarkılardan hangisi en son çıktı?','Toz Pembe',['Hileli','Daha İyi','Rüya'],'“Toz Pembe” Temmuz 2026 şarkısı.'],
  ['Hangi şarkı Manifestival’den sonra çıktı?','Rüya',['Zehir','Durma','Hayır'],'“Rüya” albümden yaklaşık dört ay sonra geldi.'],
  ['Hangisi Manifestival albümünde yer alıyor?','Hayır',['Amatör','Rüya','Hileli'],'“Hayır” albümün yedinci parçası.'],
  ['Adını gruptan alan “Manifest” albümde kaçıncı sırada?','5',['2','7','9'],'“Manifest”, “Arıyo” ile “Zehir”in arasında.'],
  ['Deluxe sürümde remiksi olan hangi şarkı, albümün ilk halinde yer almıyordu?','Rampapapam',['Arıyo','Zehir','Hayır'],'“Rampapapam” remiksini Arem & Arman yaptı.'],
  ['Manifestival’in ilk sürümünde kaç parça var?','11',['8','10','14'],'İlk parça “Intro”, son parça “Outro”.'],
  ['Grubun ikinci şarkısı hangisi?','Arıyo',['Snap','KTS','Rüya'],'“Zamansızdık”tan yaklaşık iki ay sonra çıktı.'],
  ['Nisan ayında çıkan iki şarkı var: “Arıyo” ve hangisi?','Daha İyi',['Hileli','Rüya','Snap'],'“Arıyo” 2025’in, “Daha İyi” 2026’nın nisanında çıktı.'],
  ['Bu dört parçadan en kısası hangisi?','KTS',['Snap','Zehir','Zamansızdık'],'“KTS” 2 dakika 46 saniye.'],
  ['“Amatör” Türkiye listesinde en fazla kaçıncı oldu?','5',['1','3','10'],'Şarkı Aralık 2025’te çıktı.']]},
 {id:'uye',ad:'Ben kimim?',alt:'Üyeler hakkında bilmeceler.',c:'#fff0a3',t:'#43061f',sorular:[
  ['Gruptan önce Pinkeu adıyla solo şarkılar yaptım. Ben kimim?','Hilal Yelekçi',['Lidya Pınar','Mina Solak','Sueda Uluca'],'Kliplerinde Mina ve Zeynep de dans etmişti.'],
  ['Altı kız içinde İzmir’de doğan tek kişiyim. Ben kimim?','Mina Solak',['Esin Bahat','Zeynep Sude Oktay','Lidya Pınar'],'Diğer beş üye İstanbul doğumlu.'],
  ['Dans sporunda lisanslı sporcu olarak yarıştım. Ben kimim?','Esin Bahat',['Hilal Yelekçi','Sueda Uluca','Lidya Pınar'],'Esin üniversitede dört yıl dans sporu eğitimi aldı.'],
  ['Çocukluğumdan beri buz pateniyle ilgileniyorum. Ben kimim?','Lidya Pınar',['Mina Solak','Esin Bahat','Zeynep Sude Oktay'],'Lidya piyano ve solfej eğitimi de aldı.'],
  ['2018’den beri Elements of Dans Co. ile dans ediyorum. Ben kimim?','Zeynep Sude Oktay',['Sueda Uluca','Hilal Yelekçi','Mina Solak'],'Zeynep’in ana tarzı hip hop ve sokak dansları.'],
  ['Üniversitede bölümüm Bilgisayar Mühendisliği. Ben kimim?','Hilal Yelekçi',['Zeynep Sude Oktay','Esin Bahat','Sueda Uluca'],'Hilal’in üniversitesi İTÜ.'],
  ['Grubun en genç üyesiyim. Ben kimim?','Sueda Uluca',['Lidya Pınar','Hilal Yelekçi','Mina Solak'],'Sueda 23 Ağustos 2004 doğumlu.'],
  ['En sevdiğim kitap “Nietzsche Ağladığında”. Ben kimim?','Esin Bahat',['Lidya Pınar','Mina Solak','Zeynep Sude Oktay'],'Esin psikoloji mezunu.'],
  ['Bölümüm Rus Dili ve Edebiyatı. Ben kimim?','Lidya Pınar',['Sueda Uluca','Mina Solak','Hilal Yelekçi'],'Lidya’nın üniversitesi Yeditepe.'],
  ['Gruptaki rengim kırmızı. Ben kimim?','Mina Solak',['Sueda Uluca','Esin Bahat','Zeynep Sude Oktay'],'Mina’nın kart numarası 4.'],
  ['Gruptaki rengim mor. Ben kimim?','Hilal Yelekçi',['Lidya Pınar','Zeynep Sude Oktay','Sueda Uluca'],'Hilal moru güç ve özgürlükle özdeşleştiriyor.'],
  ['Gruptaki rengim pembe. Ben kimim?','Lidya Pınar',['Mina Solak','Hilal Yelekçi','Esin Bahat'],'Lidya en rahat pembede hissediyor.'],
  ['Gruptaki rengim mavi. Ben kimim?','Zeynep Sude Oktay',['Sueda Uluca','Hilal Yelekçi','Lidya Pınar'],'Mavi Zeynep’e doğallığı çağrıştırıyor.'],
  ['Gruptaki rengim sarı. Ben kimim?','Esin Bahat',['Sueda Uluca','Lidya Pınar','Mina Solak'],'Esin’in kart numarası 6.'],
  ['Gruptaki rengim yeşil. Ben kimim?','Sueda Uluca',['Zeynep Sude Oktay','Mina Solak','Hilal Yelekçi'],'Sueda’nın kart numarası 1.'],
  ['Yaşça grubun en büyüğüyüm. Ben kimim?','Mina Solak',['Esin Bahat','Hilal Yelekçi','Zeynep Sude Oktay'],'Mina 16 Mayıs 2000 doğumlu.'],
  ['Magma Gençlik Korosu’nda şarkı söyledim. Ben kimim?','Sueda Uluca',['Lidya Pınar','Esin Bahat','Mina Solak'],'Sueda grubun ana vokali.'],
  ['Dansa ilkokulda halk oyunlarıyla başladım. Ben kimim?','Esin Bahat',['Zeynep Sude Oktay','Mina Solak','Sueda Uluca'],'Esin lisede salsa ve bachata yaptı.'],
  ['Dansa 15 yaşında bale ve modern dansla başladım. Ben kimim?','Mina Solak',['Esin Bahat','Lidya Pınar','Hilal Yelekçi'],'Mina sonra Latin danslarına geçti.'],
  ['Gruptan önce çocuk oyunculuğu yaptım. Ben kimim?','Lidya Pınar',['Sueda Uluca','Zeynep Sude Oktay','Hilal Yelekçi'],'Lidya müzikallerde de sahneye çıktı.'],
  ['Psikoloji mezunuyum. Ben kimim?','Esin Bahat',['Lidya Pınar','Mina Solak','Zeynep Sude Oktay'],'Esin Doğuş Üniversitesi’nde okudu.'],
  ['Bölümüm Sanat ve Kültür Yönetimi. Ben kimim?','Mina Solak',['Zeynep Sude Oktay','Esin Bahat','Sueda Uluca'],'Mina’nın üniversitesi İstanbul Bilgi.'],
  ['Bölümüm Halkla İlişkiler ve Tanıtım. Ben kimim?','Zeynep Sude Oktay',['Hilal Yelekçi','Esin Bahat','Lidya Pınar'],'Zeynep’in üniversitesi Marmara.'],
  ['Grubun ana dansçısıyım. Ben kimim?','Esin Bahat',['Hilal Yelekçi','Sueda Uluca','Lidya Pınar'],'Hilal ise lider dansçı.'],
  ['Grubun lider vokaliyim. Ben kimim?','Lidya Pınar',['Sueda Uluca','Mina Solak','Zeynep Sude Oktay'],'Sueda ise ana vokal.'],
  ['Grubun lider dansçısıyım. Ben kimim?','Hilal Yelekçi',['Esin Bahat','Lidya Pınar','Mina Solak'],'Esin ise ana dansçı.'],
  ['Stilimi “eforsuz iddialı” diye tanımlıyorum. Ben kimim?','Mina Solak',['Lidya Pınar','Zeynep Sude Oktay','Hilal Yelekçi'],'Mina siyah, beyaz ve kırmızıdan vazgeçmiyor.'],
  ['Pastel tonları, fırfırı ve danteli seviyorum. Ben kimim?','Lidya Pınar',['Esin Bahat','Zeynep Sude Oktay','Sueda Uluca'],'Lidya’nın rengi de pembe.'],
  ['Doğum günüm 20 Mayıs. Ben kimim?','Hilal Yelekçi',['Mina Solak','Sueda Uluca','Esin Bahat'],'Hilal 2001 doğumlu.'],
  ['Doğum günüm 18 Nisan. Ben kimim?','Zeynep Sude Oktay',['Hilal Yelekçi','Lidya Pınar','Esin Bahat'],'Zeynep 2001 doğumlu.'],
  ['Üniversitede İletişim Tasarımı okudum. Ben kimim?','Sueda Uluca',['Hilal Yelekçi','Zeynep Sude Oktay','Mina Solak'],'Sueda’nın üniversitesi Özyeğin.'],
  ['Stilim “street chic”. Ben kimim?','Sueda Uluca',['Esin Bahat','Lidya Pınar','Hilal Yelekçi'],'Zeynep’inki ise rahat ve salaş sokak stili.'],
  ['2023’ten beri dans eğitmenliği de yapıyorum. Ben kimim?','Sueda Uluca',['Lidya Pınar','Zeynep Sude Oktay','Hilal Yelekçi'],'Sueda’nın yaklaşık on yıllık dans geçmişi var.'],
  ['Doğum günüm 23 Ağustos. Ben kimim?','Sueda Uluca',['Esin Bahat','Lidya Pınar','Zeynep Sude Oktay'],'Esin’in doğum günü de ağustosta, ayın 9’unda.'],
  ['Dans geçmişimde high heels ve street jazz’ın yanında K-pop da var. Ben kimim?','Hilal Yelekçi',['Zeynep Sude Oktay','Mina Solak','Esin Bahat'],'Hilal’in solo şarkıları da K-pop tarzındaydı.'],
  ['Frankfurt konseri tam doğum günüme denk geliyor. Ben kimim?','Hilal Yelekçi',['Mina Solak','Esin Bahat','Sueda Uluca'],'Konser 20 Mayıs 2027’de, Hilal o gün 26 yaşına giriyor.'],
  ['Hamburg konseri tam doğum günüme denk geliyor. Ben kimim?','Mina Solak',['Hilal Yelekçi','Zeynep Sude Oktay','Lidya Pınar'],'Konser 16 Mayıs 2027’de, Mina o gün 27 yaşına giriyor.'],
  ['Küçük yaşta piyano ve solfej dersi aldım. Ben kimim?','Lidya Pınar',['Sueda Uluca','Hilal Yelekçi','Esin Bahat'],'Lidya grubun lider vokali.'],
  ['Doğum günüm 24 Haziran. Ben kimim?','Lidya Pınar',['Sueda Uluca','Zeynep Sude Oktay','Mina Solak'],'Lidya 2003 doğumlu.'],
  ['Gruptan önce müzikallerde sahneye çıktım. Ben kimim?','Lidya Pınar',['Mina Solak','Hilal Yelekçi','Esin Bahat'],'Müzikaller Lidya’nın müzik geçmişinin bir parçası.'],
  ['Kart numaram 3. Ben kimim?','Lidya Pınar',['Zeynep Sude Oktay','Sueda Uluca','Esin Bahat'],'Amatör kartlarında 3 numara Lidya’nın.'],
  ['En çok dinlediklerim arasında alternatif rock ve Latin pop var. Ben kimim?','Mina Solak',['Esin Bahat','Hilal Yelekçi','Sueda Uluca'],'Mina pop ve R&B de dinliyor.'],
  ['Stilim rahat ve salaş sokak stili. Ben kimim?','Zeynep Sude Oktay',['Mina Solak','Esin Bahat','Lidya Pınar'],'Zeynep’in dans tarzı da sokaktan geliyor: hip hop.'],
  ['Marmara Üniversitesi’nde okudum. Ben kimim?','Zeynep Sude Oktay',['Esin Bahat','Lidya Pınar','Mina Solak'],'Diğer üyelerin hepsi başka üniversitelerde okudu.'],
  ['Kart numaram 5. Ben kimim?','Zeynep Sude Oktay',['Hilal Yelekçi','Lidya Pınar','Mina Solak'],'Zeynep’in kartının rengi mavi.'],
  ['Kart numaram 2. Ben kimim?','Hilal Yelekçi',['Sueda Uluca','Zeynep Sude Oktay','Esin Bahat'],'Hilal’in kartının rengi mor.'],
  ['Doğum günüm 9 Ağustos. Ben kimim?','Esin Bahat',['Sueda Uluca','Mina Solak','Zeynep Sude Oktay'],'Esin 2000 doğumlu.'],
  ['Stilimi “sade ama cesur” diye anlatıyorum. Ben kimim?','Esin Bahat',['Sueda Uluca','Lidya Pınar','Zeynep Sude Oktay'],'“Eforsuz iddialı” diyen ise Mina.'],
  ['En çok alternatif R&B dinliyorum. Ben kimim?','Esin Bahat',['Mina Solak','Lidya Pınar','Zeynep Sude Oktay'],'Esin pop da dinliyor.'],
  ['Lisede hem salsa hem bachata yaptım. Ben kimim?','Esin Bahat',['Hilal Yelekçi','Zeynep Sude Oktay','Sueda Uluca'],'Esin dansa ilkokulda halk oyunlarıyla başlamıştı.']]},
 {id:'genel',ad:'manifest bilgisi',alt:'Kuruluş, albüm, konserler ve fazlası.',c:'#43061f',t:'#fff',sorular:[
  ['manifest hangi yarışmayla kuruldu?','Big5 Türkiye',['O Ses Türkiye','Popstar','X Factor'],'Yarışma YouTube’da yayımlandı.'],
  ['Grup ilk planda kaç kişilik olacaktı?','5',['4','6','7'],'Finalde plan değişti ve altı kişi seçildi.'],
  ['Grubun ilk şarkısı hangisi?','Zamansızdık',['Snap','Arıyo','KTS'],'7 Şubat 2025’te çıktı.'],
  ['İlk albümün adı ne?','Manifestival',['Toz Pembe','Amatör','Big5'],'13 Haziran 2025’te çıktı.'],
  ['İlk konser nerede yapıldı?','Jolly Joker Arena',['Harbiye Açıkhava','KüçükÇiftlik Park','Festival Park Yenikapı'],'Tarih 16 Şubat 2025’ti.'],
  ['“Hileli”yi kiminle söylediler?','Ajda Pekkan',['Sezen Aksu','Hadise','Sertab Erener'],'Şarkı Türkiye listesinde bir numara oldu.'],
  ['Wembley’deki konser hangi ay yapıldı?','Ekim 2026',['Haziran 2026','Ağustos 2026','Aralık 2026'],'Tarih 16 Ekim 2026’ydı.'],
  ['Grubun ilk İngilizce şarkısı hangisi?','Tralala',['Hileli','Rüya','Toz Pembe'],'9 Ekim 2026’da çıktı.'],
  ['Manifest Kızları Burs Fonu hangi kurumla kuruldu?','Türk Eğitim Vakfı',['TEMA','Darüşşafaka','LÖSEV'],'Fon öğrencilere destek oluyor.'],
  ['2027 Avrupa turnesi hangi şehirde başlıyor?','Hamburg',['Berlin','Amsterdam','Köln'],'İlk konser 16 Mayıs 2027’de.'],
  ['Big5 Türkiye’de kampa kaç yarışmacı girdi?','15',['8','20','30'],'Kampın sonunda altı kişi seçildi.'],
  ['Grubun kurucusu ve menajeri kim?','Tolga Akış',['Gülçin Ergül','Enes Abdulla','Zeki Arkun'],'Grubu Hypers çatısı altında kurdu.'],
  ['Grubun fikri hangi yıl doğdu?','2023',['2020','2021','2025'],'Yarışma ertesi yıl başladı.'],
  ['Big5 jürisindeki Gülçin Ergül eskiden hangi gruptaydı?','Hepsi',['Çıtır Kızlar','Athena','Yüksek Sadakat'],'Ergül, ilk konserde de sahneye çıktı.'],
  ['Big5 Türkiye nerede yayımlandı?','YouTube',['Netflix','TRT 1','Show TV'],'Yarışmayı Hypers hazırladı.'],
  ['Big5 Türkiye ne zaman başladı?','Eylül 2024',['Ocak 2023','Şubat 2025','Haziran 2025'],'İlk şarkı yaklaşık beş ay sonra çıktı.'],
  ['Manifestival, Türkiye dışında hangi ülkede listeye zirveden girdi?','Azerbaycan',['Almanya','Yunanistan','Kosova'],'Albüm iki ülkede birden bir numara oldu.'],
  ['Haziran 2025’teki iki günlük festivalde yaklaşık kaç bilet satıldı?','25.000',['5.000','10.000','60.000'],'Festival İstanbul’da yapıldı.'],
  ['Londra’daki büyük konser hangi salondaydı?','OVO Arena Wembley',['O2 Arena','Royal Albert Hall','Alexandra Palace'],'Grubun ilk İngiltere konseriydi.'],
  ['Wembley’de hangi Spice Girls şarkısını söylediler?','Wannabe',['Stop','Viva Forever','2 Become 1'],'Setlistte başka yabancı şarkılar da vardı.'],
  ['Sahneye çıktıkları Sunny Hill Festivali hangi şehirde yapıldı?','Priştine',['Üsküp','Tiran','Saraybosna'],'Festival Kosova’nın başkentinde yapılıyor.'],
  ['Sunny Hill’de hangi yıldızdan hemen önce çaldılar?','Katy Perry',['Lady Gaga','Rihanna','Adele'],'Festival 2026 yazındaydı.'],
  ['2027 Avrupa turnesinde kaç konser duyuruldu?','6',['3','9','12'],'Konserler üç ülkede.'],
  ['2027 Avrupa turnesi hangi şehirde bitiyor?','Brüksel',['Amsterdam','Berlin','Frankfurt'],'Son konser 26 Mayıs 2027’de.'],
  ['Amsterdam konseri hangi salonda?','Ziggo Dome',['ING Arena','Uber Arena','Barclays Arena'],'Konser 25 Mayıs 2027’de.'],
  ['Berlin konseri hangi salonda?','Uber Arena',['Festhalle','LANXESS Arena','Ziggo Dome'],'Konser 23 Mayıs 2027’de.'],
  ['2027 Avrupa turnesinin konuk grubu kim?','XO',['Hepsi','Little Mix','Katseye'],'XO, turnede manifest’ten önce sahneye çıkacak.'],
  ['İlk albüm hangi ay çıktı?','Haziran 2025',['Şubat 2025','Ekim 2025','Aralık 2025'],'Tarih 13 Haziran 2025’ti.'],
  ['Manifestival’in deluxe sürümü ne zaman çıktı?','Eylül 2025',['Temmuz 2025','Aralık 2025','Şubat 2026'],'Deluxe sürüme remiksler eklendi.'],
  ['2027 Avrupa turnesi hangi ayda?','Mayıs',['Ocak','Mart','Eylül'],'İlk ve son konser arasında 10 gün var.'],
  ['2027 Avrupa turnesi kaç ülkeye uğruyor?','3',['2','4','6'],'Almanya, Hollanda ve Belçika.'],
  ['Köln konseri hangi salonda?','LANXESS Arena',['Festhalle','Uber Arena','ING Arena'],'Konser 17 Mayıs 2027’de.'],
  ['Frankfurt konseri hangi salonda?','Festhalle',['Barclays Arena','Ziggo Dome','Uber Arena'],'Konser 20 Mayıs 2027’de.'],
  ['Brüksel konseri hangi salonda?','ING Arena',['LANXESS Arena','Ziggo Dome','Festhalle'],'Konser 26 Mayıs 2027’de.'],
  ['2027 turnesinde Hamburg’dan bir gün sonra hangi şehir var?','Köln',['Berlin','Frankfurt','Amsterdam'],'Hamburg 16, Köln 17 Mayıs’ta.'],
  ['2027 turnesinde Almanya’da kaç konser var?','4',['2','3','5'],'Hamburg, Köln, Frankfurt ve Berlin.'],
  ['Mayıs 2026’da Ülker Arena’da art arda kaç gece sahneye çıktılar?','4',['1','2','6'],'Dört gecede toplam 50.000’den fazla kişi geldi.'],
  ['24 Aralık 2026’daki Münih konseri hangi salondaydı?','Zenith',['Olympiahalle','Festhalle','Tonhalle'],'Düsseldorf konserinden 12 gün sonraydı.'],
  ['12 Aralık 2026’da hangi şehirde sahneye çıktılar?','Düsseldorf',['Münih','Köln','Hamburg'],'Salon Mitsubishi Electric Halle’ydi.'],
  ['Haziran 2026’da Hollanda’nın hangi şehrinde konser verdiler?','Rotterdam',['Amsterdam','Utrecht','Eindhoven'],'Konser 13 Haziran 2026’da Ahoy’daydı.'],
  ['2026 yazında Manifestival İstanbul’dan başka hangi şehirde yapıldı?','İzmir',['Antalya','Bodrum','Adana'],'İzmir’deki festival ağustosun sonunda üç gün sürdü.'],
  ['İzmir’deki Manifestival nerede yapıldı?','Kültürpark',['İzmir Arena','Life Park','Festival Park Yenikapı'],'Tarih 28-30 Ağustos 2026’ydı.'],
  ['İlk Manifestival nerede yapıldı?','Life Park',['Kültürpark','Ülker Arena','KüçükÇiftlik Park'],'28 ve 29 Haziran 2025’te, İstanbul’da.'],
  ['Burs fonu hangi sahnedeki konserde duyuruldu?','Harbiye Cemil Topuzlu Açıkhava Tiyatrosu',['Life Park','Ülker Arena','Jolly Joker Arena'],'Konser 19 Temmuz 2025’teydi.'],
  ['Belediyeye göre İzmir’deki Manifestival’e yaklaşık kaç kişi geldi?','30.000',['10.000','50.000','90.000'],'Festival 2026 ağustosundaydı.'],
  ['Wembley’de çekilen Netflix belgeseli kaç bölüm olacak?','6',['3','8','10'],'Çekimler Ekim 2026’daki konserde yapılıyordu.'],
  ['Ağustos 2026’da grubun hangi şehre taşınacağı açıklandı?','Londra',['Berlin','New York','Paris'],'Haberi Tolga Akış duyurdu.'],
  ['Big5 Türkiye elemeleri ses ve dansta kaç aşamadan oluşuyordu?','3',['1','5','7'],'Elemeleri geçen 15 yarışmacı kampa girdi.'],
  ['Grubu hangi şirket kurdu?','Hypers',['Netflix','Sony Music','Universal Music'],'Hypers, Tolga Akış’ın medya şirketi.'],
  ['Yenikapı’daki Manifestival XL ne zaman yapıldı?','Temmuz 2026',['Haziran 2025','Mart 2026','Ekim 2026'],'Tarih 10-12 Temmuz 2026’ydı.']]}];
// Test: her sorunun altı cevabı sırasıyla kizlar listesindeki üyelere yazılır (Sueda, Hilal, Lidya, Mina, Zeynep, Esin)
const test=KISILIK.soru;
// Galeriye fotoğraf eklemek: README, "Karanlık oda". dik: dikey baskı, konum: kırpılınca görünen yer (0 üst, 1 alt), kapak: ipte duran fotoğrafın sırası
const galeri=[{id:'kartlar',ad:'Amatör kartları',alt:'Altı üye, altı renk',kapak:4,foto:kizlar.map(k=>({yol:`photos/${k.id}.webp`,yazi:k.ad,dik:1,konum:.06}))},
 {id:'yaris',ad:'Yarış gecesi',alt:'Açılış sahnemizden kareler',foto:['Izgarada bekleyiş','Bir, iki, üç','Dört, beş, altı','Işıklar yandı','Kalkış','İlk viraj','Yan yana'].map((y,i)=>({yol:`photos/yaris/${i+1}.webp`,yazi:y}))}];
// Haber eklemek için listeye satır ekle: [tarih, başlık, metin, kaynak adı, kaynak adresi]
const haberler=[
 ['2026-12-07','İlk Avrupa arena turnesi duyuruldu','manifest Mayıs 2027’de Almanya, Hollanda ve Belçika’da altı konser verecek. Turne 16 Mayıs’ta Hamburg’da başlıyor.','Rezerve','https://rezervestation.com/manifest-avrupa-turnesini-duyurdu/'],
 ['2026-10-16','Wembley’de ilk İngiltere konseri','Grup OVO Arena Wembley’de sahneye çıktı ve Spice Girls’ün “Wannabe”sini de söyledi. Konserde Netflix için altı bölümlük bir belgesel çekiliyordu.','Haberler.com','https://www.haberler.com/dunya/manifest-wembley-arena-daki-ilk-ingiltere-20341813-haberi/'],
 ['2026-10-09','İlk İngilizce şarkı “Tralala” çıktı','Şarkı, Wembley konserinden bir hafta önce yayımlandı.','Euronews','https://tr.euronews.com/2026/09/26/manifest-ilk-ingilizce-sarki-ve-ilk-ingiltere-konseri-ile-londrada-yeni-donemine-basliyor'],
 ['2026-08-03','Grubun Londra’ya taşınacağı açıklandı','Tolga Akış, üyelerin eylülde Londra’ya taşınacağını duyurdu.','NTV','https://www.ntv.com.tr/yasam/galeri-manifest-grubu-turkiyeden-ayriliyor-surpriz-karari-menajerleri-acikladi-1735794'],
 ['2026-08-02','Sunny Hill’de Katy Perry’den önce sahnedeydiler','Grup, Priştine’deki festivalde Katy Perry’den hemen önce çaldı.','Milliyet','https://www.milliyet.com.tr/pazar/manifestin-toz-pembe-dunyasina-daldik-7633494']];
const tum=[...galeri,...ICERIK.album].flatMap(g=>g.foto||[]);
const kaynak=[['setlist.fm','https://www.setlist.fm/setlists/manifest-2390c07b.html'],['fancam.tr','https://fancam.tr/sanatci/manifest'],['GZT26','https://www.gzt26.com/manifestten-eskisehirde-unutulmaz-konser-cosku-dolu-bir-gece-yasandi'],['Kent Gazetesi','https://www.kentgazetesi.com/bursada-manifest-ruzgari-binlerce-genc-as-merkezde-bulustu/'],['Gecce','https://www.gecce.com.tr/haber/manifest-kibrista-iki-gece-ust-uste-sahne-aldi-surprizlerimiz-var-334157.html'],['MLBB Esports','https://mlbbesports.com/tickets'],['İzmir’de Son Dakika','https://www.izmirdesondakika.com.tr/manifestin-izmir-konserinde-izdiham-yaklasik-30-bin-kisi-kulturparka-akin-etti'],['Politikam','https://www.politikam.com/manifest-ulker-arena-4-gunluk-konser-serisi-tamamlandi-teknik-detaylar-ve-turne-takvimi'],['regioactive','https://www.regioactive.de/konzert/manifest-muenchen-zenith-die-kulturhalle-2026-12-24-HF17knKCNC'],['Barclays Arena','https://www.barclays-arena.de/events/manifest'],['LANXESS arena','https://www.lanxess-arena.de/besucherinfos/hinweise-zum-einlass'],['Festhalle','https://festhalle.messefrankfurt.com/frankfurt/en/visitors.html'],['Uber Arena','https://www.uber-arena.de/en/faqs'],['Ziggo Dome','https://www.ziggodome.nl/belangrijk/'],['Concertteam','https://concertteam.de/events/manifest-2027-05-17'],['ING Arena','https://ing.arena.brussels/en/show/manifest/'],['Friendly Fire','https://friendlyfire.nl/events/manifest/'],['Kprofiles','https://kprofiles.com/manifest-discography/'],['Wikipedia (albüm)','https://en.wikipedia.org/wiki/Manifestival'],['Wikipedia','https://en.wikipedia.org/wiki/Manifest_(band)'],['Biyografiler','https://www.biyografiler.com/kimdir/manifest-(muzik-grubu)'],['Listelist','https://listelist.com/manifest-grubu-uyeleri'],['Milliyet','https://www.milliyet.com.tr/pazar/manifestin-toz-pembe-dunyasina-daldik-7633494'],['Clash','https://www.clashmusic.com/?p=463379'],['Hürriyet','https://www.hurriyet.com.tr/kelebek/hurriyet-pazar/globale-turk-kimligimizi-de-yanimizda-tasiyarak-acilmak-istiyoruz-43345727'],['bianet','https://bianet.org/yazi/turkiyenin-yeni-kiz-grubu-manifest-310955'],['Karar','https://www.karar.com/hayat-haberleri/t-pop-ruzgari-k-pop-modelini-turkiyeye-tasiyan-manifest-listelerin-1987605'],['Power Türk','https://www.powerapp.com.tr/powerturk/muzik/muzik-haber/manifest-wembleyde-dolu-salona-cikti.html'],['Euronews','https://tr.euronews.com/2026/09/26/manifest-ilk-ingilizce-sarki-ve-ilk-ingiltere-konseri-ile-londrada-yeni-donemine-basliyor'],['Rezerve','https://rezervestation.com/manifest-avrupa-turnesini-duyurdu/']];

const pic=k=>`<img class="pic" src="photos/${k.id}.webp" width="740" height="1190" loading="lazy" decoding="async" alt="${t('{0} kartı',k.ad)}">`;
const tumGecmis=[...konser.filter(k=>gunu(k)<bugun).map(k=>[k.gun,'',k.sehir,k.ulke,k.salon,'']),...gecmis].sort((a,b)=>b[0].localeCompare(a[0]));
const aralik=g=>{const o={day:'numeric',month:'long'},f=new Intl.DateTimeFormat(yerel[dil],o),b=gunu({gun:g[0]});return g[1]?f.formatRange(b,gunu({gun:g[1]})):f.format(b)};
// Üyelerin doğum günleri biyografideki "Doğum" satırından okunur
const dogumlar=()=>kizlar.map(k=>{const[,g,a,y]=/^(\d+) (\S+) (\d+)/.exec(k.bilgi['Doğum']),d=new Date(bugun.getFullYear(),aylar.indexOf(a),+g);if(d<bugun)d.setFullYear(d.getFullYear()+1);return{k,d,kalan:Math.round((d-bugun)/864e5),yas:d.getFullYear()-y}}).sort((a,b)=>a.d-b.d);
const kac=sirada[0]&&Math.round((gunu(sirada[0])-bugun)/864e5);
// iPhone ve bilgisayar takvim/ klasöründeki dosyayı açar. Android bu dosyayı her zaman açamadığı için orada Google Takvim'e gidilir.
const ANDROID=/Android/i.test(navigator.userAgent);
const takvim=k=>{
 if(!ANDROID)return`takvim/${k.gun}.ics`;
 const g=k.gun.replace(/-/g,''),s=/onser (\d+)\.(\d+)/.exec(k.saat);
 const ert=new Date(Date.parse(k.gun)+864e5).toISOString().slice(0,10).replace(/-/g,'');
 return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:`manifest, ${t(k.sehir)}`,location:`${k.salon}, ${t(k.sehir)}`,ctz:'Europe/Berlin',dates:s?`${g}T${s[1]}${s[2]}00/${g}T${+s[1]+2}${s[2]}00`:`${g}/${ert}`}).toString().replace(/&/g,'&amp;');
};
// Veriden çizilen her şey; dil değişince yeniden çalışır
let kizCiz;{
// Dönen üye kartları: direksiyon çevrildikçe sıradaki kart kendi etrafında dönerek öne gelir.
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let yer=0,hedefYer=0,kare3=0;
const no=k=>kizlar.indexOf(k)+1,mod=(a,b)=>((a%b)+b)%b;
const yuzler=k=>`<span class="ic"><span class="yuz"><img src="photos/neon/${k.id}.webp" loading="lazy" decoding="async" alt="" draggable="false"></span><span class="yuz arka"><img src="photos/neon/${k.id}-arka.webp" loading="lazy" decoding="async" alt="" draggable="false"><strong>${no(k)}</strong><b>${k.ad.split(' ')[0]}</b><span>${t(k.rol)}</span><span>${t(k.bilgi['Doğum']).split(',')[0]}</span></span></span>`;
const kart3=k=>`<button type="button" class="k3" data-id="${k.id}" style="--c:${k.c}" aria-label="${k.ad}">${yuzler(k)}</button>`;
const OK=d=>`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const DIREK=`<svg viewBox="-200 -200 400 400" width="100%" height="100%" aria-hidden="true"><circle r="176" fill="none" stroke="#1d1722" stroke-width="40"/><circle r="176" fill="none" stroke="#3b3043" stroke-width="4"/><circle r="194" fill="none" style="stroke:var(--neon)" stroke-width="4"/><path d="M-160-14h320l-8 46-92 10-34 118h-52l-34-118-92-10z" fill="#241c2a"/><path d="M-12-196h24v40h-24z" fill="#fff0a3"/><circle r="50" fill="#0c090e" style="stroke:var(--neon)" stroke-width="4"/><text y="9" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="15" fill="#fff">manifest</text></svg>`;

kizCiz=()=>{
 const kok=$('cards');kok.className='';
 kok.innerHTML=`<div class="podyum" tabindex="0" role="group" aria-label="${t('Üye kartları, ok tuşlarıyla değiştir')}"><div class="isik"></div><div class="dunya"><div class="direksiyon">${DIREK}</div>${kizlar.map(kart3).join('')}</div></div>
 <div class="alt3"><button type="button" data-yon="-1" aria-label="${t('Önceki üye')}">${OK('M13 3 6 10l7 7')}</button><div aria-live="polite"><h3></h3><p></p></div><button type="button" data-yon="1" aria-label="${t('Sonraki üye')}">${OK('m7 3 7 7-7 7')}</button><a class="pill" style="grid-column:2;justify-self:center"></a></div>`;
 yer=hedefYer=Math.round(hedefYer);olc();yerles();adYaz();
};
const onde=()=>kizlar[mod(Math.round(hedefYer),6)];
const adYaz=()=>{
 const a=document.querySelector('.alt3');if(!a)return;const k=onde();
 a.querySelector('h3').textContent=k.ad;a.querySelector('p').textContent=t(k.rol);
 const g=a.querySelector('.pill');g.href='#'+k.id;g.textContent=t('Profili aç');
 document.querySelector('.podyum').style.setProperty('--c',k.c);
};
// Kartların o anki yeri: d, kartın öndeki yerden kaç sıra geride olduğu. Öğeler ve ölçü bir kez alınır, her karede yalnız transform değişir.
let P=null;
const olc=()=>{const p=document.querySelector('.podyum');P=p&&{w:p.querySelector('.k3').offsetWidth,k:[...p.querySelectorAll('.k3')].map(e=>({e,ic:e.firstElementChild})),v:p.querySelector('.direksiyon')};
 if(P?.v){const b=P.w*2.05;P.v.style.cssText=`width:${b}px;height:${b}px;left:${-b/2}px;top:${P.w*1.95-b/2}px`}};
const yaz3=(k,tr,ic,o,z,tik)=>{
 k.e.style.visibility=o>.02?'':'hidden';if(o<=.02)return;
 k.e.style.transform=tr;k.ic.style.transform=ic;
 if(k.o!==o)k.e.style.opacity=k.o=o;if(k.z!==z)k.e.style.zIndex=k.z=z;if(k.t!==tik){k.t=tik;k.e.style.pointerEvents=tik?'':'none'}
};
const yerles=()=>{
 if(!P)return;const w=P.w;
 P.k.forEach((k,i)=>{
  const d=mod(i-yer+3,6)-3,r=w*1.95,a=d*58,s=1-Math.min(1,Math.abs(d))*.3;
  yaz3(k,`translate3d(0,${r}px,0) rotate(${a}deg) translateY(${-r}px) scale(${s})`,`rotateY(${-(d-Math.round(d))*360}deg)`,Math.max(0,Math.min(1,2.4-Math.abs(d))),Math.round(100-Math.abs(d)*10),Math.abs(d)<=2);
 });
 if(P.v)P.v.style.transform=`rotate(${-yer*58}deg)`;
};
const surdur=()=>{
 if(kare3)return;
 // Hız ekranın yenileme hızına bağlı değil: 60 ve 120 Hz ekranda aynı sürer
 let son=0;
 const adim=z=>{
  const f=hedefYer-yer,dt=son?Math.min(50,z-son):16;son=z;yer=Math.abs(f)<.002||az?hedefYer:yer+f*(1-Math.exp(-dt/140));yerles();
  kare3=yer===hedefYer&&!tut?0:requestAnimationFrame(adim)};
 kare3=requestAnimationFrame(adim);
};
const getir=y=>{hedefYer=y;adYaz();surdur()};

// Profile geçiş: kart ekranda dönerek üye sayfasındaki yerine uçar
const profil=(k,e)=>{
 if(az||!e.animate){location.hash=k.id;return}
 const r=e.querySelector('.yuz').getBoundingClientRect();
 const u=document.createElement('div'),y=document.createElement('div');
 u.className='ucan';y.className='yikama';u.style.cssText=`--c:${k.c};--kw:${r.width}px`;u.innerHTML=yuzler(k);
 y.style.background=`radial-gradient(circle at ${r.x+r.width/2}px ${r.y+r.height/2}px,${k.c},${TEMA.zemin} 70%)`;
 document.body.append(y,u);location.hash=k.id;
 // Adres değişince sayfa çizilir; hedef resim o zaman ölçülür
 addEventListener('hashchange',()=>requestAnimationFrame(()=>{
  const h=document.querySelector('#uye .pic'),b=h.getBoundingClientRect(),o={duration:1050,easing:'cubic-bezier(.5,0,.15,1)',fill:'both'};
  h.style.visibility='hidden';
  u.style.cssText+=`;left:${b.x}px;top:${b.y}px;width:${b.width}px;height:${b.height}px;--kw:${b.width}px`;
  const s=r.height/b.height,dx=r.x+r.width/2-b.x-b.width/2,dy=r.y+r.height/2-b.y-b.height/2;
  u.animate([{transform:`translate(${dx}px,${dy}px) scale(${s})`},{transform:'none'}],o);
  y.animate([{opacity:1},{opacity:0}],{...o,duration:900});
  u.firstElementChild.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(720deg)'}],o).onfinish=()=>{h.style.visibility='';u.remove();y.remove()};
 }),{once:true});
};

let tut=null,surukle=false;
$('cards').addEventListener('click',e=>{
 const yon=e.target.closest('[data-yon]'),c=e.target.closest('.k3'),g=e.target.closest('.alt3 .pill');
 if(yon){getir(Math.round(hedefYer)+ +yon.dataset.yon);return}
 if(g){e.preventDefault();profil(onde(),document.querySelector(`.podyum [data-id="${onde().id}"]`));return}
 if(!c||surukle)return;
 const i=kizlar.findIndex(k=>k.id===c.dataset.id);
 const d=mod(i-Math.round(hedefYer)+3,6)-3;
 d?getir(Math.round(hedefYer)+d):profil(kizlar[i],c);
});
$('cards').addEventListener('pointerdown',e=>{if(e.target.closest('.podyum')){tut={x:e.clientX,y:hedefYer};surukle=false}});
addEventListener('pointermove',e=>{
 if(tut){const dx=e.clientX-tut.x;if(Math.abs(dx)>6)surukle=true;if(surukle){hedefYer=tut.y-dx/260;surdur()}}
});
const birak=()=>{if(!tut)return;tut=null;if(surukle){getir(Math.round(hedefYer));setTimeout(()=>surukle=false)}};
addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
$('cards').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target.closest('.podyum')){e.preventDefault();getir(Math.round(hedefYer)+d)}});
// Telefonda adres çubuğu gizlenince yalnız yükseklik değişir, o zaman ölçmeye gerek yok
let en=innerWidth;addEventListener('resize',()=>{if(en===innerWidth)return;en=innerWidth;olc();yerles()});
// Üstteki video yalnız görünürken oynar; açılış sahnesi ekrandayken ve sayfa aşağıdayken durur
{const v=document.querySelector('.hero video');let gor=false;
 const ad=innerHeight>innerWidth?'garaj-dik':'garaj',film=window.ACILIS?.garaj?.(ad)??[`acilis/${ad}.mp4`];v.src=film[0];v.onerror=()=>{film.shift();if(film[0]){v.src=film[0];ayar()}};v.onplaying=()=>{v.style.opacity=1};
 const ayar=()=>{if(gor&&!az&&!document.getElementById('acilis'))v.play().catch(()=>{});else v.pause()};
 new IntersectionObserver(([e])=>{gor=e.isIntersecting;ayar()}).observe(v);addEventListener('acilisbitti',ayar)}
}
// Galeri: albüm kapakları, sonra albümün içi (#album-wembley gibi)
let albumId='';
const karanlik=KARANLIK({$,t,sakla,neon:ICERIK.neon});
const sahneCiz=c=>{const r=ICERIK.neon;return`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#0d0911" d="M0 0h400v300H0z"/>${[-60,-25,10,45].map((a,i)=>`<path d="M${120+i*55} 0 ${40+i*70+a} 230h${70}z" fill="${r[(c+i)%6]}" opacity=".32"/>`).join('')}<path d="M0 225h400v75H0z" fill="#050306"/>${Array.from({length:40},(_,i)=>`<circle cx="${i*10.300}" cy="${232+(i*37%17)}" r="8" fill="#050306"/><path d="M${i*10.300} ${226+(i*37%17)}v-${8+i*29%14}" stroke="${r[(i+c)%6]}" stroke-width="2.500" stroke-linecap="round"/>`).join('')}</svg>`};
const kucuk=(v,b)=>`<img src="https://i.ytimg.com/vi/${v}/${b||'hq720'}.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">`;
const galeriCiz=()=>{
 const A=ICERIK.album,a=A.find(x=>x.id===albumId),g=galeri.find(x=>x.id===albumId),k=$('galerialan');
 {const album=(a||g)&&!anadan;$('galerigeri').textContent=t(album?'Tüm albümlere dön':'Anasayfaya dön');$('galerigeri').href=album?'#galeri':'#ana'}
 $('galeribas').textContent=a||g?t((a||g).ad):t('Galeri');
 $('galerialt').textContent=a?[a.tarih&&t(a.tarih),t(a.yer)].filter(Boolean).join(', '):g?t(g.alt):'';
 const ipe=l=>l.map(p=>({no:p.yol,ad:p.yazi,yol:p.yol,g:tum.indexOf(p),dik:p.dik,konum:p.konum??.5}));
 karanlik.temizle();$('galeri').classList.toggle('ko-ic',!!(a||g));
 if(a){const f=a.foto||[];k.innerHTML=`${f.length?`<h2 class="ko-ara">${t('Videolar')}</h2>`:''}<div class="videolar">${a.v.map(([v,ad])=>`<figure><button type="button" class="vkap" data-v="${v}" aria-label="${t('{0}, videoyu oynat',t(ad))}"><span class="kapakg">${sahneCiz(a.c)}${kucuk(v)}</span><span class="oynat"><svg width="34" height="34" viewBox="0 0 34 34" fill="currentColor" aria-hidden="true"><path d="M10 5v24l19-12z"/></svg></span></button><figcaption><b>${t(ad)}</b><span>${t(a.ani)}</span><a href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">${t('YouTube’da aç')}</a></figcaption></figure>`).join('')}</div><p class="not">${t('Videolar YouTube’dan gelir, hakları çekenlere ve yayımlayanlara aittir. Bu konserde çektiğin bir fotoğraf varsa öneri sayfasından haber ver.')}</p>`;
  karanlik.kur(k,ipe(f),'Dokunduğun fotoğraf yavaşça belirir. Bir daha dokun, büyüsün.')}
 else{k.innerHTML='';
  if(g)karanlik.kur(k,ipe(g.foto),'Dokunduğun fotoğraf yavaşça belirir. Bir daha dokun, büyüsün.');
  else karanlik.kur(k,[...A.map(x=>({no:'album-'+x.id,ad:x.ad,alt:[x.tarih&&t(x.tarih),adet(x.v.length,'video')].filter(Boolean).join(', '),yol:x.foto?.[0]?.yol||`https://i.ytimg.com/vi/${x.v[0][0]}/hq720.jpg`,yedek:'data:image/svg+xml,'+encodeURIComponent(sahneCiz(x.c).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"')),konum:.5,git:'#album-'+x.id})),
   ...galeri.map(x=>{const p=x.foto[x.kapak||0];return{no:'album-'+x.id,ad:x.ad,alt:adet(x.foto.length,'görsel'),yol:p.yol,konum:p.konum??.5,git:'#album-'+x.id}})],'Dokunduğun fotoğraf yavaşça belirir. Bir daha dokun, o geceye dön.')}
};
// Kapak gelmezse altındaki çizim görünür
document.addEventListener('error',e=>{if(e.target.matches?.('.kapakg img'))e.target.remove()},true);
const gunlukCiz=()=>{$('gunluk').innerHTML=ICERIK.big5.map(([z,b,ad,y,k])=>`<li><time>${t(z)}</time><small>${t(b)}</small><h2>${t(ad)}</h2><p>${t(y)}</p>${k?`<nav aria-label="${t('Bu bölümdeki üyeler')}">${k.split(' ').map(i=>`<a href="#${i}" style="--k:${ICERIK.neon[kizlar.findIndex(x=>x.id===i)]}">${kizlar.find(x=>x.id===i).ad.split(' ')[0]}</a>`).join('')}</nav>`:''}</li>`).join('')};
const S24=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const veriCiz=()=>{
 gunlukCiz();
 kizCiz();
 const dg=dogumlar(),ilk=dg.filter(d=>d.kalan===dg[0].kalan),gm=d=>d.toLocaleDateString(yerel[dil],{day:'numeric',month:'long'});
 $('dogum').innerHTML=`<img src="photos/${ilk[0].k.id}.webp" width="740" height="1190" loading="lazy" decoding="async" alt=""><div><h3>${t(ilk[0].kalan?'Sıradaki doğum günü':'Bugün doğum günü')}: <a href="#${ilk[0].k.id}">${ilk[0].k.ad}</a></h3><p class="big">${ilk[0].kalan?adet(ilk[0].kalan,'gün'):t('İyi ki doğdun!')}</p><p>${t('{0}, {1} yaşına giriyor.',gm(ilk[0].d),ilk[0].yas)}</p><ul>${dg.slice(1).map(d=>`<li><b>${d.k.ad.split(' ')[0]}</b> ${gm(d.d)}</li>`).join('')}</ul></div>`;
 turne.ciz();
 $('rehberlist').innerHTML=sirada.filter(k=>rehber[k.gun]).map(k=>{const h=rehber[k.gun];return`<article data-ad="r${k.gun}"><div class="bas" style="--c:${k.c};--t:${k.t}"><h2>${t(k.sehir)}</h2><p><b>${yaz(k,{day:'numeric',month:'long',weekday:'long'})}</b></p><p>${k.salon}</p><p>${k.saat?t(k.saat):''}</p></div><dl>${[['Ulaşım',h.yol],['Çanta',h.canta],['Bil diye',h.ek],['Adres',h.adres]].map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}<div class="son">${h.site.map(([a,l])=>`<a href="${l}" target="_blank" rel="noopener">${t('{0}: salonun sayfası',t(a))}</a>`).join('')}</div></dl></article>`}).join('')||`<p>${t('Şu an duyurulmuş yeni bir konser yok.')}</p>`;
 $('gecmis').innerHTML=[...new Set(tumGecmis.map(g=>g[0].slice(0,4)))].map(y=>`<h3>${y}</h3><ul>${tumGecmis.filter(g=>g[0].startsWith(y)).map(g=>`<li data-ad="${g[0]}"><time datetime="${g[0]}">${aralik(g)}</time><b>${t(g[2])}</b><span>${t(g[4])}, ${t(g[3])}${g[5]?`. ${t(g[5])}`:''}</span></li>`).join('')}</ul>`).join('');
 $('kalan').hidden=!sirada[0];
 if(sirada[0])$('kalan').innerHTML=`${t('Sıradaki konser: {0}',t(sirada[0].sehir))}<b>${kac?adet(kac,'gün'):t('Bugün')}</b>${kac?t('kaldı'):''}`;
 $('src').innerHTML=kaynak.map(k=>`<a href="${k[1]}">${k[0]}</a>`).join('');
 galeriCiz();
 $('haber').innerHTML=haberler.map(n=>`<li data-ad="${n[1].replace(/"/g,'&quot;')}"><time datetime="${n[0]}">${yaz({gun:n[0]},{day:'numeric',month:'long',year:'numeric'})}</time><h2>${t(n[1])}</h2><p>${t(n[2])}</p><a href="${n[4]}" target="_blank" rel="noopener">${t('Kaynak: {0}',n[3])}</a></li>`).join('');
};
$('bilet').addEventListener('click',e=>{const a=e.target.closest('[data-rehber]');if(a)hedef='r'+a.dataset.rehber});



// Quiz. Oyunun durumu: kategori, soru sırası, şık sıraları, verilen cevaplar, ekrandaki soru
let oyun=null;
const kar=(a,rnd=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const enIyi=(id,p)=>{try{const k='quiz-'+id,e=localStorage.getItem(k);if(p!==undefined&&(e===null||p>+e))localStorage.setItem(k,p);return e}catch{return null}};
// Çözülen soruları eskiden yeniye tutar; her turda önce hiç çözülmemiş, sonra en eski çözülmüş sorular gelir
const cozulen={};
const oku=id=>{if(!cozulen[id])try{const v=JSON.parse(localStorage.getItem('quiz-cozulen-'+id));cozulen[id]=Array.isArray(v)?v:[]}catch{cozulen[id]=[]}return cozulen[id]};
const isaretle=(id,s)=>{cozulen[id]=[...oku(id).filter(x=>x!==s),s];try{localStorage.setItem('quiz-cozulen-'+id,JSON.stringify(cozulen[id]))}catch{}};
const basla=id=>{
 const s=quiz.find(q=>q.id===id).sorular,g=oku(id);
 const sec=kar(s.map((_,i)=>i)).sort((a,b)=>g.indexOf(s[a][0])-g.indexOf(s[b][0])).slice(0,10),sira=kar(sec);
 oyun={id,sira,sik:sira.map(i=>kar([s[i][1],...s[i][2]])),cevap:[],i:0};lig?.basla('quiz');ciz(true)};
const yanlisListe=y=>y.length?`<ul class="bak">${y.map(([d,c])=>`<li><b>${t(d[0])}</b><br>${t('Senin cevabın: {0}. Doğrusu: {1}.',sikAd(d,c),sikAd(d,d[1]))}</li>`).join('')}</ul>`:'';
// Şarkı kategorisinin şıkları şarkı adı ve sözcüğü olduğu için çevrilmez
const sikAd=(d,s)=>quiz[0].sorular.includes(d)?s:t(s);
const sikler=(l,d,c)=>{const b=c!==undefined;return`<div class="sec">${l.map((s,i)=>`<button data-sik="${i}" ${b?'disabled':''} class="${b?s===d[1]?'dogru':s===c?'yanlis':'':''}">${sikAd(d,s)}${b&&s===d[1]?`<small>${t('Doğru cevap')}</small>`:b&&s===c?`<small>${t('Senin cevabın')}</small>`:''}</button>`).join('')}</div>`};
const ciz=odak=>{
 const o=$('oyun');quizSakla();
 if(!oyun||oyun.ara){
  const y=oyun&&quiz.find(q=>q.id===oyun.id);
  o.innerHTML=`${y?`<div class="yarim"><div><h2>${t('Kaldığın yerden devam etmek ister misin?')}</h2><p>${t('{0}, soru {1} / {2}',t(y.ad),oyun.i+1,oyun.sira.length)}</p></div><div class="go"><button class="ana" data-devam>${t('Devam et')}</button><button class="yan" data-kat="${y.id}">${t('Yeniden başla')}</button></div></div><h2 class="ya">${t('Ya da bir kategori seç')}</h2>`:''}<div class="kats">${quiz.map(q=>{const e=enIyi(q.id);return`<button class="kat" data-kat="${q.id}" style="--c:${q.c};--t:${q.t}"><b>${t(q.ad)}</b><span>${t(q.alt)} ${t('{0} soru.',q.sorular.length)}</span><i>${e===null?t('Başla'):t('En iyi puanın: {0}',+e)}</i></button>`}).join('')}</div>`;return}
 const q=quiz.find(k=>k.id===oyun.id),top=oyun.sira.length,D=oyun.sira.map(i=>q.sorular[i]),puan=oyun.cevap.filter((c,i)=>c===D[i][1]).length;
 if(oyun.i>=top){
  enIyi(q.id,puan);rozetBak();if(!oyun.lig){oyun.lig=1;lig?.bitir('quiz',puan)}if(odak&&puan===top)EFEKT.kutla(null,{buyuk:true});const y=D.map((d,i)=>[d,oyun.cevap[i]]).filter(([d,c])=>c!==d[1]);
  o.innerHTML=`<div class="soru"><h2 tabindex="-1">${t('{0}: sonucun',t(q.ad))}</h2><div class="puan">${puan}/${top}</div><p>${t(puan===top?'Hepsini bildin, tebrikler!':puan>=top*.7?'Çok iyi, grubu yakından takip ediyorsun.':puan>=top*.4?'Fena değil. Bir tur daha atarsan yükselir.':'Sitede biraz dolaşıp tekrar dene.')}</p>${lig?.satir('quiz')||''}<div class="sonuc" style="justify-content:flex-start"><button class="ana" data-kat="${q.id}">${t('Yeni 10 soru çöz')}</button><button class="yan" data-paylas="quiz">${t('Paylaşım kartı yap')}</button><button class="yan" data-kat="">${t('Kategorilere dön')}</button></div><form class="takma" id="puanform"><label for="p-ad">${t('Takma adınla puan tablosuna ekle')}<input id="p-ad" maxlength="24" autocomplete="off" required></label><button class="ana">${t('Tabloya ekle')}</button><p class="durum" id="p-durum" role="status" style="flex:1 0 100%"></p></form>${yanlisListe(y)}</div>`;
 }else{
  const d=D[oyun.i],c=oyun.cevap[oyun.i],bitti=c!==undefined;
  o.innerHTML=`<div class="soru"><div class="ust"><button class="cik" data-cik>${t('Quizden çık')}</button><span>${t('{0}, soru {1} / {2}',t(q.ad),oyun.i+1,top)}</span></div><div class="bar" aria-hidden="true">${D.map((x,i)=>`<i class="${oyun.cevap[i]===undefined?(i===oyun.i?'s':''):oyun.cevap[i]===x[1]?'d':'y'}"></i>`).join('')}</div><h2 tabindex="-1">${t(d[0])}</h2>${sikler(oyun.sik[oyun.i],d,c)}<div class="sonuc" role="status">${bitti?`<p><b>${t(c===d[1]?'Doğru!':'Yanlış.')}</b> ${t(d[3])}</p><button class="ana" data-ileri>${t(oyun.i+1<top?'Sonraki soru':'Sonucu gör')}</button>`:''}</div></div>`;
  if(bitti)o.querySelector('[data-ileri]').focus({preventScroll:true});
 }
 const pf=$('puanform');if(pf){$('p-ad').value=takma();pf.onsubmit=e=>{e.preventDefault();puanEkle(q.id,puan)}}
 if(odak){o.querySelector('h2').focus({preventScroll:true});if(o.getBoundingClientRect().top<70||o.getBoundingClientRect().top>innerHeight*.5)o.scrollIntoView({block:'start'})}
};
// Yenilenen sayfa aynı sorudan sürer: oyun sekme kapanana kadar durur. Sorular metinle eşlenir, soru listesi değişmişse kayıt atılır
const oturum=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const quizSakla=()=>oturum('yarim-quiz',oyun&&{...oyun,sira:oyun.sira.map(i=>quiz.find(q=>q.id===oyun.id).sorular[i][0])});
const ayniSik=(s,d)=>Array.isArray(s)&&s.length===d[2].length+1&&[d[1],...d[2]].every(x=>s.includes(x));
// Quizden çıkınca: cevap verilmişse oyun yarım kalır, bitmiş ya da hiç başlanmamışsa silinir
const araVer=()=>{
 if(!oyun)return;
 if(oyun.i<oyun.sira.length&&oyun.cevap[oyun.i]!==undefined)oyun.i++;
 if(oyun.i>=oyun.sira.length||!oyun.cevap.length){if(oyun.cevap.length===oyun.sira.length){const n=oyun.cevap.filter((c,i)=>c===quiz.find(q=>q.id===oyun.id).sorular[oyun.sira[i]][1]).length;enIyi(oyun.id,n);if(!oyun.lig)lig?.bitir('quiz',n)}oyun=null}
 else oyun.ara=true;
};
{const v=oturum('yarim-quiz'),q=v&&quiz.find(q=>q.id===v.id);
 if(q&&Array.isArray(v.sira)&&Array.isArray(v.sik)&&Array.isArray(v.cevap)&&v.sira.length){
  const sira=v.sira.map(m=>q.sorular.findIndex(s=>s[0]===m));
  if(sira.every((n,i)=>n>=0&&ayniSik(v.sik[i],q.sorular[n]))&&v.i>=0&&v.i<=sira.length&&v.cevap.length>=v.i){oyun={...v,sira};if(location.hash!=='#quiz'&&!oyun.ara)araVer()}}}
$('oyun').onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled||b.closest('form'))return;
 if('paylas'in b.dataset){const q=quiz.find(q=>q.id===oyun.id);paylas({ust:t(q.ad),buyuk:oyun.cevap.filter((c,i)=>c===q.sorular[oyun.sira[i]][1]).length+'/'+oyun.sira.length,alt:t('Sen kaç yaparsın?'),ad:'manifest-quiz'})}
 else if('cik'in b.dataset){araVer();ciz();scrollTo({top:0,behavior:'instant'})}
 else if('devam'in b.dataset){oyun.ara=false;ciz(true)}
 else if('kat'in b.dataset){if(b.dataset.kat)basla(b.dataset.kat);else{oyun=null;ciz()}}
 else if('sik'in b.dataset){oyun.cevap[oyun.i]=oyun.sik[oyun.i][b.dataset.sik];isaretle(oyun.id,quiz.find(q=>q.id===oyun.id).sorular[oyun.sira[oyun.i]][0]);ciz()}
 else{oyun.i++;ciz(true)}
};
// Tarayıcıda tutulan küçük tercihler
const takma=()=>sakla('takma-ad')||'';

// Hangi manifest kızısın? testi. Sorular, karakter yazıları ve hesap kisilik.js içinde.
// Yarım kalan test başka sayfaya geçince ve yenileyince durur, sekme kapanınca silinir
const TSTBOY=[[10,'Hızlı'],[18,'Dengeli'],[30,'Ayrıntılı']];
// tstSoru: sorulan soruların havuzdaki sırası; boşsa soru sayısı seçilir
let tst=[],tstSoru=[],tstEski=[],tstSira=[],tstAn=0;
try{const v=JSON.parse(sessionStorage.getItem('test-cevap'));const uy=(a,n)=>Array.isArray(a)&&a.every(c=>Number.isInteger(c)&&c>=0&&c<n);if(v&&uy(v.s,test.length)&&TSTBOY.some(b=>b[0]===v.s.length)&&uy(v.c,6)&&v.c.length<=v.s.length&&Array.isArray(v.k)&&v.k.every(k=>k===null||uy(k,6)&&new Set(k).size===6)){tst=v.c;tstSoru=v.s;tstSira=v.k}}catch{}
const testSakla=()=>{try{sessionStorage.setItem('test-cevap',JSON.stringify({s:tstSoru,c:tst,k:tstSira}))}catch{}};
const testSil=()=>{tst=[];tstSoru=[];tstEski=[];tstSira=[];testSakla()};
const testSonuc=()=>{
 const h=KISILIK.hesap(tst,tstSoru),[n,m]=h.sira,k=kizlar[n],u=KISILIK.uye[n],adi=i=>kizlar[i].ad.split(' ')[0];
 return`<div class="kiz" style="--c:${k.c};--t:${k.t}">${pic(k)}<div><p style="margin:0">${t('Sana en yakın üye')}</p><h2 tabindex="-1">${k.ad}</h2><p class="ks-lakap">${t(u.ad)}</p><div class="sonuc"><button class="dugme" data-paylas="${n}">${t('Paylaşım kartı yap')}</button><button class="dugme" data-kopya="${t('Hangi manifest kızısın testinde {0} çıktım!',k.ad)}">${t('Sonucu kopyala')}</button><button class="dugme" data-yeni>${t('Tekrar çöz')}</button><a href="#${k.id}">${t('Biyografisini oku')}</a></div><p class="durum" id="t-durum" role="status"></p></div></div>
 <div class="ks"><section class="tam"><h3>${t('Karakter analizin')}</h3><p>${t(u.yazi)}</p><dl><div><dt>${t('Güçlü yanın')}</dt><dd>${t(u.guc)}</dd></div><div><dt>${t('Aklında olsun')}</dt><dd>${t(u.dikkat)}</dd></div></dl></section>
 <section><h3>${t('Cevapların ne diyor?')}</h3><ul>${KISILIK.olcu.map(([o,a,b,...y])=>{const v=h.yon[o];return`<li><div class="ks-uc"><span>${t(a)}</span><span>${t(b)}</span></div><div class="ks-cizgi" aria-hidden="true"><i style="left:${(50+v*46).toFixed(1)}%"></i></div><p>${t(y[v<-.2?0:v>.2?2:1])}</p></li>`}).join('')}</ul></section>
 <section><h3>${t('İçindeki karışım')}</h3><ul class="ks-pay">${h.sira.map(i=>`<li><div class="ks-uc"><span>${adi(i)}</span><span>${dil==='tr'?'%'+h.pay[i]:h.pay[i]+'%'}</span></div><span aria-hidden="true"><i style="width:${h.pay[i]}%;--k:${ICERIK.neon[i]}"></i></span></li>`).join('')}</ul>${h.pay[m]?`<p>${t('İkinci sırada {0} var. {1}',adi(m),t(KISILIK.uye[m].ek))}</p>`:''}</section>
 <section class="tam"><h3>${t('Neden {0}?',adi(n))}</h3><p>${t(u.neden)}</p><p class="ks-not">${t('Üyelerin karakterlerini, röportajlarda söylediklerinden ve Big5’te yaşadıklarından yola çıkarak biz yorumladık. Eğlence içindir, gerçek bir kişilik testi değildir.')}</p></section></div>`;
};
const testCiz=odak=>{
 const o=$('testalan'),n=tst.length;
 if(!tstSoru.length)o.innerHTML=`<div class="soru"><div class="ust"><a class="back" href="#oyunlar">${t('Oyunlara dön')}</a></div><h2 tabindex="-1" style="margin-top:24px">${t('Kaç soru çözmek istersin?')}</h2><p>${t('Sorular 30 soruluk havuzdan karışık gelir. Soru arttıkça karakterini daha ayrıntılı görürsün.')}</p><div class="sec ks-boy">${TSTBOY.map(([b,a])=>`<button data-boy="${b}"><b>${t('{0} soru',b)}</b><span>${t(a)}</span></button>`).join('')}</div></div>`;
 else if(n<tstSoru.length){
  const s=test[tstSoru[n]];if(!tstSira[n]){tstSira[n]=kar([0,1,2,3,4,5]);testSakla()}const sira=tstSira[n];
  o.innerHTML=`<div class="soru"><div class="ust">${n?'<button class="cik" data-geri>'+t('Önceki soru')+'</button>':'<button class="cik" data-yeni>'+t('Soru sayısını değiştir')+'</button>'}<span>${t('Soru {0} / {1}',n+1,tstSoru.length)}</span></div><div class="bar" aria-hidden="true">${tstSoru.map((_,i)=>`<i class="${i<n?'d':i===n?'s':''}"></i>`).join('')}</div><h2 tabindex="-1">${t(s[0])}</h2><div class="sec">${sira.map(i=>`<button data-c="${i}"${tstEski[n]===i?' class="secili" aria-pressed="true"':''}>${t(s[1][i])}</button>`).join('')}</div>${n?`<div class="sonuc"><button class="cik" data-yeni>${t('Baştan başla')}</button></div>`:''}</div>`;
 }else o.innerHTML=testSonuc();
 if(odak){o.querySelector('h2').focus({preventScroll:true});const y=o.getBoundingClientRect().top;if(y<70||y>innerHeight*.5)o.scrollIntoView({block:'start'})}
};
$('testalan').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;
 if('boy'in b.dataset){testSil();tstSoru=kar(test.map((_,i)=>i)).slice(0,+b.dataset.boy);tstAn=e.timeStamp;testCiz(true)}
 else if('c'in b.dataset){
  // Hızlı çift dokunuş sıradaki soruyu cevaplamasın
  if(e.timeStamp-tstAn<350)return;tstAn=e.timeStamp;
  tstEski[tst.length]=+b.dataset.c;tst.push(+b.dataset.c);testSakla();if(tst.length===tstSoru.length){sakla('test-bitti',1);rozetBak()}testCiz(true)}
 else if('paylas'in b.dataset)paylas({ust:t('Hangi manifest kızısın?'),uye:kizlar[b.dataset.paylas],alt:t(KISILIK.uye[b.dataset.paylas].ad),ad:'manifest-test'})
 else if('geri'in b.dataset){tstEski[tst.length-1]=tst.pop();testSakla();testCiz(true)}
 else if('yeni'in b.dataset){testSil();testCiz(true)}
 else try{await navigator.clipboard.writeText(b.dataset.kopya);yz($('t-durum'),'Kopyalandı. İstediğin yere yapıştırabilirsin.')}catch{$('t-durum').textContent=b.dataset.kopya}
};

// Kart eşleştirme
let haf,saat;
const rekorYaz=()=>{const r=sakla('kart-rekor');r?yz($('rekor'),['En iyi: {0} hamle',+r]):yz($('rekor'),'')};
// Yenilenen sayfada masa aynı kalır, süre kalınan saniyeden sürer
const hafSakla=()=>oturum('yarim-kart',haf.bas&&haf.buldu.length<12?{k:haf.k.map(k=>k.id),acik:haf.kilit?[]:haf.acik,buldu:haf.buldu,hamle:haf.hamle,sn:hafSn()}:null);
addEventListener('pagehide',()=>hafSakla());
const hafYeni=eski=>{
 clearInterval(saat);haf={k:kar([...kizlar,...kizlar]),acik:[],buldu:[],hamle:0,bas:0,kilit:0};
 if(eski?.k?.length===12&&eski.k.every(i=>kizlar.some(k=>k.id===i))&&Array.isArray(eski.buldu)&&Array.isArray(eski.acik)){haf={k:eski.k.map(i=>kizlar.find(k=>k.id===i)),acik:eski.acik.slice(0,1),buldu:eski.buldu,hamle:+eski.hamle||0,bas:Date.now()-(+eski.sn||0)*1000,kilit:0};saatKur()}
 $('hamle').textContent=haf.hamle;$('sure').textContent=haf.bas?hafSn():0;yz($('hafdurum'),'');
 rekorYaz();
 $('hafiza').innerHTML=haf.k.map((_,i)=>`<button data-i="${i}"></button>`).join('');haf.k.forEach((_,i)=>hafKart(i));
};
const hafKart=i=>{const b=$('hafiza').children[i],k=haf.k[i],a=haf.acik.includes(i),e=haf.buldu.includes(i);b.className=e?'buldu':'';b.setAttribute('aria-label',a||e?k.ad:t('Kapalı kart {0}',i+1));b.innerHTML=a||e?`<img src="photos/${k.id}.webp" alt="">`:'<svg viewBox="0 0 72 72" aria-hidden="true"><path d="M36 64C10 46 6 34 6 24a15 15 0 0 1 30-4 15 15 0 0 1 30 4c0 10-4 22-30 40z" fill="#ffc9dd"/></svg>'};
const hafSn=()=>Math.floor((Date.now()-haf.bas)/1000),saatKur=()=>{saat=setInterval(()=>{$('sure').textContent=hafSn()},1000)};
$('hafiza').onclick=e=>{
 const b=e.target.closest('button');if(!b||haf.kilit)return;const i=+b.dataset.i;
 if(haf.acik.includes(i)||haf.buldu.includes(i))return;
 if(!haf.bas){haf.bas=Date.now();lig?.basla('kartlar');saatKur()}
 haf.acik.push(i);hafKart(i);
 if(haf.acik.length<2)return;
 $('hamle').textContent=++haf.hamle;const c=haf.acik,o=haf;
 if(haf.k[c[0]]===haf.k[c[1]]){
  haf.buldu.push(...c);haf.acik=[];c.forEach(hafKart);yz($('hafdurum'),['{0} eşleşti.',haf.k[i].ad]);
  if(haf.buldu.length===12){clearInterval(saat);const s=hafSn(),r=sakla('kart-rekor');$('sure').textContent=s;if(!r||haf.hamle<+r)sakla('kart-rekor',haf.hamle);rekorYaz();lig?.bitir('kartlar',haf.hamle);yz($('hafdurum'),['Tebrikler! Altı çifti {0} hamlede ve {1} saniyede buldun.',haf.hamle,s]);rozetBak()}
 }else{haf.kilit=1;setTimeout(()=>{if(haf!==o)return;haf.acik=[];haf.kilit=0;c.forEach(hafKart)},900)}
};
$('yenioyun').onclick=()=>hafYeni();hafYeni(oturum('yarim-kart'));

// Galeri
let gi=0;
const gGoster=n=>{gi=(n+tum.length)%tum.length;$('g-img').src=tum[gi].yol;$('g-img').alt=t(tum[gi].yazi);$('g-yazi').textContent=`${t(tum[gi].yazi)}, ${gi+1} / ${tum.length}`;if(karanlik.gorundu(tum[gi].yol)&&!EFEKT.sakin())$('g-img').animate([{opacity:0},{opacity:1}],{duration:1600,easing:'ease-out'})};
karanlik.buyutme(n=>{gGoster(n);$('buyuk').showModal()});
$('galerialan').onclick=e=>{
 const b=e.target.closest('button[data-v]');if(!b)return;
 const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');const d=document.createElement('div');d.className='vkap';d.append(f);b.replaceWith(d);f.focus()};
$('g-once').onclick=()=>gGoster(gi-1);$('g-sonra').onclick=()=>gGoster(gi+1);$('g-kapat').onclick=()=>$('buyuk').close();
$('buyuk').onclick=e=>{if(e.target===$('buyuk'))$('buyuk').close()};
$('buyuk').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)gGoster(gi+d)};

// Ortak kayıt (depo.js). Herkes yalnız kendi kaydını yazar ve siler. Duvar mesajlarını yonetim.html onaylar.
const aday=[...tekli,...album].map(s=>s.ad).filter(a=>a!=='Intro'&&a!=='Outro');
$('oylar').innerHTML=aday.map((a,i)=>`<li><button data-o="${i}" aria-pressed="false" disabled><i></i><span>${a}</span><span class="n"></span></button></li>`).join('');
let db=null,ben=null,satir=[],puanSatir=[];
const YOK='Biraz sonra tekrar dene.';
const metin=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const sayi=v=>Number.isInteger(v)&&v>=0&&v<=10?v:0;
let oySon=null;
const oyCiz=o=>{
 oySon=o;
 const say=aday.map(a=>o.say[a]||0),benim=aday.indexOf(o.benim[0]),top=say.reduce((a,b)=>a+b,0);
 [...$('oylar').querySelectorAll('button')].forEach((b,i)=>{b.disabled=false;b.setAttribute('aria-pressed',i===benim);b.querySelector('i').style.width=top?say[i]/top*100+'%':0;b.querySelector('.n').textContent=top?adet(say[i],'oy'):''});
 yz($('oydurum'),top?['Toplam oy: {0}.',top]:'Henüz oy yok, ilk oyu sen ver.',benim>=0?['Senin oyun: {0}. Başka şarkıya tıklayarak değiştirebilirsin.',aday[benim]]:'');
 if(benim>=0){sakla('oy-verildi',1);rozetBak()}
};
$('oylar').onclick=async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;try{await db.yaz('oylar',{sarki:aday[+b.dataset.o]});EFEKT.kutla(EFEKT.nokta(b))}catch{yz($('oydurum'),'Oyun kaydedilemedi.',YOK)}};

// Seçimi hemen gösterir, arkadan kaydeder. Peş peşe tıklamalarda yalnız son hali gider.
const secici=(tur,ciz,hata)=>{
 const s={son:null,sec:null,sira:Promise.resolve(),no:0};
 s.gelen=o=>{s.son=o;if(!s.no)s.sec=o.benim;ciz()};
 s.say=x=>{const o=s.son;return o?Math.max(0,(o.say[x]||0)-o.benim.includes(x)+s.sec.includes(x)):0};
 s.degis=yeni=>{s.sec=yeni;s.no++;ciz();const n=s.no;s.sira=s.sira.then(async()=>{if(n!==s.no)return;try{await db.yaz(tur,{secim:yeni});if(n===s.no)s.no=0}catch{if(n===s.no){s.no=0;s.sec=s.son.benim;ciz();hata()}}})};
 return s;
};
// Ben de geliyorum
const katilCiz=()=>{if(uyelik)return;for(const b of document.querySelectorAll('[data-gel]')){const g=b.dataset.gel,v=!!katil.sec?.includes(g),n=katil.say(g);b.setAttribute('aria-pressed',v);b.disabled=!katil.son;b.querySelector('span').textContent=t(v?'Geliyorum':'Ben de geliyorum');document.querySelector(`[data-gelen="${g}"]`).textContent=n?adet(n,'hayran geliyor'):''}
 if(katil.sec?.length){sakla('katil',1);rozetBak()}};
const katil=secici('katilim',()=>katilCiz(),()=>yz($('gdurum'),'Kaydedilemedi.',YOK));
$('bilet').addEventListener('click',e=>{const b=e.target.closest('[data-gel]');if(!b||!katil.son||uyelik)return;const g=b.dataset.gel;yz($('gdurum'),'');katil.degis(katil.sec.includes(g)?katil.sec.filter(x=>x!==g):[...katil.sec,g])});
// Setlist tahmini
$('ssec').innerHTML=aday.map((a,i)=>`<li><button data-s="${i}" type="button" aria-pressed="false" disabled><span>${a}</span></button></li>`).join('');
const setCiz=()=>{
 const n=set.sec?.length||0;
 $('ssec').querySelectorAll('button').forEach((b,i)=>{const v=!!set.sec?.includes(aday[i]);b.setAttribute('aria-pressed',v);b.disabled=!set.son||(!v&&n>=10)});
 const l=aday.map(a=>[a,set.say(a)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,10);
 $('slist').innerHTML=l.map(([a,k])=>`<li><b>${a}</b><span>${adet(k,'kişi seçti')}</span></li>`).join('')||`<li class="bos">${t('Henüz tahmin yok, ilk listeyi sen yap.')}</li>`;
 if(set.son)yz($('sdurum'),['Seçtiğin şarkı: {0} / 10.',n],n>=10?'Yenisini eklemek için birini çıkar.':'');
 if(n>=10){sakla('setlist-tam',1);rozetBak()}
};
const set=secici('setlist',()=>setCiz(),()=>yz($('sdurum'),'Kaydedilemedi.',YOK));
$('ssec').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=aday[+b.dataset.s],v=set.sec.filter(x=>aday.includes(x));set.degis(v.includes(a)?v.filter(x=>x!==a):[...v,a])};

// Haftanın düellosu: 16 şarkı, 15 hafta. Her pazartesi 00.00'da (Türkiye) sıradaki eşleşme açılır.
// Başlangıç günü ve hafta sayısı veritabanındaki manifest_duello_no ve manifest_yaz işlevleriyle aynı olmalı.
const DBAS='2026-12-21',dsarki=['Amatör','Zehir','Daha İyi','Durma','Snap','Başrol Sensin','Toz Pembe','Yaşanacaksa','KTS','Rüya','Hileli','Hayır','Arıyo','Manifest','Tralala','Zamansızdık'];
const DTUR=[['Son 16',1,8],['Çeyrek final',9,12],['Yarı final',13,14],['Final',15,15]];
const dNo=()=>Math.floor((gunNo(bugunTR())-gunNo(DBAS))/7)+1;
let dSon=null,dHata='';
const dOy=(n,a)=>dSon?.say[n+':'+a]||0;
// Eşleşmenin iki şarkısı; önceki tur bitmediyse boş. Eşitlikte listede önce gelen kazanır.
const dEs=n=>n<=8?[dsarki[n*2-2],dsarki[n*2-1]]:n<=12?[dKaz(n*2-17),dKaz(n*2-16)]:n<=14?[dKaz(n*2-17),dKaz(n*2-16)]:[dKaz(13),dKaz(14)];
const dKaz=n=>{if(n>=dNo()||!dSon)return null;const[a,b]=dEs(n);return dOy(n,b)>dOy(n,a)?b:a};
const duelloCiz=()=>{
 const el=$('duelloalan'),n=dNo(),odak=el.contains(document.activeElement)&&document.activeElement.dataset.d;
 if(!dSon){el.innerHTML=`<p class="durum">${t(dHata||'Düello yükleniyor.')}</p>`;return}
 let u='';
 if(n>15){const s=dKaz(15);u=`<div class="kalan" style="text-align:center">${t('Hayranların şampiyonu')}<b>${s}</b></div>`}
 else{
  const[a,b]=dEs(n),ka=dOy(n,a),kb=dOy(n,b),top=ka+kb,ben_=dSon.benim.find(x=>x.startsWith(n+':'))?.slice((n+':').length),gun=7-((gunNo(bugunTR())-gunNo(DBAS))%7),tur=DTUR.find(x=>n>=x[1]&&n<=x[2]);
  u=`<div class="skor"><span>${t(tur[0])}</span><span>${t('Hafta {0} / 15',n)}</span><span>${gun===1?t('Oylama bugün bitiyor'):t('Oylamanın bitmesine {0} gün var',gun)}</span></div><div class="kapisma">${[[a,ka,'#d6006c','#fff'],[b,kb,'#43061f','#fff']].map(([s,k,c,y],i)=>`${i?`<span aria-hidden="true">${t('ya da')}</span>`:''}<button type="button" data-d="${s}" aria-pressed="${ben_===s}" style="--c:${c};--t:${y}"><strong>${s}</strong>${ben_?`<span><span class="oran">${(k/top).toLocaleString(yerel[dil],{style:'percent',maximumFractionDigits:0})}</span><br>${adet(k,'oy')}</span>`:`<span>${t('Buna oy ver')}</span>`}</button>`).join('')}</div><p class="durum" role="status" style="margin-top:20px">${dHata?t(dHata):ben_?t('Oyun: {0}. Hafta bitene kadar değiştirebilirsin.',ben_):t('Sonucu görmek için oyunu ver.')}</p>`;
 }
 const g=k=>new Date(Date.parse(DBAS)+(k-1)*7*864e5).toLocaleDateString(yerel[dil],{day:'numeric',month:'long',timeZone:'UTC'});
 el.innerHTML=u+DTUR.map(([ad,x,y])=>`<div class="tur"><h3>${t(ad)}</h3><ul>${Array.from({length:y-x+1},(_,i)=>x+i).map(k=>{const[a,b]=dEs(k),w=dKaz(k),yy=s=>s?(w&&w!==s?`<s>${s}</s>`:w===s?`<b>${s}</b>`:s):t('belli değil');return`<li class="${k===n?'simdi':''}"><small>${k===n?t('Bu hafta'):g(k)}</small>${yy(a)}, ${yy(b)}${w?`<br>${dOy(k,a)} - ${dOy(k,b)}`:''}</li>`}).join('')}</ul></div>`).join('');
 if(odak)[...el.querySelectorAll('[data-d]')].find(b=>b.dataset.d===odak)?.focus({preventScroll:true});
 if(dSon.benim.length){sakla('duello-oy',1);rozetBak()}
};
$('duelloalan').onclick=async e=>{const b=e.target.closest('[data-d]');if(!b)return;const p=EFEKT.nokta(b);try{await db.yaz('duello',{sarki:b.dataset.d});dHata='';EFEKT.kutla(p)}catch{dHata='Oyun kaydedilemedi.';duelloCiz()}};
const duvarCiz=()=>{
 const l=satir.map(d=>({...d.veri,id:d.id})).map(d=>({id:d.id,ad:metin(d.ad,24)||t('İsimsiz'),mesaj:metin(d.mesaj,200),t:Number(d.t)||0,onay:d.onay})).filter(d=>d.mesaj).sort((a,b)=>b.t-a.t);
 $('mesajlar').replaceChildren(...l.map(d=>{
  const li=document.createElement('li'),p=document.createElement('p'),b=document.createElement('b');p.textContent=d.mesaj;b.textContent=d.ad;li.append(p,b);
  if(!d.onay){const o=document.createElement('span');o.className='bekler';o.textContent=t('Onay bekliyor, şimdilik yalnız sen görüyorsun');li.append(o,document.createElement('br'))}
  if(d.id===ben){const s=document.createElement('button');s.type='button';s.textContent=t('Sil');s.setAttribute('aria-label',t('Mesajı sil: {0}',d.ad));let emin=0;s.onclick=async()=>{if(!emin){emin=1;s.textContent=t('Silmek için tekrar tıkla');return}try{await db.sil('duvar')}catch{s.textContent=t('Silinemedi')}};li.append(s)}
  return li}));
 $('mesajyok').hidden=!!l.length;yz($('mesajyok'),'Duvar boş. İlk mesajı sen bırak.');
 const v=l.some(d=>d.id===ben);$('d-gonder').textContent=t(v?'Mesajımı değiştir':'Duvara yaz');
 if(v){sakla('duvar-yazildi',1);rozetBak()}
};
$('d-ad').value=takma();
$('duvarform').onsubmit=async e=>{
 e.preventDefault();const ad=metin($('d-ad').value,24),mesaj=metin($('d-mesaj').value,200),s=$('d-durum');
 if(!ad||!mesaj){yz(s,'Takma ad ve mesaj boş olamaz.');return}
 if(!db||!ben){yz(s,YOK);return}
 $('d-gonder').disabled=true;yz(s,'Kaydediliyor.');
 try{await db.yaz('duvar',{ad,mesaj});sakla('takma-ad',ad);$('d-mesaj').value='';yz(s,'Mesajın ulaştı, onaylanınca duvarda görünecek. Yenisini yazarsan bunun yerine geçer.')}catch{yz(s,'Kaydedilemedi.',YOK)}
 $('d-gonder').disabled=false;
};
// Öneriler: kişi başı bir kayıtta liste halinde durur. Herkes yalnız kendininkini görür, hepsi yonetim.html'de okunur.
let oneriSatir=[];
const oneriListe=v=>Array.isArray(v?.liste)?v.liste.filter(x=>x&&metin(x.metin,500)):[];
const oneriCiz=()=>{
 const l=oneriSatir.filter(d=>d.id===ben).flatMap(d=>oneriListe(d.veri).map(x=>({id:d.id,tur:metin(x.tur,40),metin:metin(x.metin,500),t:Number(x.t)||0}))).sort((a,b)=>b.t-a.t);
 $('oneriler').replaceChildren(...l.map(x=>{
  const li=document.createElement('li'),p=document.createElement('p'),b=document.createElement('b');p.textContent=x.metin;b.textContent=t(x.tur)+(x.t?', '+new Date(x.t).toLocaleDateString(yerel[dil],{day:'numeric',month:'long'}):'');li.append(p,b);
  {const s=document.createElement('button');s.type='button';s.textContent=t('Sil');let emin=0;s.onclick=async()=>{if(!emin){emin=1;s.textContent=t('Silmek için tekrar tıkla');return}try{const v=await db.benim('oneriler');await db.yaz('oneriler',{liste:oneriListe(v).filter(y=>y.t!==x.t||y.metin!==x.metin)})}catch{s.textContent=t('Silinemedi')}};li.append(s)}
  return li}));
 $('o-yok').hidden=!!l.length;yz($('o-yok'),'Henüz bir öneri göndermedin.');
};
$('oneriform').onsubmit=async e=>{
 e.preventDefault();const m=metin($('o-metin').value,500),s=$('o-durum');
 if(!m){yz(s,'Önerini yaz, boş gönderilemez.');return}
 if(!db||!ben){yz(s,YOK);return}
 $('o-gonder').disabled=true;yz(s,'Gönderiliyor.');
 try{const l=oneriListe(await db.benim('oneriler'));
  if(l.length>=20)yz(s,'En fazla 20 öneri tutulur. Yenisi için eskilerden birini sil.');
  else{await db.yaz('oneriler',{liste:[...l,{tur:$('o-tur').value,metin:m,t:Date.now()}]});$('o-metin').value='';yz(s,'Önerin bize ulaştı, teşekkürler!')}
 }catch{yz(s,'Gönderilemedi.',YOK)}
 $('o-gonder').disabled=false;
};
const tabloBos=m=>{const p=document.createElement('p');p.style='margin-top:20px;font-weight:600';yz(p,m);$('tablo').replaceChildren(p)};
const tabloCiz=()=>{
 const l=puanSatir.map(d=>{const v=d.veri||{};const p=quiz.map(q=>sayi(v[q.id]));return{id:d.id,ad:metin(v.ad,24)||t('İsimsiz'),p,t:p[0]+p[1]+p[2]}}).filter(d=>d.t).sort((a,b)=>b.t-a.t).slice(0,20);
 if(!l.length){tabloBos('Tabloda henüz kimse yok.');return}
 const tb=document.createElement('table');tb.className='tablo';tb.innerHTML=`<thead><tr>${['Sıra','Takma ad','Şarkı','Üye','Bilgi','Toplam'].map(x=>`<th>${t(x)}</th>`).join('')}</tr></thead><tbody></tbody>`;
 l.forEach(d=>{const tr=tb.tBodies[0].insertRow();if(d.id===ben)tr.className='ben';[1+l.findIndex(x=>x.t===d.t),d.ad,...d.p,d.t].forEach(x=>{tr.insertCell().textContent=x})});
 $('tablo').replaceChildren(tb);
};
const puanEkle=async(id,p)=>{
 const s=$('p-durum'),ad=metin($('p-ad').value,24);if(!ad){yz(s,'Bir takma ad yaz.');return}
 if(!db||!ben){yz(s,YOK);return}
 yz(s,'Kaydediliyor.');
 try{const v=await db.benim('puanlar')||{},y={ad};for(const q of quiz)y[q.id]=sayi(v[q.id]);y[id]=Math.max(y[id],p);await db.yaz('puanlar',y);sakla('takma-ad',ad);yz(s,'Eklendi. Tabloyu Hayranlar sayfasında görebilirsin.')}catch{yz(s,'Kaydedilemedi.',YOK)}
};
(async()=>{
 const kapali={oylar:()=>yz($('oydurum'),'Oylama şu an kullanılamıyor.',YOK),duvar:()=>yz($('mesajyok'),'Duvar şu an kullanılamıyor.'),oneriler:()=>yz($('o-yok'),'Öneri kutusu şu an kullanılamıyor.'),puanlar:()=>tabloBos('Tablo şu an kullanılamıyor.'),
  katilim:()=>{},setlist:()=>yz($('sdurum'),'Tahminler şu an kullanılamıyor.',YOK),duello:()=>{dHata='Düello şu an kullanılamıyor.';duelloCiz()}};
 try{db=window.DEPO;ben=await db.kimlik()}catch{Object.values(kapali).forEach(f=>f());return}
 // Bir kez açılmış bölüm, sonraki yenileme başarısız olursa eldeki haliyle kalır
 const izle=(ad,f)=>{let geldi=false;db.izle(ad,v=>{geldi=true;f(v)},()=>{if(!geldi)kapali[ad]()})};
 // Giriş ve çıkışta oy anahtarı değişir, 'benim kaydım' işaretleri yeni kimliğe göre çizilir
 document.addEventListener('oykimligi',async()=>{ben=await db.kimlik();haftanin.yenile();duvarCiz();oneriCiz();if(puanSatir.length)tabloCiz()});
 izle('oylar',oyCiz);izle('oneriler',x=>{oneriSatir=x;oneriCiz()});izle('duvar',x=>{satir=x;duvarCiz()});izle('puanlar',x=>{puanSatir=x;tabloCiz()});
 if(!uyelik)izle('katilim',katil.gelen);izle('setlist',set.gelen);izle('duello',o=>{dSon=o;duelloCiz()});
})();

// Rozetler. Kazanma koşulu tarayıcıda tutulan kayıtlardan hesaplanır, kazanılan rozet bir daha gitmez.
const js=k=>{try{const v=JSON.parse(sakla(k));return v&&typeof v==='object'?v:{}}catch{return{}}};
const onlar=()=>quiz.filter(q=>+enIyi(q.id)===10).length;
const kalp='<path d="M50 72C30 58 27 49 27 42a11.500 11.500 0 0 1 23-3 11.500 11.500 0 0 1 23 3c0 7-3 16-23 30z"/>';
const rozet=[
 {id:'ilk10',ad:'İlk 10/10',nasil:'Bir quiz kategorisinde 10 sorunun hepsini bil.',s:'10',c:'#d6006c',t:'#fff',v:()=>onlar()>0},
 {id:'uc10',ad:'Üçte üç',nasil:'Üç kategoride de 10/10 yap.',s:'30',c:'#43061f',t:'#fff0a3',v:()=>onlar()===quiz.length},
 {id:'havuz',ad:'Soru bitiren',nasil:'Quizdeki bütün soruları en az bir kez cevapla.',s:'?',c:'#fff0a3',t:'#43061f',v:()=>quiz.every(q=>{const g=oku(q.id);return q.sorular.every(s=>g.includes(s[0]))})},
 {id:'hiz10',ad:'Hızlı parmak',nasil:'60 saniyede 10 doğru yap.',s:'60',c:'#ff8dbb',t:'#43061f',v:()=>+sakla('sureli-rekor')>=10},
 {id:'seri3',ad:'Üç gün üst üste',nasil:'Günün sorusunu üç gün arka arkaya cevapla.',s:'3',c:'#d6006c',t:'#fff0a3',v:()=>js('gunun').uzun>=3},
 {id:'seri7',ad:'Bir hafta aralıksız',nasil:'Günün sorusunu yedi gün arka arkaya cevapla.',s:'7',c:'#43061f',t:'#fff',v:()=>js('gunun').uzun>=7},
 {id:'kart',ad:'Bütün çiftler',nasil:'Kart eşleştirmede altı çifti de bul.',s:'<path d="M28 32h22v38H28z" transform="rotate(-8 39 51)"/><path d="M51 32h22v38H51z" transform="rotate(8 62 51)"/>',c:'#fff0a3',t:'#d6006c',v:()=>+sakla('kart-rekor')>0},
 {id:'kart10',ad:'Hafıza ustası',nasil:'Kart eşleştirmeyi 10 hamlede ya da daha azında bitir.',s:'≤10',c:'#ff8dbb',t:'#43061f',v:()=>+sakla('kart-rekor')>0&&+sakla('kart-rekor')<=10},
 {id:'test',ad:'Aynadaki üye',nasil:'“Hangi manifest kızısın?” testini bitir.',s:kalp,c:'#43061f',t:'#ff8dbb',v:()=>!!sakla('test-bitti')},
 {id:'oy',ad:'Oyunu verdin',nasil:'Favori şarkına oy ver.',s:'<path d="m31 51 13 13 25-29" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',c:'#d6006c',t:'#fff',v:()=>!!sakla('oy-verildi')},
 {id:'duvar',ad:'Duvarda izin var',nasil:'Hayran duvarına bir mesaj bırak.',s:'<path d="M36 31h28a9 9 0 0 1 9 9v14a9 9 0 0 1-9 9H49L36 74V63a9 9 0 0 1-9-9V40a9 9 0 0 1 9-9z"/>',c:'#fff0a3',t:'#43061f',v:()=>!!sakla('duvar-yazildi')},
 {id:'dil4',ad:'Dört dilli',nasil:'Siteyi dört dilde de aç.',s:'Aa',c:'#ff8dbb',t:'#43061f',v:()=>(sakla('diller')||'').split(',').length>=4},
 {id:'katil',ad:'Yerim hazır',nasil:'Bir turne konserinde “Ben de geliyorum”a bas.',s:'<path d="M24 36h52v9a6 6 0 0 0 0 12v9H24v-9a6 6 0 0 0 0-12z"/>',c:'#d6006c',t:'#fff',v:()=>!!sakla('katil')},
 {id:'setlist',ad:'Setlist kâhini',nasil:'Setlist tahmininde 10 şarkının hepsini seç.',s:'<path d="M30 35h40M30 50h40M30 65h22" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',c:'#43061f',t:'#fff0a3',v:()=>!!sakla('setlist-tam')},
 {id:'duello',ad:'Taraf tuttun',nasil:'Haftanın düellosunda oy ver.',s:'VS',c:'#fff0a3',t:'#43061f',v:()=>!!sakla('duello-oy')},
 {id:'kulak',ad:'Altın kulak',nasil:'“Kim söylüyor?” oyununda bir şarkıyı bitir.',s:'<path d="M42 28h16v24a8 8 0 0 1-16 0z"/><path d="M34 46a16 16 0 0 0 32 0M50 62v11" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',c:'#ff8dbb',t:'#43061f',v:()=>!!sakla('soz-bitti')},
 {id:'dans',ad:'Koreografi tamam',nasil:'Dans stüdyosunda bir şarkının bütün bölümlerini öğren.',s:'<circle cx="54" cy="27" r="6"/><path d="M30 34l15 7 15-1 10-12M48 42l-2 14-11 15M46 56l13 4 2 12" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',c:'#d6006c',t:'#fff',v:()=>DANS.biten()>0},
 {id:'kartset',ad:'İlk set',nasil:'Kart koleksiyonunda bir üyenin dört kartını da topla.',s:'4/4',c:'#d6006c',t:'#fff',v:()=>KOLEKSIYON.ilkSet()},
 {id:'kartalbum',ad:'Albüm dolu',nasil:'Kart koleksiyonundaki 24 kartın hepsini topla.',s:'24',c:'#43061f',t:'#fff0a3',v:()=>KOLEKSIYON.dolu()},
 {id:'defter',ad:'İlk sayfa',nasil:'Konser defterine gittiğin bir konseri ekle.',s:'<path d="M31 27h32a6 6 0 0 1 6 6v40H37a6 6 0 0 1-6-6z"/><path d="M42 41h17M42 52h11" fill="none" stroke="#fff0a3" stroke-width="5" stroke-linecap="round"/>',c:'#d6006c',t:'#fff',v:()=>!!sakla('defter')}];
// Oyun gizliyken kazanılamayan rozet, daha önce kazanmayana gösterilmez
if(gizli.includes('kimsoyluyor')&&!js('rozetler').kulak)rozet.splice(rozet.findIndex(r=>r.id==='kulak'),1);
if(!DEPO.defterAcik)rozet.splice(rozet.findIndex(r=>r.id==='defter'),1);
const madalyon=(r,var_)=>`<svg viewBox="0 0 100 100" aria-hidden="true" style="color:${var_?r.t:'#43061f'}"><g fill="${var_?r.c:'#ffc9dd'}">${[0,30,60].map(a=>`<rect x="13" y="13" width="74" height="74" rx="14" transform="rotate(${a} 50 50)"/>`).join('')}</g><g fill="currentColor" ${var_?'':'opacity=".45"'}>${r.s.startsWith('<')?r.s:`<text x="50" y="61" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="${r.s.length>2?24:32}">${r.s}</text>`}</g></svg>`;
const rozetCiz=()=>{const v=js('rozetler');$('rozetlist').innerHTML=rozet.map(r=>{const g=typeof v[r.id]==='string'&&v[r.id];return`<li class="${g?'':'kilit'}">${madalyon(r,g)}<h2>${t(r.ad)}</h2><p>${t(r.nasil)}${g?`<small>${t('Kazandın')}</small>`:''}</p></li>`}).join('')};
let toastSaat;
const rozetBak=sessiz=>{
 const v=js('rozetler'),y=rozet.filter(r=>!v[r.id]&&r.v());if(!y.length)return;
 y.forEach(r=>{v[r.id]=bugunTR()});sakla('rozetler',JSON.stringify(v));rozetCiz();
 if(sessiz)return;
 yz($('toast'),['Yeni rozet: {0}',y.map(r=>t(r.ad)).join(', ')]);clearTimeout(toastSaat);toastSaat=setTimeout(()=>yz($('toast'),''),4500);
 EFEKT.kutla({x:innerWidth/2,y:innerHeight-60},{buyuk:true});
};

// Günün sorusu: soru, Türkiye'deki tarihten hesaplanır; böylece aynı gün herkese aynı soru ve aynı şık sırası gelir
const bugunTR=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'});
const gunNo=g=>Math.round(Date.parse(g)/864e5);
const havuz=quiz.flatMap(q=>q.sorular);
const gunSoru=()=>{let n=gunNo(bugunTR()),x=n*7919;const s=havuz[n*37%havuz.length];return{s,sik:kar([s[1],...s[2]],()=>(x=(x*16807+11)%2147483647)/2147483647)}};
const gunCiz=odak=>{
 const{s,sik}=gunSoru(),v=js('gunun'),n=gunNo(bugunTR()),bugunku=v.gun===bugunTR(),c=bugunku&&v.soru===s[0]?v.cevap:undefined,seri=bugunku||gunNo(v.gun)===n-1?+v.seri||0:0,o=$('gunalan');
 o.innerHTML=`<div class="seri"><span>${t('Serin')} <b>${adet(seri,'gün')}</b></span><span>${t('En uzun serin')} <b>${adet(+v.uzun||0,'gün')}</b></span><span>${t('Doğru bildiğin')} <b>${+v.dogru||0} / ${+v.toplam||0}</b></span></div><div class="soru"><div class="ust"><span>${new Date(n*864e5).toLocaleDateString(yerel[dil],{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'})}</span><a class="back" href="#oyunlar">${t('Oyunlara dön')}</a></div><h2 tabindex="-1" style="margin-top:20px">${t(s[0])}</h2>${sikler(sik,s,c)}<div class="sonuc" role="status">${c===undefined?'':`<p><b>${t(c===s[1]?'Doğru!':'Yanlış.')}</b> ${t(s[3])} ${t('Yarın yeni bir soru var.')}</p>${lig?.satir('gunun')||''}<button class="ana" data-paylas>${t('Paylaşım kartı yap')}</button>`}</div></div>`;
 if(odak)o.querySelector('[data-paylas]')?.focus({preventScroll:true});
};
$('gunalan').onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const v=js('gunun'),{s,sik}=gunSoru(),g=bugunTR();
 if('paylas'in b.dataset){paylas({ust:t('Günün sorusu'),buyuk:v.cevap===s[1]?'1/1':'0/1',alt:t('Serim: {0}',adet(+v.seri||0,'gün')),ad:'manifest-gunun-sorusu'});return}
 const c=sik[b.dataset.sik];
 // Aynı gün ikinci kez cevaplanamaz; soru havuzu gün içinde değiştiyse seri ve sayılar artmaz
 if(v.gun!==g){v.seri=gunNo(v.gun)===gunNo(g)-1?(+v.seri||0)+1:1;v.uzun=Math.max(+v.uzun||0,v.seri);v.toplam=(+v.toplam||0)+1;v.dogru=(+v.dogru||0)+(c===s[1]);lig?.gunun(c===s[1])}
 Object.assign(v,{gun:g,soru:s[0],cevap:c});sakla('gunun',JSON.stringify(v));gunCiz(true);rozetBak();
};

// 60 saniye: sayfadan çıkılınca tur biter
const SURE=60;
let sur=null,surSaat;
const surKalan=()=>Math.max(0,Math.ceil((sur.son-Date.now())/1000));
const surBitir=()=>{clearInterval(surSaat);sur=null;oturum('yarim-sureli',null)};
// Yenilenen sayfada tur sürer, süre bu arada da işler
const surSakla=()=>{if(sur)oturum('yarim-sureli',{...sur,sira:sur.sira.map(d=>havuz.indexOf(d)),yanlis:sur.yanlis.map(([d,c])=>[havuz.indexOf(d),c]),ilk:sur.sira[0][0]})};
const surCiz=odak=>{
 const o=$('suralan'),r=+sakla('sureli-rekor')||0;surSakla();
 if(!sur)o.innerHTML=`<div class="soru"><h2 tabindex="-1">${t('Hazır mısın?')}</h2><p style="margin-top:14px">${t('Doğru cevap 1 puan. Yanlışta puan gitmez ama doğrusunu gösterirken süre işler.')}</p>${r?`<p style="margin-top:14px;font-weight:800">${t('Rekorun: {0} doğru',r)}</p>`:''}<div class="sonuc"><button class="ana" data-basla>${t('Süreyi başlat')}</button><a class="back" href="#oyunlar">${t('Oyunlara dön')}</a></div></div>`;
 else if(sur.bitti)o.innerHTML=`<div class="soru"><h2 tabindex="-1">${t('Süre bitti')}</h2><div class="puan">${sur.puan}</div><p>${t('60 saniyede {0} soru cevapladın, {1} tanesi doğru.',sur.cevapli,sur.puan)} ${sur.rekor?t('Yeni rekor!'):t('Rekorun: {0} doğru',r)}</p>${lig?.satir('sureli')||''}<div class="sonuc" style="justify-content:flex-start"><button class="ana" data-basla>${t('Tekrar oyna')}</button><button class="yan" data-paylas>${t('Paylaşım kartı yap')}</button></div>${yanlisListe(sur.yanlis)}</div>`;
 else{const d=sur.sira[sur.i%sur.sira.length];o.innerHTML=`<div class="soru"><div class="ust"><button class="cik" data-dur>${t('Turu bırak')}</button><span>${t('Doğru: {0}',sur.puan)}</span><span class="sayac" id="sur-sn" role="timer">${surKalan()}</span></div><h2 tabindex="-1" style="margin-top:20px">${t(d[0])}</h2>${sikler(sur.sik,d,sur.cevap)}</div>`}
 if(odak)o.querySelector('h2').focus({preventScroll:true});
};
const surSoru=()=>{const d=sur.sira[sur.i%sur.sira.length];sur.sik=kar([d[1],...d[2]]);sur.cevap=undefined};
const surTik=()=>{
 if(!sur||sur.bitti)return;const k=surKalan();if($('sur-sn'))$('sur-sn').textContent=k;if(k)return;
 clearInterval(surSaat);sur.bitti=true;sur.rekor=sur.puan>(+sakla('sureli-rekor')||0);if(sur.rekor)sakla('sureli-rekor',sur.puan);lig?.bitir('sureli',sur.puan);surCiz(true);rozetBak();
};
$('suralan').onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if('basla'in b.dataset){surBitir();sur={sira:kar(havuz),i:0,puan:0,cevapli:0,yanlis:[],son:Date.now()+SURE*1000};lig?.basla('sureli');surSoru();surSaat=setInterval(surTik,200);surCiz(true);$('suralan').scrollIntoView({block:'start',behavior:'instant'})}
 else if('dur'in b.dataset){surBitir();surCiz(true)}
 else if('paylas'in b.dataset)paylas({ust:t('60 saniye'),buyuk:String(sur.puan),alt:t('60 saniyede doğru cevap'),ad:'manifest-60-saniye'});
 else{const o=sur,d=o.sira[o.i%o.sira.length],c=o.sik[b.dataset.sik];o.cevap=c;o.cevapli++;c===d[1]?o.puan++:o.yanlis.push([d,c]);surCiz();
  setTimeout(()=>{if(sur!==o||o.bitti)return;o.i++;surSoru();surCiz(true)},c===d[1]?450:1300)}
};

{const v=oturum('yarim-sureli');
 if(v&&location.hash==='#sureli'&&Array.isArray(v.sira)&&v.sira.length===havuz.length&&v.sira.every(i=>havuz[i])&&havuz[v.sira[0]][0]===v.ilk&&Array.isArray(v.yanlis)&&v.yanlis.every(y=>havuz[y[0]])){
  sur={...v,sira:v.sira.map(i=>havuz[i]),yanlis:v.yanlis.map(([i,c])=>[havuz[i],c])};
  if(!sur.bitti){if(sur.cevap!==undefined){sur.i++;surSoru()}surSaat=setInterval(surTik,200)}
 }else oturum('yarim-sureli',null)}

// Paylaşım kartı: 1080×1920 görsel. Yalnız karttaki üyenin görseli photos/ klasöründen, kart açılırken yüklenir.
let kartVeri=null;
const resim=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const kartCiz=async v=>{
 // Yazı tipi 1,5 saniyede gelmezse yedek tiple çizilir
 await Promise.race([Promise.all(['800 90px Unbounded','600 40px Unbounded'].map(f=>document.fonts.load(f,'AğŞç10/?'))).catch(()=>{}),new Promise(o=>setTimeout(o,1500))]);
 let foto=null;if(v.uye)try{foto=await resim(v.resim||`photos/${v.uye.id}.webp`)}catch{}
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
 const zemin=v.uye?.c||'#d6006c',yazi=v.uye?.t||'#fff';
 x.fillStyle=zemin;x.fillRect(0,0,1080,1920);
 for(let i=0;i<6;i++){const g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#ffffff66');g.addColorStop(1,'#fff0a300');x.fillStyle=g;const m=90+i*180;x.beginPath();x.moveTo(m-12,0);x.lineTo(m+12,0);x.lineTo(m+(i-2.5)*70+120,1500);x.lineTo(m+(i-2.5)*70-120,1500);x.fill()}
 x.textAlign='center';
 const sat=(s,y,boy,en,renk=yazi,kalin=800)=>{let b=boy;do x.font=`${kalin} ${b}px Unbounded,sans-serif`;while(x.measureText(s).width>en&&(b-=2)>24);x.fillStyle=renk;x.fillText(s,540,y)};
 sat('manifest',190,96,900);sat(v.ust,290,48,900,yazi,600);
 if(v.uye){if(foto){const h=1060,w=h*foto.width/foto.height;x.save();x.shadowColor='#43061f80';x.shadowBlur=40;x.shadowOffsetY=20;x.drawImage(foto,540-w/2,360,w,h);x.restore()}sat(v.uye.ad,foto?1530:900,foto?84:120,960)}
 else{x.fillStyle='#fff0a3';for(const a of[0,30,60]){x.save();x.translate(540,860);x.rotate(a*Math.PI/180);x.beginPath();x.roundRect(-320,-320,640,640,120);x.fill();x.restore()}sat(v.buyuk,950,260,640,'#43061f')}
 sat(v.alt,v.uye?1620:1420,v.uye?44:60,920,yazi,600);
 x.fillStyle='#43061f';for(let i=0;i<13;i++){const m=i*92-12,y=1752+i*29%31;x.beginPath();x.arc(m,y,30,0,7);x.fill();x.beginPath();x.ellipse(m,y+92,50,52,0,0,7);x.fill()}
 x.fillRect(0,1840,1080,80);sat(t('Hayran sitesi, resmî değil'),1893,28,900,'#fff',600);
 return c;
};
const paylas=async v=>{
 const c=v.tuval||await kartCiz(v);kartVeri={blob:await new Promise(o=>c.toBlob(o,'image/png')),ad:v.ad+'.png'};
 $('k-img').src=c.toDataURL('image/png');
 yz($('k-durum'),'');
 if(!$('kart').open)$('kart').showModal();
};
$('k-kapat').onclick=()=>$('kart').close();
$('k-indir').onclick=async()=>{
 const{blob,ad}=kartVeri;
 try{
  const f=new File([blob],ad,{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  yz($('k-durum'),'Görsel hazır, indirilenlere bak.');
 }catch(e){if(e?.name!=='AbortError')yz($('k-durum'),'İndirilemedi. Kaydetmek için görsele basılı tut ya da sağ tıkla.')}
};

// Site içi arama. Hem Türkçe hem seçili dildeki metinlere bakar; büyük küçük harf ve Türkçe harf farkı önemsizdir.
let hedef='';
const sade=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ß/g,'ss');
const araDizin=()=>[
 ...kizlar.map(k=>({tur:'Üye',ad:k.ad,alt:t(k.rol),l:k.id,ek:Object.values(k.bilgi).flatMap(b=>[b,t(b)]).join(' ')})),
 ...[...tekli,...album,...remiks].map(s=>({tur:'Şarkı',ad:s.ad,alt:s.not?t(s.not):t('{0} albümünden','Manifestival'),l:'sarkilar',h:s.ad,ek:s.not||''})),
 ...sirada.map(k=>({tur:'Konser',ad:t(k.sehir),alt:`${yaz(k,{day:'numeric',month:'long',year:'numeric'})}, ${k.salon}`,l:'biletler',h:k.gun,ek:`${k.sehir} ${k.ulke} ${t(k.ulke)} bilet ticket`})),
 ...tumGecmis.map(g=>({tur:'Geçmiş konser',ad:t(g[2]),alt:`${aralik(g)} ${g[0].slice(0,4)}, ${t(g[4])}`,l:'biletler',h:g[0],ek:`${g[2]} ${g[3]} ${t(g[3])} ${g[5]} ${t(g[5])}`})),
 ...(gizli.includes('galeri')?[]:ICERIK.album).map(a=>({tur:'Albüm',ad:t(a.ad),alt:t(a.yer),l:'album-'+a.id,ek:`${a.ad} ${a.yer} ${a.v.map(v=>t(v[1])).join(' ')} foto video`})),
 ...haberler.map(n=>({tur:'Haber',ad:t(n[1]),alt:yaz({gun:n[0]},{day:'numeric',month:'long',year:'numeric'}),l:'haberler',h:n[1],ek:`${n[1]} ${n[2]} ${t(n[2])}`})),
 ...[['Haftalık lig','lig'],['Hikâye','hikaye'],['Şarkılar','sarkilar'],['Biletler','biletler'],['Quiz','quiz'],['Canlı 1’e 1','canli'],['Hangi manifest kızısın?','test'],['Kart eşleştirme','kartlar'],['Kart koleksiyonu','koleksiyon'],['Günün sorusu','gunun'],['60 saniye','sureli'],['Haftanın şarkısı','haftanin'],['Dans stüdyosu','dans'],['Klip gecesi','klip'],['Haftanın düellosu','duello'],['Setlist tahmini','setlist'],['Turne rehberi','rehber'],['Rozetler','rozetler'],['Hayran duvarı','hayranlar'],['Hayran haritası','harita'],['Galeri','galeri'],['Haberler','haberler'],['Haber ver','bildirim'],['Öneri','oneri'],['Işık çubuğu','isik.html'],['Kim söylüyor?','kimsoyluyor'],['Big5 günleri','big5'],['Kişisel verilerin ve KVKK','gizlilik'],['Çerezler ve tarayıcı kaydı','cerezler'],['Kullanım koşulları','kosullar'],['Telif ve içerik kaldırma','telif'],['Güvenlik','guvenlik'],...DEPO.uyelikAcik?[...DEPO.defterAcik?[['Konser defteri','anilar']]:[],['Blog','blog'],['Hesabım','hesap']]:[]].filter(x=>!gizli.includes(x[1])).map(([a,l])=>({tur:'Sayfa',ad:t(a),alt:'',l,ek:a}))];
let araSon=[];
const araCiz=()=>{
 const k=sade($('ara-k').value).split(/\s+/).filter(Boolean);
 araSon=k.length?araDizin().map(d=>({d,a:sade(d.ad),h:sade(`${d.ad} ${d.alt} ${t(d.tur)} ${d.ek}`)})).filter(x=>k.every(w=>x.h.includes(w))).sort((x,y)=>y.a.includes(k[0])-x.a.includes(k[0])).map(x=>x.d).slice(0,30):[];
 yz($('ara-d'),!k.length?'Aramak istediğini yaz.':araSon.length?['Sonuç: {0}',araSon.length]:'Sonuç yok. Başka bir kelime dene.');
 $('ara-s').innerHTML=araSon.map((d,i)=>`<li><a href="${d.l.includes('.html')?'':'#'}${d.l}" data-i="${i}"><small>${t(d.tur)}</small><b>${d.ad}</b>${d.alt?`<br>${d.alt}`:''}</a></li>`).join('');
};
$('ara-k').oninput=araCiz;
$('ara-s').onclick=e=>{const a=e.target.closest('a');if(a)hedef=araSon[a.dataset.i].h||''};

ciz();testCiz();

// Anasayfa ile üye sayfaları arasında geçiş
let onceki='';
const uyeCiz=(k,n)=>{
 const u=$('uye'),o=kizlar[(n+5)%6],s=kizlar[(n+1)%6];
 u.dataset.kim=k.id;u.style.setProperty('--c',k.c);u.style.setProperty('--t',k.t);
 const ok=d=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,yan=(z,yazi,d)=>`<a href="#${z.id}" style="--k:${ICERIK.neon[kizlar.indexOf(z)]}"><img src="photos/${z.id}.webp" alt=""><span><small>${t(yazi)}</small>${z.ad.split(' ')[0]}</span>${ok(d)}</a>`;
 u.style.setProperty('--n',ICERIK.neon[n]);
 u.innerHTML=`<div class="nd-film">${DUNYA.sahne}<div class="nd-akis"><section class="nd-giris in"><a class="back" href="#kizlar">${t('Tüm kızlara dön')}</a><div class="nd-yan">${DUNYA.ad(k)}<p class="role">${t(k.rol)}</p></div><div class="sol"><span class="holo">${pic(k)}</span><button type="button" class="dugme" data-boya="${k.id}"></button></div><p class="text">${t(k.yazi)}</p></section>
 <ol class="nd-hikaye">${ICERIK.bio[k.id].map(([b,y])=>`<li class="nd-bolum"><div><h2>${t(b)}</h2><p>${t(y)}</p></div></li>`).join('')}</ol></div></div>
 <div class="in"><div class="bioek nd-son"><h2>${t('Kısaca')}</h2><dl class="nd-jenerik">${Object.entries(k.bilgi).map(b=>`<div><dt>${t(b[0])}</dt><dd>${t(b[1])}</dd></div>`).join('')}</dl></div>
 <nav class="kardes" aria-label="${t('Diğer üyeler')}">${yan(o,'Önceki üye','m14 5-7 7 7 7')}${yan(s,'Sonraki üye','m10 5 7 7-7 7')}</nav></div>`;
 DUNYA.kur(u.querySelector('.nd-film'),n);
};
// Şarkılar tüneli sayfa ilk açıldığında kurulur
let sarki=null;
const SGRUP=[['Tekliler',tekli],['Manifestival',album],['Remiksler',remiks]];
let yerler={},simdiki='ana',anadan=0,donuyor=false,sonAdres='',eskiDurum=null;
// Geri düğmesi gelinen sayfaya döner. Tarayıcı geçmişindeki her kayıt nereden gelindiğini (geri) ve oraya kaç adım olduğunu (adim) taşır.
// Aynı gruptaki sayfalar arasında gezince (üyeden üyeye, bir hukuk metninden ötekine) çıkış yeri değişmez.
const GERIGRUP=[kizlar.map(k=>k.id),['gizlilik','cerezler','kosullar','telif','guvenlik']],grubu=h=>GERIGRUP.findIndex(g=>g.includes(h.slice(1)));
const sayfaMi=h=>{const s=h.slice(1);return s.startsWith('album-')||s.startsWith('canli-')||sayfalar.includes(s)&&!!$(s)||kizlar.some(k=>k.id===s)};
const geriYaz=()=>{
 const g=history.state?.geri,evde=g===undefined||!sayfaMi(g),h=location.hash,e=sayfaMi(h)?($(sayfalar.includes(h.slice(1))?h.slice(1):h.startsWith('#album-')?'galeri':h.startsWith('#canli-')?'canli':'uye')):null,b=e?.querySelector('.back');
 if(!b||b.closest('#testalan')||b.id==='galerigeri'&&h!=='#galeri')return;
 b.textContent=t(evde?e.id==='uye'?'Tüm kızlara dön':'Anasayfaya dön':g==='#hesap'&&!uyelik?.uye()?'Üyeliğe dön':'Geri dön')};
// Geçmişte gelinen sayfaya döner; h verildiyse yalnız oradan gelindiyse. Olmazsa false. Çift dokunuş iki sayfa geri götürmez
let sonGeri=0;
const geriGit=h=>{const s=history.state;if(!s?.adim||h!==undefined&&s.geri!==h)return false;if(Date.now()-sonGeri<500)return true;sonGeri=Date.now();donuyor=true;history.go(-s.adim);return true};
const ac=ilk=>{
 const ham=location.hash.slice(1),alb=ham.startsWith('album-')?ham.slice(6):'',mac=ham.startsWith('canli-')?ham.slice(6):'',id=alb?'galeri':mac?'canli':ham,n=kizlar.findIndex(k=>k.id===id),k=kizlar[n],u=$('uye');
 const say=sayfalar.includes(id)&&$(id);
 const yeni=mac?'#canli':say?location.hash:k?'uye':'ana',kal=!ilk&&(donuyor||history.state?.gorulen)?yerler[yeni]:undefined;
 if(!ilk&&simdiki!==yeni)yerler[simdiki]=scrollY;
 // Ana sayfadaki tünelden açılan albüm galeriye değil, ana sayfada kalınan yere döner
 if(alb&&simdiki==='ana'&&!ilk)anadan=1;else if(!alb)anadan=0;
 if(alb&&alb===albumId)galeriCiz();
 simdiki=yeni;donuyor=false;if(!history.state){
  // İlk açılışta gelinen sayfa bilinmez, geri düğmesi ana sayfaya gider
  const o=eskiDurum,ayni=o?.adim&&grubu(sonAdres)>=0&&grubu(sonAdres)===grubu(location.hash);
  history.replaceState(ilk?{gorulen:1}:ayni?{gorulen:1,geri:o.geri,adim:o.adim+1}:{gorulen:1,geri:sonAdres,adim:1},'')}
 eskiDurum=history.state;sonAdres=location.hash;
 if(onceki==='quiz'&&id!=='quiz'){araVer();ciz()}
 if(onceki==='sureli'&&id!=='sureli')surBitir();
 if(onceki==='dans'&&id!=='dans')dans.birak();
 if(id==='galeri'&&alb!==albumId){albumId=alb;galeriCiz()}
 if(id==='gunun')gunCiz();
 if(id==='sureli'&&!sur)surCiz();
 if(id==='rozetler')rozetCiz();
 if(id==='duello')duelloCiz();
 if(id==='koleksiyon')koleksiyon.ciz();
 if(id==='bildirim'&&say)bildirim?.ac();
 if(id==='sarkilar')sarki??=SARKITUNEL($('sarkilar'),SGRUP,t,{adet,kazanan:haftanin.kazanan});
 onceki=id;
 $('ana').hidden=!!(k||say);u.hidden=!k;if(!k)DUNYA.birak();if(yeni==='ana')atari.ciz();
 for(const s of sayfalar)$(s).hidden=s!==id;
 geriYaz();
 const dansta=id==='dans'&&dans.gir();
 if(id==='lig')lig?.ac();
 if(id==='klip')klip.ac();else klip.birak();
 if(id==='canli'&&say)mac11.ac(mac);else mac11.kapat();
 if(id==='haftanin'||id==='sarkilar'){haftanin.ciz();haftanin.yenile()}
 document.querySelectorAll('header nav a').forEach(a=>say&&a.hash==='#'+(['lig','kimsoyluyor','quiz','canli','test','kartlar','koleksiyon','gunun','sureli','rozetler','duello','setlist','haftanin','dans'].includes(id)?'oyunlar':['rehber','anilar'].includes(id)?'biletler':id==='harita'?'hayranlar':id)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(dansta)return;
 if(say){scrollTo({top:kal||0,behavior:'instant'});if(id==='ara'&&!ilk)$('ara-k').focus({preventScroll:true});else if(hedef&&id==='sarkilar'&&sarki.bul(hedef)){hedef='';say.querySelector('h1').focus({preventScroll:true})}else if(hedef){const e=[...say.querySelectorAll('[data-ad]')].find(e=>e.dataset.ad===hedef);hedef='';if(e){e.scrollIntoView({block:'center',behavior:'instant'});e.classList.add('bulundu');e.tabIndex=-1;e.focus({preventScroll:true});setTimeout(()=>e.classList.remove('bulundu'),2600)}}else if(!ilk)say.querySelector('h1').focus({preventScroll:true});return}
 if(!k){if(kal!==undefined)scrollTo({top:kal,behavior:'instant'});else if(id==='ana')scrollTo({top:0,behavior:'instant'});else if(id&&$(id))$(id).scrollIntoView({behavior:'instant'});return}
 uyeCiz(k,n);geriYaz();EFEKT.ciz();
 scrollTo({top:0,behavior:'instant'});
 if(!ilk)u.querySelector('h1').focus({preventScroll:true});
};
// Dil değiştirme: sayfa yenilenmez, oyunlar kaldığı yerden sürer
const dilUygula=()=>{
 document.documentElement.lang=dil;document.title=t('manifest hayran sitesi');$('dil').value=dil;
 sabit.forEach(f=>f());veriCiz();koleksiyon.ciz();ciz();testCiz();gunCiz();surCiz();rozetCiz();araCiz();haf.k.forEach((_,i)=>hafKart(i));
 for(const[el,p]of canli)el.isConnected?yz(el,...p):canli.delete(el);
 if(oySon)oyCiz(oySon);if(db){duvarCiz();oneriCiz();if(puanSatir.length)tabloCiz()}
 katilCiz();setCiz();duelloCiz();soz.ciz();tunel.yaz();kaset.yaz();sarki?.yaz();harita.ciz();haftanin.ciz();mac11.ciz();klip.ciz();dans.ciz();atari.ciz();bildirim?.ciz();uyelik?.ciz();anilar&&anilar.ciz();lig?.ciz();
 const n=kizlar.findIndex(k=>k.id===location.hash.slice(1));if(n>=0)uyeCiz(kizlar[n],n);geriYaz();
 EFEKT.ciz();
};
$('dil').onchange=e=>{dil=e.target.value;sakla('dil',dil);const g=new Set((sakla('diller')||'').split(',').filter(d=>yerel[d]));g.add(dil);sakla('diller',[...g].join());dilUygula();rozetBak()};
const soz=SOZ({$,t,adet,kizlar,sakla,kar,paylas,bitince:()=>rozetBak()});
const haftanin=HAFTANIN({$,t,adet,gruplar:SGRUP,yerel,dil:()=>dil,bugun:bugunTR,degisti:()=>sarki?.hafta()});
const klip=KLIP({$,t,adet,yerel,dil:()=>dil});
const dans=DANS({$,t,paylas,rozetBak:()=>rozetBak()});
const bildirim=gizli.includes('bildirim')?null:BILDIRIM({$,t,sakla,yerel,dil:()=>dil});
const mac11=CANLI({$,t,quiz,sikAd,kar,sakla,js,lig:()=>lig});
const harita=HARITA({$,t,dil:()=>dil,paylas});
const turne=TURNE({$,t,dil:()=>dil,adet,yaz,gunu,konser,sirada,takvim,S24,ANDROID,NEON:EFEKT.NEON});
const tunel=TUNEL($('hikaye'),ICERIK.durak,t);
const kaset=KASET({$,t,konser,sarkilar:SGRUP.flatMap(([,l])=>l),sarkiAc:ad=>{hedef=ad;location.hash='sarkilar'}});
// Üyelik veritabanı kurulana kadar blog ve hesap görünmez, konser işaretleri eski yoldan sürer
const uyelik=DEPO.uyelikAcik?UYELIK({$,t,yerel,dil:()=>dil,adet,rozetBak,sakla,geriGit}):null;
const anilar=uyelik&&DEPO.defterAcik&&ANILAR({$,t,yerel,dil:()=>dil,adet,aralik,konserler:[...konser.filter(k=>+gunu(k)===+bugun).map(k=>[k.gun,'',k.sehir,k.ulke,k.salon,'']),...tumGecmis],neon:ICERIK.neon,uyelik,paylas,sakla,rozetBak});
if(!anilar)document.querySelectorAll('[data-defter]').forEach(e=>e.remove());
if(!uyelik)document.querySelectorAll('[data-uyelik]').forEach(e=>e.remove());
// Günlük kart koleksiyonu
const koleksiyon=KOLEKSIYON({$,t,kizlar,sakla,yerel,dil:()=>dil,bugunTR,rozetBak:()=>rozetBak(),paylas,uyelik});
// Oyunlar atari salonu: makinelerin ışıklı satırındaki rekorlar
const atari=ATARI({$,t,skorlar:()=>{
 const q=Math.max(0,...quiz.map(q=>+enIyi(q.id)||0)),kv=KOLEKSIYON.oku(),g=js('gunun'),sz=Object.keys(js('soz-rekor2')).length,kr=+sakla('kart-rekor')||0,sr=+sakla('sureli-rekor')||0,rz=js('rozetler'),rn=rozet.filter(r=>rz[r.id]).length;
 return{canli:+js('canli-skor').g&&t('Galibiyet: {0}',js('canli-skor').g),quiz:q&&t('Rekor: {0}',q+'/10'),koleksiyon:kv.gun===bugunTR()&&t('Albümün: {0} / {1}',Object.keys(kv.k).length,24),kimsoyluyor:sz&&t('Bitirdiğin şarkı: {0} / {1}',sz,ICERIK.parca.length),
  kartlar:kr&&t('En iyi: {0} hamle',kr),sureli:sr&&t('Rekor: {0}',sr),gunun:g.gun===bugunTR()&&t('Serim: {0}',adet(+g.seri||1,'gün')),dans:DANS.biten()&&t('Öğrendiğin dans: {0} / {1}',DANS.biten(),DANS.adet),rozetler:rn&&t('Sende: {0} / {1}',rn,rozet.length)};
}});
if(!gizli.includes('lig')){lig=LIG({$,t,yerel,dil:()=>dil,adet,uyelik,paylas,sakla,koleksiyon});window.LIGAD=lig}
else document.querySelectorAll('[data-ligvar]').forEach(e=>e.remove());
EFEKT.kur({$,t,kizlar,konser,renkDegisti:r=>{tunel.renk?.(r);turne.renk()}});
dilUygula();rozetBak(true);
// Hesaptan gelen rozet, rekor ve dans kayıtları ekrana yansır; süren oyun bozulmaz
HESAPKAYIT({uyelik,degisti:()=>{
 for(const k in cozulen)delete cozulen[k];
 if(!oyun||oyun.ara)ciz();if(!sur)surCiz();
 rekorYaz();rozetCiz();gunCiz();if(!document.querySelector('.sz-cal'))soz.ciz();atari.ciz();document.dispatchEvent(new Event('kayitgeldi'));rozetBak()}});
history.scrollRestoration='manual';addEventListener('pagehide',()=>{history.scrollRestoration='auto';try{sessionStorage.setItem('kalinan',JSON.stringify([location.hash,Math.round(scrollY)]))}catch{}});
// Yenilenen sayfa kalınan yerden açılır. İçerik sonradan uzadıkça yeniden denenir, ziyaretçi dokunursa bırakılır
const yerineDon=()=>{
 let k;try{k=JSON.parse(sessionStorage.getItem('kalinan'))}catch{}
 if(!k||k[0]!==location.hash||!(k[1]>60)||!['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type))return;
 const adres=location.hash,son=Date.now()+4000;let dur=false;const birak=()=>dur=true,olay=['wheel','touchstart','pointerdown','keydown'];
 olay.forEach(o=>addEventListener(o,birak,{once:true,passive:true}));
 const dene=()=>{if(dur||location.hash!==adres||Date.now()>son){olay.forEach(o=>removeEventListener(o,birak));return}
  if(Math.abs(scrollY-k[1])>2)scrollTo({top:k[1],behavior:'instant'});setTimeout(dene,120)};dene()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;donuyor=a.matches('.back,[data-don]');
 // Albümün ve testin kendi geri düğmesi yalnız gösterdiği yere döner
 if(a.matches('.back')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&geriGit(a.closest('#test .soru')||a.id==='galerigeri'&&location.hash!=='#galeri'?a.hash:undefined))e.preventDefault()},true);
const sayfaAdi=()=>{const h=location.hash.slice(1);return kizlar.some(k=>k.id===h)?h:h.startsWith('album-')?'galeri':h.startsWith('canli-')?'canli':sayfalar.includes(h)&&$(h)?h:'ana'};
// Telefonun geri hareketi sayfayı değiştirirse açık pencere yeni sayfanın üstünde kalmaz
addEventListener('hashchange',()=>{for(const i of['menu','buyuk','kl-buyuk','kart'])if($(i)?.open)$(i).close()});
addEventListener('hashchange',()=>EFEKT.gec(()=>ac(),sayfaAdi()));ac(true);yerineDon();
// Duvar ve öneri kutularında yarım kalan yazı da yenilemeden sonra yerinde
{const T=['d-ad','d-mesaj','o-tur','o-metin'],v=oturum('yarim-yazi')||{};
 for(const i of T)if(typeof v[i]==='string'&&v[i])$(i).value=v[i];
 addEventListener('pagehide',()=>oturum('yarim-yazi',Object.fromEntries(T.map(i=>[i,$(i).value]))))}
EFEKT.basla(sayfaAdi());

// Menü
$('menuac').onclick=()=>{$('menu').showModal();document.documentElement.style.overflow='hidden'};
$('menukapat').onclick=()=>$('menu').close();
$('menu').onclose=()=>{document.documentElement.style.overflow=''};
$('menu').onclick=e=>{const a=e.target.closest('a');if(!a)return;$('menu').close();if(a.hash===location.hash){e.preventDefault();ac()}};
$('tekrar').onclick=()=>window.ACILIS?.oyna();
}
