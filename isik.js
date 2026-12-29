// Işık çubuğu: telefonu üyenin renginde tam ekran ışığa çevirir. Kendi sayfasıdır, ağ isteği yapmaz;
// isik-sw.js dosyaları telefona kaydettiği için internetsiz de açılır.
{
const $=i=>document.getElementById(i),kok=document.documentElement,sahne=$('sahne'),karart=sahne.querySelector('.karart'),kumanda=sahne.querySelector('.kumanda');
const sakla=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}};
const DILLER=['en','de','fr'],dil=[sakla('dil'),(navigator.language||'').slice(0,2)].find(d=>d==='tr'||DILLER.includes(d))||'tr';
const t=(s,...a)=>(window.DIL?.[s]?.[DILLER.indexOf(dil)]??s).replace(/\{(\d)\}/g,(_,i)=>a[i]);

// Ekranda en canlı görünen tonlar; site.js'teki kart renklerinden biraz daha parlak
const RENK=[
 {id:'sueda',ad:'Sueda',c:'#93d321'},{id:'hilal',ad:'Hilal',c:'#8a3dff'},{id:'lidya',ad:'Lidya',c:'#ff6fe6'},
 {id:'mina',ad:'Mina',c:'#ff1f35'},{id:'zeynep',ad:'Zeynep',c:'#1f7dff'},{id:'esin',ad:'Esin',c:'#ffd60a'},
 {id:'alti',ad:'manifest'}];
// Şarkıların temposu (dakikadaki vuruş), 26 Aralık 2026'da resmî 30 saniyelik önizlemelerden ölçüldü. Konserde tempo değişebilir: hayran vuruşa dokununca kendi değeri saklanır.
const SARKI={'Tralala':125,'Toz Pembe':130,'Hileli':114,'Daha İyi':98,'Başrol Sensin':105,'Amatör':103,'Rüya':160,'Snap':146,'KTS':110,'Arıyo':110,'Manifest':110,'Zehir':130,'Hayır':97,'Zamansızdık':100,'Yaşanacaksa':100,'Durma':135,'pVg':144,'Rampapapam':105};
const BOS=110;
// Şampiyon paketi: haftalık ligin birincisine hafta bitene kadar altın renk ve desenler açılır. Bitişi lig.js bu tarayıcıya yazar, burada ağ isteği yapılmaz
let paket=null;try{const p=JSON.parse(localStorage.getItem('lig-paket'));if(p&&p.bitis>Date.now())paket=p}catch{}
if(paket)RENK.push({id:'altin',ad:'Şampiyon',c:'#ffc72e'});
const DESEN=[['duz','Desensiz'],['dalga','Altın dalga'],['halka','Halkalar'],['tac','Taç yağmuru']];
// Işığa duyarlı epilepsi için sınır: WCAG saniyede en çok üç parlamaya izin verir, biz ikide duruyoruz.
const ARALIK=500,KARANLIK=.55;

// ---- Ayarlar ----
const okuNesne=k=>{try{return JSON.parse(sakla(k))||{}}catch{return{}}};
const ayar={renk:'alti',ritim:matchMedia('(prefers-reduced-motion:reduce)').matches?'sabit':'sarki',sarki:'',ad:true,desen:'duz',...okuNesne('isik')},tempo=okuNesne('isik-tempo');
{const h=location.hash.slice(1);if(RENK.some(r=>r.id===h))ayar.renk=h}
if(!RENK.some(r=>r.id===ayar.renk))ayar.renk='alti';
if(!['sabit','sarki','ses'].includes(ayar.ritim))ayar.ritim='sabit';
if(!paket||!DESEN.some(d=>d[0]===ayar.desen))ayar.desen='duz';
if(!(ayar.sarki in SARKI))ayar.sarki='';
const kaydet=()=>sakla('isik',JSON.stringify(ayar));
const bpm=()=>{const v=+tempo[ayar.sarki];return v>=50&&v<=200?v:SARKI[ayar.sarki]||BOS};

