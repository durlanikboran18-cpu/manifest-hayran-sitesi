// Günlük kart koleksiyonu: her gün (Türkiye saatiyle) bir kart açılır, 24 kartlık albüm dolar.
// Üye değilken kayıt yalnız bu tarayıcıda, 'kartlarim' anahtarında durur. Giriş yapınca kartlar hesaba geçer ve her cihazda aynı olur
// (veritabani/017-hesap-kayitlari.sql; depo.js içinde kartlarHesapta). Çizimler koleksiyon-kart.js içinde.
{
Object.assign(window.DIL,{
"Kartların hesabında. Giriş yaptığın her cihazda aynı kartları görürsün.":["Your cards are in your account. You see the same cards on every device you log in to.","Deine Karten sind in deinem Konto. Auf jedem Gerät, auf dem du dich anmeldest, siehst du dieselben.","Tes cartes sont dans ton compte. Tu vois les mêmes sur chaque appareil où tu te connectes."],
"Kartların bu cihazda duruyor, bağlantı gelince hesabına da kaydedilecek.":["Your cards are safe on this device and will be saved to your account once you’re back online.","Deine Karten sind auf diesem Gerät sicher und kommen in dein Konto, sobald die Verbindung wieder steht.","Tes cartes sont gardées sur cet appareil et rejoindront ton compte dès que la connexion revient."],
"Kartların hesabınla eşitleniyor.":["Syncing your cards with your account.","Deine Karten werden mit deinem Konto abgeglichen.","Synchronisation de tes cartes avec ton compte."],
"Giriş yaparsan kartların hesabına geçer, telefonunda ve tabletinde aynı albümü görürsün.":["Log in and your cards move to your account, so you see the same album on your phone and tablet.","Melde dich an, dann kommen deine Karten in dein Konto und du siehst auf Handy und Tablet dasselbe Album.","Connecte-toi et tes cartes passent dans ton compte : le même album sur ton téléphone et ta tablette."],
"Kartlardaki çizimler bu siteye ait, resmî ürün değildir.":["The drawings are ours, they are not official merchandise.","Die Zeichnungen sind von uns und kein offizielles Produkt.","Les dessins sont les nôtres, ce n’est pas un produit officiel."],
"Kart koleksiyonun: giriş yaptıysan açtığın kartlar, açtığın günler ve yedeklerin. Albümün her cihazında aynı görünsün diye hesabında tutulur, diğer üyeler ve ziyaretçiler göremez. Hukuki sebep: üyelik sözleşmesi (KVKK m. 5/2-c). Hesabını sildiğinde hemen silinir.":["Your card collection: if you’re logged in, the cards you opened, the days you opened them and your spares. Kept in your account so your album is the same on every device; other members and visitors can’t see it. Legal basis: membership contract (KVKK Art. 5/2-c). Deleted immediately when you delete your account.","Deine Kartensammlung: wenn du angemeldet bist, die geöffneten Karten, die Tage und deine doppelten. Sie liegt in deinem Konto, damit dein Album auf jedem Gerät gleich ist; andere Mitglieder und Besucher sehen sie nicht. Rechtsgrundlage: Mitgliedschaftsvertrag (KVKK Art. 5/2-c). Wird mit deinem Konto sofort gelöscht.","Ta collection de cartes : si tu es connecté·e, les cartes ouvertes, les jours et tes doubles. Elle est gardée dans ton compte pour que ton album soit le même partout ; les autres membres et visiteurs ne la voient pas. Base légale : contrat d’adhésion (KVKK art. 5/2-c). Supprimée immédiatement avec ton compte."],
"Günlük kart koleksiyonun da burada durur: hangi kartları hangi gün açtığın ve yedeklerin. Giriş yapmadıysan bize gönderilmez, giriş yaptıysan hesabına da kaydedilir.":["Your daily card collection is kept here too: which cards you opened on which day, and your spares. If you’re not logged in it isn’t sent to us; if you are, it is also saved to your account.","Auch deine tägliche Kartensammlung liegt hier: welche Karten du an welchem Tag geöffnet hast und deine doppelten. Ohne Anmeldung wird sie nicht an uns gesendet, mit Anmeldung auch in deinem Konto gespeichert.","Ta collection de cartes est aussi gardée ici : quelles cartes tu as ouvertes, quel jour, et tes doubles. Sans connexion, elle ne nous est pas envoyée ; si tu es connecté·e, elle est aussi enregistrée dans ton compte."],
"Kart koleksiyonun da silinir.":["Your card collection is deleted too.","Auch deine Kartensammlung wird gelöscht.","Ta collection de cartes est aussi supprimée."],
"Kart koleksiyonu":["Card collection","Kartensammlung","Collection de cartes"],
"Her gün bir kart":["One card a day","Jeden Tag eine Karte","Une carte par jour"],
"Her gün bir kart aç, altı üyenin setini tamamla.":["Open one card a day and complete all six members’ sets.","Öffne jeden Tag eine Karte und vervollständige die Sets aller sechs Mitglieder.","Ouvre une carte par jour et complète les séries des six membres."],
"Bugünkü kartını aç":["Open today’s card","Heutige Karte öffnen","Ouvrir la carte du jour"],
"Her gün bir kart açılır. 24 kartı topla, altı üyenin setini tamamla.":["One card opens every day. Collect all 24 and complete the six members’ sets.","Jeden Tag öffnet sich eine Karte. Sammle alle 24 und vervollständige die Sets der sechs Mitglieder.","Une carte s’ouvre chaque jour. Réunis les 24 et complète les séries des six membres."],
"Kaçı sende, kaçı kaldı?":["Which ones do you have, which are left?","Welche hast du, welche fehlen noch?","Lesquels as-tu, lesquels manquent ?"],
"Bugünkü kartın hazır":["Your card for today is ready","Deine Karte für heute ist da","Ta carte du jour est prête"],
"Kartı çevirmek için dokun.":["Tap to turn the card over.","Tippe, um die Karte umzudrehen.","Touche la carte pour la retourner."],
"Kartı aç":["Open the card","Karte öffnen","Ouvrir la carte"],
"Kartını aç":["Open your card","Deine Karte öffnen","Ouvrir ta carte"],
"Koleksiyonuna bak":["See your collection","Deine Sammlung ansehen","Voir ta collection"],
"Bugünün kartı":["Today’s card","Karte des Tages","Carte du jour"],
"Yeni kart!":["New card!","Neue Karte!","Nouvelle carte !"],
"Bu kart sende vardı, yedeklere eklendi.":["You already had this one, so it went to your spares.","Die hattest du schon, sie liegt jetzt bei den doppelten.","Tu l’avais déjà, elle rejoint tes doubles."],
"Albümün zaten tam. Bugün bu kart yeniden çıktı.":["Your album is already complete. This card came up again today.","Dein Album ist schon voll. Heute kam diese Karte noch einmal.","Ton album est déjà complet. Cette carte est ressortie aujourd’hui."],
"Sıradaki kart {0} sa {1} dk sonra.":["Next card in {0} h {1} min.","Nächste Karte in {0} Std. {1} Min.","Prochaine carte dans {0} h {1} min."],
"Albümün":["Your album","Dein Album","Ton album"],
"Yedek kart: {0}":["Spares: {0}","Doppelte: {0}","Doubles : {0}"],
"Üç yedek kartı, istediğin bir eksik kartla değiştirebilirsin.":["You can swap three spares for any missing card you like.","Drei doppelte Karten kannst du gegen eine fehlende deiner Wahl tauschen.","Tu peux échanger trois doubles contre la carte manquante de ton choix."],
"Üç yedeği değiştir":["Swap three spares","Drei doppelte tauschen","Échanger trois doubles"],
"Vazgeç":["Cancel","Abbrechen","Annuler"],
"Almak istediğin eksik karta dokun.":["Tap the missing card you want.","Tippe auf die fehlende Karte, die du willst.","Touche la carte manquante que tu veux."],
"Albüm tamam, 24 kartın hepsi sende!":["Album complete, you have all 24 cards!","Album voll, du hast alle 24 Karten!","Album complet, tu as les 24 cartes !"],
"Set tamam":["Set complete","Set komplett","Série complète"],
"{0}, {1} numaralı kart":["{0}, card number {1}","{0}, Karte Nummer {1}","{0}, carte numéro {1}"],
"{0} numaralı kart eksik":["Card number {0} is missing","Karte Nummer {0} fehlt","La carte numéro {0} manque"],
"{0} numaralı kartı al":["Take card number {0}","Karte Nummer {0} nehmen","Prendre la carte numéro {0}"],
"{0} tane":["{0} copies","{0} Stück","{0} exemplaires"],
"İlk açtığın gün: {0}":["First opened: {0}","Zuerst geöffnet: {0}","Première ouverture : {0}"],
"Kartı paylaş":["Share the card","Karte teilen","Partager la carte"],
"Bugün bana bu kart çıktı":["I got this card today","Heute kam diese Karte","J’ai eu cette carte aujourd’hui"],
"Koleksiyonumdan":["From my collection","Aus meiner Sammlung","De ma collection"],
"Albümüm: {0}/24":["My album: {0}/24","Mein Album: {0}/24","Mon album : {0}/24"],
"Kart kaydedilemedi. Tarayıcın bu sitenin kayıt tutmasına izin vermiyor.":["The card couldn’t be saved. Your browser doesn’t let this site store data.","Die Karte konnte nicht gespeichert werden. Dein Browser lässt diese Seite nichts speichern.","La carte n’a pas pu être enregistrée. Ton navigateur empêche ce site de stocker des données."],
"Koleksiyonun bu tarayıcıda saklanır. Site verilerini silersen kartların da silinir. Kartlardaki çizimler bu siteye ait, resmî ürün değildir.":["Your collection is kept in this browser. If you clear the site data, your cards go too. The drawings are ours, they are not official merchandise.","Deine Sammlung liegt in diesem Browser. Löschst du die Websitedaten, sind auch die Karten weg. Die Zeichnungen sind von uns und kein offizielles Produkt.","Ta collection est gardée dans ce navigateur. Si tu effaces les données du site, tes cartes disparaissent aussi. Les dessins sont les nôtres, ce n’est pas un produit officiel."],
"Günlük kart koleksiyonun da burada durur: hangi kartları hangi gün açtığın ve yedeklerin. Bize gönderilmez.":["Your daily card collection is kept here too: which cards you opened on which day, and your spares. It is not sent to us.","Auch deine tägliche Kartensammlung liegt hier: welche Karten du an welchem Tag geöffnet hast und deine doppelten. Sie wird nicht an uns gesendet.","Ta collection de cartes est aussi gardée ici : quelles cartes tu as ouvertes, quel jour, et tes doubles. Elle ne nous est pas envoyée."],
"İlk set":["First set","Erstes Set","Première série"],
"Kart koleksiyonunda bir üyenin dört kartını da topla.":["Collect all four cards of one member in the card collection.","Sammle alle vier Karten eines Mitglieds in der Kartensammlung.","Réunis les quatre cartes d’une membre dans la collection."],
"Albüm dolu":["Album full","Album voll","Album plein"],
"Kart koleksiyonundaki 24 kartın hepsini topla.":["Collect all 24 cards in the card collection.","Sammle alle 24 Karten der Kartensammlung.","Réunis les 24 cartes de la collection."],
"{0} numara":["Number {0}","Nummer {0}","Numéro {0}"],
"Bale yılları":["Ballet years","Ballettjahre","Années de ballet"],
"Kod ve kalp":["Code and heart","Code und Herz","Code et cœur"],
"Buz pisti":["Ice rink","Eisbahn","Patinoire"],
"Sokak dansı":["Street dance","Streetdance","Danse de rue"],
"Dans sporu":["Dancesport","Tanzsport","Danse sportive"],
"Amatör döneminde kart numarası {0}.":["Her card number in the Amatör era is {0}.","Ihre Kartennummer in der Amatör-Zeit ist die {0}.","Son numéro de carte à l’époque d’Amatör est le {0}."],
"Big5 Türkiye’nin finalinden grubun ana vokali olarak çıktı.":["She came out of the Big5 Türkiye final as the group’s main vocalist.","Aus dem Finale von Big5 Türkiye ging sie als Hauptsängerin der Gruppe hervor.","Elle est sortie de la finale de Big5 Türkiye comme chanteuse principale du groupe."],
"High heels, street jazz, hip hop ve K-pop dans ediyor.":["She dances high heels, street jazz, hip hop and K-pop.","Sie tanzt High Heels, Street Jazz, Hip-Hop und K-Pop.","Elle danse le high heels, le street jazz, le hip-hop et la K-pop."],
"Küçük yaşta piyano ve solfej eğitimi aldı, müzikallerde sahneye çıktı.":["She studied piano and solfège as a child and performed in musicals.","Sie lernte früh Klavier und Solfège und stand in Musicals auf der Bühne.","Elle a étudié le piano et le solfège très jeune et a joué dans des comédies musicales."],
"Gruptan önce kliplerde ve konserlerde profesyonel dansçıydı.":["Before the group she was a professional dancer in videos and concerts.","Vor der Gruppe war sie Profitänzerin in Videos und auf Konzerten.","Avant le groupe, elle était danseuse professionnelle dans des clips et des concerts."],
"2018’den beri Elements of Dans Co. ile dans ediyor.":["She has danced with Elements of Dans Co. since 2018.","Seit 2018 tanzt sie bei Elements of Dans Co.","Elle danse avec Elements of Dans Co. depuis 2018."],
"Gruptan önce profesyonel dansçı ve eğitmendi.":["Before the group she was a professional dancer and instructor.","Vor der Gruppe war sie Profitänzerin und Trainerin.","Avant le groupe, elle était danseuse professionnelle et professeure."],
"Sahneyle bale sayesinde tanıştı.":["Ballet brought her to the stage.","Durch Ballett kam sie zur Bühne.","C’est le ballet qui l’a menée à la scène."],
"Bölümü Bilgisayar Mühendisliği, okulu İstanbul Teknik Üniversitesi.":["Her field is Computer Engineering, her school Istanbul Technical University.","Ihr Fach ist Computertechnik, ihre Uni die Technische Universität Istanbul.","Sa filière est le génie informatique, son école l’Université technique d’Istanbul."],
"Çocukluğundan beri buz pateniyle ilgileniyor.":["She has been into ice skating since childhood.","Seit ihrer Kindheit begeistert sie sich fürs Eislaufen.","Elle s’intéresse au patinage depuis l’enfance."],
"Latin danslarına geçti ve salsa eğitimi aldı.":["She moved on to Latin dance and trained in salsa.","Sie wechselte zu lateinamerikanischen Tänzen und lernte Salsa.","Elle est passée aux danses latines et a appris la salsa."],
"Ana tarzı hip hop ve sokak dansları.":["Her main styles are hip hop and street dance.","Ihre Hauptstile sind Hip-Hop und Streetdance.","Ses styles principaux sont le hip-hop et la danse de rue."],
"Dans sporunda lisanslı sporcu olarak yarıştı.":["She competed in dancesport as a licensed athlete.","Sie trat im Tanzsport als lizenzierte Sportlerin an.","Elle a concouru en danse sportive comme athlète licenciée."],
"Parlak kart. Her üyenin yalnız bir tane var ve daha seyrek çıkar.":["Shiny card. Each member has only one, and it comes up less often.","Glanzkarte. Jedes Mitglied hat nur eine, und sie kommt seltener.","Carte brillante. Chaque membre n’en a qu’une, et elle sort moins souvent."]
});
// Üyenin rol, iz kartlarının adı ve notları. Bilgiler site.js'teki biyografilerden.
const NOT={
 sueda:['Big5 Türkiye’nin finalinden grubun ana vokali olarak çıktı.','Bale yılları','Sahneyle bale sayesinde tanıştı.'],
 hilal:['High heels, street jazz, hip hop ve K-pop dans ediyor.','Kod ve kalp','Bölümü Bilgisayar Mühendisliği, okulu İstanbul Teknik Üniversitesi.'],
 lidya:['Küçük yaşta piyano ve solfej eğitimi aldı, müzikallerde sahneye çıktı.','Buz pisti','Çocukluğundan beri buz pateniyle ilgileniyor.'],
 mina:['Gruptan önce kliplerde ve konserlerde profesyonel dansçıydı.','Salsa','Latin danslarına geçti ve salsa eğitimi aldı.'],
 zeynep:['2018’den beri Elements of Dans Co. ile dans ediyor.','Sokak dansı','Ana tarzı hip hop ve sokak dansları.'],
 esin:['Gruptan önce profesyonel dansçı ve eğitmendi.','Dans sporu','Dans sporunda lisanslı sporcu olarak yarıştı.']};
const Z=KARTCIZ,HEPSI=Z.uye.flatMap(u=>Z.tur.map(r=>u+'-'+r)),TAKAS=3;
// Yeni kart çıkma payı: eksik varken dört günün üçünde yeni kart gelir. Parlak kartlar daha seyrek.
const YENI=.75,PARLAK=.4;
const HESAPTA=!!(window.DEPO?.uyelikAcik&&DEPO.kartlarHesapta);
document.querySelectorAll(`[data-kart="${HESAPTA?'yerel':'hesap'}"]`).forEach(e=>e.remove());
const ls={al:k=>{try{return localStorage.getItem(k)}catch{return null}},yaz:(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch{return false}},sil:k=>{try{localStorage.removeItem(k)}catch{}}},coz=m=>{try{return JSON.parse(m)}catch{}};
// Hesaptaki kartların bu cihazdaki kopyası: {v: kartlar, taban: sunucuyla son ortak hal, bekleyen: cevabı gelmemiş yazmalar}. Her üyenin kopyası ayrıdır, ortak telefonda karışmaz
const kim=()=>HESAPTA&&ls.al('uye-jeton')&&ls.al('kartlarim-kim')||'',ANAH=a=>'kartlarim-uye:'+a;
const kopya=a=>{const r=coz(ls.al(ANAH(a)));return{v:temiz(r?.v),taban:temiz(r?.taban),bekleyen:Array.isArray(r?.bekleyen)?r.bekleyen.slice(-6):[]}};
const oku=()=>{const a=kim();return a?kopya(a).v:temiz(coz(ls.al('kartlarim')))};
const yazKart=v=>{const a=kim();return a?ls.yaz(ANAH(a),JSON.stringify({...kopya(a),v})):ls.yaz('kartlarim',JSON.stringify(v))};
// İki cihazın kartlarını birleştirir. Ortak halden sonra iki tarafta kazanılanların ikisi de eklenir; aynı kart iki tarafta da yeni çıktıysa biri yedek olur
const birlestir=(u,y,b)=>{
 const k={};let iki=0;
 for(const id of HEPSI){const x=u.k[id],z=y.k[id],o=b.k[id]?.[0]||0;if(!x&&!z)continue;const n=x?.[0]||0,m=z?.[0]||0;if(x&&z&&!o)iki++;
  k[id]=[Math.max(n,m,n+m-o),[x?.[1],z?.[1]].filter(Boolean).sort()[0]||'']}
 const s=y.gun>u.gun||!u.son?y:u;
 return{gun:s.gun,son:s.son,yeni:s.yeni,yedek:Math.max(0,u.yedek+y.yedek-b.yedek+iki),iki:u.iki>y.iki?u.iki:y.iki,k}};
const ayni=(a,b)=>JSON.stringify(temiz(a))===JSON.stringify(temiz(b)),bosMu=v=>!Object.keys(v.k).length;
function temiz(v){
 const k={};for(const id of HEPSI){const x=v?.k?.[id];if(Array.isArray(x)&&x[0]>0)k[id]=[Math.floor(+x[0]),/^\d{4}-\d\d-\d\d$/.test(x[1])?x[1]:'']}
 return{gun:typeof v?.gun==='string'?v.gun:'',son:k[v?.son]?v.son:'',yeni:v?.yeni===1?1:0,yedek:Math.max(0,Math.floor(+v?.yedek)||0),iki:typeof v?.iki==='string'?v.iki:'',k}}
const tam=(k,u)=>Z.tur.every(r=>k[u+'-'+r]);
const sec=(l,rnd)=>{const a=l.map(id=>id.endsWith('neon')?PARLAK:1);let x=rnd()*a.reduce((p,c)=>p+c,0);return l.find((_,i)=>(x-=a[i])<0)||l.at(-1)};
// Bir gün için kart çeker ve kaydın yeni halini verir
const cek=(v,gun,rnd=Math.random)=>{
 const eksik=HEPSI.filter(id=>!v.k[id]),var_=HEPSI.filter(id=>v.k[id]);
 const yeni=eksik.length>0&&(!var_.length||rnd()<YENI),id=sec(yeni?eksik:var_,rnd),e=v.k[id];
 return{...v,gun,son:id,yeni:+yeni,yedek:v.yedek+(!yeni&&eksik.length?1:0),k:{...v.k,[id]:e?[e[0]+1,e[1]]:[1,gun]}}};

window.KOLEKSIYON=({$,t,kizlar,yerel,dil,bugunTR,rozetBak,paylas,uyelik})=>{
 const alan=$('kl-alan'),album=$('kl-album'),serit=$('kl-serit'),kutu=$('kl-buyuk'),az=matchMedia('(prefers-reduced-motion:reduce)');
 let ikinci=false,aciliyor=false,takasta=false,hata=false,gosterilen='';

 // ---- Hesapla eşitleme ----
 let esit='',suren=null,tekrar=false;
 const KAYIT={p_tur:'kartlar'};
 const gecir=async()=>{
  const a=kim();let r=await uyelik.cagir('uye_kayit_oku',KAYIT);
  for(let i=0;i<5;i++){
   // Cevap beklenirken kart açılmış ya da hesap değişmiş olabilir, kopya her adımda yeniden okunur
   if(kim()!==a)return;
   const c=kopya(a),u=temiz(r.veri),izler=Array.isArray(r.veri?.izler)?r.veri.izler:[];
   // Bağlantı koptuğu için cevabı gelmeyen yazma aslında kaydedilmiş olabilir: izi sunucudaysa o hal ortak sayılır, kartlar iki kez eklenmez
   const b=c.bekleyen.findLast(x=>izler.includes(x.iz)),taban=!r.surum?temiz():b?temiz(b.v):c.taban,m=birlestir(u,c.v,taban);
   if(r.surum?ayni(m,u):bosMu(m)){ls.yaz(ANAH(a),JSON.stringify({v:m,taban:m,bekleyen:[]}));return}
   const iz=Math.random().toString(36).slice(2,12);
   if(!ls.yaz(ANAH(a),JSON.stringify({...c,bekleyen:[...c.bekleyen,{iz,v:c.v}]})))return;
   r=await uyelik.cagir('uye_kayit_yaz',{...KAYIT,p_surum:r.surum,p_veri:{...m,izler:[...izler,iz].slice(-20)}});
   if(!r.cakisma)r=await uyelik.cagir('uye_kayit_oku',KAYIT);
  }
  throw Error('eşitlenemedi')};
 const esitle=()=>{
  if(!kim()||!uyelik?.uye())return Promise.resolve();
  if(suren){tekrar=true;return suren}
  const once=JSON.stringify(oku()),durum=esit;
  if(!esit)esit='suruyor';
  suren=(async()=>{do{tekrar=false;try{await gecir();esit='tamam'}catch{esit='bekliyor'}}while(tekrar&&esit==='tamam')})().finally(()=>{suren=null;if(JSON.stringify(oku())!==once||durum!==esit){ciz();rozetBak()}});
  return suren};
 const yazKayit=v=>{const o=yazKart(v);if(o)esitle();return o};
 // Giriş yapınca cihazdaki kartlar hesaba geçer; çıkışta albüm hesapta kalır, bu cihazda yalnız kaydedilememiş kopya bekler
 const uyeBak=()=>{
  if(!HESAPTA)return;const u=uyelik?.uye();
  if(u){const a=u.ad.toLocaleLowerCase('tr');if(ls.al('kartlarim-kim')!==a){ls.yaz('kartlarim-kim',a);esit=''}
   const m=temiz(coz(ls.al('kartlarim')));
   if(kim()&&!bosMu(m)){const c=kopya(a);if(ls.yaz(ANAH(a),JSON.stringify({...c,v:birlestir(c.v,m,temiz())})))ls.sil('kartlarim')}
   ciz();esitle()}
  else if(!ls.al('uye-jeton')){const a=ls.al('kartlarim-kim');if(a){const c=kopya(a);if(ayni(c.v,c.taban))ls.sil(ANAH(a));ls.sil('kartlarim-kim')}esit='';ciz()}};
 const hesapSatiri=()=>!HESAPTA?'':kim()?`<p class="kl-hesap" role="status">${t(esit==='tamam'?'Kartların hesabında. Giriş yaptığın her cihazda aynı kartları görürsün.':esit==='bekliyor'?'Kartların bu cihazda duruyor, bağlantı gelince hesabına da kaydedilecek.':'Kartların hesabınla eşitleniyor.')}</p>`:`<div class="kl-hesap"><p>${t('Giriş yaparsan kartların hesabına geçer, telefonunda ve tabletinde aynı albümü görürsün.')}</p><button type="button" class="dugme kucuk" data-giris>${t('Giriş yap')}</button></div>`;
 const kiz=id=>kizlar.find(k=>k.id===id.split('-')[0]);
 const ad=id=>{const[u,r]=id.split('-'),k=kiz(id);return r==='pist'?t('{0} numara',kizlar.indexOf(k)+1):r==='rol'?t(k.rol):r==='iz'?t(NOT[u][1]):'Neon '+Z.renk[u].h};
 const not=id=>{const[u,r]=id.split('-');return r==='pist'?t('Amatör döneminde kart numarası {0}.',kizlar.indexOf(kiz(id))+1):r==='rol'?t(NOT[u][0]):r==='iz'?t(NOT[u][2]):t('Parlak kart. Her üyenin yalnız bir tane var ve daha seyrek çıkar.')};
 const isim=id=>kiz(id).ad.split(' ')[0]+', '+ad(id);
 const tarih=g=>g&&new Date(g).toLocaleDateString(yerel[dil()],{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const kac=v=>Object.keys(v.k).length;
 const yuz=(id,s='')=>`<span class="kl-yuz${id.endsWith('neon')?' parlak':''} ${s}">${Z.on(id)}</span>`;
 // Türkiye yaz saati kullanmaz, gece yarısı hep UTC 21.00'dir
 const kalan=()=>{const d=1440-Math.floor((Date.now()/6e4+180)%1440);return t('Sıradaki kart {0} sa {1} dk sonra.',Math.floor(d/60),d%60)};
 const cubuk=v=>`<div class="kl-sayi"><b>${kac(v)}<small>/24</small></b><span>${Z.uye.map(u=>`<i style="--c:${Z.renk[u].a}">${Z.tur.map(r=>`<u class="${v.k[u+'-'+r]?'v':''}"></u>`).join('')}</i>`).join('')}</span></div>`;

 const seritCiz=()=>{
  const v=oku(),b=v.gun===bugunTR()&&v.son;
  serit.innerHTML=`<div class="in"><a href="#koleksiyon"><span class="kl-mini" aria-hidden="true">${b?yuz(v.son):`<span class="kl-yuz">${Z.arka()}</span>`}</span><span class="kl-soz"><b>${b?t('Bugünün kartı')+': '+isim(v.son):t('Bugünkü kartın hazır')}</b><span>${b?`${t('Albümün')}: ${kac(v)}/24. ${kalan()}`:t('Her gün bir kart aç, altı üyenin setini tamamla.')}</span></span><i>${t(b?'Koleksiyonuna bak':'Kartını aç')}</i></a></div>`;
 };
 // Haftanın şampiyonu günde iki kart açar (lig.js, Şampiyon paketi)
 const hak=v=>!!window.PAKET?.()&&v.gun===bugunTR()&&!!v.son&&v.iki!==bugunTR();
 const alanCiz=()=>{
  const v=oku();if(ikinci&&!hak(v))ikinci=false;const b=!ikinci&&v.gun===bugunTR()&&v.son;
  if(aciliyor)return;
  alan.style.setProperty('--c',b?Z.renk[v.son.split('-')[0]].a:'#ff4f9e');
  alan.innerHTML=`<div class="kl-sahne"><div class="kl-lamba" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>${b?`<button type="button" class="kl-kart acik" data-bak="${v.son}" aria-label="${isim(v.son)}"><span class="kl-don">${yuz(v.son,'on')}</span></button>`:`<button type="button" class="kl-kart" data-ac aria-label="${t('Kartı aç')}"><span class="kl-don"><span class="kl-yuz kl-arka">${Z.arka()}</span></span></button>`}</div>
  <div class="kl-bilgi" role="status">${b?`<p class="kl-et">${t(v.yeni?'Yeni kart!':'Bugünün kartı')}</p><h2 tabindex="-1">${isim(v.son)}</h2><p>${not(v.son)}</p>${v.yeni?'':`<p>${t(kac(v)===24?'Albümün zaten tam. Bugün bu kart yeniden çıktı.':'Bu kart sende vardı, yedeklere eklendi.')}</p>`}${hak(v)?`<button type="button" class="dugme lg-iki" data-iki>${t('Şampiyon hakkın: bir kart daha aç')}</button> `:''}<button type="button" class="dugme" data-paylas="${v.son}">${t('Kartı paylaş')}</button><p class="kl-kalan">${kalan()}</p>`:`<h2>${t('Bugünkü kartın hazır')}</h2><p>${t('Kartı çevirmek için dokun.')}</p><button type="button" class="dugme" data-ac>${t('Kartı aç')}</button>`}${hata?`<p class="kl-hata">${t('Kart kaydedilemedi. Tarayıcın bu sitenin kayıt tutmasına izin vermiyor.')}</p>`:''}</div>`;
 };
 const albumCiz=()=>{
  const v=oku(),n=kac(v),olur=v.yedek>=TAKAS&&n<24;if(!olur)takasta=false;
  album.innerHTML=`<div class="kl-bas"><h2 tabindex="-1">${t('Albümün')}</h2>${cubuk(v)}</div>
  ${hesapSatiri()}<div class="kl-takas"><p>${n===24?`<b>${t('Albüm tamam, 24 kartın hepsi sende!')}</b>`:`<b>${t('Yedek kart: {0}',v.yedek)}</b> ${t(takasta?'Almak istediğin eksik karta dokun.':'Üç yedek kartı, istediğin bir eksik kartla değiştirebilirsin.')}`}</p>${olur?`<button type="button" class="dugme kucuk" data-takas>${t(takasta?'Vazgeç':'Üç yedeği değiştir')}</button>`:''}</div>
  <div class="kl-setler${takasta?' secim':''}">${Z.uye.map((u,i)=>`<section style="--c:${Z.renk[u].a}"><h3>${kizlar[i].ad.split(' ')[0]}${tam(v.k,u)?`<small>${t('Set tamam')}</small>`:''}</h3><ul>${Z.tur.map(r=>{const id=u+'-'+r,x=v.k[id],no=Z.no(id);return`<li>${x?`<button type="button" data-bak="${id}" aria-label="${t('{0}, {1} numaralı kart',isim(id),no)}${x[0]>1?', '+t('{0} tane',x[0]):''}">${yuz(id)}${x[0]>1?`<em aria-hidden="true">×${x[0]}</em>`:''}</button>`:takasta?`<button type="button" class="bos" data-al="${id}" aria-label="${t('{0} numaralı kartı al',no)}">${no}</button>`:`<span class="bos" role="img" aria-label="${t('{0} numaralı kart eksik',no)}">${no}</span>`}</li>`}).join('')}</ul></section>`).join('')}</div>
  <p class="kl-dip">${t(kim()?'Kartlardaki çizimler bu siteye ait, resmî ürün değildir.':'Koleksiyonun bu tarayıcıda saklanır. Site verilerini silersen kartların da silinir. Kartlardaki çizimler bu siteye ait, resmî ürün değildir.')}</p>`;
 };
 const ciz=()=>{seritCiz();alanCiz();albumCiz();if(kutu.open&&gosterilen)bak(gosterilen)};

 const bekle=ms=>new Promise(o=>setTimeout(o,ms));
 const ac=async()=>{
  if(aciliyor)return;
  // Üyede önce hesaba bakılır: bugünkü kart öbür cihazda açıldıysa o kart gösterilir. Bağlantı yavaşsa beklenmez, sonra birleşir
  if(kim()){aciliyor=true;alan.querySelectorAll('[data-ac]').forEach(b=>b.disabled=true);await Promise.race([esitle(),bekle(2500)]);aciliyor=false}
  // Kayıt basıldığı anda yapılır: sayfa animasyon sırasında kapansa da kart kaybolmaz. Başka sekmede açıldıysa o kart gösterilir.
  let v=oku();const g=bugunTR();
  if(v.gun!==g||!v.son||ikinci&&hak(v)){v=cek(v,g);if(ikinci)v.iki=g;ikinci=false;hata=!yazKayit(v);if(hata){alanCiz();return}}
  const id=v.son,k=alan.querySelector('.kl-kart');
  if(!az.matches&&k&&!k.classList.contains('acik')){
   // Telefonda düğme kartın altında kalır; kart ekrana gelsin ki dönüşü görülsün
   k.parentElement.scrollIntoView({block:'nearest',behavior:'smooth'});
   aciliyor=true;alan.classList.add('sayiyor');alan.querySelectorAll('[data-ac]').forEach(b=>b.disabled=true);
   await bekle(1050);
   alan.style.setProperty('--c',Z.renk[id.split('-')[0]].a);
   k.querySelector('.kl-don').insertAdjacentHTML('beforeend',yuz(id,'on ters'));
   alan.classList.add('acildi');
   await bekle(1000);
   alan.classList.remove('sayiyor','acildi');aciliyor=false;
  }
  ciz();EFEKT.ciz();rozetBak();
  // Parlak kart nadir çıkar, konser gibi kutlanır
  if(id.endsWith('neon'))EFEKT.kutla(EFEKT.nokta(alan.querySelector('.kl-kart')),{renkler:[Z.renk[id.split('-')[0]].a],buyuk:true});
  if(!$('koleksiyon').hidden)alan.querySelector('h2').focus({preventScroll:true});
 };
 const bak=id=>{
  const x=oku().k[id];if(!x)return;gosterilen=id;
  kutu.style.setProperty('--c',Z.renk[id.split('-')[0]].a);
  kutu.querySelector('.kl-buyukic').innerHTML=`<div class="kl-egik">${yuz(id)}</div><div class="kl-bilgi"><h2>${isim(id)}</h2><p>${not(id)}</p><p class="kl-kalan">${[x[1]&&t('İlk açtığın gün: {0}',tarih(x[1])),x[0]>1&&t('{0} tane',x[0])].filter(Boolean).join(' · ')}</p><button type="button" class="dugme" data-paylas="${id}">${t('Kartı paylaş')}</button></div>`;
  if(!kutu.open)kutu.showModal();
 };
 const al=id=>{
  const v=oku();if(v.yedek<TAKAS||v.k[id])return;
  if(!yazKayit({...v,yedek:v.yedek-TAKAS,k:{...v.k,[id]:[1,bugunTR()]}}))return;
  takasta=false;ciz();rozetBak();bak(id);
 };
 const paylasKart=id=>{
  const v=oku();kutu.close();
  paylas({ust:t(v.gun===bugunTR()&&v.son===id?'Bugün bana bu kart çıktı':'Koleksiyonumdan'),uye:{...kiz(id),ad:ad(id)},resim:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Z.on(id,662)),alt:t('Albümüm: {0}/24',kac(v)),ad:'manifest-kart-'+Z.no(id)});
 };
 $('koleksiyon').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if('giris'in d)uyelik.girisIste('koleksiyon');else if('ac'in d)ac();else if('iki'in d){ikinci=true;alanCiz();alan.querySelector('.dugme')?.focus({preventScroll:true})}else if(d.bak)bak(d.bak);else if(d.al)al(d.al);else if(d.paylas)paylasKart(d.paylas);
  else if('takas'in d){takasta=!takasta;albumCiz();album.querySelector('[data-takas]')?.focus({preventScroll:true})}
 });
 $('kl-kapat').onclick=()=>kutu.close();
 kutu.addEventListener('click',e=>{if(e.target===kutu||e.target.matches('.kl-buyukic'))kutu.close()});
 kutu.addEventListener('close',()=>{gosterilen=''});
 // Büyük kart parmağı ya da fareyi izleyerek eğilir, parlak kartın ışığı kayar
 kutu.addEventListener('pointermove',e=>{
  const k=kutu.querySelector('.kl-egik');if(!k||az.matches)return;const r=k.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.x)/r.width*2-1)),y=Math.max(-1,Math.min(1,(e.clientY-r.y)/r.height*2-1));
  k.style.setProperty('--x',x.toFixed(2));k.style.setProperty('--y',y.toFixed(2));
 });
 // Sayaç yarım dakikada bir yenilenir; gün dönünce yeni kart kendiliğinden hazır olur
 let gun=bugunTR();
 const tik=()=>{if(document.hidden)return;if(bugunTR()!==gun){gun=bugunTR();ciz();return}
  const m=kalan(),k=alan.querySelector('.kl-bilgi .kl-kalan');if(k&&k.textContent!==m)k.textContent=m;const v=oku();if(v.gun===gun&&v.son){const s=serit.querySelector('.kl-soz>span');if(s)s.textContent=`${t('Albümün')}: ${kac(v)}/24. ${m}`}};
 setInterval(tik,30000);document.addEventListener('visibilitychange',tik);
 addEventListener('storage',e=>{if(e.key?.startsWith('kartlarim'))ciz()});
 // Öbür cihazda açılan kart: sayfaya dönünce hemen, koleksiyon açıkken yarım dakikada bir gelir
 if(HESAPTA){
  let son=0;const bak2=zorla=>{if(document.hidden||!zorla&&Date.now()-son<20000)return;son=Date.now();esitle()};
  document.addEventListener('visibilitychange',()=>bak2());addEventListener('online',()=>bak2(true));
  addEventListener('hashchange',()=>{if(location.hash==='#koleksiyon')bak2()});setInterval(()=>{if(location.hash==='#koleksiyon')bak2()},30000);
  document.addEventListener('uyedegisti',uyeBak);uyeBak();
  document.addEventListener('uyesilindi',()=>{const a=ls.al('kartlarim-kim');if(a)ls.sil(ANAH(a))});
 }
 return{ciz};
};
// Rozetler ve denemeler için
Object.assign(KOLEKSIYON,{cek,oku,birlestir,temiz,ilkSet:()=>Z.uye.some(u=>tam(oku().k,u)),dolu:()=>Object.keys(oku().k).length===HEPSI.length});
}
