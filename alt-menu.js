// Telefonda alt neon menü, ana ekrana ekleme ve internetsiz açılış
Object.assign(window.DIL,{
"Ana sayfa":["Home","Start","Accueil"],
"Hızlı menü":["Quick menu","Schnellmenü","Menu rapide"],
"Uygulama gibi kullan":["Use it like an app","Wie eine App nutzen","Utilise-le comme une appli"],
"Siteyi ana ekranına ekle":["Add the site to your home screen","Seite zum Startbildschirm hinzufügen","Ajoute le site à ton écran d’accueil"],
"Paylaş düğmesi görünmüyorsa önce Safari’nin üç noktasına dokun.":["If you can’t see the Share button, tap Safari’s three dots first.","Wenn du „Teilen“ nicht siehst, tippe zuerst auf die drei Punkte in Safari.","Si tu ne vois pas le bouton Partager, touche d’abord les trois points de Safari."],
"Site internetsiz de açılsın diye sayfa dosyaları ve baktığın görseller cihazına kaydedilir. İçlerinde sana ait bir bilgi yoktur.":["So the site can open without internet, its page files and the images you view are saved on your device. They contain no information about you.","Damit die Seite auch ohne Internet öffnet, werden ihre Dateien und die angesehenen Bilder auf deinem Gerät gespeichert. Sie enthalten keine Daten über dich.","Pour que le site s’ouvre sans internet, ses fichiers et les images que tu regardes sont enregistrés sur ton appareil. Ils ne contiennent aucune information sur toi."]
});
(()=>{
const $=id=>document.getElementById(id),nav=$('altmenu'),oge=[...nav.querySelectorAll('a,button')],far=nav.querySelector('.am-far');
const uygulama=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
document.documentElement.classList.toggle('uygulama',uygulama);

// ---- Hangi bölümdeyiz? Listede olmayan sayfalar Menü düğmesine aittir ----
const GRUP={ana:0,uye:0,sarkilar:1,klip:1,biletler:2,rehber:2,anilar:2};
for(const s of ['oyunlar','kimsoyluyor','quiz','canli','test','kartlar','koleksiyon','gunun','sureli','rozetler','duello','setlist','haftanin','dans','lig'])GRUP[s]=3;
const sayfa=(h=location.hash)=>{
 const id=h.slice(1);if(id.startsWith('album-'))return'galeri';if(id.startsWith('canli-'))return'canli';
 if($(id)?.matches('main'))return id;
 return !id||$(id)?'ana':'uye'};
let oyunda=location.hash==='#oyunlar',eski=sayfa();
const isaretle=()=>{
 const s=sayfa(),n=s==='ana'&&oyunda?3:GRUP[s]??4;
 oge.forEach((e,i)=>i===n?e.setAttribute('aria-current',e.hash==='#'+s||n===3&&s==='ana'?'page':'true'):e.removeAttribute('aria-current'));
 far.style.setProperty('--i',n)};
addEventListener('hashchange',()=>{
 const s=sayfa();
 // Ana sayfa düğmesi kalınan yere döner; oyunlara bakılıyorken çıkıldıysa en üste
 if(eski==='ana'&&s!=='ana')oge[0].toggleAttribute('data-don',!oyunda);
 if(s==='ana')oyunda=location.hash==='#oyunlar';
 eski=s;isaretle()});
// Oyunlar ana sayfanın bir bölümüyse, kaydırınca ışık da oraya geçer
if($('oyunlar')&&!$('oyunlar').matches('main'))new IntersectionObserver(l=>{
 if(sayfa()!=='ana'||$('ana').hidden)return;oyunda=l.at(-1).isIntersecting;isaretle()},{rootMargin:'-45% 0px -54% 0px'}).observe($('oyunlar'));
isaretle();

// Açık sayfanın düğmesine yeniden basınca başa döner
nav.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return;
 if(a.matches('button')){$('menuac').click();return}
 const s=sayfa();if(s!==sayfa(a.hash))return;
 e.preventDefault();
 const y=a.hash==='#oyunlar'&&s==='ana'?$('oyunlar').getBoundingClientRect().top+scrollY-60:0;
 if(s==='ana')history.replaceState(history.state,'',a.hash);
 scrollTo({top:y,behavior:Math.abs(scrollY-y)>innerHeight*3?'instant':'auto'})});

// Klavye açıkken menü çekilir
const yazi=e=>!!e?.matches?.('textarea,input:not([type=radio],[type=checkbox],[type=range],[type=button],[type=submit],[type=file],[type=color])');
document.addEventListener('focusin',e=>nav.classList.toggle('yaziyor',yazi(e.target)));
document.addEventListener('focusout',e=>{if(!yazi(e.relatedTarget))nav.classList.remove('yaziyor')});

// ---- Ana ekrana ekleme: Chrome izin verirse tek dokunuş, yoksa adımlar görünür ----
const kutu=$('am-kur'),dugme=kutu.querySelector('button'),adim=$('am-adim');
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let kurulum=null;
kutu.hidden=uygulama;kutu.querySelectorAll('[data-ios]').forEach(p=>p.hidden=!ios);kutu.querySelectorAll('[data-android]').forEach(p=>p.hidden=ios);
const kur=async()=>{const k=kurulum;kurulum=null;$('kur').hidden=true;await k.prompt()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();kurulum=e;$('kur').hidden=false;adim.hidden=true;dugme.removeAttribute('aria-expanded')});
addEventListener('appinstalled',()=>{kutu.hidden=true;$('kur').hidden=true});
$('kur').onclick=()=>kurulum&&kur();
dugme.onclick=()=>{if(kurulum)return kur();adim.hidden=!adim.hidden;dugme.setAttribute('aria-expanded',!adim.hidden)};

// İnternetsiz açılış
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('site-sw.js').catch(()=>{}));
})();
