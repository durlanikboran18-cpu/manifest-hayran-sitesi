// Site genelindeki efektler: vites geçişi, üye rengi, kutlama, far ışığı, neon başlıklar, eğilen kartlar ve konser gecesi.
// Sayfanın başında yüklenir ki seçilen üye rengi ilk karede görünsün; geri kalanını site.js EFEKT.kur ile başlatır.
// Kurallar: hareketli her katman yalnız transform ve opacity değiştirir, tuvaller iş bitince boşalır.
// Işık en çok saniyede iki kez yanıp söner (ışığa duyarlı epilepsi). Hareketi azaltan ziyaretçide ve "Efektler" kapalıyken hiçbiri çalışmaz.
{
const kok=document.documentElement;
const oku=k=>{try{return localStorage.getItem(k)}catch{return null}},yazK=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const UYE=['sueda','hilal','lidya','mina','zeynep','esin'],NEON=['#93d321','#9d66ff','#ff8dec','#ff4053','#3f97ff','#f3d021'],PEMBE='#ff4f9e';
let uye=UYE.includes(oku('uye-renk'))?oku('uye-renk'):'';
if(uye)kok.dataset.uye=uye;
let kapali=oku('efekt')==='kapali';
const azalt=matchMedia('(prefers-reduced-motion:reduce)');
const sakin=()=>azalt.matches||kapali;
const renk=()=>uye?NEON[UYE.indexOf(uye)]:PEMBE;
const ekle=(ad,ana=document.body)=>{const e=document.createElement('div');e.className=ad;e.setAttribute('aria-hidden','true');ana.append(e);return e};

// ---- Vites geçişi: iki koyu perde kapanır, sayfa arkada değişir, perdeler ayrılır. ----
// Yeni sayfanın ağır ilk çizimi (harita, tünel, neon dünya) perde kapalıyken biter; perde ancak kareler düzelince açılır.
const KAPAN=120,ACIL=330;
let perde=null,perdeIm='',kapaniyor=false,simdi=null,bekleyen=null;
const perdeKur=()=>{
 const en=Math.min(960,Math.round(innerWidth/2)),boy=Math.round(en*innerHeight/innerWidth),im=[en,boy,uye,TEMA.ad].join();
 if(perdeIm===im)return;perdeIm=im;
 if(!perde){const k=ekle('ef-perde');k.hidden=true;perde={k,t:[0,1,2].map(()=>k.appendChild(document.createElement('canvas')))}}
 const r=renk(),R=uye?[r,r,'#ffffff']:[...NEON,PEMBE,'#ffffff'],hiz=(x,n,ic,al)=>{
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.random()*.12,b=(ic+Math.random()*.5)*en*.5,s=b+(.12+Math.random()*.5)*en*.6;
   x.globalAlpha=al*(.35+Math.random()*.65);x.strokeStyle=R[i%R.length];x.lineWidth=1+Math.random()*2.4;
   x.beginPath();x.moveTo(en/2+Math.cos(a)*b,boy/2+Math.sin(a)*b);x.lineTo(en/2+Math.cos(a)*s,boy/2+Math.sin(a)*s);x.stroke()}x.globalAlpha=1};
 perde.t.forEach((c,i)=>{
  c.width=en;c.height=boy;const x=c.getContext('2d');x.lineCap='round';
  if(i===2){hiz(x,44,.1,.9);return}
  // Dikiş hafif eğik: üstteki perde sağda, alttaki solda daha kısa
  const y1=boy*.57,y2=boy*.43,u=i?boy:0;
  x.save();x.beginPath();x.moveTo(0,u);x.lineTo(0,y1);x.lineTo(en,y2);x.lineTo(en,u);x.closePath();x.fillStyle=TEMA.perde;x.fill();x.clip();hiz(x,80,.16,.6);x.restore();
  for(const[w,al]of[[26,.12],[12,.3],[4,1]]){x.globalAlpha=al;x.lineWidth=w;x.strokeStyle=r;x.beginPath();x.moveTo(0,y1);x.lineTo(en,y2);x.stroke()}
  x.globalAlpha=1;x.lineWidth=1.4;x.strokeStyle='#fff';x.beginPath();x.moveTo(0,y1);x.lineTo(en,y2);x.stroke()});
};
const bosta=f=>(window.requestIdleCallback||(g=>setTimeout(g,300)))(f);
const YER=['translateY(-68%)','translateY(68%)'];
let acilan=[],hazirlik=null;
// En az dört kare (görünürlük gözcüleri ve ilk çizimler o sırada çalışır), sonra arka arkaya iki düzgün kare. en çok 0,4 saniye
const duzelince=f=>{
 const h={n:0,iyi:0,bitti:false},bit=()=>{if(h.bitti)return;h.bitti=true;clearTimeout(son);hazirlik=null;f()},son=setTimeout(bit,700);let once=performance.now(),bas=once;
 h.bastan=()=>{h.n=h.iyi=0;bas=performance.now()};
 const k=()=>{if(h.bitti)return;const z=performance.now(),d=z-once;once=z;h.n++;h.iyi=d<40?h.iyi+1:0;if(h.n>=4&&h.iyi>=2||z-bas>400)bit();else requestAnimationFrame(k)};
 hazirlik=h;requestAnimationFrame(k)};
