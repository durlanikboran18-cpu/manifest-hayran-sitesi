// Hikâye tüneli: sayfayı kaydırdıkça neon bir yolda ilerlenir, her durakta hikâyenin bir parçası çıkar.
// Tek WebGL2 tuvali, iki küçük program. Yol bir kez hazırlanır; her karede yalnız kamera ve öndeki karting ışıkları değişir.
// WebGL2 yoksa ya da ziyaretçi hareketi azaltmak istiyorsa aynı duraklar düz bir liste olarak görünür.
window.TUNEL=(kok,duraklar,t)=>{
const liste=kok.querySelector('ol'),sahne=kok.querySelector('.tn-sahne'),tuval=kok.querySelector('canvas'),nokta=kok.querySelector('.tn-nokta');
const kmYazi=kok.querySelector('.tn-hiz b'),ibre=kok.querySelector('.tn-ibre'),tarih=kok.querySelector('.tn-tarih');
let akt=-1,dokuCiz=()=>{};
const yaz=()=>{
 liste.innerHTML=duraklar.map(d=>`<li><time>${t(d.tarih)}</time><h3>${t(d.ad)}</h3><p>${t(d.yazi)}</p>${d.git?`<a class="pill" href="${d.git}">${t(d.dugme)}</a>`:''}</li>`).join('');
 nokta.innerHTML=duraklar.map((d,i)=>`<button type="button" data-d="${i}" aria-label="${t(d.tarih)}: ${t(d.ad)}"><i></i></button>`).join('');
 akt=-1;dokuCiz();
};
yaz();
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=!az&&tuval.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
if(!gl){kok.classList.add('duz');return{yaz}}

const N=duraklar.length,ARA=62,UZAK=13,SON=(N-1)*ARA+UZAK;
const RENK=['#93d321','#8f4dff','#ff8dec','#ff2b3f','#2b8cff','#f3d021'].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
const PEMBE=[1,.18,.52],ALTI=[1,.31,.62];
const program=(v,f)=>{const p=gl.createProgram();for(const[tur,k]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(tur);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+k);gl.compileShader(s);gl.attachShader(p,s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
// Ortak kamera: yol kıvrılır (kiv.x) ve inip çıkar (kiv.y), yat: dönerken yana yatma
const KAMERA=`uniform vec4 kam;uniform vec4 kiv;uniform vec2 odak;out float uz;
vec4 izdusum(vec3 p){float d=p.z-kam.z;uz=d;vec2 e=p.xy-kam.xy+kiv.xy*d*d;float c=cos(kiv.z),s=sin(kiv.z);e=mat2(c,s,-s,c)*e;return vec4(e.x*odak.x,e.y*odak.y+kiv.w*d,0.,d);}`;
let cubuk,yazi;
try{
cubuk=program(`in vec2 q;in vec3 m;in vec4 s;in vec4 c;${KAMERA}uniform float hiz;uniform float zaman;out vec2 yer;out vec2 yari;out vec4 r;out float y;flat out float ayna;
void main(){float g=.5;vec3 p=m;vec2 h=s.xy;ayna=0.;
 if(s.w>2.5&&s.w<3.5){float z=mod(m.z-kam.z,90.);p.z=kam.z+z;h=vec2(.012,.15+hiz*2.6);yer=q*(h+.05);p+=vec3(yer.x,0.,yer.y);}
 else if(s.w>1.5&&s.w<2.5){yer=q*(h+g);p+=vec3(yer.x,0.,yer.y);}
 else{if(s.w>3.5)g=.16;yer=q*(h+g);float a=s.z;if(s.w>3.5)a+=sin(zaman*3.+m.x*.5+m.z*.3)*.5;p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*yer;if(s.w>.5&&s.w<1.5){p.y=-p.y;ayna=1.;}}
 yari=h;y=p.y;r=c;gl_Position=izdusum(p);}`,
`in vec2 yer;in vec2 yari;in vec4 r;in float y;in float uz;flat in float ayna;uniform float yakin;out vec4 o;
void main(){if(ayna<.5&&y<-.02||ayna>.5&&y>0.)discard;
 float d=length(max(abs(yer)-yari,0.));float i=(1.-smoothstep(0.,.05,d))+.42*exp(-d*7.5);i-=.42*exp(-.5*7.5);
 float sis=exp(-uz*.021)*smoothstep(.4,yakin,uz);if(ayna>.5)sis*=.26*exp(y*.13);
 vec3 k=mix(r.rgb,vec3(1.),(1.-smoothstep(0.,.05,d))*.42);o=vec4(k*max(i,0.)*r.a*sis,1.);}`);
yazi=program(`in vec2 q;uniform vec3 m;uniform vec2 boy;uniform float ay;${KAMERA}out vec2 uv;
void main(){uv=q*.5+.5;vec3 p=m+vec3(q*boy,0.);if(ay>.5)p.y=-p.y;gl_Position=izdusum(p);}`,
`in vec2 uv;in float uz;uniform sampler2D d;uniform float ay;uniform float guc;out vec4 o;
void main(){vec2 u=uv;if(ay>.5)u.x+=sin(uv.y*40.)*.004;vec3 k=texture(d,vec2(u.x,1.-u.y)).rgb;o=vec4(k*guc*(ay>.5?.2:1.)*smoothstep(1.5,7.,uz)*exp(-max(uz-13.,0.)*.03),1.);}`);
}catch{kok.classList.add('duz');return{yaz}}

// Yol: çubuk listesi [x,y,z, yarı boy, yarı en, açı, tür, r,g,b, güç]. Tür 0 dik, 1 yerdeki yansıma, 2 yerde yatan, 3 hız çizgisi
const D=[],ekle=(...a)=>D.push(...a);
const renkAt=(i,k)=>duraklar[i].renk==='alti'?RENK[k%6]:RENK[duraklar[i].renk]||PEMBE;
for(let z=2,k=0;z<SON+130;z+=5.2,k++){
 const i=Math.min(N-1,Math.floor((z+ARA*.38)/ARA)),n=duraklar[i].kose,R=7.4,c=renkAt(i,k),ta=duraklar[i].don*k,cy=n===4?4.4:5.1;
 for(let j=0;j<n;j++){
  const a=ta+(n===4?Math.PI/4:Math.PI/2)+j*2*Math.PI/n,b=a+2*Math.PI/n,x1=R*Math.cos(a),y1=R*Math.sin(a),x2=R*Math.cos(b),y2=R*Math.sin(b);
  const boy=Math.hypot(x2-x1,y2-y1)/2-.12,aci=Math.atan2(y2-y1,x2-x1);
  for(const tur of[0,1])ekle((x1+x2)/2,(y1+y2)/2+cy,z,boy,.035,aci,tur,...c,k%4===0?1:.5);
 }}
for(let z=-4;z<SON+130;z+=4){for(const x of[-5.4,5.4])ekle(x,.01,z,.05,2.02,0,2,...PEMBE,.85);if(z%12===0)ekle(0,.01,z,.07,1.5,0,2,1,.94,.64,.5)}
{let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<220;i++)ekle((rnd()-.5)*26,.3+rnd()*11,rnd()*90,0,0,0,3,1,.75,.88,.55)}
// Büyük konserlerin yanında ışık çubuğu sallayan seyirci (tür 4)
{let r=11;const rnd=()=>(r=r*16807%2147483647)/2147483647;duraklar.forEach((d,i)=>{if(d.seyirci)for(let k=0;k<360;k++){const y=rnd(),x=8+y*13;ekle((k%2?1:-1)*(x+rnd()*2),.5+y*7+rnd()*.5,i*ARA-8+rnd()*50,.2,.018,Math.PI/2,4,...RENK[k%6],.95)}})}
// Üye rengi değişince boyanacak çubuklar: bantlar ve rengi belli olmayan durakların kemerleri
const boyali=[];for(let i=0;i<D.length;i+=11)if(D[i+7]===PEMBE[0]&&D[i+8]===PEMBE[1]&&D[i+9]===PEMBE[2])boyali.push(i+7);
const SABIT=D.length/11,HAREKET=100,veri=new Float32Array((SABIT+HAREKET)*11);veri.set(D);
const kose=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,kose);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const vao=gl.createVertexArray();gl.bindVertexArray(vao);
const yk=(p,ad,n,adim,bas,bol)=>{const l=gl.getAttribLocation(p,ad);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,adim,bas);if(bol)gl.vertexAttribDivisor(l,1)};
yk(cubuk,'q',2,0,0);
const tampon=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,tampon);gl.bufferData(gl.ARRAY_BUFFER,veri,gl.DYNAMIC_DRAW);
yk(cubuk,'m',3,44,0,1);yk(cubuk,'s',4,44,12,1);yk(cubuk,'c',4,44,28,1);
const vaoY=gl.createVertexArray();gl.bindVertexArray(vaoY);gl.bindBuffer(gl.ARRAY_BUFFER,kose);yk(yazi,'q',2,0,0);
const U=(p,l)=>Object.fromEntries(l.map(a=>[a,gl.getUniformLocation(p,a)]));
const uc=U(cubuk,['kam','kiv','odak','hiz','yakin','zaman']),uy=U(yazi,['kam','kiv','odak','m','boy','ay','guc']);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);const gok=TEMA.gokyuzu(gl);

