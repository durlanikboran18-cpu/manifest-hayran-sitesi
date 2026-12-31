// Rozetler, rekorlar, çözülen sorular, dans ve ışık çubuğu kayıtları: üye giriş yapınca hesabında durur, her cihazda birleşir.
// Sayfalar kayıtlarını eskisi gibi tarayıcıya (localStorage) yazar; buradaki kod onları hesaptakiyle karşılaştırır. Kartlar ayrı eşitlenir (koleksiyon.js).
// Tablo: veritabani/017-hesap-kayitlari.sql ('ilerleme' ve 'cozulen' türleri). Oyların hesaba bağlanması: 018-hesap-oylari.sql.
{
Object.assign(window.DIL,{
"Oyunların ve oyların: giriş yaptıysan rozetlerin, rekorların, çözdüğün sorular, dans ve ışık çubuğu kayıtların hesabında tutulur, böylece her cihazında aynı görünür. Oyların, setlist tahminin, duvar mesajın, önerilerin ve puan tablosu kaydın da hesabına bağlanır. Ziyaretçiler hangi üyenin neye oy verdiğini göremez, veritabanını yöneten kişi teknik olarak görebilir. Haritadaki şehrin hesabına bağlanmaz. Hukuki sebep: üyelik sözleşmesi (KVKK m. 5/2-c). Hesabını sildiğinde hepsi hemen silinir.":["Your games and votes: if you’re logged in, your badges, records, answered questions, dance and light stick data are kept in your account so they look the same on all your devices. Your votes, setlist guess, wall message, suggestions and leaderboard entry are linked to your account too. Visitors can’t see which member voted for what; the person who runs the database technically can. Your city on the map is not linked to your account. Legal basis: membership contract (KVKK Art. 5/2-c). Everything is deleted immediately when you delete your account.", "Deine Spiele und Stimmen: Wenn du angemeldet bist, liegen deine Abzeichen, Rekorde, beantworteten Fragen, Tanz- und Leuchtstab-Daten in deinem Konto, damit sie auf jedem Gerät gleich sind. Auch deine Stimmen, dein Setlist-Tipp, deine Wandnachricht, deine Vorschläge und dein Eintrag in der Rangliste gehören zu deinem Konto. Besucher sehen nicht, welches Mitglied wofür gestimmt hat; wer die Datenbank verwaltet, kann es technisch sehen. Deine Stadt auf der Karte wird nicht mit deinem Konto verknüpft. Rechtsgrundlage: Mitgliedschaftsvertrag (KVKK Art. 5/2-c). Wenn du dein Konto löschst, wird alles sofort gelöscht.", "Tes jeux et tes votes : si tu es connecté·e, tes badges, tes records, les questions répondues, tes données de danse et de lightstick sont gardés dans ton compte pour être les mêmes sur tous tes appareils. Tes votes, ta setlist, ton message sur le mur, tes suggestions et ton score au classement sont aussi liés à ton compte. Les visiteurs ne voient pas qui a voté pour quoi ; la personne qui gère la base de données le peut techniquement. Ta ville sur la carte n’est pas liée à ton compte. Base légale : contrat d’adhésion (KVKK art. 5/2-c). Tout est supprimé immédiatement avec ton compte."],
"Oyun rekorların, rozetlerin, takma adın, dans ve ışık çubuğu kayıtların burada durur. Giriş yapmadıysan bize gönderilmez, giriş yaptıysan hesabına da kaydedilir ve çıkış yapınca buradan kalkar.":["Your game records, badges, nickname, dance and light stick data are kept here. If you’re not logged in they aren’t sent to us; if you are, they are also saved to your account and removed from here when you log out.", "Deine Spielrekorde, Abzeichen, dein Spitzname sowie Tanz- und Leuchtstab-Daten liegen hier. Ohne Anmeldung werden sie nicht an uns gesendet, mit Anmeldung auch in deinem Konto gespeichert und beim Abmelden von hier entfernt.", "Tes records, tes badges, ton pseudo, tes données de danse et de lightstick sont gardés ici. Sans connexion, ils ne nous sont pas envoyés ; si tu es connecté·e, ils sont aussi enregistrés dans ton compte et retirés d’ici quand tu te déconnectes."],
"Rozetlerin, rekorların ve oyların da silinir.":["Your badges, records and votes are deleted too.", "Auch deine Abzeichen, Rekorde und Stimmen werden gelöscht.", "Tes badges, tes records et tes votes sont aussi supprimés."],
"Oyun oynadıkça açılırlar. Giriş yaparsan rozetlerin hesabında durur, her cihazında görünür.":["You unlock them by playing. Log in and your badges stay in your account, on every device.", "Du schaltest sie beim Spielen frei. Wenn du dich anmeldest, bleiben deine Abzeichen in deinem Konto, auf jedem Gerät.", "Tu les débloques en jouant. Connecte-toi et tes badges restent dans ton compte, sur chaque appareil."]
});
document.querySelectorAll(`[data-kayit="${window.DEPO?.uyelikAcik&&DEPO.hesapKaydi?'yerel':'hesap'}"]`).forEach(e=>e.remove());
const nesne=v=>!!v&&typeof v==='object'&&!Array.isArray(v),sayi=v=>Number.isFinite(+v)?+v:0;
// Anahtar sırası veritabanında değiştiği için karşılaştırma sıralı metinle yapılır
const duz=v=>JSON.stringify(v,(_,x)=>nesne(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x)??'';
const ayni=(a,b)=>duz(a)===duz(b);
const coz=m=>{try{return JSON.parse(m)??undefined}catch{}};

// ---- Birleştirme kuralları: (b)ortak son hal, (s)unucudaki, (y)ereldeki ----
const cok=(b,s,y)=>s===undefined?y:y===undefined?s:Math.max(sayi(s),sayi(y));
const az=(b,s,y)=>{const l=[s,y].map(sayi).filter(x=>x>0);return l.length?Math.min(...l):undefined};
const kume=(b,s,y)=>[...new Set([...(Array.isArray(s)?s:[]),...(Array.isArray(y)?y:[])])];
// Ortak halden sonra hangi taraf değiştirdiyse o geçerli; geri alınan işaret öbür cihazdan geri gelmez
const uclu=(b,s,y,k)=>{
 if(k==='o'&&(Array.isArray(s)||Array.isArray(y))){const B=Array.isArray(b)?b:[],S=Array.isArray(s)?s:[],Y=Array.isArray(y)?y:[];return[...new Set([...S,...Y.filter(x=>!B.includes(x))])].filter(x=>!B.includes(x)||Y.includes(x))}
 if((nesne(s)||s===undefined)&&(nesne(y)||y===undefined)&&(nesne(s)||nesne(y))){const r={};for(const a of new Set([...Object.keys(s||{}),...Object.keys(y||{})])){const v=uclu(nesne(b)?b[a]:undefined,s?.[a],y?.[a],a);if(v!==undefined)r[a]=v}return r}
 return b===undefined?s??y:ayni(b,y)?s:y};
const herAd=f=>(b,s,y)=>{const r={};for(const a of new Set([...Object.keys(nesne(s)?s:{}),...Object.keys(nesne(y)?y:{})]))r[a]=f(undefined,s?.[a],y?.[a]);return r};
const ilkGun=(b,s,y)=>[s,y].filter(x=>typeof x==='string'&&x).sort()[0]??s??y;
// Galibiyetler toplanır: bu cihazda son eşitlemeden beri eklenenler hesaptakinin üstüne konur
const topla=(b,s,y)=>{if(!nesne(s)&&!nesne(y))return;const r={son:y?.son??s?.son};for(const a of['g','k','e']){const n=sayi(s?.[a])+Math.max(0,sayi(y?.[a])-sayi(b?.[a]));if(n)r[a]=n}return r};
const gunNo=g=>Math.round(Date.parse(g)/864e5);
// Günün sorusu: günü daha yeni olan kayıt geçerli. Dün öbür cihazda, bugün burada cevaplandıysa seri kopmaz
const gunun=(b,s,y)=>{
 if(!nesne(s)||!s.gun)return y;if(!nesne(y)||!y.gun)return s;
 const[a,e]=y.gun>s.gun?[y,s]:[s,y],f=gunNo(a.gun)-gunNo(e.gun),seri=Math.max(sayi(a.seri),f===0?sayi(e.seri):f===1?sayi(e.seri)+1:0),t=sayi(a.toplam)>=sayi(e.toplam)?a:e;
 return{...a,seri,uzun:Math.max(sayi(a.uzun),sayi(e.uzun),seri),toplam:sayi(t.toplam),dogru:sayi(t.dogru)}};
const isaret=(b,s,y)=>s||y?1:undefined;

// Kaydın adı: [okuma, yazma, birleştirme]
const J=[coz,JSON.stringify],N=[m=>sayi(m),String],M=[m=>m,String],L=[m=>m.split(',').filter(Boolean),l=>l.join()];
const ILERLEME={
 'quiz-sarki':[...N,cok],'quiz-uye':[...N,cok],'quiz-genel':[...N,cok],'sureli-rekor':[...N,cok],'kart-rekor':[...N,az],
 gunun:[...J,gunun],'soz-rekor2':[...J,herAd(cok)],'canli-skor':[...J,topla],rozetler:[...J,herAd(ilkGun)],diller:[...L,kume],karanlik:[...J,(b,s,y)=>uclu(b,s,y,'o')],
 dans:[...J,uclu],isik:[...J,uclu],'isik-tempo':[...J,uclu],'takma-ad':[...M,uclu]};
for(const k of['test-bitti','oy-verildi','duvar-yazildi','setlist-tam','duello-oy','katil','defter','soz-bitti','blog-yazdi'])ILERLEME[k]=[...N,isaret];
// Çözülen sorular eskiden yeniye sıralıdır. Hesaptan gelenler başa eklenir; yalnız sıra farklıysa yeniden yazılmaz
const cozulen=(b,s,y)=>{const S=Array.isArray(s)?s:[],Y=Array.isArray(y)?y:[];return Y.every(x=>S.includes(x))&&S.length===Y.length?S:[...S.filter(x=>!Y.includes(x)),...Y]};
const COZULEN=Object.fromEntries(['sarki','uye','genel'].map(k=>['quiz-cozulen-'+k,[...J,cozulen]]));
const TUR={ilerleme:ILERLEME,cozulen:COZULEN};
const birlestir=(T,b,s,y)=>{const r={};for(const k in T){const v=T[k][2](b?.[k],s?.[k]??undefined,y?.[k]);if(v!==undefined)r[k]=v}return r};

window.HESAPKAYIT=({uyelik,degisti})=>{
if(!uyelik||!DEPO.hesapKaydi)return;
const al=k=>{try{return localStorage.getItem(k)}catch{return null}},koy=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const KIM='hesap-kim',TABAN=a=>'hesap-taban:'+a;
const yerel=T=>{const r={};for(const k in T){const m=al(k);if(m===null||m==='')continue;const v=T[k][0](m);if(v!==undefined)r[k]=v}return r};
const uygula=(T,v)=>{let d=false;const y=yerel(T);for(const k in T)if(!ayni(y[k],v[k])){koy(k,v[k]===undefined?null:T[k][1](v[k]));d=true}return d};
const taban=a=>{const v=coz(al(TABAN(a)));return nesne(v)?v:{}},tabanYaz=(a,tur,v)=>koy(TABAN(a),JSON.stringify({...taban(a),[tur]:v}));
const kim=()=>al('uye-jeton')?al(KIM)||'':'';
const iz=()=>Object.values(TUR).map(T=>Object.keys(T).map(k=>al(k)).join('\n')).join('\n\n');

const gecir=async(a,tur)=>{
 const T=TUR[tur];let d=false,r=await uyelik.cagir('uye_kayit_oku',{p_tur:tur});
 for(let i=0;i<5;i++){
  if(kim()!==a)return d;
  // Yanıt beklenirken oyun oynanmış olabilir: tarayıcıdaki kayıt birleştirmeden hemen önce yeniden okunur
  const s=nesne(r.veri)?r.veri:{},v=birlestir(T,r.surum?taban(a)[tur]:{},s,yerel(T));
  d=uygula(T,v)||d;tabanYaz(a,tur,s);
  if(ayni(v,s))return d;
  r=await uyelik.cagir('uye_kayit_yaz',{p_tur:tur,p_surum:r.surum,p_veri:v});
  if(!r.cakisma){if(kim()===a)tabanYaz(a,tur,v);return d}
 }
 throw Error('eşitlenemedi')};
let suren=null,sonIz='',sonra=0,sonOku=0;
const esitle=()=>suren??=(async()=>{
 const a=kim();if(!a||!uyelik.uye())return;
 let d=false;const once=iz();
 try{for(const tur in TUR)d=await gecir(a,tur)||d;sonIz=d?iz():once;sonra=Date.now()+20000}catch{sonra=Date.now()+60000}
 sonOku=Date.now();if(d&&kim()===a)degisti()})().finally(()=>{suren=null});

// Oylar: hesabın anahtarı gelince oylamalar onunla okunur ve yazılır
const oyBagla=async()=>{const a=kim();try{const r=await uyelik.cagir('oy_bagla',{p_anahtar:DEPO.anahtar()});if(a&&kim()===a)await DEPO.hesapla(r.anahtar)}catch{}};

const uyeBak=()=>{
 const u=uyelik.uye(),eski=al(KIM);
 if(u){const a=u.ad.toLocaleLowerCase('tr');
  if(eski!==a){
   // Önceki üyenin kayıtları bu hesaba karışmasın
   if(eski)birak(eski);
   // Bağlantı yokken çıkıldıysa bekleyen kayıtlar geri gelir, çıkıştan sonra kazanılanlarla birleşir
   const b=coz(al('hesap-bekleyen:'+a));if(nesne(b)){for(const tur in TUR)uygula(TUR[tur],birlestir(TUR[tur],{},b[tur],yerel(TUR[tur])));koy('hesap-bekleyen:'+a,null)}
   else koy(TABAN(a),null);
   koy(KIM,a)}
  esitle();oyBagla()}
 else if(!al('uye-jeton')){if(eski){birak(eski);degisti()}DEPO.hesapla('')}};
// Çıkışta kayıtlar hesapta kalır, tarayıcıdan kalkar. Henüz gönderilememişse o üye dönene kadar ayrı durur
const birak=a=>{
 const t=taban(a),y=Object.fromEntries(Object.keys(TUR).map(k=>[k,yerel(TUR[k])]));
 if(Object.keys(TUR).every(k=>ayni(y[k],t[k]??{})))koy(TABAN(a),null);else koy('hesap-bekleyen:'+a,JSON.stringify(y));
 for(const T of Object.values(TUR))for(const k in T)koy(k,null);koy(KIM,null)};
document.addEventListener('uyesilindi',()=>{const a=al(KIM);if(!a)return;for(const T of Object.values(TUR))for(const k in T)koy(k,null);koy(TABAN(a),null);koy(KIM,null);degisti()});
document.addEventListener('uyedegisti',uyeBak);
// Yeni kazanılan bir şey beş saniye içinde fark edilir; yazmalar en az yirmi saniye arayla gider
setInterval(()=>{if(kim()&&Date.now()>sonra&&iz()!==sonIz)esitle()},5000);
// Sekmeden çıkarken bekleyen kayıt hemen gönderilir, sayfaya dönünce öbür cihazda kazanılanlar gelir
document.addEventListener('visibilitychange',()=>{if(!kim())return;if(document.hidden?iz()!==sonIz:Date.now()-sonOku>20000)esitle()});
addEventListener('online',()=>{if(kim())esitle()});
uyeBak();
return{esitle};
};
Object.assign(HESAPKAYIT,{birlestir,TUR});
}
