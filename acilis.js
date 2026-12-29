// Açılış sahnesi: karanlık garajda kart yarışı. Görüntü ve ses bu site için üretildi, klipten parça yok.
(()=>{
const YAZI={
 tr:['Motoru çalıştır','Sessiz izle','Siteye geç','Geç','Sesi kapat','Sesi aç','Açılış sahnesi'],
 en:['Start the engine','Watch without sound','Go to the site','Skip','Mute','Unmute','Opening scene'],
 de:['Motor starten','Ohne Ton ansehen','Zur Seite','Überspringen','Ton aus','Ton an','Startszene'],
 fr:['Démarrer le moteur','Regarder sans le son','Aller au site','Passer','Couper le son','Activer le son','Scène d’ouverture']};
// Tarayıcının açabildiği en küçük dosya: AV1, olmazsa HEVC (iPhone), o da olmazsa H.264
const AV1='video/mp4; codecs="av01.0.08M.10"',HEVC='video/mp4; codecs="hvc1.1.6.L120.90"';
const dene=document.createElement('video'),acar=t=>dene.canPlayType(t)==='probably';
const secenek=(ad,ekler)=>ekler.filter(([,t])=>!t||acar(t)).map(([e])=>`acilis/${ad}${e}.mp4`);
const garaj=ad=>secenek(ad,[['-av1',AV1],['-hevc',HEVC],['']]);
const oyna=()=>{
 if(document.getElementById('acilis'))return;
 let dil='';try{dil=localStorage.getItem('dil')||''}catch{}
 const L=YAZI[dil]||YAZI[(navigator.language||'').slice(0,2)]||YAZI.tr;
 const ad=innerHeight>innerWidth?'dik':'yatay',ag=navigator.connection;
 // Full HD sürüm varsayılan. Veri tasarrufu, yavaş bağlantı ve küçük ekranda hafif sürüm iner.
 let hafif=!!ag?.saveData||/2g|3g/.test(ag?.effectiveType||'')||Math.max(innerWidth,innerHeight)*devicePixelRatio<1100;
 const tam=secenek(ad,[['-av1',AV1],['-hevc',HEVC]]),kucuk=secenek(ad,[['-hafif-av1',AV1],['-hafif']]);
 if(!tam.length)hafif=true;
 const adres=()=>(hafif?kucuk:tam)[0];
 // Açılmayan sürümü listeden atar; kalan yoksa false döner
 const sonraki=()=>{(hafif?kucuk:tam).shift();if(!hafif&&!tam.length)hafif=true;return !!adres()};
 const d=document.createElement('dialog');d.id='acilis';d.setAttribute('aria-label',L[6]);
 d.innerHTML=`<img src="acilis/${ad}.jpg" alt=""><video playsinline preload="auto" aria-hidden="true" src="${adres()}"></video><i class="ac-bekle" hidden></i><div class="ac-alt"><button class="ac-bas" type="button">${L[0]}</button><div><button class="ac-yan" type="button" data-sessiz>${L[1]}</button><button class="ac-yan" type="button" data-gec>${L[2]}</button></div></div><div class="ac-ust" hidden><button class="ac-yan" type="button" data-ses></button><button class="ac-yan" type="button" data-gec>${L[3]}</button></div>`;
 document.body.append(d);
 const v=d.querySelector('video'),alt=d.querySelector('.ac-alt'),ust=d.querySelector('.ac-ust'),ses=d.querySelector('[data-ses]');
 const bekle=d.querySelector('.ac-bekle');
 let basladi=false,kapandi=false,sayac=0;
 const kapat=()=>{
  if(kapandi)return;kapandi=true;document.removeEventListener('visibilitychange',gizli);
  clearTimeout(sayac);v.pause();v.onerror=null;v.removeAttribute('src');v.load();d.classList.add('ac-son');document.documentElement.style.overflow='';
  setTimeout(()=>{d.close();d.remove();dispatchEvent(new Event('acilisbitti'))},450)};
 const sesYaz=()=>{ses.textContent=v.muted?L[5]:L[4]};
 const basla=sesli=>{
  if(basladi)return;basladi=true;v.muted=!sesli;sesYaz();alt.hidden=true;ust.hidden=false;
  ust.querySelector('[data-gec]').focus();takildi();oynat()};
 // Adres değişirken yarıda kalan play() hata sayılmaz
 const oynat=()=>v.play().catch(e=>{if(e.name!=='AbortError')kapat()});
 // Video beklerse gösterge çıkar; üç saniyede açılmazsa hafif sürüme kaldığı yerden geçilir
 const takildi=()=>{
  if(!basladi||kapandi)return;bekle.hidden=false;clearTimeout(sayac);
  if(!hafif)sayac=setTimeout(()=>{hafif=true;const yer=v.currentTime;v.src=adres();v.currentTime=yer;oynat()},3000)};
 // Video gelene kadar durağan kare görünür
 v.onplaying=()=>{clearTimeout(sayac);bekle.hidden=true;d.classList.add('ac-oynuyor')};
 v.onwaiting=takildi;
 v.onended=kapat;
 v.onerror=()=>{if(!adres())return;if(sonraki()){const yer=v.currentTime;v.src=adres();v.currentTime=yer;if(basladi)oynat()}else if(basladi)kapat()};
 // Telefon AV1'i takılmadan açamayacaksa, oynatma başlamadan sıradaki sürüme geçilir
 if(!hafif&&tam[0].includes('-av1'))navigator.mediaCapabilities?.decodingInfo({type:'file',video:{contentType:AV1,width:ad==='dik'?1080:1920,height:ad==='dik'?2030:1080,bitrate:3.4e6,framerate:24}})
  .then(b=>{if(!b.smooth&&!basladi&&!kapandi&&!hafif&&adres().includes('-av1')){sonraki();v.src=adres()}}).catch(()=>{});
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if('gec' in b.dataset)kapat();else if(b===ses){v.muted=!v.muted;sesYaz()}else basla(!('sessiz' in b.dataset))};
 d.oncancel=e=>{e.preventDefault();kapat()};
 // Sekme arkaya atılırsa sahne biter, ses arkada sürmez
 const gizli=()=>{if(document.hidden&&basladi)kapat()};
 document.addEventListener('visibilitychange',gizli);
 document.documentElement.style.overflow='hidden';d.showModal();d.querySelector('.ac-bas').focus();
};
window.ACILIS={oyna,garaj};
// Bağlantı doğrudan açılınca oynar. Sekme başına bir kez; bölüm adresiyle gelenlere ve hareketi azaltanlara gösterilmez.
// Ana ekrandan uygulama gibi açılınca yalnız ilk sefer oynar, her açılışta bekletmez.
const kayit=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true?localStorage:sessionStorage;
let gordu=true;try{const k=kayit();gordu=k.getItem('acilis');k.setItem('acilis',1)}catch{}
// Haftanın şampiyonunu yarış açılışı değil kendi girişi karşılar (lig.js)
if(!gordu&&!window.PAKET?.()&&(!location.hash||location.hash==='#ana')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)oyna();
})();