const gec=(yap,ad)=>{
 const ayni=ad===simdi,ucuyor=document.querySelector('.ucan');simdi=ad;
 if(kapaniyor){bekleyen=yap;return}
 // Perde kapalı beklerken başka sayfaya basıldıysa sayfa hemen değişir, bekleme baştan sayılır
 if(hazirlik){hazirlik.bastan();yap();return}
 if(ayni||ucuyor||sakin()||document.hidden||!kok.animate){yap();if(!ayni)sayfa();return}
 perdeKur();bekleyen=yap;kapaniyor=true;const[a,b,c]=perde.t;
 // Önceki açılış bitmeden yeni sayfaya basıldıysa perdeler oldukları yerden kapanır
 const bas=[a,b].map((e,i)=>perde.k.hidden?YER[i]:getComputedStyle(e).transform);acilan.forEach(x=>x.cancel());AKICI.gecis=false;perde.k.hidden=false;
 const kap=[a,b].map((e,i)=>e.animate([{transform:bas[i]},{transform:'none'}],{duration:KAPAN,easing:'cubic-bezier(.5,0,.9,.6)',fill:'both'}));
 kap.push(c.animate([{transform:'scale(.25)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:KAPAN,easing:'ease-in',fill:'both'}));
 setTimeout(()=>{
  kapaniyor=false;
  try{bekleyen()}finally{
   // Beklerken ışık çizgileri akmayı sürdürür, ekran donmuş görünmez
   const ak=c.animate([{transform:'scale(1)'},{transform:'scale(1.7)'}],{duration:700,easing:'linear',fill:'both'});
   duzelince(()=>{AKICI.gecis=true;
   const cb=getComputedStyle(c).transform,o={duration:ACIL,easing:'cubic-bezier(.3,.7,.2,1)',fill:'both'};
   acilan=[a,b].map((e,i)=>e.animate([{transform:'none'},{transform:YER[i]}],o));
   acilan.push(c.animate([{transform:cb,opacity:1},{transform:'scale(3.4)',opacity:0}],{...o,easing:'cubic-bezier(.2,.5,.4,1)'}));
   kap.forEach(x=>x.cancel());ak.cancel();const bu=acilan;
   bu[0].onfinish=()=>{if(bu!==acilan||kapaniyor)return;AKICI.gecis=false;perde.k.hidden=true;bu.forEach(x=>x.cancel())};
   sayfa()});
  }},KAPAN);
};

// ---- Kutlama: konfeti ve tek bir ışık patlaması ----
let konf=null,sonIsik=0;
const nokta=e=>{const r=e?.getBoundingClientRect?.();return r&&r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null};
const isik=(p,c,cap,sure,guc)=>{const e=ekle('ef-isik',document.querySelector('dialog[open]')||document.body);e.style.cssText=`left:${p.x-cap/2}px;top:${p.y-cap/2}px;width:${cap}px;height:${cap}px;--i:${c}`;
 e.animate([{transform:'scale(.15)',opacity:0},{opacity:guc,offset:.22},{transform:'scale(1)',opacity:0}],{duration:sure,easing:'cubic-bezier(.1,.6,.3,1)'}).onfinish=()=>e.remove()};
const kutla=(yer,{renkler,buyuk}={})=>{
 if(sakin()||document.hidden)return;
 const W=innerWidth,H=innerHeight,p=yer&&yer.y>0&&yer.y<H?yer:{x:W/2,y:H*.6},R=[...(renkler||NEON),'#ffffff','#fff0a3'],an=performance.now();
 if(an-sonIsik>1000){sonIsik=an;isik(p,renkler?.[0]||renk(),Math.min(1100,Math.max(W,H)*.95),950,buyuk?.75:.5)}
 if(!konf){const c=document.createElement('canvas');c.className='ef-konfeti';c.setAttribute('aria-hidden','true');c.width=W;c.height=H;konf={c,x:c.getContext('2d'),p:[],an:0}}
 // Açık pencere en üst katmandadır, konfeti onun içine konur
 (document.querySelector('dialog[open]')||document.body).append(konf.c);
 const at=(x,y,n,aci,yay,hiz)=>{for(let i=0;i<n&&konf.p.length<280;i++){const a=aci+(Math.random()-.5)*yay,h=hiz*(.45+Math.random()*.75);
  konf.p.push({x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,r:R[Math.random()*R.length|0],e:4+Math.random()*6,b:8+Math.random()*9,a:Math.random()*6,w:(Math.random()-.5)*9,f:Math.random()*6,o:1.5+Math.random()*(buyuk?1.5:.8)})}};
 const n=(W<760?46:80)*(buyuk?1.5:1),g=Math.sqrt(H)*31;
 at(p.x,p.y,n,-Math.PI/2,Math.PI*1.5,g*.7);
 if(buyuk){at(0,H,n*.7,-Math.PI*.36,.5,g*1.35);at(W,H,n*.7,-Math.PI*.64,.5,g*1.35)}
 if(konf.an)return;konf.an=an;
 const kare=z=>{
  const k=konf;if(!k)return;const dt=Math.min(.05,Math.max(0,(z-k.an)/1000));k.an=z;
  const{c,x}=k;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  k.p=k.p.filter(q=>{q.o-=dt;q.vy+=950*dt;const s=Math.exp(-1.9*dt);q.vx*=s;q.vy*=s;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.w*dt;q.f+=9*dt;if(q.o<=0||q.y>c.height+20)return false;
   const C=Math.cos(q.a),S=Math.sin(q.a),d=Math.cos(q.f);x.setTransform(C,S,-S*d,C*d,q.x,q.y);x.globalAlpha=Math.min(1,q.o*2.5);x.fillStyle=q.r;x.fillRect(-q.e/2,-q.b/2,q.e,q.b);return true});
  if(k.p.length)requestAnimationFrame(kare);else{c.remove();c.width=c.height=0;konf=null}};
 requestAnimationFrame(kare);
};

// ---- Far ışığı: bilgisayarda imleci izler, yakındaki kart ve düğmeler aydınlanır; telefonda dokunulan yerden ışık yayılır ----
const PARLAR=':is(.box,.kat,.pill,.dugme,.duz,.song,.haber li,.facts div,.rozetler li,.uclu article,.gunluk li,.form,.kardes a,.oylar button,.mesajlar li,.tur li,.sonuclar a,.islem :is(a,button),.an-ozet div,.vkap,.menudugme,.kutu,.hesapac,.kapisma button,.tn-ok button,.tn-gec,#kl-serit i,.sz-liste button)';
const MENZIL=170;
let far=null,fx=0,fy=0,hx=0,hy=0,farKare=0,aday=[],adayAn=-1e9,adayS=0,yanan=new Set();
const sondur=()=>{yanan.forEach(e=>{e.classList.remove('ef-yakin');e.style.removeProperty('--f')});yanan.clear();aday=[];adayAn=-1e9;if(far)far.style.opacity=0};
const farCiz=z=>{
 farKare=0;fx+=(hx-fx)*.24;fy+=(hy-fy)*.24;
 far.style.transform=`translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0)`;
 // Kutular yarım saniyede bir ölçülür, aradaki karelerde yalnız hesap yapılır
 if(z-adayAn>500||Math.abs(scrollY-adayS)>4){adayAn=z;adayS=scrollY;aday=[];
  for(const e of document.querySelectorAll(`main:not([hidden]) ${PARLAR},header ${PARLAR}`)){const r=e.getBoundingClientRect();if(r.bottom>-MENZIL&&r.top<innerHeight+MENZIL&&r.width)aday.push([e,r.left,r.top,r.right,r.bottom])}}
 const yeni=new Set();
 for(const[e,l,t,r,b]of aday){const d=Math.hypot(Math.max(l-hx,0,hx-r),Math.max(t-hy,0,hy-b));if(d<MENZIL){yeni.add(e);e.classList.add('ef-yakin');e.style.setProperty('--f',(1-d/MENZIL).toFixed(2))}}
 yanan.forEach(e=>{if(!yeni.has(e)){e.classList.remove('ef-yakin');e.style.removeProperty('--f')}});yanan=yeni;
 if(Math.abs(hx-fx)+Math.abs(hy-fy)>.5)farKare=requestAnimationFrame(farCiz);
};
const farKur=()=>{
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||sakin())return;
  if(!far){far=ekle('ef-far');fx=e.clientX;fy=e.clientY}
  hx=e.clientX;hy=e.clientY;far.style.opacity=1;if(!farKare)farKare=requestAnimationFrame(farCiz);
 },{passive:true});
 document.addEventListener('mouseleave',sondur);
 addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!sakin())isik({x:e.clientX,y:e.clientY},renk(),230,560,.55)},{passive:true});
};

