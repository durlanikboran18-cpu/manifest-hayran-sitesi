// Açılış sahnesi: karanlık garajda kart yarışı. Görüntü ve ses bu site için üretildi, klipten parça yok.
(()=>{
const YAZI={
 tr:['Motoru çalıştır','Sessiz izle','Siteye geç','Geç','Sesi kapat','Sesi aç','Açılış sahnesi'],
 en:['Start the engine','Watch without sound','Go to the site','Skip','Mute','Unmute','Opening scene'],
 de:['Motor starten','Ohne Ton ansehen','Zur Seite','Überspringen','Ton aus','Ton an','Startszene'],
 fr:['Démarrer le moteur','Regarder sans le son','Aller au site','Passer','Couper le son','Activer le son','Scène d’ouverture']};
const oyna=()=>{
 if(document.getElementById('acilis'))return;
 let dil='';try{dil=localStorage.getItem('dil')||''}catch{}
 const L=YAZI[dil]||YAZI[(navigator.language||'').slice(0,2)]||YAZI.tr;
 const ad=innerHeight>innerWidth?'dik':'yatay',ag=navigator.connection;
 // Full HD sürüm varsayılan. Veri tasarrufu, yavaş bağlantı ve küçük ekranda hafif sürüm iner.
 let hafif=!!ag?.saveData||/2g|3g/.test(ag?.effectiveType||'')||Math.max(innerWidth,innerHeight)*devicePixelRatio<1100;
 const adres=()=>`acilis/${ad}${hafif?'-hafif':''}.mp4`;
 const d=document.createElement('dialog');d.id='acilis';d.setAttribute('aria-label',L[6]);
 d.innerHTML=`<img src="acilis/${ad}.jpg" alt=""><video playsinline preload="auto" aria-hidden="true" src="${adres()}"></video><i class="ac-bekle" hidden></i><div class="ac-alt"><button class="ac-bas" type="button">${L[0]}</button><div><button class="ac-yan" type="button" data-sessiz>${L[1]}</button><button class="ac-yan" type="button" data-gec>${L[2]}</button></div></div><div class="ac-ust" hidden><button class="ac-yan" type="button" data-ses></button><button class="ac-yan" type="button" data-gec>${L[3]}</button></div>`;
 document.body.append(d);
 const v=d.querySelector('video'),alt=d.querySelector('.ac-alt'),ust=d.querySelector('.ac-ust'),ses=d.querySelector('[data-ses]');
 const bekle=d.querySelector('.ac-bekle');
 let basladi=false,kapandi=false,sayac=0;
 const kapat=()=>{
  if(kapandi)return;kapandi=true;document.removeEventListener('visibilitychange',gizli);
  clearTimeout(sayac);v.pause();d.classList.add('ac-son');document.documentElement.style.overflow='';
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
 v.onerror=()=>{if(!hafif){hafif=true;v.src=adres();if(basladi)oynat()}else if(basladi)kapat()};
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if('gec' in b.dataset)kapat();else if(b===ses){v.muted=!v.muted;sesYaz()}else basla(!('sessiz' in b.dataset))};
 d.oncancel=e=>{e.preventDefault();kapat()};
 // Sekme arkaya atılırsa sahne biter, ses arkada sürmez
 const gizli=()=>{if(document.hidden&&basladi)kapat()};
 document.addEventListener('visibilitychange',gizli);
 document.documentElement.style.overflow='hidden';d.showModal();d.querySelector('.ac-bas').focus();
};
window.ACILIS={oyna};
// Bağlantı doğrudan açılınca oynar. Sekme başına bir kez; bölüm adresiyle gelenlere ve hareketi azaltanlara gösterilmez.
// Ana ekrandan uygulama gibi açılınca yalnız ilk sefer oynar, her açılışta bekletmez.
const kayit=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true?localStorage:sessionStorage;
let gordu=true;try{const k=kayit();gordu=k.getItem('acilis');k.setItem('acilis',1)}catch{}
if(!gordu&&(!location.hash||location.hash==='#ana')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)oyna();
})();