// ---- Vuruş ----
// Başlangıç noktası saat olduğu için aynı şarkıyı seçen telefonlar bağlantı kurmadan birlikte parlar; dokununca vuruş oraya kayar.
let sifir=0,sesVurus=-1e9,sesSira=0;
const sure=()=>{let p=60000/bpm();while(p<ARALIK)p*=2;return p};
// Vuruşta parlar, sonra yumuşakça söner; yükselişi de ani değildir
const egri=(gecen,p)=>{const f=gecen/p,yuk=.16;return f>1-yuk?1-(1-Math.min(1,(f-1+yuk)/yuk))**2*(1-Math.exp(-3*(1-yuk))):Math.exp(-3*f)};
const an=()=>{
 if(ayar.ritim==='sabit')return{g:1,sira:Math.floor(Date.now()/3000)};
 // Sese uyarken vuruş önceden bilinmez: parlama 90 ms'de yükselir
 if(ayar.ritim==='ses'){const g=performance.now()-sesVurus;return{g:g<90?Math.max(sonG,g/90):Math.exp(-(g-90)/330),sira:Math.floor(sesSira/4)}}
 const p=sure(),x=Date.now()-sifir;return{g:egri(((x%p)+p)%p,p),sira:Math.floor(x/p/4)};
};
let sonG=1,sonRenk='',yanik=false;
const kare=()=>{
 const{g,sira}=an();sonG=g;
 const c=ayar.renk==='alti'?RENK[((sira%6)+6)%6].c:RENK.find(r=>r.id===ayar.renk).c;
 if(c!==sonRenk)kok.style.setProperty('--r',sonRenk=c);
 if(yanik)karart.style.opacity=(KARANLIK*(1-g)).toFixed(3);else kok.style.setProperty('--g',(.35+.65*g).toFixed(3));
 requestAnimationFrame(kare);
};

// ---- Dokunarak tempo ----
let vurus=[];
const dokun=()=>{
 const n=Date.now();if(n-vurus.at(-1)>2000)vurus=[];
 vurus.push(n);if(vurus.length>9)vurus.shift();
 if(vurus.length<4){durum(t('Devam et, {0} kez daha.',4-vurus.length));return}
 const ara=vurus.slice(1).map((v,i)=>v-vurus[i]).sort((a,b)=>a-b),b=60000/ara[ara.length>>1];
 if(b<50||b>200){durum(t('Biraz daha düzenli dokun.'));return}
 tempo[ayar.sarki]=Math.round(b*10)/10;sakla('isik-tempo',JSON.stringify(tempo));sifir=n;
 durum(t('Tempo oturdu: dakikada {0} vuruş.',Math.round(b)));
};

// ---- Mikrofon ----
let mik=null;
const sesAc=async()=>{
 const AC=window.AudioContext||window.webkitAudioContext;
 // Bağlam, dokunuş izni bitmeden açılır; yoksa iPhone'da askıda kalır
 const b=new AC();let akis;
 try{akis=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){b.close();throw e}
 // İzin sorusu açıkken ışık kapatıldıysa mikrofon açık kalmasın
 if(!yanik||ayar.ritim!=='ses'){akis.getTracks().forEach(p=>p.stop());b.close();return}
 b.resume();
 const c=b.createAnalyser();c.fftSize=2048;c.smoothingTimeConstant=0;b.createMediaStreamSource(akis).connect(c);
 const v=new Uint8Array(c.frequencyBinCount),hz=b.sampleRate/c.fftSize,a=Math.max(1,Math.floor(45/hz)),z=Math.ceil(160/hz);
 let ort=0,once=0;
 // Davul ve bas bölgesi, kendi ortalamasının belirgin üstüne çıkınca vuruş sayılır
 const say=setInterval(()=>{
  c.getByteFrequencyData(v);let e=0;for(let i=a;i<=z;i++)e+=v[i];e/=z-a+1;
  const n=performance.now();
  if(e>40&&e>ort*1.12&&e-once>4&&n-sesVurus>=ARALIK){sesVurus=n;sesSira++}
  once=e;ort+=(e-ort)*.06;
 },20);
 mik={kapat(){clearInterval(say);akis.getTracks().forEach(p=>p.stop());b.close();mik=null}};
};