// ---- Neon başlıklar: ekrana ilk girişte tabela gibi titreyip yanar ----
const BASLIK='h1:not(.nd-ad),section>.in>h2,.top>h2,.ikili h2,.bioek h2,.isik-tanit h2,.kl-bas h2,#hs-alan>h2,.uyelikbas h2';
let gozcu=null;
const baslik=()=>{
 gozcu?.disconnect();if(sakin()||!window.IntersectionObserver)return;
 gozcu=new IntersectionObserver(l=>l.forEach(({isIntersecting,target:e})=>{
  if(!isIntersecting||document.getElementById('acilis'))return;gozcu.unobserve(e);
  e.animate([{opacity:.12},{opacity:.85,offset:.16},{opacity:.3,offset:.34},{opacity:1,offset:.6},{opacity:1}],{duration:900})}),{threshold:.6});
 document.querySelectorAll(`main:not([hidden]) :is(${BASLIK})`).forEach(e=>gozcu.observe(e));
};

// ---- Eğilen kartlar: telefonun eğimi ya da imleç kartı döndürür, üstünden hologram parıltısı kayar ----
const KART='#uye:not([hidden]) .holo,#koleksiyon:not([hidden]) .kl-kart.acik,#kl-buyuk[open] .kl-egik,#ana:not([hidden]) .podyum .dunya';
const IZIN=typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function';
let izinli=!IZIN,dinler=false,ex=0,ey=0,gx=0,gy=0,b0=null,g0=0,egKare=0,egL=[],egAn=-1e9,fare=null;
const sinir=v=>Math.max(-1,Math.min(1,v));
const egilen=z=>{
 if(z-egAn>400){egAn=z;egL=[...document.querySelectorAll(KART)].filter(e=>{const r=e.parentElement.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})}
 return egL};
