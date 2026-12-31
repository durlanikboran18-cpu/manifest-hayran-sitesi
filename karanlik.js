// Galeri (#galeri, #album-...): karanlık oda. Fotoğraflar ipte asılı durur, ilk dokunuşta yavaşça belirir, sonrakinde açılır.
// Belirenler yalnız tarayıcıda saklanır ('karanlik'). Fotoğraf eklemek için README'deki "Karanlık oda" bölümüne bak.
Object.assign(window.DIL,{
"Dokunduğun fotoğraf yavaşça belirir. Bir daha dokun, o geceye dön.":["Touch a photo and it slowly appears. Touch it again to go back to that night.","Berühr ein Foto und es erscheint langsam. Berühr es noch einmal und reise zurück zu diesem Abend.","Touche une photo, elle apparaît lentement. Touche-la encore pour revenir à cette soirée."],
"Dokunduğun fotoğraf yavaşça belirir. Bir daha dokun, büyüsün.":["Touch a photo and it slowly appears. Touch it again to enlarge it.","Berühr ein Foto und es erscheint langsam. Berühr es noch einmal, um es zu vergrößern.","Touche une photo, elle apparaît lentement. Touche-la encore pour l’agrandir."],
"Hepsini belirt":["Develop them all","Alle entwickeln","Tout révéler"],
"Yeniden karart":["Darken again","Wieder abdunkeln","Remettre dans le noir"],
"{0} fotoğraftan {1} tanesi belirdi":["{1} of {0} photos developed","{1} von {0} Fotos entwickelt","Photos révélées : {1} sur {0}"],
"Bütün fotoğraflar belirdi":["Every photo is developed","Alle Fotos sind entwickelt","Toutes les photos sont révélées"],
"{0}, henüz belirmedi. Belirtmek için dokun.":["{0}, not developed yet. Touch to develop.","{0}, noch nicht entwickelt. Zum Entwickeln berühren.","{0}, pas encore révélée. Touche pour la révéler."],
"{0} belirdi. Açmak için bir daha dokun.":["{0} has developed. Touch again to open it.","{0} ist entwickelt. Zum Öffnen noch einmal berühren.","{0} est révélée. Touche encore pour l’ouvrir."],
"{0}, albümü aç":["{0}, open album","{0}, Album öffnen","{0}, ouvrir l’album"],
"Albümü aç":["Open album","Album öffnen","Ouvrir l’album"],
"Büyüt":["Enlarge","Vergrößern","Agrandir"],
"Fotoğraflar":["Photos","Fotos","Photos"],
"Videolar":["Videos","Videos","Vidéos"]
});
window.KARANLIK=({$,t,sakla,neon})=>{
const SURE=3400,oda=$('galeri'),ses=$('ko-ses');
const coz=()=>{try{return JSON.parse(sakla('karanlik'))||[]}catch{return[]}},acik=new Set(coz());
document.addEventListener('kayitgeldi',()=>{acik.clear();for(const x of coz())acik.add(x)});
const yazdir=()=>sakla('karanlik',JSON.stringify([...acik]));
const kac=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
let liste=[],bilgi=null,sira=[];

// ---- Kâğıtta belirme: önce en koyu yerler gelir, ortadan kenara yayılır, en son kırmızı ışık çekilir ----
const renk=()=>{const x=document.createElement('canvas').getContext('2d',{willReadFrequently:true});x.fillStyle=getComputedStyle(oda).getPropertyValue('--lamba').trim()||'#ff3b2b';x.fillRect(0,0,1,1);return[...x.getImageData(0,0,1,1).data].slice(0,3)};
let lamba=null;
const boya=(f,u)=>{
 const{c,img}=f,en=c.clientWidth,boy=c.clientHeight;if(!en||!img.naturalWidth)return false;
 const o=Math.min(devicePixelRatio||1,2),W=Math.round(en*o),H=Math.round(boy*o);if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const x=c.getContext('2d'),k=Math.max(W/img.naturalWidth,H/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;
 x.globalCompositeOperation='source-over';x.fillStyle='#0d0911';x.fillRect(0,0,W,H);x.drawImage(img,(W-w)/2,(H-h)*f.v.konum,w,h);
 const p=.045*Math.pow(1/.045,u),gri=e=>{const g=Math.round(255*(1-Math.pow(p,e)));return`rgb(${g},${g},${g})`};
 const g=x.createRadialGradient(W*f.mx,H*f.my,0,W*f.mx,H*f.my,Math.hypot(W,H)*.8);g.addColorStop(0,gri(.72));g.addColorStop(1,gri(1.3));
 x.globalCompositeOperation='color-dodge';x.fillStyle=g;x.fillRect(0,0,W,H);
 lamba??=renk();const q=Math.max(0,(u-.5)/.5),s=q*q*(3-2*q);
 x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${lamba.map(l=>Math.round(l*.5+(255-l*.5)*s)).join()})`;x.fillRect(0,0,W,H);
 return true;
};
const bitir=f=>{f.kare=0;f.c.style.opacity=0;setTimeout(()=>f.c.remove(),500)};
const belirt=(f,ani)=>{
 if(f.acik)return;f.acik=true;acik.add(f.v.no);yazdir();f.li.classList.add('acik');etiket(f);durum();
 if(ani||EFEKT.sakin()||!f.img.naturalWidth){f.li.classList.add('hemen');f.c.remove();return}
 const bas=performance.now();let son=0;salla(f);
 // Saniyede 30 kare yeter, telefonda pil ve akıcılık için
 const kare=z=>{if(!f.c.isConnected)return;const u=Math.min(1,Math.max(0,(z-bas)/SURE));if(z-son>30||u===1){son=z;if(!boya(f,u)){f.c.remove();return}}if(u<1)requestAnimationFrame(kare);else bitir(f)};
 requestAnimationFrame(kare);
};
const salla=f=>{if(EFEKT.sakin()||!f.as.animate)return;const a=f.no%2?1:-1,e=f.egim;
 f.as.animate([0,3.2,-2.3,1.5,-.9,.4,0].map(d=>({transform:`rotate(${e+d*a}deg)`})),{duration:2600,easing:'ease-in-out'})};

const etiket=f=>{const ad=t(f.v.ad);f.el.setAttribute('aria-label',f.acik?t(f.v.git?'{0}, albümü aç':'{0}, büyüt',ad):t('{0}, henüz belirmedi. Belirtmek için dokun.',ad))};
const durum=()=>{
 const n=liste.length,a=liste.filter(f=>f.acik).length,hepsi=n>0&&a===n;
 oda.classList.toggle('aydin',hepsi);if(!bilgi)return;
 bilgi.querySelector('span').textContent=hepsi?t('Bütün fotoğraflar belirdi'):t('{0} fotoğraftan {1} tanesi belirdi',n,a);
 bilgi.querySelector('b').textContent=t(hepsi?'Yeniden karart':'Hepsini belirt');bilgi.querySelector('button').setAttribute('aria-pressed',hepsi);
};

// ---- İp: her sıranın ipi ilk fotoğrafın içinde çizilir, fotoğraflar ipin sarktığı yere asılır ----
const SARK=38,sutunlar=[[1080,4],[700,3],[0,2]];
const sutun=()=>sutunlar.find(([e])=>innerWidth>=e)[1];
let kacli=0;
const as=()=>{
 const n=kacli=sutun();
 for(const ul of oda.querySelectorAll('.ko-ip')){ul.style.setProperty('--n',n);
  [...ul.children].forEach((li,i)=>{const x=(i%n+.5)/n;li.style.setProperty('--y',(SARK*4*x*(1-x)).toFixed(1)+'px');
   li.querySelector('.ko-tel')?.remove();
   if(i%n===0)li.insertAdjacentHTML('afterbegin',`<svg class="ko-tel" viewBox="0 0 100 ${SARK+6}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3Q50 ${SARK*2+3} 100 3"/></svg>`)})}
};
addEventListener('resize',()=>{if(sutun()!==kacli)as()});

let goz=null;
const temizle=()=>{sira.forEach(clearTimeout);sira=[];goz?.disconnect();goz=null;liste=[];bilgi=null;oda.classList.remove('aydin')};
// Öğeler: {no: saklanan ad, ad, alt, yol, yedek, git: '#album-..' ya da g: büyütme sırası, dik, konum}
const kur=(kutu,ogeler,yazi)=>{
 temizle();if(!ogeler.length)return;
 kutu.insertAdjacentHTML('afterbegin',`<div class="ko-bilgi"><p>${t(yazi)}</p><div><button type="button" class="ko-dugme" aria-pressed="false"><i aria-hidden="true"></i><b></b></button><span></span></div></div><ul class="ko-ip">${ogeler.map((v,i)=>{
  const ic=`<i class="ko-mandal" style="--m:${neon[i%6]}" aria-hidden="true"></i><span class="ko-kagit${v.dik?' ko-dik':''}"><img src="${kac(v.yol)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="object-position:50% ${v.konum*100}%"><canvas></canvas></span><span class="ko-yazi"><b>${kac(t(v.ad))}</b>${v.alt?`<small>${kac(v.alt)}</small>`:''}<em>${t(v.git?'Albümü aç':'Büyüt')}</em></span>`;
  return`<li>${v.git?`<a class="ko-as" href="${v.git}">${ic}</a>`:`<button type="button" class="ko-as">${ic}</button>`}</li>`}).join('')}</ul>`);
 bilgi=kutu.querySelector('.ko-bilgi');
 liste=[...kutu.querySelectorAll('.ko-ip>li')].map((li,i)=>{
  const f={v:ogeler[i],no:i,li,el:li.querySelector('.ko-as'),as:li.querySelector('.ko-as'),img:li.querySelector('img'),c:li.querySelector('canvas'),acik:acik.has(ogeler[i].no),egim:[-1.6,1.1,-.7,1.9,-1.2,.6,1.5][i%7],mx:[.3,.62,.45,.7,.38][i%5],my:[.55,.4,.65,.5,.35][i%5]};
  f.as.style.setProperty('--e',f.egim+'deg');etiket(f);
  if(f.acik){li.classList.add('acik','hemen');f.c.remove()}
  // Kapak gelmezse çizilmiş sahne asılır. YouTube olmayan kapak için 120 piksellik boş resim yollar
  const yedek=()=>{if(f.v.yedek&&!f.y){f.y=1;f.img.src=f.v.yedek}};
  f.img.onerror=yedek;f.img.onload=()=>{if(f.img.naturalWidth<=120)yedek();else if(!f.acik)boya(f,0)};
  f.el.onclick=e=>{
   if(!f.acik){e.preventDefault();belirt(f);ses.textContent=t('{0} belirdi. Açmak için bir daha dokun.',t(f.v.ad));if(liste.every(x=>x.acik))EFEKT.kutla(EFEKT.nokta(f.el))}
   else if(!f.v.git){e.stopPropagation();buyut(f.v.g)}
  };return f});
 bilgi.querySelector('button').onclick=()=>{
  if(liste.every(f=>f.acik)){liste.forEach(f=>acik.delete(f.v.no));yazdir();yenile();bilgi?.querySelector('button').focus({preventScroll:true});return}
  sira.forEach(clearTimeout);sira=liste.filter(f=>!f.acik).map((f,i)=>setTimeout(belirt,i*170,f));
 };
 son=[kutu,ogeler,yazi];as();durum();
 goz=new IntersectionObserver(l=>l.forEach(e=>{const f=liste.find(f=>f.li===e.target);if(!f||!e.isIntersecting)return;if(!f.acik)boya(f,0);if(!f.gorundu){f.gorundu=1;salla(f)}}),{threshold:.2});
 liste.forEach(f=>goz.observe(f.li));
};
let son=null,buyut=()=>{};
const yenile=()=>{const[k,o,y]=son;k.querySelector('.ko-bilgi').remove();k.querySelector('.ko-ip').remove();kur(k,o,y)};
// Üye rengi seçilince lamba da o renge döner
new MutationObserver(()=>{lamba=null;liste.forEach(f=>{if(!f.acik)boya(f,0)})}).observe(document.documentElement,{attributes:true,attributeFilter:['data-uye']});
return{kur,temizle,buyutme:f=>{buyut=f},
 // Büyük görünümde gezilen fotoğraf ipte de belirmiş olur
 gorundu:no=>{if(acik.has(no))return false;const f=liste.find(f=>f.v.no===no);if(f)belirt(f,true);else{acik.add(no);yazdir()}return true}};
};