// ---- Yanan ekran ----
let kilit=null,gizle;
const uyanik=async()=>{try{const k=await navigator.wakeLock.request('screen');if(yanik)kilit=k;else k.release()}catch{}};
const durum=s=>{$('durum').textContent=s;ac()};
const ac=()=>{kumanda.classList.remove('gizli');clearTimeout(gizle);gizle=setTimeout(()=>{if(!kumanda.contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))kumanda.classList.add('gizli')},4500)};
const yaziCiz=()=>{
 const r=RENK.find(r=>r.id===ayar.renk),h=ayar.ad?[...(r.id==='altin'?t('Şampiyon'):r.ad).toLocaleUpperCase(dil==='tr'?'tr':'en')]:[];
 if(r.id==='alti')h.splice(0,h.length,...(ayar.ad?[...'manifest']:[]));
 $('yazi').style.setProperty('--h',Math.max(5,h.length));$('yazi').replaceChildren(...h.map(x=>Object.assign(document.createElement('span'),{textContent:x})));
};
const yak=()=>{
 yanik=true;vurus=[];desenKur();sahne.hidden=false;document.body.classList.add('yaniyor');document.querySelectorAll('.ust,main,.alt').forEach(e=>e.inert=true);
 yaziCiz();$('vur').hidden=ayar.ritim!=='sarki';
 durum(t('Renk için yana kaydır, düğmeler için dokun.'));
 history.pushState({isik:1},'');
 // iPhone'da sayfa tam ekran olamaz, ışık yine de sayfanın tamamını kaplar
 sahne.requestFullscreen?.({navigationUI:'hide'}).then(()=>{if(!yanik)document.exitFullscreen()}).catch(()=>{});
 uyanik();
 if(ayar.ritim==='ses'){sesVurus=-1e9;sesAc().catch(()=>{if(!yanik)return;ayar.ritim='sabit';ayarCiz();durum(t('Mikrofona izin verilmedi, ışık sabit yanıyor.'))})}
};
// Desenler yavaş kayar, parlaklığı saniyede ikiden çok değiştirmez
const desenKur=()=>{const k=$('desen'),d=ayar.desen,n={dalga:1,halka:3,tac:14}[d]||0;k.className=d;k.innerHTML=(d==='tac'?'<svg viewBox="0 0 32 24"><path d="M3 21h26L31 5l-9 7-6-11-6 11L1 5z"/></svg>':'<i></i>').repeat(n);
 if(d==='tac')[...k.children].forEach((e,i)=>{e.style.left=i*37%92+'%';e.style.width=6+i%4*2+'vmax';e.style.animationDuration=7+i%5+'s';e.style.animationDelay=-i*1.3+'s'})};
const sondur=()=>{
 if(!yanik)return;yanik=false;mik?.kapat();kilit?.release().catch(()=>{});kilit=null;
 sahne.hidden=true;document.body.classList.remove('yaniyor');document.querySelectorAll('.ust,main,.alt').forEach(e=>e.inert=false);
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(history.state?.isik)history.back();
 $('yak').focus({preventScroll:true});
};
addEventListener('popstate',sondur);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)sondur()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&yanik)uyanik();if(document.hidden&&mik)sondur()});
const kay=y=>{const i=RENK.findIndex(r=>r.id===ayar.renk);ayar.renk=RENK[(i+y+RENK.length)%RENK.length].id;kaydet();ayarCiz();yaziCiz();durum(t(RENK.find(r=>r.id===ayar.renk).ad))};
$('geri').onclick=()=>kay(-1);$('ileri').onclick=()=>kay(1);$('kapat').onclick=sondur;
$('vur').onpointerdown=dokun;$('vur').onclick=e=>{if(!e.detail)dokun()};
let bas=null;
sahne.onpointerdown=e=>{bas=e.target.closest('.kumanda')?null:[e.clientX,e.clientY]};
sahne.onpointerup=e=>{if(!bas)return;const x=e.clientX-bas[0],y=e.clientY-bas[1];bas=null;
 if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y))kay(x<0?1:-1);
 else if(kumanda.classList.contains('gizli'))ac();else{clearTimeout(gizle);kumanda.classList.add('gizli')}};
