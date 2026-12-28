// Zayıf telefonlarda akıcılık. Güçlü cihazda hiçbir görünüm değişmez.
// 1) Sürekli dönen animasyonlar ekran dışındayken durur (her cihazda, görünmediği için fark edilmez).
// 2) Donanımı zayıf olan ya da kaydırırken kare düşüren cihazda <html> "hafif" sınıfını alır: tuvaller daha az pikselle çizilir, ağır katmanlar sadeleşir.
// 3) kalite(): WebGL tünellerinin çözünürlüğünü kare süresine göre ayarlar.
// Hiçbir şey saklanmaz. Denemek için adresin sonuna ?hafif eklenir.
{
const kok=document.documentElement,bellek=navigator.deviceMemory,cekirdek=navigator.hardwareConcurrency||8;
let hafif=false;
const hafiflet=()=>{hafif=true;kok.classList.add('hafif')};
if(new URLSearchParams(location.search).has('hafif')||matchMedia('(pointer:coarse)').matches&&bellek&&(bellek<=2||bellek<=4&&cekirdek<=4))hafiflet();

// ---- Ekran dışındaki sürekli animasyonlar ----
// Öğenin kendisi hareket edip ekrandan çıkabildiği için kapsayıcısı izlenir
if(window.IntersectionObserver){
 const goz=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('uyku',!e.isIntersecting)),{rootMargin:'160px'}),izlenen=new WeakSet,surekli={};
 document.addEventListener('animationstart',e=>{
  const k=e.target.parentElement;if(!k||izlenen.has(k)||e.target.closest('.nd-canli'))return;
  // Stil okumak pahalı, her animasyon adı için bir kez bakılır
  if(surekli[e.animationName]??=getComputedStyle(e.target,e.pseudoElement||null).animationIterationCount.includes('infinite')){izlenen.add(k);goz.observe(k)}},{passive:true});
}

// ---- Kaydırırken ölçüm ----
// Düzenli 30 kare (pil tasarrufu) zayıflık sayılmaz; arka arkaya iki ölçümde düzensiz ve yavaş kare gerekir
if(!hafif){
 let l=[],kare=0,once=0,sonKaydir=0,kotu=0;
 const say=z=>{
  kare=0;const d=z-once;if(once&&d<250)l.push(d);once=z;
  if(l.length>=80){const s=l.sort((a,b)=>a-b),ort=s.reduce((a,b)=>a+b)/s.length;l=[];
   kotu=ort>26&&s[72]>42?kotu+1:0;if(kotu>1){hafiflet();removeEventListener('scroll',bas);return}}
  if(z-sonKaydir<150)kare=requestAnimationFrame(say);else once=0};
 const bas=()=>{sonKaydir=performance.now();if(!kare&&!hafif)kare=requestAnimationFrame(say)};
 // Sayfa açılırken herkes kare düşürür, o süre ölçülmez
 addEventListener('load',()=>setTimeout(()=>addEventListener('scroll',bas,{passive:true}),3000));
}

// ---- Tuval çözünürlüğü ----
// enCok, enAz: piksel oranı. uygula(): yeni oranla tuvali boyutlandırır. Dönen k geçerli oran, kare(dt) her karede çağrılır.
const kalite=(enCok,enAz,uygula)=>{
 const o={k:Math.min(devicePixelRatio||1,hafif?enCok*.62:enCok)};
 let l=[],atla=8,once=0,geri=o.k,bosa=0,bitti=false;
 const ayarla=k=>{o.k=k;atla=4;uygula()};
 o.kare=dt=>{
  if(bitti||atla-->0)return;l.push(dt);if(l.length<11)return;
  const m=l.sort((a,b)=>a-b)[5];l=[];
  if(m<22){once=0;bosa=0;return}
  // Çözünürlük düştüğü hâlde kare hızlanmıyorsa yavaşlık başka yerdedir (pil tasarrufu gibi): eski görüntüye dönülür
  if(once&&m>once*.93){if(++bosa>1){bitti=true;ayarla(geri);return}}else{bosa=0;geri=o.k}
  if(o.k<=enAz){bitti=true;return}
  once=m;ayarla(Math.max(enAz,o.k*Math.max(.6,Math.min(.85,Math.sqrt(16/m)))))};
 return o};

// Boş zamanda sırayla yapılacak işler: her seferinde biri, kaydırma takılmasın
const bosta=f=>(window.requestIdleCallback||(g=>setTimeout(g,40)))(f,{timeout:1500});
// gecis: sayfa perdesi açılırken doğru olur; WebGL tünelleri o üçte bir saniye son karelerinde bekler
window.AKICI={gecis:false,get hafif(){return hafif},kalite,bosta,oran:(ust,az)=>Math.min(hafif?az:ust,devicePixelRatio||1)};
}