const yatir=(e,x,y)=>{
 if(e.matches('.dunya')){e.style.transform=`rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*11).toFixed(2)}deg)`;return}
 if(e.matches('.kl-egik')){e.style.setProperty('--x',x.toFixed(2));e.style.setProperty('--y',y.toFixed(2))}
 else e.style.transform=x||y?`perspective(900px) rotateX(${(-y*11).toFixed(2)}deg) rotateY(${(x*15).toFixed(2)}deg)`:'';
 const yuz=e.matches('.holo')?e:e.querySelector('.kl-yuz');if(!yuz)return;
 let h=yuz.querySelector(':scope>.ef-holo');if(!h){h=ekle('ef-holo',yuz);h.append(document.createElement('i'))}
 h.style.opacity=Math.min(1,Math.hypot(x,y)*1.7).toFixed(2);h.firstChild.style.transform=`translate3d(${(x*32).toFixed(1)}%,${(y*22).toFixed(1)}%,0)`;
};
const egKareCiz=z=>{
 egKare=0;ex+=(gx-ex)*.16;ey+=(gy-ey)*.16;const bitti=Math.abs(gx-ex)+Math.abs(gy-ey)<.004;if(bitti){ex=gx;ey=gy}
 const l=fare?[fare]:egilen(z);l.forEach(e=>yatir(e,ex,ey));
 if(!bitti)egKare=requestAnimationFrame(egKareCiz);else if(fare&&!gx&&!gy)fare=null;
};
const egilt=(x,y)=>{gx=x;gy=y;if(!egKare)egKare=requestAnimationFrame(egKareCiz)};
const egim=e=>{
 if(e.beta===null||e.gamma===null||sakin()||document.hidden)return;
 let b=e.beta,g=e.gamma;const a=screen.orientation?.angle??window.orientation??0;
 if(a===90)[b,g]=[-g,b];else if(a===270||a===-90)[b,g]=[g,-b];
 // Elde rahat tutulan açı sıfır sayılır ve yavaşça telefonun yeni duruşuna kayar
 if(b0===null||Math.abs(b-b0)>70||Math.abs(g-g0)>70){b0=b;g0=g}b0+=(b-b0)*.012;g0+=(g-g0)*.012;
 egilt(sinir((g-g0)/24),sinir((b-b0)/24));
};
const dinle=()=>{const v=izinli&&!sakin()&&['ana','koleksiyon',...UYE].includes(simdi);if(v===dinler)return;dinler=v;b0=null;(v?addEventListener:removeEventListener)('deviceorientation',egim)};
const kartKur=()=>{
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||sakin())return;
  const k=e.target.closest?.('.holo,.kl-kart.acik');
  if(!k){if(fare&&(gx||gy))egilt(0,0);return}
  if(fare!==k){if(fare)yatir(fare,0,0);fare=k;ex=ey=0}
  const r=(k.matches('.holo')?k.parentElement:k).getBoundingClientRect();egilt(sinir((e.clientX-r.x)/r.width*2-1),sinir((e.clientY-r.y)/r.height*2-1));
 },{passive:true});
};

