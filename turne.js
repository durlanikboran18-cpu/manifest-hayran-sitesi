// Biletler sayfası: dokununca koçanı kopan biletler ve kaydırdıkça ilerleyen turne yolu.
// Konserler site.js'teki konser listesinden gelir, harita çizimi harita-veri.js'ten. Buraya elle konser yazılmaz.
// Biletler süstür: barkod, koltuk ve fiyat taşımaz, üstünde girişte geçmediği yazar.
Object.assign(window.DIL,{
"Turnenin gece haritası. Araba, listede baktığın konserin şehrine gider.":["Night map of the tour. The car drives to the city of the show you are looking at.","Nachtkarte der Tour. Das Auto fährt zur Stadt des Konzerts, das du gerade ansiehst.","Carte de nuit de la tournée. La voiture roule vers la ville du concert que tu regardes."],
"{0}. durak":["Stop {0}","Stopp {0}","Étape {0}"],
"durak":["stop","Stopp","étape"],
"Arada {0} var":["{0} in between","{0} dazwischen","{0} entre les deux"],
"M8 Dünya Şampiyonası finali":["M8 World Championship final","Finale der M8-Weltmeisterschaft","Finale du championnat du monde M8"],"konuk":["guest","Gast","invité"],
"Avrupa turnesi {0}":["Europe tour {0}","Europatour {0}","Tournée européenne {0}"],
"Hayran hatırası, girişte geçmez":["Fan souvenir, not valid for entry","Fan-Andenken, gilt nicht als Ticket","Souvenir de fan, non valable à l’entrée"],
"Kopar":["Tear","Abreißen","Détacher"],
"{0} hatıra biletini kopar, salonu ve geri sayımı gör":["Tear the {0} souvenir ticket to see the hall and countdown","Andenken-Ticket für {0} abreißen und Halle mit Countdown sehen","Détacher le billet souvenir de {0} pour voir la salle et le compte à rebours"],
"{0} hatıra biletini geri tak":["Put the {0} souvenir ticket back","Andenken-Ticket für {0} wieder zusammensetzen","Remettre le billet souvenir de {0}"],
"Konserin başlamasına kalan süre":["Time until the show starts","Zeit bis zum Konzertbeginn","Temps avant le début du concert"],
"Saat henüz belli değil":["Start time not announced yet","Uhrzeit noch nicht bekannt","Horaire pas encore annoncé"],
"saat":["hrs","Std.","h"],
"dakika":["min","Min.","min"],
"saniye":["sec","Sek.","s"]
});
window.TURNE=({$,t,dil,adet,yaz,gunu,konser,sirada,takvim,S24,ANDROID,NEON})=>{
const kok=document.documentElement,azalt=matchMedia('(prefers-reduced-motion:reduce)'),sakin=()=>azalt.matches||kok.classList.contains('ef-kapali');
const V=window.HARITAVERI;
// Sitedeki "gün" çevirisi Almancada "in 5 Tagen" kalıbı içindir, burada yalın hali gerekir
const gunSay=n=>dil()==='de'?n===1?'1 Tag':n+' Tage':adet(n,'gün');

// ---- Şehir siluetleri (300x110, tabana oturur) ----
const SILUET={
 Hamburg:'<path d="M120 110V62h92v48zM120 58V34q12-16 24 0t22-6q12 14 22-8 12-10 24-4v42zM60 110V58l5-8V30l5-22 5 22v20l5 8v52zM232 110V84h44l8-10h12l-6 36zM246 84V46h4v14l34-18v5l-34 19v18zM0 110V88h20V78h22v32z"/>',
 'Köln':'<path d="M150 110V56l4-8 9-44 9 44 4 8v10h6V56l4-8 9-44 9 44 4 8v10h34l10 12v32z"/><path fill="none" stroke="currentColor" stroke-width="4" d="M0 98h150M2 98q22-44 46 0 24-44 48 0 24-44 50 0M14 98V84M25 98V76M36 98V84M61 98V84M72 98V76M84 98V84M109 98V84M121 98V76M134 98V84"/><path d="M0 96h150v6H0zM46 98h5v12h-5zM95 98h5v12h-5zM254 110V86h22V76h24v34z"/>',
 Frankfurt:'<path d="M20 110V72h22v38zM48 110V50h20v60zM76 110V38l14-26 14 26v72zM110 110V64h20v46zM138 110V30h8V8h3v22h16v80zM172 110V44q12-14 24 0v66zM202 110V26h12v-8h10v92zM230 110V58l22-14v66zM258 110V74h18v36zM280 110V88h20v22z"/>',
 Berlin:'<path d="M222 110l5-58a13 13 0 0 1-3-24l2-8h2V0h3v20h2l2 8a13 13 0 0 1-3 24l5 58zM60 58h112v-10h-8v-8H68v8h-8zM64 62h10v48H64zM84 62h10v48H84zM104 62h8v48h-8zM122 62h8v48h-8zM140 62h10v48h-10zM158 62h10v48h-10zM98 38v-8l8-8 4 4 4-6 6 4 8 0 8 10v4zM0 110V84h26v-8h20v34zM256 110V80h20v-8h24v38z"/>',
 Amsterdam:'<path d="M4 110V48h6v-8h6v-8h6v-6h8v6h6v8h6v8h6v62zM52 110V40q8-2 10-14 8-10 16 0 2 12 10 14v70zM92 110V54l20-30 20 30v56zM136 110V38h6v-8h6v-8h6v-6h8v6h6v8h6v8h6v72zM184 110V46q10-2 12-16 7-8 14 0 2 14 12 16v64zM226 110V56l18-26 18 26v54zM266 110V44h6v-8h5v-7h8v7h5v8h6v66z"/>',
 'Brüksel':'<g fill="none" stroke="currentColor" stroke-width="4"><path d="M196 16v76M160 34l72 40M232 34l-72 40M196 16l-36 18v40l36 18 36-18V34z"/></g><g><circle cx="196" cy="14" r="11"/><circle cx="160" cy="34" r="11"/><circle cx="232" cy="34" r="11"/><circle cx="196" cy="54" r="12"/><circle cx="160" cy="74" r="11"/><circle cx="232" cy="74" r="11"/><circle cx="196" cy="93" r="11"/></g><path d="M184 110l6-12h12l6 12zM0 110V80h18l6-10 6 10h20v-8h26v38zM84 110V90h34v20zM258 110V86h42v24z"/>'
};
const GENEL='<path d="M0 110V76h26v34zM32 110V52h22v58zM60 110V68h28v42zM94 110V34h20v76zM120 110V60h30v50zM156 110V24l12-14 12 14v86zM186 110V56h26v54zM218 110V40h20v70zM244 110V66h26v44zM276 110V82h24v28z"/>';
const koyuMu=c=>{const n=parseInt(c.slice(1),16);return .3*(n>>16)+.59*(n>>8&255)+.11*(n&255)<60};

// ---- Biletler ----
const liste=$('bilet'),acik=new Set(),turda=konser.filter(k=>!k.konuk);
const DIS=S24('<path d="m5 12.500 4.500 4.500L19 7"/>'),TAK=S24('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v5M16 2v5"/>'),YER=S24('<path d="M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13z"/><circle cx="12" cy="9" r="2.500"/>');
const etiket=k=>t(acik.has(k.gun)?'{0} hatıra biletini geri tak':'{0} hatıra biletini kopar, salonu ve geri sayımı gör',t(k.sehir));
const bilet=k=>`<li class="ty-bilet${acik.has(k.gun)?' acik':''}" data-ad="${k.gun}" style="--c:${k.c};--t:${k.t};--g:${koyuMu(k.c)?'#ffffff24':'#00000030'}">
<div class="ty-on"><div class="ty-salon"><canvas></canvas><div class="ty-isin" aria-hidden="true">${NEON.map((r,i)=>`<i style="--i:${r};--n:${i}"></i>`).join('')}</div><div class="ty-ekran"><p>${t(k.sehir)}, ${k.salon}</p><div data-say="${k.gun}"></div></div><canvas class="ty-kitle"></canvas><canvas class="ty-kitle on"></canvas></div>
<div class="ty-kagit"><div class="ty-govde"><svg viewBox="0 0 300 110" preserveAspectRatio="xMaxYMax meet" fill="currentColor" aria-hidden="true">${SILUET[k.sehir]||GENEL}</svg><p class="ty-ust"><b>manifest</b> ${k.konuk?t(k.konuk):t('Avrupa turnesi {0}',k.gun.slice(0,4))}</p><h2>${t(k.sehir)}</h2><time datetime="${k.gun}"><b>${yaz(k,{day:'numeric',month:'long'})}</b> ${yaz(k,{weekday:'long'})}</time><p>${k.salon}, ${t(k.ulke)}</p>${k.saat?`<p>${t(k.saat)}</p>`:''}<small>${t('Hayran hatırası, girişte geçmez')}</small></div>
<div class="ty-kocan" aria-hidden="true">${k.konuk?`<b>★</b><span>${t('konuk')}</span>`:`<b>${turda.indexOf(k)+1}</b><span>${t('durak')}</span>`}<em>${t('Kopar')}</em></div></div>
<button type="button" class="ty-kopar" data-kopar="${k.gun}" aria-expanded="${acik.has(k.gun)}" aria-label="${etiket(k)}"></button></div>
<div class="ty-al"><a class="dugme" href="${k.link}" target="_blank" rel="noopener" aria-label="${t('{0} konseri için bilet al, {1}',t(k.sehir),k.satici)}">${t('Bilet al')}</a><p>${t('{0} sitesinde',k.satici)}${k.fiyat?`<br>${t(k.fiyat)}`:''}</p></div>
<div class="islem">${k.konuk?'':`<button type="button" data-gel="${k.gun}" aria-pressed="false">${DIS}<span>${t('Ben de geliyorum')}</span></button>`}<a href="${takvim(k)}"${ANDROID?' target="_blank" rel="noopener"':` download="manifest-${k.gun}.ics"`}>${TAK}${t('Takvime ekle')}</a>${k.konuk?'':`<a href="#rehber" data-rehber="${k.gun}">${YER}${t('Şehir rehberi')}</a>`}</div><p class="gelen" data-gelen="${k.gun}"></p></li>`;

// Başlama anı: turnedeki bütün şehirler Orta Avrupa saatinde. Saati duyurulmayan konserde yalnız gün sayılır.
const dilim=ms=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(ms).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(ms/6e4)*6e4};
const baslar=new Map(sirada.map(k=>{const m=/onser (\d+)\.(\d+)/.exec(k.saat);if(!m)return[k.gun,0];const u=Date.parse(k.gun)+(m[1]*60+ +m[2])*6e4;return[k.gun,u-dilim(u)]}));
const iki=n=>String(n).padStart(2,'0');
const say=()=>{
 for(const gun of acik){
  const e=liste.querySelector(`[data-say="${gun}"]`),k=sirada.find(k=>k.gun===gun);if(!e)continue;
  const an=baslar.get(gun);let h;
  if(!an){const b=new Date();b.setHours(0,0,0,0);const n=Math.max(0,Math.round((gunu(k)-b)/864e5));h=`<b class="gun">${n?gunSay(n):t('Bugün')}</b><small>${t('Saat henüz belli değil')}</small>`}
  else{const s=Math.ceil((an-Date.now())/1000);
   if(s<=0)h=`<b class="gun yazi">${t('Şu an sahnedeler')}</b>`;
   else{const g=Math.floor(s/86400);h=`${g?`<b class="gun">${gunSay(g)}</b>`:''}<div class="sa">${[[s/3600%24,'saat'],[s/60%60,'dakika'],[s%60,'saniye']].map(([n,a])=>`<span><b>${iki(n|0)}</b>${t(a)}</span>`).join('')}</div>`}}
  if(e.innerHTML!==h)e.innerHTML=h;
  if(!e.hasAttribute('role')){e.setAttribute('role','timer');e.setAttribute('aria-label',t('Konserin başlamasına kalan süre'))}
 }};