addEventListener('keydown',e=>{if(!yanik)return;if(e.key==='Escape')sondur();else if(e.key==='ArrowLeft')kay(-1);else if(e.key==='ArrowRight')kay(1);else if(e.key==='Tab')ac()});

// ---- Ayar sayfası ----
const ayarCiz=()=>{
 $('renkler').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===ayar.renk));
 $('ritim').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===ayar.ritim));
 document.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==ayar.ritim);
 $('desenler').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===ayar.desen));
 $('sarki').value=ayar.sarki;$('ad').checked=ayar.ad;
};
// Sabit metinler
kok.lang=dil;document.title=t(document.title);
{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,v=n.nodeValue.trim();if(v&&!n.parentElement.closest('script'))n.nodeValue=t(v)}
document.querySelectorAll('[aria-label]').forEach(e=>e.setAttribute('aria-label',t(e.getAttribute('aria-label'))))}
$('renkler').append(...RENK.map(r=>{const b=document.createElement('button'),i=document.createElement('i');b.type='button';b.dataset.r=r.id;if(r.c){b.style.setProperty('--b',r.c);b.style.setProperty('--b1',r.c)}else b.className='alti';b.append(i,r.id==='alti'?t('Altısı birden'):r.id==='altin'?t('Şampiyon altını'):r.ad);return b}));
$('sarki').append(new Option(t('Şarkı seçmeden, kendim dokunacağım'),''),...Object.keys(SARKI).map(s=>new Option(s,s)));
$('renkler').onclick=e=>{const b=e.target.closest('button');if(b){ayar.renk=b.dataset.r;kaydet();ayarCiz()}};
if(paket){$('desenkutu').hidden=false;$('desenler').append(...DESEN.map(([id,ad])=>{const b=document.createElement('button');b.type='button';b.dataset.d=id;b.textContent=t(ad);return b}))}
$('desenler').onclick=e=>{const b=e.target.closest('button');if(b){ayar.desen=b.dataset.d;kaydet();ayarCiz()}};
$('ritim').onclick=e=>{const b=e.target.closest('button');if(b){ayar.ritim=b.dataset.m;kaydet();ayarCiz()}};
$('sarki').onchange=e=>{ayar.sarki=e.target.value;sifir=0;kaydet()};
$('ad').onchange=e=>{ayar.ad=e.target.checked;kaydet()};
$('yak').onclick=yak;
$('gonder').onclick=async()=>{
 const url=location.href.split(/[?#]/)[0];
 if(navigator.share)return navigator.share({title:t('manifest ışık çubuğu'),url}).catch(()=>{});
 try{await navigator.clipboard.writeText(url);$('gonder').textContent=t('Bağlantı kopyalandı')}catch{$('gonder').textContent=url}
};
$('kilit').hidden='wakeLock'in navigator;
ayarCiz();requestAnimationFrame(kare);

// Kapsam yalnız isik.html: sitenin öbür sayfalarına dokunmaz
const hazir=s=>{$('hazir').textContent=t(s)};
if('serviceWorker'in navigator)navigator.serviceWorker.register('isik-sw.js',{scope:'isik.html'}).then(r=>{
 if(r.active)return hazir('Bu sayfa telefonuna kaydedildi, internetsiz de açılır.');
 const s=r.installing||r.waiting;s?.addEventListener('statechange',()=>{if(s.state==='activated')hazir('Bu sayfa telefonuna kaydedildi, internetsiz de açılır.');else if(s.state==='redundant'&&!r.active)hazir('Sayfa kaydedilemedi. İnternet varken yeniden aç.')});
}).catch(()=>hazir('Sayfa kaydedilemedi. İnternet varken yeniden aç.'));
else hazir('Bu tarayıcı sayfayı kaydedemiyor. Konserde sekmeyi açık bırak.');
}