// ---- Sayfanın geri kalanına bağlanan bölüm ----
let S=null;
const sayfa=()=>{sondur();egAn=-1e9;fare=null;baslik();dinle();sahneIsik();if(S)izinDugme()};
let sahneIsik=()=>{},izinDugme=()=>{},ciz=()=>{};

const CEVIRI={
"Kimin renginde olsun?":["Whose colour should it be?","In wessen Farbe?","Dans la couleur de qui ?"],
"Sitenin ışıkları seçtiğin üyenin rengine döner.":["The lights of the site turn to your member’s colour.","Die Lichter der Seite nehmen die Farbe deines Mitglieds an.","Les lumières du site prennent la couleur de ta membre."],
"Sitenin kendi pembesi":["The site’s own pink","Das Pink der Seite","Le rose du site"],
"Siteyi onun rengine boya":["Paint the site in her colour","Seite in ihre Farbe tauchen","Mettre le site à sa couleur"],
"Site şu an onun renginde":["The site is in her colour","Die Seite hat gerade ihre Farbe","Le site est à sa couleur"],
"Arka plan":["Background","Hintergrund","Arrière-plan"],
"Siyah":["Black","Schwarz","Noir"],
"Gün batımı":["Sunset","Abendrot","Coucher de soleil"],
"Konser":["Concert","Konzert","Concert"],
"Gündüz":["Daylight","Tageslicht","Plein jour"],
"Efektler açık":["Effects on","Effekte an","Effets activés"],
"Efektler kapalı":["Effects off","Effekte aus","Effets désactivés"],
"Telefonu eğince kart parlasın":["Make the card shine when I tilt","Karte beim Neigen glänzen lassen","Faire briller la carte en inclinant"],
"Bu gece {0}":["Tonight: {0}","Heute Nacht: {0}","Ce soir : {0}"],
"Şu an sahnedeler":["They are on stage now","Sie stehen jetzt auf der Bühne","Elles sont sur scène"],
"Sahneye kalan süre":["Until they take the stage","Bis zum Auftritt","Avant l’entrée en scène"],
"Işık çubuğunu aç":["Open the light stick","Lightstick öffnen","Ouvrir le lightstick"],
"Önizleme: konser gecesi site böyle görünecek":["Preview: this is how the site will look on concert night","Vorschau: So sieht die Seite in der Konzertnacht aus","Aperçu : voici le site un soir de concert"],
"Hareket algılayıcısı":["Motion sensor","Bewegungssensor","Capteur de mouvement"],
"Telefonu eğince kartların parlaması için hareket algılayıcısı yalnız o anda okunur; kaydedilmez ve hiçbir yere gönderilmez.":["To make cards shine when you tilt your phone, the motion sensor is read only at that moment; nothing is stored or sent anywhere.","Damit Karten beim Neigen glänzen, wird der Bewegungssensor nur in diesem Moment gelesen; nichts wird gespeichert oder gesendet.","Pour faire briller les cartes quand tu inclines le téléphone, le capteur de mouvement est lu à cet instant seulement ; rien n’est enregistré ni envoyé."]
};

