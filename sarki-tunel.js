// Şarkılar tüneli: kaydırdıkça kapaklar karanlıktan gelir, öne gelen durur, basınca plağı çıkıp döner.
// Tek WebGL2 tuvali: neon çubuklar (tunel.js ile aynı yöntem) ve kapak, plak, ışıma çizen ikinci program.
// WebGL2 yoksa ya da ziyaretçi hareketi azaltmak istiyorsa sayfa doğrudan liste olarak açılır.
// hafta.kazanan(): haftanın şarkısı (haftanin.js). Girişteki ilk yer onundur; kazanan yoksa orada oylamaya çağıran kapak durur.
window.SARKITUNEL=(kok,gruplar,t,hafta)=>{
// false yapılırsa bütün gerçek kapaklar kalkar, yerlerine sitenin kendi çizimleri gelir
const GERCEK=true;
// Resmî ses kaydının YouTube görselinde kapak ortadaki karededir
const kapakYol=(id,ad)=>`https://i.ytimg.com/vi/${id}/${ad}.jpg`;
const BAS=60; // sitenin üst çubuğunun yüksekliği
const $=s=>kok.querySelector(s),K=window.SARKIKAPAK;
const giris=()=>{const k=hafta.kazanan();return k?{...k.sarki,kapak:GERCEK&&k.sarki.kapak,gi:-1,oy:k.oy}:{ad:t('Haftanın şarkısı'),gi:-1,bos:true,bekle:k===undefined}};
const L=[giris(),...gruplar.flatMap(([g,l],gi)=>l.map(s=>({...s,kapak:GERCEK&&s.kapak,g,gi})))],N=L.length;
const yol=$('.st-yol'),sahne=$('.st-sahne'),tuval=$('canvas'),bilgi=$('.st-bilgi'),liste=$('.st-liste'),sonuc=$('.st-sonuc'),ilerle=$('.st-ilerle i');
yol.style.setProperty('--adet',N);
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const alt=s=>s.bos?t(s.bekle?'Haftanın şarkısı yükleniyor.':'Girişte hangi şarkı dursun, sen seç.'):s.oy?t('Haftanın şarkısı, {0}',hafta.adet(s.oy,'oy')):s.not?t(s.not):t('{0} albümünden, {1}',s.g,s.sure);
const OYNAT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>',PLAK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="3"/></svg>';
// Bağlantı düğmesi: içinde küçük bir plak döner, üstüne gelince kılıfından dışarı kayar
const bag=(l,ad,kisa)=>l?`<a class="plk ${ad==='Spotify'?'sp':'yt'}" href="${kac(l)}" target="_blank" rel="noopener"><i aria-hidden="true">${kisa?'':OYNAT}</i><span>${t(ad)}</span></a>`:`<span class="bos">${t('{0} linki yakında',ad)}</span>`;

// ---- Liste ----
let akt=-1,acik=false,bekleyen=-1,s=0;
const listeCiz=()=>{
 const q=$('#st-ara').value.trim().toLocaleLowerCase('tr');
 const h=L[0].oy?[[-1,'Haftanın şarkısı']]:[];
 sonuc.innerHTML=[...h,...gruplar.map(([g],gi)=>[gi,g])].map(([gi,g])=>{const l=L.map((x,i)=>[x,i]).filter(([x])=>x.gi===gi&&x.ad.toLocaleLowerCase('tr').includes(q));
  return l.length?`<h2${gi<0?' class="hafta"':''}>${t(g)}</h2><ul>${l.map(([x,i])=>`<li class="st-satir" data-ad="${kac(x.ad)}"><button type="button" class="kp" data-ac="${i}" aria-label="${kac(t('{0}, tünelde aç',x.ad))}"></button><div><b>${kac(x.ad)}</b><span>${kac(alt(x))}</span></div><div>${bag(x.yt,'YouTube',1)}${bag(x.sp,'Spotify',1)}</div></li>`).join('')}</ul>`:''}).join('')||`<p>${t('Bu adla bir şarkı yok.')}</p>`;
 sonuc.querySelectorAll('.kp').forEach(b=>{const x=L[b.dataset.ac];if(x.kapak){const r=new Image;r.loading='lazy';r.alt='';r.onerror=()=>r.replaceWith(K.ciz(x,128));r.src=kapakYol(x.kapak,'mqdefault');b.append(r)}else b.append(K.ciz(x,128))});
};
$('#st-ara').addEventListener('input',listeCiz);
const grupYaz=()=>{$('.st-grup').innerHTML=gruplar.map(([g],i)=>`<button type="button" data-grup="${i}"${L[akt]?.gi===i?' aria-current="true"':''}>${t(g)}</button>`).join('')};grupYaz();

const ustu=()=>yol.getBoundingClientRect().top+scrollY-BAS,adim=()=>(yol.offsetHeight-sahne.offsetHeight)/(N-1);
const git=(i,ani)=>scrollTo({top:ustu()+adim()*Math.min(N-1,Math.max(0,i)),behavior:ani?'instant':'smooth'});
const gorunum=(g,i)=>{const l=g==='liste';if(l&&!sonuc.firstChild)listeCiz();liste.hidden=!l;yol.hidden=l;kok.classList.toggle('listede',l);
 kok.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));
 if(l){kapat();scrollTo({top:0,behavior:'instant'})}else{git(i??Math.max(0,akt),true);if(i!==undefined)s=Math.max(0,i-1.4);uyan()}};