setInterval(()=>{if(acik.size&&!document.hidden&&!$('biletler').hidden)say()},1000);

// Salon bir kez çizilir; sonra yalnız ışık huzmeleri ve kalabalık katmanları transform ile oynar
const salonCiz=li=>{
 const s=li.querySelector('.ty-salon'),[arka,k1,k2]=s.querySelectorAll('canvas'),G=s.clientWidth,Y=s.clientHeight,o=AKICI.oran(2,1.25);if(!G)return;
 const hazir=(c,h)=>{c.width=G*o;c.height=h*o;const x=c.getContext('2d');x.scale(o,o);return x};
 let x=hazir(arka,Y),g=x.createRadialGradient(G/2,Y*.55,0,G/2,Y*.55,G*.62);
 g.addColorStop(0,'#5a1648');g.addColorStop(.45,'#260b29');g.addColorStop(1,'#08050c');x.fillStyle=g;x.fillRect(0,0,G,Y);
 // Tribünler: sahneye doğru inen kavisli sıralar ve telefon ışıkları
 for(let i=0;i<7;i++){const y=Y*(.36+i*.065),u=Y*(.2-i*.018);x.strokeStyle=`rgba(255,190,225,${.07+i*.014})`;x.lineWidth=1;x.beginPath();x.moveTo(0,y-u);x.quadraticCurveTo(G/2,y+u*.9,G,y-u);x.stroke();
  for(let j=0;j<G/9;j++){const p=Math.random(),q=(1-p)**2*(y-u)+2*p*(1-p)*(y+u*.9)+p*p*(y-u);x.globalAlpha=Math.random()*.75;x.fillStyle=Math.random()<.35?NEON[Math.random()*6|0]:'#ffe9f4';x.fillRect(p*G,q-2.5,1.5,1.5)}x.globalAlpha=1}
 // Çatı kafesi ve spotlar
 x.strokeStyle='#8f6f8a66';x.lineWidth=1.4;x.beginPath();const ty=Y*.055;x.moveTo(0,ty);x.lineTo(G,ty);x.moveTo(0,ty+9);x.lineTo(G,ty+9);for(let p=0;p<G;p+=14){x.moveTo(p,ty);x.lineTo(p+7,ty+9);x.lineTo(p+14,ty)}x.stroke();
 // Sahne
 const sy=Y*.76;g=x.createLinearGradient(0,sy,0,Y);g.addColorStop(0,'#ff9fd0');g.addColorStop(.12,'#a41f6a');g.addColorStop(1,'#1c0717');x.fillStyle=g;x.beginPath();x.moveTo(G*.17,sy);x.lineTo(G*.83,sy);x.lineTo(G*.93,Y);x.lineTo(G*.07,Y);x.fill();
 // Kalabalık: önde koyu başlar, kalkan kollar ve ışık çubukları
 [[k1,.3,5.2,.5,'#1b0a1a'],[k2,.24,8,.62,'#070308']].forEach(([c,oran,r,sik,renk])=>{
  const h=Y*oran+14,x=hazir(c,h);
  for(let p=-r;p<G+r;p+=r*1.75){const X=p+(Math.random()-.5)*r*.6,T=h*.52+Math.random()*r*1.3;x.fillStyle=renk;
   if(Math.random()<sik*.5){const e=X+(Math.random()-.5)*r*2.2,U=T-r*2.6-Math.random()*r*1.4,n=NEON[Math.random()*6|0];x.strokeStyle=renk;x.lineWidth=r*.62;x.lineCap='round';x.beginPath();x.moveTo(X+r*.6,T+r*2);x.lineTo(e,U);x.stroke();
    const l=x.createRadialGradient(e,U-r*.9,0,e,U-r*.9,r*2.1);l.addColorStop(0,n+'dd');l.addColorStop(.3,n+'55');l.addColorStop(1,n+'00');x.fillStyle=l;x.fillRect(e-r*2.1,U-r*3,r*4.2,r*4.2);x.strokeStyle='#fff';x.lineWidth=r*.34;x.beginPath();x.moveTo(e,U-r*.2);x.lineTo(e+(e-X)*.18,U-r*1.7);x.stroke();x.fillStyle=renk}
   x.beginPath();x.arc(X,T,r*.82,0,7);x.fill();x.beginPath();x.roundRect(X-r*1.25,T+r*.85,r*2.5,h,r);x.fill()}});
};
const parca=(on,n)=>{ // yırtılan yerden dökülen kâğıt kırpıntıları
 const kocan=on.querySelector('.ty-kocan').offsetWidth;
 for(let i=0;i<n;i++){const e=document.createElement('i');e.className='ty-kirpinti';e.style.right=kocan-3+'px';e.style.top=i/n*100+'%';on.append(e);
  e.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*90}px,${60+Math.random()*120}px) rotate(${Math.random()*700-350}deg)`,opacity:0}],{duration:600+Math.random()*450,delay:i/n*200,easing:'cubic-bezier(.2,.2,.7,1)',fill:'both'}).onfinish=()=>e.remove()}};
let suren=new Set();
const kopar=async(k,li)=>{
 if(suren.has(k.gun))return;
 const ac=!acik.has(k.gun),b=li.querySelector('.ty-kopar'),on=li.querySelector('.ty-on'),govde=li.querySelector('.ty-govde'),kocan=li.querySelector('.ty-kocan');
 acik[ac?'add':'delete'](k.gun);b.setAttribute('aria-expanded',ac);b.setAttribute('aria-label',etiket(k));
 if(ac){li.classList.add('salonlu');salonCiz(li);say()}
 if(sakin()||!on.animate){li.classList.toggle('acik',ac);li.classList.toggle('salonlu',ac);return}
 suren.add(k.gun);li.classList.add('yirtik');li.classList.remove('acik');
 let l;
 if(ac){
  navigator.vibrate?.(25);parca(on,12);
  l=[kocan.animate([{transform:'none',easing:'cubic-bezier(.3,0,.5,1)'},{transform:'translate(3px,1px) rotate(4deg)',offset:.22,easing:'cubic-bezier(.4,0,.8,.6)'},{transform:'translate(12px,8px) rotate(11deg)',offset:.4,opacity:1,easing:'cubic-bezier(.5,0,.9,.5)'},{transform:'translate(46px,190px) rotate(38deg)',opacity:0}],{duration:820,fill:'both'}),
   govde.animate([{transform:'none'},{transform:'rotateY(-12deg)',offset:.3,easing:'cubic-bezier(.5,0,.5,1)'},{transform:'rotateY(-100deg)'}],{duration:850,delay:260,fill:'both'})];
 }else l=[govde.animate([{transform:'rotateY(-100deg)'},{transform:'none'}],{duration:560,easing:'cubic-bezier(.3,.6,.3,1)',fill:'both'}),
  kocan.animate([{transform:'translate(60px,-30px) rotate(14deg)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:380,easing:'cubic-bezier(.2,.8,.3,1)',fill:'both'})];
 await Promise.all(l.map(a=>a.finished.catch(()=>{})));
 li.classList.toggle('acik',ac);li.classList.toggle('salonlu',ac);li.classList.remove('yirtik');l.forEach(a=>a.cancel());suren.delete(k.gun);
};
liste.addEventListener('click',e=>{const b=e.target.closest('[data-kopar]');if(b)kopar(sirada.find(k=>k.gun===b.dataset.kopar),b.closest('li'))});

// ---- Turne yolu ----
// Şehirler arası ara noktalar otoyolları kabaca izler; listede olmayan ikili hafif kavisle bağlanır
const ARA={'Hamburg>Köln':[[725,601],[704,622],[694,635],[688,650],[679,657]],'Köln>Frankfurt':[[680,678],[693,689]],'Frankfurt>Berlin':[[722,689],[742,685],[764,679],[790,670],[804,652]],'Berlin>Amsterdam':[[790,637],[757,635],[741,628],[704,629],[680,623],[660,617]],'Amsterdam>Brüksel':[[642,620],[633,633],[621,646]]};
const duraklar=turda.map(k=>{const s=V.sehir.find(s=>s[3]===k.sehir);return s&&{k,x:s[1],y:s[2]}}).filter(Boolean);
const kutu=$('ty-kutu'),tuval=$('ty-tuval'),bilgi=$('ty-bilgi');
const varMi=duraklar.length>1&&sirada.length>0;kutu.hidden=!varMi;$('ty-duzen').classList.toggle('haritasiz',!varMi);
const parcalar=duraklar.slice(1).map((b,i)=>{
 const a=duraklar[i],ar=ARA[a.k.sehir+'>'+b.k.sehir]||[[(a.x+b.x)/2-(b.y-a.y)*.14,(a.y+b.y)/2+(b.x-a.x)*.14]],n=[[a.x,a.y],...ar,[b.x,b.y]],l=[];
 for(let j=0;j<n.length-1;j++){const p0=n[j-1]||n[j],p1=n[j],p2=n[j+1],p3=n[j+2]||p2;for(let f=0;f<1;f+=.1)l.push([0,1].map(q=>.5*(2*p1[q]+(p2[q]-p0[q])*f+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*f*f+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*f**3)))}
 l.push([b.x,b.y]);const u=[0];for(let j=1;j<l.length;j++)u.push(u[j-1]+Math.hypot(l[j][0]-l[j-1][0],l[j][1]-l[j-1][1]));
 return{l,u,boy:u.at(-1)}});
const nokta=(p,m)=>{m=Math.max(0,Math.min(p.boy,m));let j=1;while(j<p.u.length-1&&p.u[j]<m)j++;const f=(m-p.u[j-1])/(p.u[j]-p.u[j-1]||1);return[p.l[j-1][0]+(p.l[j][0]-p.l[j-1][0])*f,p.l[j-1][1]+(p.l[j][1]-p.l[j-1][1])*f]};
const N=duraklar.length-1,x=tuval.getContext('2d'),BOLGE=[540,460,900,830];
let G=0,Y=0,o=1,zemin=null,araba=null,renk='',v=-1,hedef=-1,yon=1,aci=null,istek=0,sonK=0,gorunur=false,bilgiAn='',sonDurak=-1,dalga=null;
const yap=(e,h)=>{const c=document.createElement('canvas');c.width=e;c.height=h;return c};
const zeminYap=()=>{
 const[a,b,c,d]=BOLGE,s=Math.min(5.4,Math.max(3,G/130)*o);zemin=yap((c-a)*s,(d-b)*s);zemin.olcek=s;
 const z=zemin.getContext('2d'),kara=new Path2D(V.kara),sinir=new Path2D(V.sinir),u=1/s*o;
 z.fillStyle=TEMA.zemin;z.fillRect(0,0,zemin.width,zemin.height);z.setTransform(s,0,0,s,-a*s,-b*s);
 z.save();z.clip(kara,'evenodd');z.fillStyle=TEMA.kara2;z.fillRect(a,b,c-a,d-b);
 // Uzaktaki yerleşimlerin ışıkları: gerçek şehirlerin çevresi daha yoğun
 for(const s of V.sehir){if(s[1]<a||s[1]>c||s[2]<b||s[2]>d)continue;const g=z.createRadialGradient(s[1],s[2],0,s[1],s[2],10);g.addColorStop(0,'#ffcf8a40');g.addColorStop(1,'#ffcf8a00');z.fillStyle=g;z.fillRect(s[1]-10,s[2]-10,20,20);
  for(let i=0;i<34;i++){const r=Math.random()**1.7*11,f=Math.random()*6.3;z.fillStyle=Math.random()<.7?'#ffd9a0':'#fff';z.globalAlpha=.25+Math.random()*.6;z.beginPath();z.arc(s[1]+Math.cos(f)*r,s[2]+Math.sin(f)*r,(.45+Math.random()*.6)*u,0,7);z.fill()}z.globalAlpha=1}
 for(let i=0;i<1500;i++){z.globalAlpha=.1+Math.random()*.3;z.fillStyle='#ffd9a0';z.fillRect(a+Math.random()*(c-a),b+Math.random()*(d-b),u*.9,u*.9)}z.globalAlpha=1;z.restore();
 z.lineJoin='round';z.strokeStyle='#ffffff30';z.lineWidth=u;z.stroke(sinir);
 z.strokeStyle=renk+'22';z.lineWidth=7*u;z.stroke(kara);z.strokeStyle=renk+'99';z.lineWidth=1.2*u;z.stroke(kara);
};
// Üstten görünen araba: burnu sağa bakar, farları önünü aydınlatır
const arabaYap=()=>{
 const c=araba=yap(420,240),z=c.getContext('2d');z.translate(150,120);
 for(const y of[-13,13]){z.save();z.translate(34,y);const g=z.createRadialGradient(0,0,4,0,0,225);g.addColorStop(0,'#fff3c8d9');g.addColorStop(.3,'#fff0a366');g.addColorStop(1,'#fff0a300');z.fillStyle=g;z.beginPath();z.moveTo(0,-5);z.lineTo(230,-58+y);z.quadraticCurveTo(250,y,230,58+y);z.lineTo(0,5);z.fill();z.restore()}
 let g=z.createRadialGradient(-40,0,0,-40,0,60);g.addColorStop(0,'#ff2b3fb0');g.addColorStop(1,'#ff2b3f00');z.fillStyle=g;z.fillRect(-105,-60,75,120);
 g=z.createRadialGradient(0,0,20,0,0,66);g.addColorStop(0,renk+'cc');g.addColorStop(1,renk+'00');z.fillStyle=g;z.fillRect(-70,-70,140,140);
 z.fillStyle='#070508';for(const[a,b]of[[-30,-24],[16,-24],[-30,18],[16,18]]){z.beginPath();z.roundRect(a,b,17,6,2);z.fill()}
 const govde=()=>{z.beginPath();z.moveTo(-42,-16);z.quadraticCurveTo(-42,-21,-34,-21);z.lineTo(20,-20);z.quadraticCurveTo(42,-18,43,0);z.quadraticCurveTo(42,18,20,20);z.lineTo(-34,21);z.quadraticCurveTo(-42,21,-42,16);z.closePath()};
 govde();z.fillStyle=renk;z.fill();z.strokeStyle='#fff';z.lineWidth=2.5;z.stroke();
 z.fillStyle='#0b0710';z.beginPath();z.moveTo(14,-15);z.quadraticCurveTo(21,0,14,15);z.lineTo(4,12);z.lineTo(4,-12);z.fill();z.beginPath();z.moveTo(-31,-14);z.lineTo(-22,-11);z.lineTo(-22,11);z.lineTo(-31,14);z.fill();
 z.beginPath();z.moveTo(-18,-16.500);z.lineTo(8,-16.500);z.lineTo(2,-13.500);z.lineTo(-18,-13.500);z.moveTo(-18,16.500);z.lineTo(8,16.500);z.lineTo(2,13.500);z.lineTo(-18,13.500);z.fill();
 z.fillStyle='#fff';z.fillRect(-20,-4,22,3);z.fillRect(-20,1,22,3);
 z.fillStyle='#fffbe0';for(const y of[-15,9]){z.beginPath();z.roundRect(33,y,7,6,3);z.fill()}z.fillStyle='#ff4053';for(const y of[-17,11])z.fillRect(-42,y,4,6);
};
const boya=()=>{const r=getComputedStyle(kok).getPropertyValue('--neon').trim()||'#ff4f9e';if(r===renk&&zemin)return;renk=r;zeminYap();arabaYap()};
const yumusak=f=>f*f*(3-2*f),kar=(a,b,f)=>a+(b-a)*f;
// Kamera: durakta yakın, yolda iki şehir birden, başta ve sonda bütün turne
const sigdir=(l,pay,enk)=>{const X=l.map(d=>d.x),Z=l.map(d=>d.y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Z),d=Math.max(...Z),h=Y-ALT();return[(a+b)/2,(c+d)/2,Math.min(enk,G/(b-a+pay*2),h/(d-c+pay))]};
const ALT=()=>G<600?58:84;
const kamera=(q,car)=>{
 const yakin=Math.max(2.7,Math.min(4.6,G/135)),i=Math.min(N-1,Math.max(0,Math.floor(q))),f=Math.max(0,Math.min(1,q-i));
 let c=[car[0],car[1],yakin];const cift=sigdir(duraklar.slice(i,i+2),26,yakin),b=Math.sin(Math.PI*f)**.8;c=c.map((d,j)=>kar(d,cift[j],b));
 const uc=q<0?-q:q>N?q-N:0;if(uc){const h=sigdir(duraklar,30,yakin);c=c.map((d,j)=>kar(d,h[j],yumusak(Math.min(1,uc))))}
 return c};
const cizgi=(l,kac)=>{x.beginPath();x.moveTo(...l[0]);for(let i=1;i<kac;i++)x.lineTo(...l[i])};
const ciz=dt=>{
 boya();
 const q=Math.max(0,Math.min(N,v)),i=Math.min(N-1,Math.floor(q)),p=parcalar[i],m=yumusak(q-i)*p.boy,car=nokta(p,m);
 const a0=nokta(p,m-2.5),a1=nokta(p,m+2.5);let ha=Math.atan2(a1[1]-a0[1],a1[0]-a0[0])+(yon<0?Math.PI:0);
 if(aci===null)aci=ha;let fark=Math.atan2(Math.sin(ha-aci),Math.cos(ha-aci));aci+=fark*(dt?1-Math.exp(-dt*9):1);
 const[cx,cy,k]=kamera(v,car),ox=G/2-cx*k,oy=(Y-ALT())/2-cy*k,yer=d=>[d[0]*k+ox,d[1]*k+oy];
 x.setTransform(1,0,0,1,0,0);x.fillStyle=TEMA.zemin;x.fillRect(0,0,tuval.width,tuval.height);
 const s=o*k/zemin.olcek;x.setTransform(s,0,0,s,(BOLGE[0]*k+ox)*o,(BOLGE[1]*k+oy)*o);x.drawImage(zemin,0,0);
 // Yol: önü kesik çizgi, geçilen kısım neon
 x.setTransform(o*k,0,0,o*k,ox*o,oy*o);x.lineJoin=x.lineCap='round';
 const gec=G<600?.8:1;
 parcalar.forEach((r,j)=>{x.strokeStyle='#070508';x.lineWidth=7*gec/k;cizgi(r.l,r.l.length);x.stroke();if(j>=i){x.strokeStyle='#ffffff8c';x.lineWidth=2*gec/k;x.setLineDash([5/k,7/k]);x.stroke();x.setLineDash([])}});
 const gecti=[];for(let j=0;j<i;j++)gecti.push(...parcalar[j].l);let j=0;while(j<p.l.length&&p.u[j]<=m)gecti.push(p.l[j++]);gecti.push(car);
 if(gecti.length>1)for(const[w,r]of[[16,renk+'2e'],[9,renk+'59'],[4.5,renk],[1.6,'#fff']]){x.strokeStyle=r;x.lineWidth=w*gec/k;cizgi(gecti,gecti.length);x.stroke()}
 // Duraklar
 x.setTransform(o,0,0,o,0,0);
 duraklar.forEach((d,j)=>{const[a,b]=yer([d.x,d.y]),yandi=q>=j-.02;
  if(yandi){const g=x.createRadialGradient(a,b,0,a,b,40*gec);g.addColorStop(0,'#fff0a3b3');g.addColorStop(.35,'#fff0a340');g.addColorStop(1,'#fff0a300');x.fillStyle=g;x.fillRect(a-40,b-40,80,80)}
  x.beginPath();x.arc(a,b,7*gec,0,7);x.fillStyle=yandi?'#fff0a3':'#070508';x.fill();x.lineWidth=2.5;x.strokeStyle=yandi?'#fff':'#ffffffb3';x.stroke()});
 if(dalga){const f=(performance.now()-dalga.bas)/900;if(f>=1)dalga=null;else{const[a,b]=yer([dalga.d.x,dalga.d.y]);x.strokeStyle='#fff0a3';x.globalAlpha=1-f;x.lineWidth=3*(1-f)+.5;x.beginPath();x.arc(a,b,8+f*64*gec,0,7);x.stroke();x.globalAlpha=1}}
 const[a,b]=yer(car),e=(G<600?.42:.56)*(k<3?.86:1);x.setTransform(o*e*Math.cos(aci),o*e*Math.sin(aci),-o*e*Math.sin(aci),o*e*Math.cos(aci),a*o,b*o);x.drawImage(araba,-150,-120);
 // Adlar arabanın üstünde kalır
 x.setTransform(o,0,0,o,0,0);x.textBaseline='middle';x.lineJoin='round';
 // Dar ekranda yakın şehirlerin adı üst üste binmesin: bulunulan durak önce, sonrakiler boş kalan yana (üst, alt, sağ, sol)
 const u=G<600?14:17,uz=G<600?26:34,dolu=[],simdiki=Math.round(q);x.font=`700 ${u}px Unbounded,sans-serif`;x.strokeStyle='#070508e6';x.lineWidth=5;
 duraklar.map((d,j)=>[d,j]).sort((c,d)=>Math.abs(c[1]-simdiki)-Math.abs(d[1]-simdiki)).forEach(([d,j])=>{const[a,b]=yer([d.x,d.y]);if(a<-20||a>G+20||b<-20||b>Y-ALT()+6)return;const ad=t(d.k.sehir),w=x.measureText(ad).width,sig=l=>Math.max(8,Math.min(G-w-8,l));
  const adaylar=[[sig(a-w/2),b-uz],[sig(a-w/2),b+uz],[a+14,b],[a-w-14,b]],bos=([l,y])=>y>=9&&y<=Y-ALT()+20&&l>=4&&l+w<=G-4&&!dolu.some(r=>l<r[0]+r[2]+6&&l+w+6>r[0]&&Math.abs(y-r[1])<u+5);
  // Son kullanılan yan hâlâ boşsa orada kalır, ad yol boyunca zıplamaz
  let n=d.yan&&bos(adaylar[d.yan])?d.yan:adaylar.findIndex(bos);if(n<0)return;d.yan=n;const[l,y]=adaylar[n];dolu.push([l,y,w]);
  x.strokeText(ad,l,y);x.fillStyle=q>=j-.02?'#fff0a3':'#fff';x.fillText(ad,l,y)});
 const f=q-i,yolda=f>.12&&f<.88,im=yolda?'y'+i:'d'+Math.round(q);
 if(im!==bilgiAn){bilgiAn=im;const B=bilgi.children;
  if(yolda){const[c,d]=[duraklar[i].k,duraklar[i+1].k];B[0].textContent=`${t(c.sehir)} – ${t(d.sehir)}`;B[1].textContent=t('Arada {0} var',gunSay(Math.round((gunu(d)-gunu(c))/864e5)))}
  else{const j=Math.round(q),d=duraklar[j].k;B[0].textContent=t('{0}. durak',turda.indexOf(d)+1)+': '+t(d.sehir);B[1].textContent=`${yaz(d,{day:'numeric',month:'long',weekday:'long'})}, ${d.salon}`;
   if(j!==sonDurak){if(sonDurak>=0&&!sakin())dalga={d:duraklar[j],bas:performance.now()};sonDurak=j}}}
};
// Listede ekranın ortasına gelen bilet arabanın durağını belirler
const olc=()=>{
 const l=duraklar.map((d,i)=>[i,liste.querySelector(`[data-ad="${d.k.gun}"]`)]).filter(b=>b[1]).map(([i,e])=>{const r=e.getBoundingClientRect();return[i,r.top+r.height/2]});if(!l.length)return;
 const r=kutu.getBoundingClientRect(),dar=r.width>innerWidth*.8,H=innerHeight-(parseFloat(getComputedStyle(kutu).scrollMarginBottom)||0),odak=dar?(Math.min(r.bottom,H*.7)+H)/2:H/2+30,ilk=l[0],son=l.at(-1);
 if(odak<=ilk[1])hedef=ilk[0]?ilk[0]:Math.max(-1,(odak-ilk[1])/(innerHeight*.4));
 else if(odak>=son[1])hedef=son[0]+Math.min(1,(odak-son[1])/(innerHeight*.3));
 else{const j=l.findIndex(b=>b[1]>odak),a=l[j-1],b=l[j];hedef=a[0]+(b[0]-a[0])*(odak-a[1])/(b[1]-a[1])}
};
const kare=z=>{
 istek=0;if(!gorunur||!G)return;const dt=Math.min(.05,Math.max(.001,(z-sonK)/1000));sonK=z;olc();
 if(sakin()){v=Math.round(hedef);yon=1;aci=null;dalga=null;ciz(0);return}
 const once=v,fark=hedef-v;v+=fark*(1-Math.exp(-dt*5.5));if(Math.abs(fark)<.0015)v=hedef;
 if(Math.abs(v-once)>.0004&&v>0&&v<N)yon=v>once?1:-1;
 ciz(dt);const p0=aci;if(v!==hedef||dalga||Math.abs(fark)>.0015||Math.abs(Math.sin((acisi()-p0)/2))>.01)uyan();
};
const acisi=()=>{const q=Math.max(0,Math.min(N,v)),i=Math.min(N-1,Math.floor(q)),p=parcalar[i],m=yumusak(q-i)*p.boy,a=nokta(p,m-2.5),b=nokta(p,m+2.5);return Math.atan2(b[1]-a[1],b[0]-a[0])+(yon<0?Math.PI:0)};
const uyan=()=>{if(!istek&&gorunur)istek=requestAnimationFrame(kare)};
if(varMi){
 addEventListener('scroll',uyan,{passive:true});
 new ResizeObserver(([e])=>{const w=Math.round(e.contentRect.width),h=Math.round(e.contentRect.height);if(!w||!h||w===G&&h===Y)return;const en=w!==G;G=w;Y=h;o=AKICI.oran(2,1.25);tuval.width=G*o;tuval.height=Y*o;if(en)zemin=null;uyan()}).observe(tuval);
 new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;if(gorunur){sonK=performance.now();uyan()}}).observe(tuval);
 document.fonts?.ready.then(uyan);document.addEventListener('temadegisti',()=>{zemin=null;uyan()});
 const bul=e=>{const q=Math.max(0,Math.min(N,v)),i=Math.min(N-1,Math.floor(q)),p=parcalar[i],[cx,cy,k]=kamera(v,nokta(p,yumusak(q-i)*p.boy));let en=null,u=38;for(const d of duraklar){const m=Math.hypot((d.x-cx)*k+G/2-e.offsetX,(d.y-cy)*k+(Y-ALT())/2-e.offsetY);if(m<u){u=m;en=d}}return en&&liste.querySelector(`[data-ad="${en.k.gun}"]`)};
 tuval.onclick=e=>bul(e)?.scrollIntoView({block:'center',behavior:sakin()?'instant':'smooth'});
 tuval.onpointermove=e=>{if(e.pointerType==='mouse')tuval.style.cursor=bul(e)?'pointer':''};
}
// Ekran genişliği değişince açık salonlar yeni ölçüyle çizilir
let en=innerWidth;addEventListener('resize',()=>{if(en===innerWidth)return;en=innerWidth;liste.querySelectorAll('.acik').forEach(salonCiz)});
return{renk:uyan,ciz:()=>{
 liste.innerHTML=sirada.map(bilet).join('')||`<li>${t('Şu an duyurulmuş yeni bir konser yok.')}</li>`;
 liste.querySelectorAll('.acik').forEach(salonCiz);say();bilgiAn='';uyan();
}};
};