const kur=s=>{
 S=s;const{$,t,kizlar,konser}=s;Object.assign(window.DIL,CEVIRI);
 const kisa=k=>k.ad.split(' ')[0];

 // Üye rengi. Seçim yalnız bu tarayıcıda durur.
 const sec=(id,yer)=>{
  uye=id;id?kok.dataset.uye=id:delete kok.dataset.uye;yazK('uye-renk',id||null);
  if(!sakin()&&yer)isik(yer,renk(),Math.hypot(innerWidth,innerHeight)*1.7,1100,.8);
  s.renkDegisti(renk());ciz();bosta(perdeKur);
 };
 // Arka plan: menüden seçilir, renkler tema.js ve tema.css içinde
 const ARKA=[['','Siyah'],['gunbatimi','Gün batımı'],['konser','Konser'],['gunduz','Gündüz'],...(window.DEPO?.gizli||[]).includes('lig')?[]:[['altin','Altın']]];
 const arka=()=>`<div class="ef-sec ar-sec" role="group" aria-label="${t('Arka plan')}"><b>${t('Arka plan')}</b><span>${ARKA.map(([id,ad])=>`<button type="button" data-arka="${id}" aria-pressed="${TEMA.ad===id}" ${id==='altin'&&!PAKET()?`class="kilitli" title="${t('Altın, yalnız haftanın şampiyonuna açık')}" aria-label="${t('Altın, yalnız haftanın şampiyonuna açık')}"`:''}><i></i>${t(ad)}</button>`).join('')}</span></div>`;
 ciz=()=>{
  document.querySelectorAll('[data-renksec]').forEach(e=>{
   const o=e.contains(document.activeElement)?document.activeElement.dataset:{},odak=o.renk===undefined?o.arka===undefined?'':`[data-arka="${o.arka}"]`:`[data-renk="${o.renk}"]`;
   e.innerHTML=`<div class="ef-sec" role="group" aria-label="${t('Kimin renginde olsun?')}"><b>${t('Kimin renginde olsun?')}</b><span>${['',...UYE].map((id,i)=>`<button type="button" data-renk="${id}" style="--r:${i?NEON[i-1]:PEMBE}" aria-pressed="${uye===id}" aria-label="${i?kizlar[i-1].ad:t('Sitenin kendi pembesi')}"><i></i>${i?kisa(kizlar[i-1]):'manifest'}</button>`).join('')}</span></div>${e.dataset.renksec==='menu'?arka():''}${e.dataset.renksec==='menu'&&!azalt.matches?`<button type="button" class="ef-anahtar" data-efekt aria-pressed="${!kapali}"><i></i>${t(kapali?'Efektler kapalı':'Efektler açık')}</button>`:''}`;
   if(odak)e.querySelector(odak)?.focus({preventScroll:true});
  });
  document.querySelectorAll('[data-boya]').forEach(b=>{const v=uye===b.dataset.boya;b.setAttribute('aria-pressed',v);b.textContent=t(v?'Site şu an onun renginde':'Siteyi onun rengine boya')});
  izinDugme();konserYaz();
 };
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-renk],[data-arka],[data-boya],[data-efekt],[data-egim]');if(!b)return;const d=b.dataset;
  if('renk'in d)sec(d.renk,nokta(b));
  else if('arka'in d&&b.matches('.kilitli')){$('menu').close();location.hash='lig'}
  else if('arka'in d){TEMA.sec(d.arka);ciz();bosta(perdeKur)}
  else if('boya'in d)sec(uye===d.boya?'':d.boya,nokta(b));
  else if('egim'in d){try{izinli=await DeviceOrientationEvent.requestPermission()==='granted'}catch{izinli=false}document.querySelectorAll('[data-egim]').forEach(x=>x.remove());if(!izinli)izinDugme=()=>{};dinle()}
  else{kapali=!kapali;yazK('efekt',kapali?'kapali':null);kok.classList.toggle('ef-kapali',kapali);const o=b.parentElement;ciz();o.querySelector('[data-efekt]')?.focus();sayfa()}
 });
 kok.classList.toggle('ef-kapali',kapali);
 // iPhone hareket algılayıcısını ancak bir düğmeye basılınca açar
 izinDugme=()=>{if(izinli||sakin())return;for(const y of document.querySelectorAll('#uye .sol,#koleksiyon .kl-sahne'))if(!y.querySelector('[data-egim]')&&(y.matches('.sol')||y.querySelector('.acik'))){const b=document.createElement('button');b.type='button';b.className='dugme ikinci kucuk ef-egim';b.dataset.egim='';b.textContent=t('Telefonu eğince kart parlasın');y.append(b)}};

 // Konser gecesi. Saatler Orta Avrupa saatidir (turnedeki bütün şehirler); başka saat diliminde konser eklenirse burası da değişmeli.
 const dilim=ms=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(ms).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(ms/6e4)*6e4};
 const an=(gun,sa=0,dk=0)=>{const u=Date.parse(gun)+(sa*60+dk)*6e4;return u-dilim(u)};
 const L=konser.map(k=>{const m=/onser (\d+)\.(\d+)/.exec(k.saat),bas=m?an(k.gun,+m[1],+m[2]):0;return{k,gun:an(k.gun),bas,son:bas?bas+4*36e5:an(k.gun)+26*36e5}});
 const deneme=new URLSearchParams(location.search).has('konser');
 let K=null,kutlandi=false;
 if(deneme&&L.length){const x=L.find(x=>x.son>Date.now())||L[0];K={...x,bas:Date.now()+2*36e5+14*6e4,son:Infinity}}
 const serit=$('konser-serit');
 const iki=n=>String(n).padStart(2,'0');
 const konserYaz=()=>{
  if(!K)return;const kal=K.bas-Date.now(),dur=!K.bas?'':kal>0?'say':'sahne';
  serit.innerHTML=`<div class="in"><div><h2>${t('Bu gece {0}',t(K.k.sehir))}</h2><p>${K.k.salon}${K.k.saat?`. ${t(K.k.saat)}`:''}</p>${deneme?`<p><small>${t('Önizleme: konser gecesi site böyle görünecek')}</small></p>`:''}</div>${dur==='say'?`<div class="ks-say" role="timer" aria-label="${t('Sahneye kalan süre')}"><b></b><span>${t('Sahneye kalan süre')}</span></div>`:dur==='sahne'?`<div class="ks-say"><b class="yazi">${t('Şu an sahnedeler')}</b></div>`:''}<a class="dugme" href="isik.html">${t('Işık çubuğunu aç')}</a></div>`;
  serit.dataset.dur=dur;konserSay();
 };
 const konserSay=()=>{const b=serit.querySelector('[role=timer] b');if(!b)return;const s=Math.max(0,Math.ceil((K.bas-Date.now())/1000));b.textContent=`${iki(s/3600|0)}:${iki((s/60|0)%60)}:${iki(s%60)}`};
 const konserBak=()=>{
  if(!deneme){const z=Date.now(),y=L.find(x=>z>=x.gun&&z<x.son)||null;if(y!==K){K=y;serit.hidden=!K;kok.toggleAttribute('data-konser',!!K);konserYaz();sahneIsik()}}
  if(!K)return;
  if(serit.dataset.dur==='say'&&K.bas<=Date.now()){konserYaz();if(!kutlandi){kutlandi=true;kutla({x:innerWidth/2,y:innerHeight/2},{buyuk:true})}}else konserSay();
 };
 sahneIsik=()=>{
  document.querySelectorAll('.ks-isik').forEach(e=>e.remove());if(!K)return;
  const y=document.querySelector('main:not([hidden]) :is(.hero,.bhead)');if(!y)return;
  const e=ekle('ks-isik',y);e.innerHTML=(uye?[0,1,2,3,4,5].map(i=>i%2?'#fff0a3':renk()):NEON).map((c,i)=>`<i style="--i:${c};--n:${i}"></i>`).join('');
 };
 if(deneme&&K){serit.hidden=false;kok.toggleAttribute('data-konser',true)}
 konserBak();setInterval(()=>{if(!document.hidden)konserBak()},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)konserBak()});

 farKur();kartKur();
 if(uye)s.renkDegisti(renk());
 // Açılış sahnesi ekrandayken başlıklar beklesin, sahne bitince yansın
 addEventListener('acilisbitti',baslik);
 let en=innerWidth;addEventListener('resize',()=>{sondur();if(en!==innerWidth){en=innerWidth;bosta(perdeKur)}});
 azalt.addEventListener?.('change',()=>{ciz();sayfa()});
 bosta(()=>{if(!sakin())perdeKur()});
};
window.EFEKT={sakin,kur,gec,kutla,nokta,ciz:()=>ciz(),basla:ad=>{simdi=ad;sayfa()},NEON};
}