const OYVER=()=>`<a class="oyver" href="#haftanin">${t('Oy ver')}</a>`;
const dugmeler=()=>{const x=L[akt];$('.st-dugme').innerHTML=x.bos?OYVER().replace('oyver','ana oyver'):acik?bag(x.yt,'YouTube')+bag(x.sp,'Spotify')+`<button type="button" class="kapa" data-plak aria-label="${t('Plağı kaldır')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:`<button type="button" class="ana" data-plak>${PLAK}${t('Plağı çıkar')}</button>${x.oy?OYVER():''}${DANS.var(x.ad)?`<a class="oyver" href="#dans" data-dans="${kac(x.ad)}">${t('Dansını öğren')}</a>`:''}`};
const goster=i=>{if(i===akt)return;akt=i;acik=false;const x=L[i],[ad,ek]=K.parcala(x.ad),c=K.stil(x.ad).c;
 kok.style.setProperty('--sa',c[0]);kok.style.setProperty('--sb',c[1]);
 bilgi.querySelector('h2').innerHTML=kac(ad)+(ek?`<small>${kac(ek)}</small>`:'');bilgi.querySelector('p').textContent=alt(x);dugmeler();
 // İki eş animasyon sırayla kullanılır: baştan başlatmak için sayfayı yeniden ölçtürmek gerekmez
 const y=bilgi.classList.contains('yeni');bilgi.classList.toggle('yeni',!y);bilgi.classList.toggle('yeni2',y);
 kok.querySelectorAll('[data-grup]').forEach(b=>+b.dataset.grup===x.gi?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 $('.geri').disabled=i===0;$('.ileri').disabled=i===N-1;dalgaBasla(c)};
const ac=()=>{if(L[akt].bos){location.hash='haftanin';return}acik=true;acAn=performance.now();dugmeler();dalgaBasla(K.stil(L[akt].ad).c,1)};
const kapat=()=>{if(acik){acik=false;dugmeler()}bekleyen=-1};

// ---- Işık dalgası: yeni şarkının rengi yakından uzağa yayılır ----
const onlu=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let eski=[[.2,.05,.12],[.2,.05,.12]],yeni=eski,dalga=999,dalgaGuc=0,acAn=-1e9;
const dalgaBasla=(c,g=.45)=>{eski=yeni;yeni=[onlu(c[0]),onlu(c[1])];dalga=0;dalgaGuc=g};

kok.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.g)gorunum(d.g);
 else if(d.ac){if(!gl)return;gorunum('tunel',+d.ac);bekleyen=+d.ac}
 else if(d.grup){if(liste.hidden){kapat();git(L.findIndex(x=>x.gi===+d.grup))}else{$('#st-ara').value='';listeCiz();[...sonuc.querySelectorAll('h2:not(.hafta)')][d.grup]?.scrollIntoView({block:'center'})}}
 else if(d.yon){kapat();git(akt+ +d.yon)}
 else if('plak'in d){const klavye=b.matches(':focus-visible');acik?kapat():ac();if(klavye)$('[data-plak]').focus()}
});
addEventListener('keydown',e=>{if(yol.hidden||!gorunur||e.target.closest('input,select,textarea,dialog')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();kapat();git(akt+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Escape')kapat()});

const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let gorunur=false,gl=!az&&tuval.getContext('webgl2',{alpha:false,antialias:!AKICI.hafif,depth:false,powerPreference:'high-performance'});
// Sitenin kullandıkları. yaz: dil değişince metinleri yeniler. bul: arama sonucundaki şarkıyı tünelde açar, tünel yoksa false döner
const arayuz={
 yaz:()=>{if(L[0].bos)arayuz.hafta(true);grupYaz();if(akt>=0){bilgi.querySelector('p').textContent=alt(L[akt]);dugmeler()}if(sonuc.firstChild)listeCiz()},
 bul:ad=>{const i=L.findIndex(x=>x.gi>=0&&x.ad===ad);if(!gl||i<0)return false;gorunum('tunel',i);bekleyen=i;return true},
 // Haftanın şarkısı geldiğinde ya da değiştiğinde girişteki kapak yenilenir
 hafta:zorla=>{const y=giris(),e=L[0];if(!zorla&&y.ad===e.ad&&y.oy===e.oy&&y.bekle===e.bekle)return;L[0]=y;if(y.ad!==e.ad)dokuSil(0);if(sonuc.firstChild)listeCiz();if(akt===0){const a=acik&&y.ad===e.ad;akt=-1;goster(0);if(a){acik=true;dugmeler()}}}};
let dokuSil=()=>{};
const duz=()=>{gl=null;$('.st-gorunum').hidden=true;gorunum('liste')};
if(!gl){duz();return arayuz}

// ---- Programlar ----
const program=(v,f)=>{const p=gl.createProgram();for(const[tur,k]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(tur);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+k);gl.compileShader(h);gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'q');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'program');return p};
const KAMERA=`uniform vec3 kam;uniform vec3 kiv;uniform vec2 odak;out float uz;
vec4 izdusum(vec3 p){float d=p.z-kam.z;uz=d;vec2 e=p.xy-kam.xy;e.x+=kiv.x*d*d;float c=cos(kiv.y),s=sin(kiv.y);e=mat2(c,s,-s,c)*e;return vec4(e.x*odak.x,e.y*odak.y+kiv.z*d,0.,d);}`;
let cubuk,resim;
try{
// Çubuk türü (s.w): 0 halka, 1 halkanın yerdeki yansıması, 2 yerdeki çizgi, 3 hız çizgisi, 4 plak dönerken yükselen ışık sütunu
cubuk=program(`in vec2 q;in vec3 m;in vec4 s;in vec2 c;${KAMERA}uniform float hiz,zaman,dalga,dalgaGuc,acik,vurus,isik;uniform vec3 e1,e2,y1,y2;out vec2 yer;out vec2 yari;out vec3 r;out float y;flat out float ayna;
void main(){float g=.5;vec3 p=m;vec2 h=s.xy;ayna=0.;float guc=c.y;
 if(s.w>3.5){float n=.5+.5*sin(zaman*5.3+m.z*1.7)*sin(zaman*3.1-m.z*.63+m.x);h=vec2(acik*(.15+n*n*2.1),.05);g=.3;yer=q*(h+g);p+=vec3(yer.y,yer.x+h.x,0.);guc*=acik;}
 else if(s.w>2.5){p.z=kam.z+mod(m.z-kam.z,90.);h=vec2(.012,.15+hiz*2.6);yer=q*(h+.05);p+=vec3(yer.x,0.,yer.y);guc*=.35+hiz;}
 else if(s.w>1.5){yer=q*(h+g);p+=vec3(yer.x,0.,yer.y);}
 else{yer=q*(h+g);float a=s.z;p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*yer;if(s.w>.5){p.y=-p.y;ayna=1.;}}
 float d=p.z-kam.z,w=1.-smoothstep(dalga-9.,dalga,d);
 r=mix(mix(e1,e2,c.x),mix(y1,y2,c.x),w);
 float vur=pow(.5+.5*cos(vurus-d*.2),5.);
 guc*=isik*(1.+acik*vur*1.5)+dalgaGuc*2.2*exp(-abs(d-dalga)*.22);
 r*=guc;yari=h;y=p.y;gl_Position=izdusum(p);}`,
`in vec2 yer;in vec2 yari;in vec3 r;in float y;in float uz;flat in float ayna;out vec4 o;
void main(){if(ayna<.5&&y<-.02||ayna>.5&&y>0.)discard;
 float d=length(max(abs(yer)-yari,0.)),ic=1.-smoothstep(0.,.05,d),i=ic+.42*(exp(-d*7.5)-exp(-3.75));
 float sis=exp(-uz*.024)*smoothstep(.4,5.,uz);if(ayna>.5)sis*=.26*exp(y*.13);
 float en=max(r.r,max(r.g,r.b));o=vec4(mix(r,vec3(en),ic*.42)*max(i,0.)*sis,0.);}`);
// tur: 0 kapak, 1 plak, 2 arkadaki ışıma
resim=program(`in vec2 q;uniform vec3 m;uniform vec2 kay;uniform float boy,ay;uniform vec2 don;${KAMERA}out vec2 uv;out vec2 yp;
void main(){uv=q;vec2 l=q*boy+kay;yp=l;vec3 p=vec3(l.x,l.y,0.);
 p=vec3(p.x*cos(don.x),p.y,p.x*sin(don.x));p=vec3(p.x,p.y*cos(don.y)-p.z*sin(don.y)*.0,p.z+p.y*sin(don.y));p+=m;if(ay>.5)p.y=-p.y;gl_Position=izdusum(p);}`,
`in vec2 uv;in vec2 yp;in float uz;uniform sampler2D d;uniform float ay,aci,guc,kapakBoy,var,parla;uniform int tur;uniform vec3 r1,r2;out vec4 o;
void main(){
 if(tur==2){float l=length(uv);float g=pow(max(1.-l,0.),2.2);o=vec4(mix(r2,r1,smoothstep(0.,.7,l))*g*guc,0.);return;}
 float a;vec3 k;
 if(tur==0){
  k=mix(r1*.2,texture(d,vec2(uv.x*.5+.5,.5-uv.y*.5)).rgb,var);vec2 e=1.-abs(uv);float ke=min(e.x,e.y),pi=fwidth(ke)+.0001;a=smoothstep(0.,pi*1.5,ke);
  k+=.5*(1.-smoothstep(.004,.012,ke))*(.4+.6*uv.y);
  k+=vec3(1.,.96,.92)*.12*exp(-pow((uv.x*.8+uv.y*.6-parla)*3.2,2.));
 }else{
  float l=length(uv),pi=fwidth(l),t=atan(uv.y,uv.x);a=(1.-smoothstep(1.-pi*1.5,1.,l))*smoothstep(.026,.026+pi*1.5,l);
  float iz=l*230.,net=1.-smoothstep(.25,.9,fwidth(iz)),oluk=.5+.5*sin(iz)*net;
  // Işık plağın üstünde sabit durur, oluklar altında döner; ince leke dönüşü belli eder
  float par=pow(abs(cos(t-.85)),26.)+.55*pow(abs(cos(t+.45)),44.);float leke=.86+.14*sin((t-aci)*3.+l*9.)*sin((t-aci)*5.);
  k=r1*mix(.2,.5,smoothstep(1.,.36,l))*(.6+.5*oluk);k+=mix(r1,vec3(1.),.5)*par*(.2+.45*oluk)*leke*.8*smoothstep(.36,.5,l);
  for(int i=0;i<3;i++)k*=1.-.55*(1.-smoothstep(.004,.010,abs(l-.5-float(i)*.155)));
  k+=r1*.9*smoothstep(.975,.992,l);
  float c=cos(aci),s=sin(aci);vec2 u=mat2(c,-s,s,c)*uv;
  vec3 et=mix(r1,texture(d,vec2(u.x,-u.y)*1.15+vec2(.5,.42)).rgb,var);k=mix(k,et,1.-smoothstep(.355,.355+pi*1.5,l));k=mix(k,r2,(1.-smoothstep(.008,.008+pi,abs(l-.355))));
  // Kapağın plağa düşen gölgesi
  float g=max(abs(yp.x),abs(yp.y))-kapakBoy;k*=.25+.75*smoothstep(0.,kapakBoy*.32,g);
 }
 float sis=exp(-max(uz-10.,0.)*.032);
 if(ay>.5){a*=.2*smoothstep(-.1,-1.,uv.y);}
 a*=smoothstep(1.2,4.5,uz)*guc;o=vec4(k*sis*a,a*mix(.35,1.,sis));}`);
}catch(e){console.error(e);duz();return arayuz}

// ---- Yol ----
const ARA=13,D0=7,FY=1.5,AD=9,veri=[],ilk=[];
const hizli=[];{let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<150;i++)hizli.push((rnd()-.5)*24,.3+rnd()*11,rnd()*90,0,0,0,3,rnd(),.8)}
const SHIZ=hizli.length/AD,SON=(N-1)*ARA+D0+110,DZ=3.25,SIRA=Math.ceil(SON/DZ)+3;
for(let k=0;k<SIRA;k++){
 ilk.push(SHIZ+veri.length/AD);const z=(k-2)*DZ,i=Math.min(N-1,Math.max(0,Math.round((z-D0)/ARA))),st=K.stil(L[i].ad),n=st.k,R=n===3?11:n===4?9.4:8.4,cy=n===4?4.6:n===3?5.2:4.8;
 if(k%2===0)for(let j=0;j<n;j++){const a=st.d*k+(n===4?Math.PI/4:Math.PI/2)+j*2*Math.PI/n,b=a+2*Math.PI/n,x1=R*Math.cos(a),y1=R*Math.sin(a),x2=R*Math.cos(b),y2=R*Math.sin(b);
  for(const tur of[0,1])veri.push((x1+x2)/2,(y1+y2)/2+cy,z,Math.hypot(x2-x1,y2-y1)/2-.12,.035,Math.atan2(y2-y1,x2-x1),tur,k%4?1:0,k%8===0?1:.55)}
 for(const y of[-1,1]){veri.push(y*5.2,.01,z,.045,DZ/2,0,2,0,.7);for(let j=0;j<2;j++)veri.push(y*6.1,.02,z+j*DZ/2,0,0,0,4,j,.8)}
}
ilk.push(SHIZ+veri.length/AD);
const kose=gl.createBuffer(),tampon=gl.createBuffer(),vao=gl.createVertexArray(),vaoR=gl.createVertexArray();
gl.bindBuffer(gl.ARRAY_BUFFER,kose);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
for(const v of[vao,vaoR]){gl.bindVertexArray(v);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
gl.bindBuffer(gl.ARRAY_BUFFER,tampon);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([...hizli,...veri]),gl.STATIC_DRAW);
gl.bindVertexArray(vao);const nit=[['m',3,0],['s',4,12],['c',2,28]].map(([a,n,b])=>{const l=gl.getAttribLocation(cubuk,a);gl.enableVertexAttribArray(l);gl.vertexAttribDivisor(l,1);return[l,n,b]});
// Yalnız kameranın gördüğü aralık çizilir
const aralik=(bas,adet)=>{for(const[l,n,b]of nit)gl.vertexAttribPointer(l,n,gl.FLOAT,false,AD*4,bas*AD*4+b);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,adet)};
const U=p=>new Proxy({},{get:(o,a)=>o[a]===undefined?o[a]=gl.getUniformLocation(p,a):o[a]}),uc=U(cubuk),ur=U(resim);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const gok=TEMA.gokyuzu(gl);

// ---- Kapak dokuları: karede en çok bir iş yapılır (kapak ya da plağın etiketi), uzakta kalanlar silinir ----
const bosDoku=gl.createTexture(),doku=Array(N).fill(null);let yaziHazir=false;
gl.bindTexture(gl.TEXTURE_2D,bosDoku);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
// d: kapak, e: gerçek kapaklı şarkıda plağın etiketi (şarkının kendi çizimi)
dokuSil=i=>{gl.deleteTexture(doku[i]?.d||null);gl.deleteTexture(doku[i]?.e||null);doku[i]=null};
const yukle=(i,k)=>{doku[i]={d:dokuYap(k),e:null,v:0}};
const dokuYap=k=>{const d=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,d);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,k);gl.generateMipmap(gl.TEXTURE_2D);
 for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return d};
const isler=[];
const hazirla=()=>{if(!yaziHazir)return;const o=Math.round(s);if(isler.length){isler.shift()();return}
 for(let i=0;i<N;i++)if(doku[i]?.d&&Math.abs(i-o)>9){gl.deleteTexture(doku[i].d);gl.deleteTexture(doku[i].e||null);doku[i]=null}
 for(let j=0;j<7;j++)for(const i of j?[o+j,...(j<3?[o-j]:[])]:[o])if(i>=0&&i<N&&!doku[i]){
  const x=L[i],b=en<700?AKICI.hafif?384:512:768;if(!x.kapak){yukle(i,K.ciz(x,b));return}
  doku[i]={};const r=new Image;r.crossOrigin='anonymous';const ben=doku[i];
  // Resim çözülüp küçültülmesi tarayıcının arka planında yapılır; bunu bilmeyen tarayıcıda tuvale çizilir
  r.onload=async()=>{const m=Math.min(r.naturalWidth,r.naturalHeight),sx=(r.naturalWidth-m)/2,sy=(r.naturalHeight-m)/2;let c;
   try{await r.decode();c=await createImageBitmap(r,sx,sy,m,m,{resizeWidth:b,resizeHeight:b,resizeQuality:'medium'});if(c.width!==b)throw 0}catch{c=document.createElement('canvas');c.width=c.height=b;c.getContext('2d').drawImage(r,sx,sy,m,m,0,0,b,b)}
   const olur=()=>!kayip&&doku[i]===ben&&(L[i]===x||L[i].ad===x.ad);
   isler.push(()=>{if(!olur()){c.close?.();return}yukle(i,c);c.close?.();const yeni=doku[i];isler.push(()=>{if(!kayip&&doku[i]===yeni)yeni.e=dokuYap(K.ciz(x,256))})})};r.onerror=()=>{if(!kayip&&L[i].ad===x.ad)yukle(i,K.ciz(x,b))};r.src=kapakYol(x.kapak,'maxresdefault');return}};
Promise.race([Promise.all(['800 40px Unbounded','800 40px Figtree'].map(f=>document.fonts.load(f,'Ağİş1'))),new Promise(r=>setTimeout(r,2500))]).then(()=>yaziHazir=true,()=>yaziHazir=true);

// ---- Döngü ----
// kisa: yan tutulan telefon. Yazılar solda, kapak sağda durur; genis, sahnenin ortasını sağa kaydıran çizim eni
const kisaEkran=matchMedia('(max-height:500px) and (min-aspect-ratio:4/3)');
let kisa=false,genis=1,en=1,boy=1,son=0,kare=0,kayip=false,once=0,hiz=0,ka=0,kaV=0,aci=0,don=0,evre=0,isik=.2,fx=0,fy=0,px=0,py=0,alan=[];
const olc=()=>{kisa=kisaEkran.matches;genis=kisa?1.44:1;en=sahne.clientWidth;boy=sahne.clientHeight;tuval.width=Math.max(1,Math.round(en*kalite.k));tuval.height=Math.max(1,Math.round(boy*kalite.k))},kalite=AKICI.kalite(1.75,.7,olc);
new ResizeObserver(olc).observe(sahne);
const yum=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const hedef=()=>Math.min(1,Math.max(0,(BAS-yol.getBoundingClientRect().top)/Math.max(1,yol.offsetHeight-sahne.offsetHeight)))*(N-1);
const adimla=(dt,an)=>{
 const f=hedef();s+=(f-s)*(1-Math.exp(-dt/170));if(Math.abs(f-s)<.0004)s=f;
 hiz+=(Math.min(1,Math.abs(s-once)/dt*300)-hiz)*(1-Math.exp(-dt/160));once=s;
 const o=Math.min(N-1,Math.max(0,Math.round(s)));goster(o);if(bekleyen===o&&Math.abs(s-o)<.12){bekleyen=-1;ac()}
 // Plak yaylanarak çıkar; ışıklar önce kısılır, sonra tünel parlar
 const sn=dt/1000,ge=an-acAn,he=acik?ge>220?1:0:akt===0&&!L[0].bos?.34:0;for(let k=0;k<4;k++){kaV+=((he-ka)*70-kaV*(he?11:15))*sn/4;ka+=kaV*sn/4}
 don+=((acik&&he?3.49:he?1.8:0)-don)*(1-Math.exp(-dt/(he?700:260)));aci=(aci-don*sn)%(Math.PI*2);
 evre=(evre+sn*K.stil(L[o].ad).v/60*Math.PI*2)%(Math.PI*2);dalga+=dt*(.045+dalga*.0016);dalgaGuc*=Math.exp(-dt/650);
 isik+=((acik?ge<220?.12:1.2:.9)-isik)*(1-Math.exp(-dt/(acik&&ge<220?60:220)));
 fx+=(px-fx)*(1-Math.exp(-dt/180));fy+=(py-fy)*(1-Math.exp(-dt/180));
};
const ciz=an=>{
 const zaman=an/1000%600,oran=en*genis/boy,dik=oran<.9,i0=Math.floor(s),z=(i0+yum(.2,.8,s-i0))*ARA,ku=yum(0,.3,Math.abs(z/ARA-Math.round(z/ARA)));
 ilerle.style.transform=`scaleX(${(s/(N-1)).toFixed(4)})`;
 const kx=Math.sin(z*.03)*.9*ku+fx*.12,ky=1.9+Math.sin(zaman*.8)*.03,yer=dik?.1:.12,ox=FY/oran;
 gl.viewport(0,0,Math.round(tuval.width*genis),tuval.height);gl.clearColor(.022,.014,.026,1);gl.clear(gl.COLOR_BUFFER_BIT);gok(yer,oran);
 const ortak=v=>{gl.uniform3f(v.kam,kx,ky,z);gl.uniform3f(v.kiv,Math.cos(z*.045)*.002*ku,Math.sin(z*.05)*.05*ku,yer);gl.uniform2f(v.odak,ox,FY)};
 // Yerleşim: kapağın yarı boyu ekrana göre seçilir; dik ekranda plak yukarı, yatayda sağa çıkar
 const yh=D0/FY,A=dik?Math.min(.33*yh,.68*yh*oran):(kisa?.62:.4)*yh,kk=Math.max(0,ka),oy=dik?.16:kisa?-.2:.2,kc=dik?.86:.94,cy=ky+(oy-yer)*yh;
 const b1=D0+ARA,nx=dik?.3*oran/.46:Math.min(.8,oran*.68),ny=dik?.6:.3,ciftler=[];alan=[];
 for(let i=Math.min(N-1,Math.floor(z/ARA)+6);i>=0&&i*ARA+D0-z>1;i--){
  const u=i-z/ARA,yan=i%2?1:-1,g=u>=0?yum(0,1,u):yum(0,.34,-u),e=i===akt?1-g:0,ac=e*ka;
  let x=u>=0?yan*g*nx*b1/FY:-yan*g*4.6,y=cy+(u>=0?g*(ky+(ny-yer)*b1/FY-cy):g*.6),a=A*(1-.1*Math.max(0,ac));
  if(dik)y-=ac*A*.36;else x-=ac*A*.6;
  y+=Math.sin(zaman*1.1+i*1.7)*.05;
  ciftler.push({i,x,y,a,z:i*ARA+D0,u,ac,e,dx:yan*(u>=0?-.5*g:.8*g)+e*(fx*.22+Math.sin(zaman*.7)*.05),dy:e*fy*.12,guc:(1-.72*yum(.3,1,u)*Math.min(1,kk))*(1-yum(4.6,5.8,u))});
 }
 const bas=c=>{const d=doku[c.i];if(d?.d)d.v=Math.min(1,d.v+.06);gl.bindTexture(gl.TEXTURE_2D,d?.d||bosDoku);gl.uniform1f(ur.var,d?.v||0);const r=K.stil(L[c.i].ad).c;gl.uniform3fv(ur.r1,onlu(r[0]));gl.uniform3fv(ur.r2,onlu(r[1]));gl.uniform3f(ur.m,c.x,c.y,c.z);gl.uniform2f(ur.don,c.dx,c.dy);gl.uniform1f(ur.guc,c.guc);gl.uniform1f(ur.kapakBoy,c.a);gl.uniform1f(ur.parla,Math.sin(zaman*.45+c.i)*2.2-fx)};
 const dort=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 const nesne=(c,ay)=>{gl.uniform1f(ur.ay,ay);bas(c);
  if(!ay&&c.e>.02){gl.uniform1i(ur.tur,2);gl.uniform1f(ur.guc,c.e*(.16+.3*isik*Math.min(1,kk)));gl.uniform1f(ur.boy,c.a*2.7);gl.uniform2f(ur.kay,0,0);dort();gl.uniform1f(ur.guc,c.guc)}
  if(c.ac>.004){gl.uniform1i(ur.tur,1);const e=doku[c.i]?.e;if(e)gl.bindTexture(gl.TEXTURE_2D,e);gl.uniform1f(ur.aci,aci);gl.uniform1f(ur.boy,c.a*.95);const k=c.ac*c.a*(dik?1.08:1.22);gl.uniform2f(ur.kay,dik?0:k,dik?k:0);dort()}
  gl.uniform1i(ur.tur,0);gl.bindTexture(gl.TEXTURE_2D,doku[c.i]?.d||bosDoku);gl.uniform1f(ur.boy,c.a);gl.uniform2f(ur.kay,0,0);dort()};
 gl.useProgram(resim);gl.bindVertexArray(vaoR);ortak(ur);for(const c of ciftler)if(c.u<3)nesne(c,1);
 gl.useProgram(cubuk);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,tampon);ortak(uc);
 for(const[a,v]of Object.entries({hiz,zaman,dalga,dalgaGuc,vurus:evre,isik,acik:Math.min(1,kk)}))gl.uniform1f(uc[a],v);
 gl.uniform3fv(uc.e1,eski[0]);gl.uniform3fv(uc.e2,eski[1]);gl.uniform3fv(uc.y1,yeni[0]);gl.uniform3fv(uc.y2,yeni[1]);
 const k0=Math.max(0,Math.floor(z/DZ)+2),k1=Math.min(SIRA,k0+34);aralik(ilk[k0],ilk[k1]-ilk[k0]);aralik(0,SHIZ);
 gl.useProgram(resim);gl.bindVertexArray(vaoR);
 for(const c of ciftler){nesne(c,0);const d=c.z-z,q=boy/2/d;alan.unshift({i:c.i,x:en*genis/2+(c.x-kx)*FY*q,y:boy/2-((c.y-ky)*FY+yer*d)*q,r:c.a*FY*q,ac:c.ac})}
};
const tik=an=>{kare=0;if(!gorunur||kayip||!sahne.offsetHeight)return;if(AKICI.gecis){son=0;kare=requestAnimationFrame(tik);return}
 const dt=son?Math.min(60,Math.max(1,an-son)):16;
 if(son)kalite.kare(an-son);
 son=an;adimla(dt,an);hazirla();ciz(an);kare=requestAnimationFrame(tik)};
const uyan=()=>{if(!kare&&gorunur&&!document.hidden&&!kayip){son=0;kare=requestAnimationFrame(tik)}};
new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;uyan()}).observe(sahne);
document.addEventListener('visibilitychange',uyan);
tuval.addEventListener('webglcontextlost',e=>{e.preventDefault();kayip=true;duz()});

// ---- Kapağa ve plağa dokunma ----
const bul=e=>{const r=tuval.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return alan.find(a=>{const g=a.ac>.5?a.r*1.05:0;return Math.abs(x-a.x)<a.r&&Math.abs(y-a.y)<a.r||g&&(en/boy<.9?Math.hypot(x-a.x,y-a.y+g):Math.hypot(x-a.x-g,y-a.y))<a.r})};
tuval.addEventListener('click',e=>{const a=bul(e);if(!a)return;if(a.i===akt)acik?kapat():ac();else{kapat();bekleyen=a.i;git(a.i)}});
sahne.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX/en*2-1;py=e.clientY/boy*2-1;tuval.classList.toggle('el',e.target===tuval&&!!bul(e))});
sahne.addEventListener('pointerleave',()=>{px=py=0});
addEventListener('wheel',()=>bekleyen=-1,{passive:true});addEventListener('touchmove',()=>bekleyen=-1,{passive:true});
// Kaydırma iki şarkının arasında biterse en yakın şarkıya oturur
let parmak=false,dur=0;
const otur=()=>{clearTimeout(dur);dur=setTimeout(()=>{if(!gorunur||yol.hidden||parmak||kayip)return;const r=yol.getBoundingClientRect();if(r.top>BAS||r.bottom<sahne.offsetHeight+BAS-2)return;const f=hedef(),i=Math.round(f);if(Math.abs(f-i)>.17)git(i)},240)};
addEventListener('scroll',otur,{passive:true});
addEventListener('touchstart',()=>parmak=true,{passive:true});for(const o of['touchend','touchcancel'])addEventListener(o,()=>{parmak=false;otur()},{passive:true});
olc();goster(0);
return arayuz;
};