// Duraktaki dev neon yazılar
// Parlamalı yazı çizmek yavaş: sayfa açılırken hepsi birden değil, boş zamanda teker teker, bulunulan duraktan başlayarak hazırlanır
const doku=duraklar.map(()=>{const d=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,d);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return d});
let eskiler=new Set,yaziHazir=false,sirada=false;
const siradaki=()=>{sirada=false;if(kayip||!yaziHazir||!eskiler.size)return;const i=[...eskiler].sort((a,b)=>Math.abs(a-s)-Math.abs(b-s))[0];eskiler.delete(i);yaziCiz(i);iste()};
const iste=()=>{if(!sirada&&yaziHazir&&eskiler.size){sirada=true;AKICI.bosta(siradaki)}};
dokuCiz=()=>{eskiler=new Set(duraklar.keys());iste()};
const yaziCiz=i=>{const c=document.createElement('canvas'),x=c.getContext('2d'),o=AKICI.hafif?.5:1,d=duraklar[i];c.width=1024*o;c.height=320*o;x.scale(o,o);
  const s=t(d.dev),r='rgb('+(d.renk==='alti'?ALTI:renkAt(i,0)).map(v=>v*255|0)+')';let b=210;
  x.shadowBlur=0;x.fillStyle='#000';x.fillRect(0,0,1024,320);x.textAlign='center';x.textBaseline='middle';
  do x.font=`800 ${b}px Unbounded,sans-serif`;while(x.measureText(s).width>900&&(b-=6)>40);
  x.lineJoin='round';x.shadowColor=r;x.strokeStyle=r;x.lineWidth=18;x.shadowBlur=46*o;x.strokeText(s,512,165);x.shadowBlur=18*o;x.strokeText(s,512,165);
  x.shadowBlur=0;x.lineWidth=6;x.strokeStyle='#fff';x.strokeText(s,512,165);
  // İçi koyu doldurulur: harflerin üst üste binen iç çizgileri görünmez, neon tüp gibi yalnız dış hat kalır
  x.fillStyle='rgb('+(d.renk==='alti'?ALTI:renkAt(i,0)).map(v=>v*46|0)+')';x.fillText(s,512,165);
  gl.bindTexture(gl.TEXTURE_2D,doku[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
dokuCiz();Promise.race([document.fonts?.load('800 40px Unbounded','İĞŞ1'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{yaziHazir=true;iste()});

// Öndeki ışıklar: kampta 15 aday, finalden sonra altı renk
let h=new Float32Array(HAREKET*11),hn=0;
const hk=(...a)=>{if(hn<HAREKET)h.set(a,11*hn++)};
const kartlar=(z,s,zaman)=>{
 hn=0;const kamp=Math.max(0,1-Math.abs(s-2)*1.4),alti=Math.min(1,Math.max(0,(s-2.45)*2.2));
 if(kamp>.02)for(let i=0;i<15;i++){const x=(i%5-2)*1.7,b=z+9+Math.floor(i/5)*3.4;for(const y of[-.26,.26])hk(x+y,.03,b+2.5,.015,.4,0,2,1,.86,.93,.55*kamp);hk(x,.03,b+2.1,.26,.015,0,2,1,.86,.93,.55*kamp);hk(x,.03,b+2.9,.26,.015,0,2,1,.86,.93,.55*kamp)}
 if(alti>.02)for(let i=0;i<6;i++){
  const sal=Math.sin(zaman*.7+i*2.1),x=(i-2.5)*1.5+sal*.35,b=z+8.6+(i%2)*2.6+Math.sin(zaman*.5+i)*.8,c=RENK[i],g=alti;
  hk(x-.42,.04,b,.02,.75,0,2,...c,g);hk(x+.42,.04,b,.02,.75,0,2,...c,g);hk(x,.04,b-.75,.42,.02,0,2,...c,g);hk(x,.04,b+.75,.34,.02,0,2,...c,g);
  hk(x-.28,.36,b-.72,.09,.03,0,0,1,.1,.16,g*1.3);hk(x+.28,.36,b-.72,.09,.03,0,0,1,.1,.16,g*1.3)}
};

let en=1,boy=1;
const olc=()=>{en=sahne.clientWidth;boy=sahne.clientHeight;tuval.width=Math.max(1,Math.round(en*kalite.k));tuval.height=Math.max(1,Math.round(boy*kalite.k))},kalite=AKICI.kalite(1.6,.6,olc);
new ResizeObserver(olc).observe(sahne);
let s=0,once=0,hiz=0,son=0,kare=0,gorunur=false,kayip=false,kmSon=-1;
const hedef=()=>{const r=kok.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))*(N-1)};
const goster=i=>{if(i===akt)return;akt=i;[...liste.children].forEach((e,j)=>{e.className=j===i?'on':j<i?'gecti':'';e.querySelector('a')?.setAttribute('tabindex',j===i?0:-1)});[...nokta.children].forEach((e,j)=>j===i?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current'));tarih.textContent=t(duraklar[i].tarih)};
const ciz=an=>{
 kare=0;if(!gorunur||kayip)return;
 if(AKICI.gecis){son=0;kare=requestAnimationFrame(ciz);return}
 if(son)kalite.kare(an-son);const dt=son?Math.min(60,an-son):16;son=an;
 const f=hedef();s+=(f-s)*(1-Math.exp(-dt/150));if(Math.abs(f-s)<.0004)s=f;
 hiz+=(Math.min(1,Math.abs(s-once)/dt*420)-hiz)*(1-Math.exp(-dt/180));once=s;
 // Duraklarda yavaşlar, aralarda hızlanır
 const i0=Math.floor(s),u=s-i0,yum=u<.5?4*u*u*u:1-(-2*u+2)**3/2,z=(i0+u*.35+yum*.65)*ARA,zaman=an/1000;
 goster(Math.min(N-1,Math.round(s)));
 const km=Math.round(hiz*180);if(km!==kmSon){kmSon=km;kmYazi.textContent=km;ibre.style.transform=`rotate(${-120+hiz*240}deg)`}
 const oran=en/boy,fy=1.5,kx=Math.sin(z*.021)*1.1,bukum=Math.cos(z*.021)*.0016,yer=oran<1?.2:.12;
 gl.viewport(0,0,tuval.width,tuval.height);gl.clearColor(.022,.014,.026,1);gl.clear(gl.COLOR_BUFFER_BIT);gok(yer,oran);
 const ortak=v=>{gl.uniform4f(v.kam,kx,1.9+Math.sin(zaman*.8)*.04,z,0);gl.uniform4f(v.kiv,bukum*(1-Math.max(0,1-Math.abs(s-Math.round(s))*4)),0,-Math.cos(z*.021)*.03,yer);gl.uniform2f(v.odak,fy/oran,fy)};
 kartlar(z,s,zaman);
 gl.useProgram(cubuk);gl.bindVertexArray(vao);ortak(uc);gl.uniform1f(uc.hiz,hiz);gl.uniform1f(uc.yakin,5);gl.uniform1f(uc.zaman,zaman%600);
 gl.bindBuffer(gl.ARRAY_BUFFER,tampon);if(hn)gl.bufferSubData(gl.ARRAY_BUFFER,SABIT*44,h,0,hn*11);
 gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,SABIT+hn);
 gl.useProgram(yazi);gl.bindVertexArray(vaoY);ortak(uy);const w=Math.min(7.6,UZAK*oran/fy*.94);
 for(let i=Math.max(0,i0-1);i<=Math.min(N-1,i0+2);i++){gl.bindTexture(gl.TEXTURE_2D,doku[i]);const titre=Math.sin(zaman*31+i*9)>.985?.6:1;
  for(const a of[1,0]){gl.uniform1f(uy.ay,a);gl.uniform1f(uy.guc,titre);gl.uniform3f(uy.m,kx*(i===Math.round(s)?1:.6),oran<1?3.9:4.3,i*ARA+UZAK);gl.uniform2f(uy.boy,w,w*.3125);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
 kare=requestAnimationFrame(ciz);
};
const uyan=()=>{if(!kare&&gorunur&&!document.hidden&&!kayip){son=0;kare=requestAnimationFrame(ciz)}};
new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;uyan()}).observe(sahne);
document.addEventListener('visibilitychange',uyan);
tuval.addEventListener('webglcontextlost',e=>{e.preventDefault();kayip=true;kok.classList.add('duz')});
const git=i=>{const r=kok.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*Math.min(N-1,Math.max(0,i))/(N-1),behavior:'smooth'})};
kok.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-yon]');if(b)git(b.dataset.d?+b.dataset.d:akt+ +b.dataset.yon)});
olc();goster(0);
return{yaz:()=>{const a=akt;yaz();goster(Math.max(0,a))},
 renk:r=>{const c=r==='#ff4f9e'?[1,.18,.52]:[1,3,5].map(i=>parseInt(r.slice(i,i+2),16)/255);c.forEach((v,i)=>{PEMBE[i]=v;ALTI[i]=r==='#ff4f9e'?[1,.31,.62][i]:v});boyali.forEach(i=>veri.set(PEMBE,i));
  gl.bindBuffer(gl.ARRAY_BUFFER,tampon);gl.bufferSubData(gl.ARRAY_BUFFER,0,veri,0,D.length);dokuCiz()}};
};
