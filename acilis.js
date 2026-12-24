// Açılış sahnesi: altı kart, altı üye. Her şey tarayıcıda çizilir, ses de tarayıcıda üretilir; hazır görüntü ya da kayıt kullanılmaz.
// Tarayıcılar dokunmadan ses çalmaya izin vermediği için sahne bir düğmeyle başlar.
{
const YAZI={
 tr:['Motoru çalıştır','Sessiz izle','Siteye geç','Geç','Sesi kapat','Sesi aç','Açılış sahnesi'],
 en:['Start the engine','Watch without sound','Go to the site','Skip','Mute','Unmute','Opening scene'],
 de:['Motor starten','Ohne Ton ansehen','Zur Seite','Überspringen','Ton aus','Ton an','Startszene'],
 fr:['Démarrer le moteur','Regarder sans le son','Aller au site','Passer','Couper le son','Activer le son','Scène d’ouverture']};
// Grid sırası: numara, ad, renk, yazı rengi, saç, pistteki yeri (sağ sol), başlangıç uzaklığı, geçilme anı
const EKIP=[
 [1,'Sueda','#93d321','#1d2b00','#3a1c14',-2.1,20.5,8.1],
 [2,'Hilal','#7a43cc','#fff','#23100f',2.1,18.5,7.3],
 [3,'Lidya','#f093e8','#43061f','#5b2a17',-2.1,15,6.4],
 [4,'Mina','#d81e2a','#fff','#1d0d10',2.1,13,5.6],
 [5,'Zeynep','#2678cc','#fff','#4a2415',-2.1,9.5,4.7],
 [6,'Esin','#f3d021','#43061f','#6b3518',2.1,7.5,3.9]];
const ISIK=[.7,1.2,1.7,2.2,2.7],BASLA=3.4,BITIS=11,SON=12.3,HIZ=54,KALKIS=1.3;
const W='#43061f',H='#d6006c',P='#ffc9dd',S='#ffe6ef',B='#fff0a3',FONT='Unbounded,Figtree,sans-serif';
const yol=t=>{const x=Math.max(0,t-BASLA);return HIZ*(x-KALKIS*(1-Math.exp(-x/KALKIS)))};
const hiz=t=>t<BASLA?0:1-Math.exp(-(t-BASLA)/KALKIS);
const yumusak=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const START=26,FINIS=yol(BITIS)+5;
// Pist: başta düz, sonra sağ, sol, sağ viraj ve hafif tepeler; bitişe doğru yine düz
const viraj=z=>yumusak((z-45)/50)*yumusak((FINIS+10-z)/70)*Math.sin((z-45)/43)*.0105;
const tepe=z=>yumusak((z-45)/60)*(Math.sin((z-45)/27)*1.1+Math.sin((z-45)/61)*1.7);
// Kartın kameraya göre yeri: ışıklar sönünce hepsi fırlar, kamera onları tek tek yakalar
const kartYeri=(k,t)=>{
 const g=k[7],x=Math.max(0,t-BASLA),ara=k[6]+26*(1-Math.exp(-x/.9));
 const kapan=yumusak((t-(g-2.4))/2.4);
 return t<g?ara*(1-kapan)+4.4*kapan:4.4-(t-g)*7-(t-g)*(t-g)*26;
};

const ciz=(c,G,Y,t,an)=>{
 const f=G<Y?Math.max(Y*.6,G*.9):Math.max(Y*.92,G*.62),ufuk=Y*(G<Y?.4:.44),kz=yol(t)-0,v=hiz(t),KY=1.75+.5*(1-v);
 const sars=v*Math.sin(an*61)*Y*.0016+(t<BASLA?Math.sin(an*70)*Y*.0006:0),yat=-viraj(kz+18)*7*v;
 c.save();c.translate(G/2,Y/2+sars);c.rotate(yat);c.scale(1.07,1.07);c.translate(-G/2,-Y/2);
 // Gökyüzü ve güneş
 const kay=-viraj(kz+30)*G*14;
 let g=c.createLinearGradient(0,-Y*.05,0,ufuk+Y*.06);g.addColorStop(0,'#a30057');g.addColorStop(.45,'#ff5c9f');g.addColorStop(.8,'#ffb08f');g.addColorStop(1,B);
 c.fillStyle=g;c.fillRect(-G*.1,-Y*.1,G*1.2,Y*1.2);
 const gr=Math.min(G,Y)*.21;c.fillStyle='#fff7cf';c.beginPath();c.arc(G*.5+kay*.35,ufuk-gr*.15,gr,0,7);c.fill();
 // Uzaktaki tepeler
 for(const[y,h,r,k]of[[.075,.05,'#ff8dbb',.5],[.03,.035,'#e2468c',.9]]){c.fillStyle=r;c.beginPath();c.moveTo(-G*.1,ufuk+Y*.08);for(let x=-.1;x<=1.11;x+=.02)c.lineTo(x*G,ufuk-Math.min(Y,G*.9)*(y+h*Math.sin(x*9+k*7-kay*k/G*6)*Math.cos(x*4.3+k)));c.lineTo(G*1.1,ufuk+Y*.08);c.fill()}
 c.fillStyle=P;c.fillRect(-G*.1,ufuk,G*1.2,Y);
 // Pist dilimleri: önce izdüşüm, sonra uzaktan yakına boyama
 const D=2.5,N=76,i0=Math.floor(kz/D),y0=tepe(kz)+KY,n=[];let x=0,dx=0;
 for(let i=0;i<=N;i++){
  const z=Math.max((i0+i)*D-kz,.75);if(i){dx+=viraj((i0+i)*D)*D;x+=dx*D}
  const s=f/z;n.push({z,X:G/2+x*s,Y:ufuk+(y0-tepe(kz+z))*s,s,x});
 }
 const yer=z=>{const u=Math.min(N-1.001,Math.max(0,(kz+z)/D-i0)),i=Math.floor(u),k=u-i,s=f/z;return{X:G/2+(n[i].x*(1-k)+n[i+1].x*k)*s,Y:ufuk+(y0-tepe(kz+z))*s,s}};
 const dilim=(a,b,l,r,renk)=>{c.fillStyle=renk;c.beginPath();c.moveTo(a.X+l*a.s,a.Y+.6);c.lineTo(a.X+r*a.s,a.Y+.6);c.lineTo(b.X+r*b.s,b.Y-1);c.lineTo(b.X+l*b.s,b.Y-1);c.fill()};
 // Sahnedeki nesneler dilimlerle birlikte sıralanır ki tepeler arkadakileri örtsün
 const nesne=[];
 for(let j=Math.max(0,Math.floor(kz/9));j<Math.floor((kz+180)/9);j++){const z=j*9+4-kz;if(z>1.2)nesne.push({z,c:()=>kenar(j,yer(z))})}
 for(const[a,b]of[[START,0],[FINIS,1]]){const z=a-kz;if(z>.9&&z<185)nesne.push({z,c:()=>tak(yer(z),b)})}
 const etiket=[];
 EKIP.forEach((k,i)=>{const z=kartYeri(k,t);if(z<1.1||z>180)return;nesne.push({z,c:()=>{
  const p=yer(z),dar=Math.min(1,(G*2.2/f-1.15)/2.1),x=k[5]*(1+.12*v*Math.sin(an*1.7+i*2))*(1-(1-dar)*yumusak((15-z)/9)*Math.min(1,v*1.4)),yon=viraj(kz+z)*26*v+.05*v*Math.cos(an*1.7+i*2);
  kart(p.X+x*p.s,p.Y,p.s,k,yon,v,i);
  if(t>BASLA+.3){const o=yumusak((11-z)/3)*yumusak((z-2)/1.2);if(o>0)etiket.push([p.X+x*p.s,p.Y-1.75*p.s,p.s,k,o])}
 }})});
 nesne.sort((a,b)=>b.z-a.z);let q=0;
 for(let i=N-1;i>=0;i--){
  const a=n[i],b=n[i+1];
  while(q<nesne.length&&nesne[q].z>b.z)nesne[q++].c();
  if(b.z<=.76)continue;
  const m=i0+i;
  if(b.Y<a.Y+1){
   c.fillStyle=Math.floor(m/4)%2?P:'#ffb7d2';c.fillRect(-G*.1,b.Y,G*1.2,a.Y-b.Y+1);
   dilim(a,b,-6.1,-5.1,m%2?H:'#fff');dilim(a,b,5.1,6.1,m%2?H:'#fff');dilim(a,b,-5.2,5.2,Math.floor(m/2)%2?'#4b0a26':'#53102d');
   dilim(a,b,-5,-4.8,'#ff8dbb');dilim(a,b,4.8,5,'#ff8dbb');
   if(m%4<2)dilim(a,b,-.09,.09,S);
   // Damalı başlangıç ve bitiş çizgisi
   for(const L of[START,FINIS])if(m===Math.floor(L/D))for(let k=0;k<13;k++){dilim(a,b,-5.2+k*.8,-4.4+k*.8,k%2?'#fff':W)}
   // Gridde her kartın yeri
   if(m*D<START)EKIP.forEach(k=>{if(m===Math.floor((k[6]+1.6)/D))dilim(a,b,k[5]-1.1,k[5]+1.1,'#ff8dbb')});
  }
 }
 while(q<nesne.length)nesne[q++].c();
 // Hız çizgileri
 if(v>.55){c.strokeStyle='#fff';c.lineCap='round';for(let i=0;i<26;i++){const a=i*2.399,r=((i*.37+an*2.3)%1),R=Math.hypot(G,Y)*.5,r0=R*(.62+r*.55);c.globalAlpha=(v-.55)*.75*r;c.lineWidth=1+r*2.5;c.beginPath();c.moveTo(G/2+Math.cos(a)*r0,ufuk+Math.sin(a)*r0);c.lineTo(G/2+Math.cos(a)*r0*(1.06+.1*v),ufuk+Math.sin(a)*r0*(1.06+.1*v));c.stroke()}c.globalAlpha=1}
 c.restore();
 for(const[x,y,s,k,o]of etiket){
  const b=Math.min(Math.max(s*.22,15),Math.min(G*.06,40)),yz=`${k[0]} ${k[1]}`;c.font=`800 ${b}px ${FONT}`;const w=c.measureText(yz).width+b*1.2,X=Math.min(G-w/2-8,Math.max(w/2+8,x)),Yy=Math.max(b*2.6,y);
  c.globalAlpha=o;c.fillStyle=k[2];c.beginPath();c.roundRect(X-w/2,Yy-b*1.6,w,b*1.7,b*.85);c.fill();c.fillStyle=k[3];c.textAlign='center';c.textBaseline='middle';c.fillText(yz,X,Yy-b*.72);c.globalAlpha=1;
 }
 // Damalı bayrak ekranı süpürür, arkasından site görünür
 if(t>BITIS){
  const u=(t-BITIS)/(SON-BITIS),K=Math.max(G,Y)/9,bas=G*1.15*(1-yumusak(u/.5))-G*.08,sonu=G*1.3*(1-yumusak((u-.5)/.5))-G*.1;
  const dalga=y=>Math.sin(y/K*.9+an*9)*K*.28;
  if(u>.5){c.globalCompositeOperation='destination-out';c.beginPath();c.moveTo(G*1.2,-9);for(let y=-9;y<=Y+K;y+=K/4)c.lineTo(sonu+dalga(y),y);c.lineTo(G*1.2,Y+K);c.fill();c.globalCompositeOperation='source-over'}
  for(let i=-1;i*K<G*1.2;i++)for(let j=0;j*K<Y;j++){const X=i*K+bas;if(X>sonu+K)continue;
   const kes=x=>Math.min(x,u>.5?sonu:1e9),y1=j*K,y2=y1+K+.7;c.fillStyle=(i+j)%2?W:'#fff';c.beginPath();c.moveTo(kes(X)+dalga(y1),y1);c.lineTo(kes(X+K+.7)+dalga(y1),y1);c.lineTo(kes(X+K+.7)+dalga(y2),y2);c.lineTo(kes(X)+dalga(y2),y2);c.fill()}
 }

 // Pist kenarı: dev mikrofonlar, lastik duvarları, tribünler ve bayraklar
 function kenar(j,p){
  const s=p.s;if(s*2<1)return;
  const lastik=x=>{for(let i=0;i<4;i++){const X=p.X+(x+i*.82)*s;for(let k=0;k<2;k++){c.fillStyle=(i+k)%2?'#fff':H;c.beginPath();c.roundRect(X-.4*s,p.Y-(.46+k*.44)*s,.8*s,.42*s,.13*s);c.fill()}}};
  if(j%3===0){for(const y of[-1,1])mikrofon(p.X+y*9.2*s,p.Y,s*1.5)}
  else if(j%3===1){const y=j%2?-1:1;lastik(y>0?7.2:-9.7);tribun(p.X-y*15.5*s,p.Y,s,j)}
  else{const y=j%2?1:-1;lastik(y>0?7.2:-9.7);for(let i=0;i<3;i++)bayrak(p.X-y*(7.4+i*1.5)*s,p.Y,s,EKIP[(j+i)%6][2],i)}
 }
 function mikrofon(X,Y,s){
  c.fillStyle=W;c.beginPath();c.ellipse(X,Y,.75*s,.13*s,0,0,7);c.fill();c.fillRect(X-.07*s,Y-2.6*s,.14*s,2.6*s);
  const g=c.createLinearGradient(X-.3*s,0,X+.3*s,0);g.addColorStop(0,'#fff');g.addColorStop(.5,P);g.addColorStop(1,'#b30a5e');
  c.fillStyle=g;c.beginPath();c.moveTo(X-.28*s,Y-3.9*s);c.lineTo(X+.28*s,Y-3.9*s);c.lineTo(X+.15*s,Y-2.4*s);c.lineTo(X-.15*s,Y-2.4*s);c.fill();
  c.fillStyle=W;c.beginPath();c.roundRect(X-.4*s,Y-4.1*s,.8*s,.26*s,.1*s);c.fill();
  c.fillStyle=H;c.beginPath();c.arc(X,Y-4.55*s,.6*s,0,7);c.fill();c.fillStyle='#ff8dbb';c.beginPath();c.arc(X-.17*s,Y-4.74*s,.26*s,0,7);c.fill();
 }
 function bayrak(X,Y,s,r,i){const d=Math.sin(an*7+i)*.12*s;c.fillStyle=W;c.fillRect(X-.04*s,Y-3.2*s,.08*s,3.2*s);c.fillStyle=r;c.beginPath();c.moveTo(X,Y-3.2*s);c.quadraticCurveTo(X+.5*s,Y-3.35*s+d,X+1.1*s,Y-3.1*s-d);c.lineTo(X+1.1*s,Y-2.35*s-d);c.quadraticCurveTo(X+.5*s,Y-2.6*s+d,X,Y-2.45*s);c.fill()}
 function tribun(X,Y,s,j){
  c.fillStyle=W;c.fillRect(X-4.6*s,Y-5.2*s,.18*s,5.2*s);c.fillRect(X+4.4*s,Y-5.2*s,.18*s,5.2*s);
  for(let k=2;k>=0;k--){c.fillStyle=['#ff8dbb','#e2468c','#b30a5e'][k];c.fillRect(X-4.6*s,Y-(1.1+k*1.1)*s,9.2*s,1.15*s+k*.2*s);
   if(s>4)for(let i=0;i<11;i++){const h=Math.abs(Math.sin(an*6+i*1.7+k*2+j))*.22;c.fillStyle=[W,'#fff',B,'#6b3518','#8a4fd0'][(i*3+k*2+j)%5];c.beginPath();c.arc(X+(-4.1+i*.82)*s,Y-(1.35+k*1.1+h)*s,.27*s,0,7);c.fill()}}
  c.fillStyle='#fff';c.beginPath();c.moveTo(X-5*s,Y-5.1*s);c.lineTo(X+5*s,Y-5.1*s);c.lineTo(X+4.6*s,Y-5.75*s);c.lineTo(X-4.6*s,Y-5.75*s);c.fill();
 }
 // Başlangıç ve bitiş takı
 function tak(p,bitis){
  const s=p.s,alt=p.Y-5.3*s,b=2.1*s;
  c.fillStyle=W;for(const y of[-1,1]){c.fillRect(p.X+y*6.7*s-.28*s,p.Y-7.2*s,.56*s,7.2*s)}
  c.beginPath();c.roundRect(p.X-7.4*s,alt-b,14.8*s,b,.35*s);c.fill();
  if(bitis){const k=.42*s;for(let i=0;i<34;i++)for(let j=0;j<5;j++)if(Math.abs(i-16.5)>10.2){c.fillStyle=(i+j)%2?'#fff':W;c.fillRect(p.X+(i-17)*k,alt-b+j*k,k+.5,k+.5)}}
  c.fillStyle='#fff';c.font=`800 ${1.42*s}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('manifest',p.X,alt-b*.54);
  if(!bitis){
   c.fillStyle=W;c.beginPath();c.roundRect(p.X-3.3*s,alt+.12*s,6.6*s,1.2*s,.5*s);c.fill();
   ISIK.forEach((l,i)=>{const y=t>=l&&t<BASLA,o=t>=BASLA,X=p.X+(i-2)*1.22*s,Yy=alt+.72*s;
    if((y||o)&&s>4){const g=c.createRadialGradient(X,Yy,0,X,Yy,1.5*s);g.addColorStop(0,o?'#b9ffcfaa':'#ff2a4faa');g.addColorStop(1,o?'#b9ffcf00':'#ff2a4f00');c.fillStyle=g;c.fillRect(X-1.5*s,Yy-1.5*s,3*s,3*s)}
    c.fillStyle=o?'#5fe08c':y?'#ff2a4f':'#7a1a43';c.beginPath();c.arc(X,Yy,.42*s,0,7);c.fill()});
  }
 }
 // Arkadan görünen kart ve sürücüsü
 function kart(X,Y,s,k,yon,v,i){
  if(s<5){c.fillStyle=k[2];c.beginPath();c.arc(X,Y-.8*s,.5*s,0,7);c.fill();return}
  c.save();c.translate(X,Y);c.scale(s,s);
  c.fillStyle='#43061f66';c.beginPath();c.ellipse(0,0,1.05,.13,0,0,7);c.fill();
  // Egzoz ve kalkış dumanı
  const du=t<BASLA?.5:Math.max(0,1.3-(t-BASLA)*.8);
  for(let j=0;j<7&&du>0;j++){const u=(an*(t<BASLA?.7:1.6)+j/7+i*.13)%1;c.globalAlpha=du*.34*(1-u);c.fillStyle='#fff';c.beginPath();c.arc((j%2?.68:-.68)+Math.sin(j*3+an)*.2*u,-.15-u*.5,.12+u*.55*(t<BASLA?.7:1.3),0,7);c.fill()}
  c.globalAlpha=1;
  const tit=Math.sin(an*88+i)*.008;c.translate(0,tit);
  // Ön tekerlekler, gövde, arka tekerlekler
  c.fillStyle='#24030f';for(const y of[-1,1]){c.beginPath();c.roundRect(y*.62-.11+yon*.5,-.42,.22,.36,.08);c.fill()}
  c.rotate(yon*.35);
  c.fillStyle=k[2];c.beginPath();c.moveTo(-.86,-.2);c.quadraticCurveTo(-.9,-.62,-.5,-.62);c.lineTo(.5,-.62);c.quadraticCurveTo(.9,-.62,.86,-.2);c.fill();
  c.fillStyle='#fff';c.fillRect(-.74,-.4,1.48,.07);
  for(const y of[-1,1]){c.fillStyle='#24030f';c.beginPath();c.roundRect(y*.8-.2,-.54,.4,.54,.12);c.fill();c.fillStyle='#5d2440';for(let j=0;j<3;j++){const u=(j/3+an*v*7)%1;c.fillRect(y*.8-.17,-.5+u*.44,.34,.035)}c.fillStyle='#ffc9dd';c.fillRect(y*.8-.03,-.31,.06,.09)}
  // Koltuk, sürücü ve kask
  c.save();c.translate(yon*.7,0);c.rotate(yon*.55);
  c.fillStyle='#fff';c.beginPath();c.moveTo(-.44,-.5);c.bezierCurveTo(-.62,-1.02,-.36,-1.13,0,-1.13);c.bezierCurveTo(.36,-1.13,.62,-1.02,.44,-.5);c.fill();
  c.fillStyle=k[2];for(const y of[-1,1]){c.beginPath();c.moveTo(y*.3,-1.1);c.bezierCurveTo(y*.62,-1.08,y*.66,-.8,y*.72,-.62);c.lineTo(y*.5,-.55);c.lineTo(y*.42,-.86);c.fill()}
  c.fillStyle=W;c.beginPath();c.moveTo(-.34,-.24);c.bezierCurveTo(-.42,-.86,-.3,-.9,0,-.9);c.bezierCurveTo(.3,-.9,.42,-.86,.34,-.24);c.fill();
  c.fillStyle='#fff';c.beginPath();c.roundRect(-.2,-.8,.4,.4,.09);c.fill();c.fillStyle=W;c.font=`800 .32px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.save();c.translate(0,-.59);c.scale(.01,.01);c.font=`800 32px ${FONT}`;c.fillText(k[0],0,0);c.restore();
  const sa=Math.sin(an*11+i*2)*.1*(.3+v);
  c.strokeStyle=k[4];c.lineCap='round';for(let j=-1;j<=1;j++){c.lineWidth=.13;c.beginPath();c.moveTo(j*.1,-1.2);c.bezierCurveTo(j*.13+sa*.5,-1.02,j*.16+sa,-.98,j*.2+sa*1.6-yon,-.84+Math.abs(j)*.03);c.stroke()}
  c.fillStyle=k[2];c.beginPath();c.arc(0,-1.39,.31,0,7);c.fill();
  c.save();c.clip();c.fillStyle='#fff';c.fillRect(-.055,-1.8,.11,.8);c.fillStyle=W;c.fillRect(-.4,-1.22,.8,.05);c.fillStyle='#ffffff66';c.beginPath();c.ellipse(-.14,-1.55,.1,.06,-.6,0,7);c.fill();c.restore();
  c.restore();
  // Arka tampon ve motor
  c.fillStyle='#24030f';c.beginPath();c.roundRect(-.62,-.26,1.24,.13,.06);c.fill();c.fillStyle='#ff8dbb';c.beginPath();c.arc(.42,-.36,.08,0,7);c.fill();
  c.restore();
 }
};

// Ses: motor, ışık sinyalleri, lastik sesi, seyirci ve yanından geçilen kartlar. Bütün zamanlar sahneyle aynı saate bağlı.
const devir=t=>{
 if(t<BASLA){const m=.17+.012*Math.sin(t*31);let r=0;for(const[a,g]of[[.15,.5],[1.05,.42],[1.75,.5],[2.35,.75]]){const x=(t-a)/.42;if(x>0&&x<1)r=Math.max(r,g*Math.sin(Math.PI*Math.pow(x,.6)))}return m+r*.6+(t>2.9?.3*yumusak((t-2.9)/.4):0)}
 const x=t-BASLA,v=[0,1.15,2.5,4.1,6.1,99],i=v.findIndex((a,n)=>x<v[n+1]),u=(x-v[i])/(Math.min(v[i+1],9)-v[i]),alt=[.45,.55,.62,.68,.74][i];
 return alt+(1-alt)*(1-Math.pow(1-u,1.8))*[1,.97,.95,.93,.92][i];
};
// Vites değişirken motor bir an susar
const vites=t=>1-.75*[1.15,2.5,4.1,6.1].reduce((a,g)=>Math.max(a,Math.exp(-Math.pow((t-BASLA-g+.03)/.05,2))),0);
const sesKur=(A,t0,hedef)=>{
 const ana=A.createGain(),sik=A.createDynamicsCompressor();ana.gain.value=.68;sik.threshold.value=-16;sik.ratio.value=5;ana.connect(sik).connect(hedef);
 const gu=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=gu.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const gurultu=(tip,fr,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=gu;s.loop=true;b.type=tip;b.frequency.value=fr;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g);s.start(t0);s.stop(t0+SON+.3);return{s,b,g}};
 const egri=(p,f,a=0,b=SON)=>{const n=Math.ceil((b-a)*60),v=new Float32Array(n+1);for(let i=0;i<=n;i++)v[i]=f(a+(b-a)*i/n);p.setValueCurveAtTime(v,t0+a+.001,b-a)};
 const zarf=(p,...n)=>{p.setValueAtTime(0,t0);n.forEach(([a,g])=>p.linearRampToValueAtTime(g,t0+a))};
 // Bizim motor: üç dalga, boğuk egzoz için bozucu ve devirle açılan süzgeç
 const boz=A.createWaveShaper(),e=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;e[i]=Math.tanh(x*3.2+.25*x*x)}boz.curve=e;
 const suz=A.createBiquadFilter(),mg=A.createGain();suz.type='lowpass';suz.Q.value=1.6;egri(suz.frequency,t=>380+3600*Math.pow(devir(t),1.7));
 egri(mg.gain,t=>yumusak(t/.25)*(.13+.2*devir(t))*vites(t)*(1-yumusak((t-(SON-1))/1)));
 for(const[tip,k,g]of[['sawtooth',1,.42],['square',.5,.3],['sawtooth',2.01,.16]]){const o=A.createOscillator(),x=A.createGain();o.type=tip;x.gain.value=g;egri(o.frequency,t=>(38+178*devir(t))*k*(1+.012*Math.sin(t*47)));o.connect(x).connect(boz);o.start(t0);o.stop(t0+SON+.3)}
 const par=A.createBiquadFilter();par.type='highshelf';par.frequency.value=1300;par.gain.value=7;boz.connect(suz).connect(par).connect(mg).connect(ana);
 const eg=gurultu('bandpass',240,.8);egri(eg.g.gain,t=>yumusak(t/.2)*.22*devir(t)*(1-yumusak((t-(SON-1))/1)));eg.g.connect(ana);
 // Marş
 const ma=gurultu('bandpass',900,3);zarf(ma.g.gain,[.01,.25],[.06,.02],[.1,.25],[.15,.02],[.19,.25],[.28,0]);ma.g.connect(ana);
 // Işıklar
 for(const l of[...ISIK,BASLA]){const o=A.createOscillator(),g=A.createGain(),s=l===BASLA;o.type='triangle';o.frequency.value=s?1046:523;g.gain.setValueAtTime(0,t0+l);g.gain.linearRampToValueAtTime(s?.5:.4,t0+l+.01);g.gain.setValueAtTime(s?.5:.4,t0+l+(s?.42:.13));g.gain.linearRampToValueAtTime(0,t0+l+(s?.6:.18));o.connect(g).connect(ana);o.start(t0+l);o.stop(t0+l+.7)}
 // Patinaj ve viraj lastikleri
 const la=gurultu('bandpass',1150,9);zarf(la.g.gain,[BASLA,0],[BASLA+.06,.8],[BASLA+.7,.45],[BASLA+1.1,0],[6.3,0],[6.6,.3],[7.1,0],[8.6,0],[8.9,.3],[9.5,0]);la.b.frequency.setValueAtTime(1150,t0);la.b.frequency.linearRampToValueAtTime(820,t0+BASLA+1);la.b.frequency.linearRampToValueAtTime(1300,t0+8.9);la.g.connect(ana);
 // Rüzgâr ve seyirci
 const ru=gurultu('highpass',2600,.3);egri(ru.g.gain,t=>.055*hiz(t)*(1-yumusak((t-(SON-.8))/.8)));ru.g.connect(ana);
 const se=gurultu('bandpass',760,.9);egri(se.g.gain,t=>.05*yumusak(t/.6)+.09*Math.exp(-Math.pow((t-BASLA-.2)/.7,2))+.2*Math.exp(-Math.pow((t-BITIS)/.75,2)));se.g.connect(ana);
 // Geçilen her kart: yaklaşırken tiz, geçince pes
 for(const k of EKIP){
  const g=k[7],yon=k[5]>0?.8:-.8,o=A.createOscillator(),o2=A.createOscillator(),f=A.createBiquadFilter(),v=A.createGain(),p=A.createStereoPanner(),w=gurultu('bandpass',1500,.7),tiz=205+k[0]*7,a=t=>1/(1+Math.exp((t-g-.2)*9));
  o.type=o2.type='sawtooth';egri(o.frequency,t=>tiz*(.74+.4*a(t)),g-1,g+1);egri(o2.frequency,t=>tiz*.503*(.74+.4*a(t)),g-1,g+1);
  f.type='lowpass';f.frequency.value=1900;const ses=t=>.62/(1+Math.pow((t-g-.2)*5.5,2))*yumusak((t-g+1)/.3)*yumusak((g+1-t)/.3);
  egri(v.gain,ses,g-1,g+1);egri(p.pan,t=>yon*yumusak((t-g+.8)/.9),g-1,g+1);egri(w.g.gain,t=>ses(t)*.9,g-1,g+1);
  o.connect(f);o2.connect(f);f.connect(v).connect(p);w.g.connect(p);p.connect(ana);for(const x of[o,o2]){x.start(t0+g-1);x.stop(t0+g+1.01)}
 }
 return ana;
};

const oyna=()=>{
 if(document.getElementById('acilis'))return;
 let dil;try{dil=localStorage.getItem('dil')}catch{}
 const L=YAZI[dil]||YAZI[(navigator.language||'').slice(0,2)]||YAZI.tr;
 const d=document.createElement('dialog');d.id='acilis';d.setAttribute('aria-label',L[6]);
 d.innerHTML=`<canvas aria-hidden="true"></canvas><div class="ac-alt"><button class="ac-bas" type="button">${L[0]}</button><div><button class="ac-yan" type="button" data-sessiz>${L[1]}</button><button class="ac-yan" type="button" data-gec>${L[2]}</button></div></div><div class="ac-ust" hidden><button class="ac-yan" type="button" data-ses></button><button class="ac-yan" type="button" data-gec>${L[3]}</button></div>`;
 document.body.append(d);
 const cv=d.querySelector('canvas'),c=cv.getContext('2d'),alt=d.querySelector('.ac-alt'),ust=d.querySelector('.ac-ust'),ses=d.querySelector('[data-ses]');
 let A=null,cik=null,bas=0,kapandi=false,acik=true;
 const boy=()=>{const r=Math.min(devicePixelRatio||1,innerWidth>1000?1.25:1.75);cv.width=innerWidth*r;cv.height=innerHeight*r};
 const kapat=()=>{if(kapandi)return;kapandi=true;removeEventListener('resize',boy);if(cik&&A.state!=='closed'){cik.gain.setTargetAtTime(0,A.currentTime,.08);const x=A;setTimeout(()=>x.close(),500)}d.close();d.remove();document.documentElement.style.overflow=''};
 const sesYaz=()=>{ses.textContent=acik?L[4]:L[5];if(cik)cik.gain.setTargetAtTime(acik?1:0,A.currentTime,.03)};
 const sesBasla=t=>{try{A=new(window.AudioContext||webkitAudioContext)();A.resume();cik=A.createGain();cik.connect(A.destination);sesKur(A,A.currentTime+.05-t,cik)}catch{A=null;cik=null}};
 const basla=s=>{if(bas)return;acik=s;bas=performance.now()+50;if(s)sesBasla(0);ses.hidden=!s;sesYaz();alt.hidden=true;ust.hidden=false;ust.querySelector('[data-gec]').focus()};
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.gec!==undefined)kapat();else if(b===ses){acik=!acik;sesYaz()}else basla(b.dataset.sessiz===undefined)};
 d.oncancel=e=>{e.preventDefault();kapat()};
 // Sekme arkaya atılırsa sahne biter, ses arkada sürmez
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&bas)kapat()});
 const kare=n=>{if(kapandi)return;const t=bas?(n-bas)/1000:-1;if(t>=SON){kapat();return}ust.hidden=!bas||t>BITIS;c.setTransform(1,0,0,1,0,0);if(t>BITIS)d.style.background='none',c.clearRect(0,0,cv.width,cv.height);ciz(c,cv.width,cv.height,Math.max(0,t),n/1000);requestAnimationFrame(kare)};
 boy();addEventListener('resize',boy);document.documentElement.style.overflow='hidden';d.showModal();d.querySelector('.ac-bas').focus();requestAnimationFrame(kare);
};
window.ACILIS={oyna,ciz,sesKur,SON};
// Bağlantı doğrudan açılınca oynar. Sekme başına bir kez; bölüm adresiyle gelenlere ve hareketi azaltanlara gösterilmez.
let gordu=true;try{gordu=sessionStorage.getItem('acilis');sessionStorage.setItem('acilis',1)}catch{}
if(!gordu&&(!location.hash||location.hash==='#ana')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)oyna();
}
