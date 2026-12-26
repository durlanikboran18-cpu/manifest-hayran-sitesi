// Üye sayfasındaki neon dünyalar: her üyenin kendi mekânı ve hikâyesinin dört bölümü için birer neon tabela.
// Mekânın katmanları ve tabelalar tuvale bir kez çizilir; kaydırdıkça yalnız transform ve opacity değişir.
// Hareket azaltılmışsa ya da "Efektler" kapalıysa kamera durur, tabelalar yerinde yanıp söner.
{
const RENK=['#93d321','#9d66ff','#ff8dec','#ff4053','#3f97ff','#f3d021'],IKINCI=['#fff0a3','#ff8dec','#9fe8ff','#ffb347','#6ff0d0','#ff8dbb'];
const D=Math.PI*2;

// Tabelalar 200 x 200'lük alana çizilir. n: üyenin rengi, k: ikinci renk, w: beyaz. Sıra biyografideki bölümlerle aynı.
const daire=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`,oval=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0`;
const kalp='M100 166C44 128 24 98 28 68C32 38 74 28 100 62C126 28 168 38 172 68C176 98 156 128 100 166Z';
const TABELA=[
[// Sueda: koro, dans dersi, akustik gitar, mikrofon
 [['n',[0,1,2,3,4].map(i=>`M12 ${92+i*16}C62 ${62+i*16} 128 ${122+i*16} 188 ${88+i*16}`).join('')],['k',`M66 128V48L132 34V114M66 66L132 52${oval(54,130,13,10)}${oval(120,116,13,10)}`],['w','M162 26V60M162 26C166 38 178 38 176 52'+oval(154,62,9,7)]],
 [['n','M34 44L84 40C88 62 104 82 132 96C158 106 178 110 180 134V142H28C24 108 40 84 34 44Z'],['w','M26 142H182V152Q182 162 170 162H38Q26 162 26 152Z'],['k','M88 66L108 56M98 80L118 68M110 92L128 80M38 74C58 78 64 98 58 118M136 142C136 124 148 112 164 110']],
 [['n','M84 96C62 84 38 100 42 124C26 142 38 178 70 176C96 176 112 160 110 138C124 126 116 100 98 98'],['k',daire(76,132,15)+'M54 154L70 170'],['w','M90 112L156 34M100 122L166 44M150 28L172 50L184 36L164 16ZM62 146L88 118']],
 [['n','M70 48a30 30 0 0 1 60 0v44a30 30 0 0 1 -60 0ZM70 62H130M70 80H130'],['w','M50 84v10a50 50 0 0 0 100 0v-10M100 144V178M68 178H132'],['k','M34 50C22 72 22 96 34 118M16 38C0 68 0 100 16 130M166 50C178 72 178 96 166 118M184 38C200 68 200 100 184 130']]],
[// Hilal: bilgisayar ve K-pop, kulaklık, kayan yıldız, kum saati
 [['n','M42 44H158Q166 44 166 52V130H34V52Q34 44 42 44ZM16 136H184L174 156H26Z'],['k','M100 112C74 96 70 84 76 74C82 64 94 66 100 76C106 66 118 64 124 74C130 84 126 96 100 112Z'],['w','M62 72L48 88L62 104M138 72L152 88L138 104']],
 [['n','M36 118V98a64 64 0 0 1 128 0V118'],['w','M28 112H48Q54 112 54 118V160Q54 166 48 166H36Q22 158 22 138Q22 120 28 112ZM172 112H152Q146 112 146 118V160Q146 166 152 166H164Q178 158 178 138Q178 120 172 112Z'],['k','M76 122V146M88 106V162M100 118V150M112 98V170M124 124V144']],
 [['n','M120 30A74 74 0 1 0 172 134A62 62 0 1 1 120 30Z'],['w','M142 52L149 72L170 73L153 86L159 106L142 94L125 106L131 86L114 73L135 72Z'],['k','M52 32v16M44 40h16M178 24v12M172 30h12']],
 [['n','M48 26H152M48 174H152M60 26C60 70 92 82 92 100C92 118 60 130 60 174M140 26C140 70 108 82 108 100C108 118 140 130 140 174'],['k','M72 56H128C122 72 104 80 100 92C96 80 78 72 72 56ZM74 166C80 146 96 146 100 138C104 146 120 146 126 166Z'],['w','M100 98V130M26 84v18M17 93h18M176 62v14M169 69h14']]],
[// Lidya: buz pateni, tiyatro maskeleri, kalp, kökleri olan çiçek
 [['n','M66 24L116 30C112 60 116 84 134 96C156 108 168 112 168 132H54C50 96 70 66 66 24Z'],['w','M40 164H162Q182 164 182 146M70 132V164M146 132V164'],['k','M84 50L112 46M84 66L112 62M86 82L116 76M92 98L124 88']],
 [['n','M20 44C48 56 80 56 108 44C112 92 104 136 64 146C24 136 16 92 20 44Z'],['w','M36 78Q46 68 56 78M72 78Q82 68 92 78M38 100Q64 132 90 100Q64 112 38 100Z'],['k','M122 62C144 68 164 68 184 60C190 104 184 146 148 158C130 154 118 144 112 130M130 92Q138 100 148 92M160 92Q168 100 176 92M132 132Q152 110 170 130']],
 [['n',kalp],['w','M10 104H64L78 78L96 130L114 66L128 104H190'],['k','M46 74C46 60 56 54 68 56']],
 [['n','M100 92C70 86 62 60 72 34L88 48L100 26L112 48L128 34C138 60 130 86 100 92Z'],['k','M100 92V134M100 122C82 124 70 114 66 100C84 98 96 106 100 122M100 114C116 114 128 106 132 92C116 90 104 98 100 114'],['w','M36 136H164M100 136V184M100 144C84 150 74 160 70 180M100 144C116 150 126 160 130 180M84 152C66 152 52 160 44 174M116 152C134 152 148 160 156 174']]],
[// Mina: salsa ayakkabısı, klip tahtası, espresso, müze
 [['n','M34 46C38 76 50 98 78 112C108 126 132 132 164 138C178 142 182 154 176 162H128C98 158 82 142 60 128C56 144 54 156 54 168H44C44 136 24 90 34 46Z'],['k','M44 84C62 74 78 84 80 112M72 82a5 5 0 1 0 .1 0'],['w','M124 142C128 128 140 124 150 134M112 74V32L152 22V64'+oval(103,75,9,7)+oval(143,65,9,7)+'']],
 [['n','M26 82H174V164Q174 170 168 170H32Q26 170 26 164Z'],['w','M26 78L20 54L164 18L170 42ZM52 46L68 68M88 37L104 59M124 28L140 50'],['k','M84 104L124 126L84 148Z']],
 [['n','M44 90H136V122C136 146 120 160 90 160C60 160 44 146 44 122Z'],['w','M136 100C164 94 168 134 132 134M26 170H156'],['k','M68 74C58 60 78 52 68 34M90 74C80 58 100 48 90 26M112 74C102 60 122 52 112 34']],
 [['n','M100 24L180 68H20ZM18 166H182M28 152H172'],['w','M44 80V142M72 80V142M128 80V142M156 80V142M36 80H80M36 142H80M120 80H164M120 142H164'],['k',daire(100,50,8)+'M90 152V108a10 10 0 0 1 20 0V152']]],
[// Zeynep: voleybol, hoparlörlü teyp, üç yıldız, dünya
 [['n',daire(100,100,76)],['w','M100 100C92 66 104 40 128 30M100 100C134 92 158 102 173 122M100 100C84 128 58 142 32 134'],['k','M80 82C76 58 82 38 98 25M118 84C132 62 146 52 158 50M118 116C138 114 150 124 157 150M104 124C98 146 84 164 68 170M74 108C56 112 38 108 25 92M82 74C62 72 46 62 40 54']],
 [['n','M22 72H178Q186 72 186 80V154Q186 162 178 162H22Q14 162 14 154V80Q14 72 22 72Z'],['k',daire(52,118,28)+daire(148,118,28)+daire(52,118,9)+daire(148,118,9)],['w','M46 72V44Q46 38 52 38H148Q154 38 154 44V72M86 88H114V104H86ZM88 122V146M100 114V146M112 126V146']],
 [['n','M100 22L112 54L146 56L119 77L129 110L100 91L71 110L81 77L54 56L88 54Z'],['k','M42 104L49 121L67 122L53 133L58 151L42 141L26 151L31 133L17 122L35 121ZM158 104L165 121L183 122L169 133L174 151L158 141L142 151L147 133L133 122L151 121Z'],['w','M20 176H180M78 162H122']],
 [['n',daire(100,96,70)],['k',oval(100,96,32,70)+'M30 96H170M40 60H160M40 132H160'],['w','M22 150C62 196 146 194 182 146M182 146L160 150M182 146L184 168']]],
[// Esin: piyano ve halk oyunu ritmi, adım şeması, düello, disko topu
 [['n','M14 92C60 62 132 120 186 84V146C132 182 60 124 14 154Z'],['w','M39 84V146M64 85V144M89 91V150M114 97V157M138 99V160M162 95V156'],['k','M84 62V28L112 22V56M112 56'+oval(75,62,9,7)+oval(103,56,9,7)+'M146 58V26C150 36 160 38 158 50'+oval(138,58,8,6)]],
 [['n',oval(52,60,15,24)+oval(54,100,10,11)+oval(142,102,15,24)+oval(140,142,10,11)],['w','M76 44C108 20 142 34 142 66M142 66L128 54M142 66L154 52'],['k','M118 148C90 176 54 164 52 128M52 128L40 142M52 128L66 140']],
 [['n','M92 18L34 98H70L52 178L104 88H70Z'],['k','M108 18L166 98H130L148 178L96 88H130Z'],['w','M12 40L26 52M8 76H24M188 40L174 52M192 76H176']],
 [['n',daire(100,108,66)],['k',oval(100,108,24,66)+oval(100,108,50,66)+'M34 108H166M43 76H157M43 140H157'],['w','M100 10V42M88 42H112M24 34v20M14 44h20M178 24v16M170 32h16M22 168v14M15 175h14']]]
];

// Neon tüp: dıştan içe incelen çizgiler. shadowBlur telefonda yavaş olduğu için kullanılmaz.
const TUP=[[26,.05],[18,.09],[12,.16],[7.5,.45],[4.6,1]];
const tup=(x,yol,renk,kat=1,guc=1)=>{
 x.lineCap=x.lineJoin='round';x.strokeStyle=renk;
 for(const[w,a]of TUP){x.lineWidth=w*kat;x.globalAlpha=a*guc;x.stroke(yol)}
 x.lineWidth=1.7*kat;x.strokeStyle='#fff';x.globalAlpha=.9*guc;x.stroke(yol);x.globalAlpha=1};
const tabela=(c,cizgi,n,yanan,boy)=>{
 c.width=c.height=boy;const x=c.getContext('2d');x.setTransform(boy/240,0,0,boy/240,boy/12,boy/12);
 for(const[r,d]of cizgi){const p=new Path2D(d);
  if(yanan)tup(x,p,r==='n'?RENK[n]:r==='k'?IKINCI[n]:'#fff6fb');
  else{x.lineCap=x.lineJoin='round';x.strokeStyle='#07050899';x.lineWidth=8;x.stroke(p);x.strokeStyle='#5d5266';x.lineWidth=4.6;x.stroke(p);x.strokeStyle='#938a9c';x.lineWidth=1.2;x.stroke(p)}}
};

// ---- Mekânlar. u: ufkun yüksekliği (0-1). arka: gökyüzü ya da duvar, orta: zemin ve yapılar, canli: CSS ile kıpırdayan parçalar ----
const UFUK=.6;
// Aynı üye her açılışta aynı mekânı görsün diye sayılar sabit bir tohumdan gelir
const zar=t=>()=>(t=t*16807%2147483647)/2147483647;
const cizgi=(x,renk,w,guc,yap)=>{x.strokeStyle=renk;x.lineCap='round';x.beginPath();yap(x);for(const[k,a]of[[7,.07],[3.2,.18],[1,1]]){x.lineWidth=w*k;x.globalAlpha=a*guc;x.stroke()}x.globalAlpha=1};
const isilti=(x,a,b,r,renk,guc)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,renk);g.addColorStop(1,renk+'00');x.globalAlpha=guc;x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r);x.globalAlpha=1};
const zemin=(x,W,H,ust,alt)=>{const h=H*UFUK,g=x.createLinearGradient(0,h,0,H);g.addColorStop(0,ust);g.addColorStop(1,alt);x.fillStyle=g;x.fillRect(0,h,W,H-h)};
const izgara=(x,W,H,renk,guc)=>{const h=H*UFUK,c=W/2,ad=Math.max(90,W/9);
 for(let i=-14;i<=14;i++)cizgi(x,renk,1.1,guc,p=>{p.moveTo(c+i*ad*.16,h);p.lineTo(c+i*ad*2.4,H)});
 for(let i=0;i<11;i++){const y=h+(H-h)*(i/10)**2.3;cizgi(x,renk,1.1,guc*(.35+i*.065),p=>{p.moveTo(0,y);p.lineTo(W,y)})}};
const parca=(ana,ad,stil='')=>{const e=document.createElement('i');e.className=ad;e.style.cssText=stil;ana.append(e);return e};
// Kendini tekrar eden katman: tuval iki ekran boyunda, alt yarısı üst yarısının aynısı, böylece yarım boy kayınca başa döner
const akan=(ana,ad,W,H,yap)=>{const c=document.createElement('canvas');c.className=ad;c.width=W;c.height=H*2;const x=c.getContext('2d');yap(x);x.drawImage(c,0,0,W,H,0,H,W,H);ana.append(c)};
const MEKAN=[
{// Sueda: ses dalgaları ve iki yanda ekolayzır çubukları
 arka(x,W,H,n,k){const c=W/2,h=H*UFUK,R=Math.hypot(W,H)*.62;isilti(x,c,h,R*.8,n,.3);
  for(let i=0;i<13;i++){const r=26+(i/12)**1.5*R;cizgi(x,i%4===3?k:n,1.5,.62-i*.04,p=>{for(let a=0;a<=90;a++){const t=Math.PI+a/90*Math.PI,s=r*(1+.035*Math.sin(a*.7+i*1.3)*Math.sin(a/90*Math.PI));p[a?'lineTo':'moveTo'](c+Math.cos(t)*s,h+Math.sin(t)*s)}})}},
 orta(x,W,H,n){zemin(x,W,H,'#101c06','#070508');const h=H*UFUK,c=W/2;
  for(let i=1;i<10;i++){const r=(i/9)**1.8;cizgi(x,n,1.2,.5-i*.035,p=>p.ellipse(c,h,W*.8*r+20,(H-h)*1.05*r+4,0,0,Math.PI))}
  cizgi(x,n,2,.9,p=>{p.moveTo(0,h);p.lineTo(W,h)})},
 canli(a,W,H,n,k){for(let i=0;i<9;i++)for(const y of[-1,1]){const z=1+i*.62,w=Math.max(3,W*.05/z),x=50+y*52/z,b=H*(.34+.2*Math.abs(Math.sin(i*2.1+y)))/z;parca(a,'nd-cubuk',`left:calc(${x}% - ${w/2}px);width:${w}px;height:${b}px;bottom:${(1-UFUK)*100-14/z}%;--r:${i%3===1?k:n};--s:${1.5+(i*7+y+1)%5*.23}s;--g:${-(i*.37+y*.2+1)}s`)}}},
{// Hilal: hilalin altında gece şehri
 arka(x,W,H,n,k){const r=zar(21),g=x.createLinearGradient(0,0,0,H*UFUK);g.addColorStop(0,'#0a0616');g.addColorStop(1,'#2c1458');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<150;i++){x.globalAlpha=.25+r()*.7;x.fillStyle=i%5?'#fff':k;const s=.6+r()*1.5;x.beginPath();x.arc(r()*W,r()*H*UFUK,s,0,D);x.fill()}x.globalAlpha=1;
  const R=Math.min(W,H)*.19,a=W*(W>H?.5:.76),b=H*.24;isilti(x,a,b,R*3,n,.5);
  const ay=new Path2D;ay.arc(a,b,R,-.9,2.5);ay.arc(a-R*.42,b-R*.3,R*.94,2.12,-.55,true);ay.closePath();x.fillStyle='#d9c6ff';x.globalAlpha=.16;x.fill(ay);x.globalAlpha=1;tup(x,ay,n,Math.max(.5,R/120))},
 orta(x,W,H,n,k){const h=H*UFUK,r=zar(77);zemin(x,W,H,'#150a2b','#070508');izgara(x,W,H,n,.42);
  for(const[b0,ad,d,g]of[[.27,58,'#130a26',.45],[.17,74,'#0b0616',.95]])for(let a=-10;a<W;){const w=ad*(.6+r()*.7),b=H*b0*(.45+r()*.75)*(1-.5*Math.max(0,1-Math.abs(a+w/2-W/2)/(W*.3)));
   x.fillStyle=d;x.fillRect(a,h-b,w,b);cizgi(x,n,1.2,g,p=>{p.moveTo(a,h);p.lineTo(a,h-b);p.lineTo(a+w,h-b);p.lineTo(a+w,h)});
   if(r()>.6)cizgi(x,k,1,g,p=>{p.moveTo(a+w/2,h-b);p.lineTo(a+w/2,h-b-18)});
   for(let y=h-b+10;y<h-8;y+=13)for(let q=a+8;q<a+w-9;q+=12)if(r()>.62){x.globalAlpha=g*(.35+r()*.6);x.fillStyle=r()>.35?'#e5d5ff':k;x.fillRect(q,y,5,6)}x.globalAlpha=1;a+=w+3}
  cizgi(x,k,1.8,.9,p=>{p.moveTo(0,h);p.lineTo(W,h)})},
 canli(a){const r=zar(5);for(let i=0;i<9;i++)parca(a,'nd-yildiz',`left:${r()*96}%;top:${r()*34}%;--s:${2.4+r()*2.6}s;--g:${-r()*5}s`);for(const[l,t,g]of[[72,6,-1],[98,14,-5.5]])parca(a,'nd-kayan',`left:${l}%;top:${t}%;--g:${g}s`)}},
{// Lidya: ışık dizilerinin altında buz pisti
 arka(x,W,H,n,k){const r=zar(9),g=x.createLinearGradient(0,0,0,H*UFUK);g.addColorStop(0,'#120814');g.addColorStop(1,'#4a1c48');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<34;i++){const s=(12+r()*46)*Math.min(1.4,W/700+.5);x.globalAlpha=.05+r()*.11;x.fillStyle=i%3?n:k;x.beginPath();x.arc(r()*W,H*(.16+r()*.42),s,0,D);x.fill();x.lineWidth=1;x.strokeStyle=x.fillStyle;x.stroke()}x.globalAlpha=1;
  for(const[y,s]of[[.02,.2],[.0,.33]]){const f=t=>[W*t,H*(y+s*4*(t*2%1)*(1-t*2%1)*.55+.02)];cizgi(x,'#8d6a90',1,.8,p=>{for(let i=0;i<=80;i++)p[i?'lineTo':'moveTo'](...f(Math.min(.9999,i/80)))});
   const m=Math.round(W/34);for(let i=0;i<m;i++){const[a,b]=f((i+.5)/m),c=i%2?k:n;isilti(x,a,b+5,17,c,.65);x.fillStyle='#fff';x.beginPath();x.arc(a,b+5,2.6,0,D);x.fill()}}},
 orta(x,W,H,n,k){const h=H*UFUK,c=W/2,B=H-h;zemin(x,W,H,'#6d3a72','#120a16');isilti(x,c,h+B*.1,W*.5,k,.24);
  for(const[i,a]of[[-.055,1],[-.03,.35],[0,.95]])cizgi(x,i===-.03?k:n,2,a,p=>{p.moveTo(0,h+H*i);p.lineTo(W,h+H*i)});
  for(let i=0;i<=14;i++)cizgi(x,n,1,.45,p=>{p.moveTo(W*i/14,h-H*.055);p.lineTo(W*i/14,h)});
  // Paten izleri: sekiz çizen kıvrımlar
  for(const[a,b,w,q,f]of[[.5,.36,.34,.2,0],[.44,.56,.46,.3,.9],[.6,.24,.2,.1,2]])cizgi(x,f===.9?'#fff':f?n:k,1.6,.75,p=>{for(let i=0;i<=120;i++){const t=i/120*D;p[i?'lineTo':'moveTo'](W*(a+w*Math.sin(t+f)),h+B*(b+q*Math.sin(2*t)))}})},
 canli(a,W,H){for(const[ad,m,s]of[['nd-kar uzak',70,1.3],['nd-kar',34,2.6]])akan(a,ad,Math.round(W*.75),Math.round(H*.75),x=>{const r=zar(m);x.fillStyle='#fff';for(let i=0;i<m;i++){x.globalAlpha=.45+r()*.5;x.beginPath();x.arc(r()*W*.75,4+r()*(H*.75-8),s*(.5+r()*.6),0,D);x.fill()}})}},
{// Mina: kırmızı perdeli sahne
 arka(x,W,H,n,k){const m=Math.max(9,Math.round(W/62)),w=W/m;
  for(let i=0;i<m;i++){const g=x.createLinearGradient(i*w,0,(i+1)*w,0);g.addColorStop(0,'#1c0308');g.addColorStop(.45,'#8a1020');g.addColorStop(.6,'#6a0a18');g.addColorStop(1,'#1c0308');x.fillStyle=g;x.fillRect(i*w,0,w+1,H*UFUK)}
  const g=x.createLinearGradient(0,0,0,H*UFUK);g.addColorStop(0,'#070508e6');g.addColorStop(.5,'#07050830');g.addColorStop(1,'#070508b0');x.fillStyle=g;x.fillRect(0,0,W,H*UFUK);
  const s=Math.max(4,Math.round(W/210)),b=W/s;for(let i=0;i<s;i++){x.fillStyle='#4d0713';x.beginPath();x.ellipse((i+.5)*b,H*.05,b/2,H*.1,0,0,Math.PI);x.lineTo(i*b,0);x.lineTo((i+1)*b,0);x.fill();cizgi(x,n,2,.95,p=>p.ellipse((i+.5)*b,H*.05,b/2,H*.1,0,0,Math.PI));cizgi(x,k,1.2,.8,p=>p.ellipse((i+.5)*b,H*.05,b/2-7,H*.1-9,0,0,Math.PI))}},
 orta(x,W,H,n,k){const h=H*UFUK,c=W/2,B=H-h;zemin(x,W,H,'#30080f','#070508');
  for(let i=-12;i<=12;i++)cizgi(x,'#a3303c',1,.35,p=>{p.moveTo(c+i*W*.05,h);p.lineTo(c+i*W*.17,H)});
  isilti(x,c,h+B*.35,W*.5,n,.4);for(const[s,r]of[[1,n],[.93,k]])cizgi(x,r,2.2,.95,p=>p.ellipse(c,h+B*.38,Math.min(W*.47,620)*s,B*.3*s,0,0,D));
  const m=Math.round(W/46);for(let i=0;i<=m;i++){const a=W*i/m;isilti(x,a,h,24,k,.7);x.fillStyle='#fff6e0';x.beginPath();x.arc(a,h,3.6,0,D);x.fill()}},
 canli(a,W,H,n,k){for(const[l,r,s,g]of[[18,n,7,0],[50,k,9,-4],[82,n,8,-6]])parca(a,'nd-huzme',`left:${l}%;--r:${r};--s:${s}s;--g:${g}s`)}},
{// Zeynep: yağmurlu ara sokak
 arka(x,W,H,n,k){const h=H*UFUK,c=W/2,r=zar(33);x.fillStyle='#060a16';x.fillRect(0,0,W,H);isilti(x,c,h,Math.max(W,H)*.55,n,.5);
  const yer=(y,z,b)=>[c+y*W*.62/z,h-b*H*.8/z];
  for(const y of[-1,1])for(let i=6;i>=0;i--){const z=.9+i*.75,z2=z+.75,b=.85+r()*.5,A=yer(y,z,0),B=yer(y,z,b),C=yer(y,z2,b),E=yer(y,z2,0);
   x.fillStyle=`rgb(${8+i*2},${12+i*4},${28+i*9})`;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.lineTo(...C);x.lineTo(...E);x.fill();
   cizgi(x,n,1.4,.75-i*.06,p=>{p.moveTo(...A);p.lineTo(...B);p.lineTo(...C)});
   for(let q=0;q<5;q++)for(let s=0;s<3;s++){if(r()<.45)continue;const z3=z+.1+s*.22,z4=z3+.13,y1=.2+q*.16;if(y1+.09>b)continue;x.fillStyle=r()>.4?'#9cc8ff':k;x.globalAlpha=.16+r()*.5;x.beginPath();x.moveTo(...yer(y,z3,y1));x.lineTo(...yer(y,z3,y1+.09));x.lineTo(...yer(y,z4,y1+.09));x.lineTo(...yer(y,z4,y1));x.fill()}x.globalAlpha=1;
   // Duvardan çıkan boş tabelalar
   if(i%2){const t=yer(y,z,.52),s=H*.17/z,w=-y*W*.075/z;cizgi(x,i===3?k:'#ff8dec',2,.95,p=>p.rect(t[0],t[1],w,s))}}},
 orta(x,W,H,n,k){const h=H*UFUK,c=W/2,B=H-h,r=zar(12);zemin(x,W,H,'#0f2143','#070508');
  for(let i=0;i<90;i++){const a=r()*W,y=h+r()*B*.7,b=B*(.08+r()*.34),g=x.createLinearGradient(0,y,0,y+b),q=[n,k,'#ff8dec','#9cc8ff'][i%4];g.addColorStop(0,q+'00');g.addColorStop(.3,q);g.addColorStop(1,q+'00');x.globalAlpha=.06+r()*.16;x.fillStyle=g;x.fillRect(a,y,3+r()*16,b)}x.globalAlpha=1;
  for(const y of[-1,1])cizgi(x,n,2.2,.95,p=>{p.moveTo(c+y*W*.07,h);p.lineTo(c+y*W*.62,H)});
  for(let i=0;i<7;i++){const a=(i/7)**2,b=((i+.5)/7)**2;cizgi(x,'#fff0a3',1.4+a*4,.8,p=>{p.moveTo(c,h+B*a+2);p.lineTo(c,h+B*b)})}},
 canli(a,W,H){for(const[ad,m,b]of[['nd-yagmur uzak',90,16],['nd-yagmur',46,34]])akan(a,ad,Math.round(W*.75),Math.round(H*.75),x=>{const r=zar(m),h=H*.75;x.strokeStyle='#bfe0ff';x.lineCap='round';for(let i=0;i<m;i++){const p=r()*W*.8,q=2+r()*(h-b-4);x.globalAlpha=.2+r()*.45;x.lineWidth=b>20?1.5:1;x.beginPath();x.moveTo(p,q);x.lineTo(p-b*.12,q+b);x.stroke()}})}},
{// Esin: ışıklı dans pisti
 arka(x,W,H,n,k){const r=zar(55),h=H*UFUK,c=W/2;x.fillStyle='#0d0a06';x.fillRect(0,0,W,H);isilti(x,c,h*.1,Math.max(W,H)*.6,n,.34);
  for(let i=0;i<22;i++){const a=Math.PI*(.04+i/21*.92),w=.018+r()*.03,R=Math.hypot(W,H);x.fillStyle=i%3?n:k;x.globalAlpha=.05+r()*.09;x.beginPath();x.moveTo(c,-10);x.lineTo(c+Math.cos(a-w)*R,Math.sin(a-w)*R);x.lineTo(c+Math.cos(a+w)*R,Math.sin(a+w)*R);x.fill()}x.globalAlpha=1},
 orta(x,W,H,n){const h=H*UFUK;x.fillStyle='#0c0906';x.fillRect(0,h,W,H-h);karolar(x,W,H,(i,j)=>(i*7+j*13)%5===0?.16:0,n);izgara(x,W,H,n,.8);cizgi(x,n,2.4,1,p=>{p.moveTo(0,h);p.lineTo(W,h)})},
 canli(a,W,H,n,k){for(const q of[0,1,2]){const c=document.createElement('canvas');c.className='nd-karo';c.style.setProperty('--g',-q*1.3+'s');c.width=W*.6;c.height=H*(1-UFUK)*.6;const x=c.getContext('2d');x.scale(.6,.6);x.translate(0,-H*UFUK);karolar(x,W,H,(i,j)=>((i*5+j*3)%9+9)%9===q*3?.75:0,q===1?k:n);a.append(c)}
  const r=zar(71);for(let i=0;i<16;i++)parca(a,'nd-benek',`left:${r()*100}%;top:${r()*56}%;width:${8+r()*16}px;--r:${i%3?n:k};--s:${7+r()*7}s;--g:${-r()*12}s;--x:${(r()-.5)*46}vw`)}}];
// Dans pistinin karoları, izgara() ile aynı bakış açısı
const karolar=(x,W,H,guc,renk)=>{const h=H*UFUK,c=W/2,ad=Math.max(90,W/9),B=H-h;x.fillStyle=renk;
 for(let j=0;j<10;j++)for(let i=-14;i<14;i++){const g=guc(i,j);if(!g)continue;const u=(j/10)**2.3,v=((j+1)/10)**2.3,e=q=>ad*(.16+2.24*q);x.globalAlpha=g;x.beginPath();x.moveTo(c+i*e(u),h+B*u);x.lineTo(c+(i+1)*e(u),h+B*u);x.lineTo(c+(i+1)*e(v),h+B*v);x.lineTo(c+i*e(v),h+B*v);x.fill()}x.globalAlpha=1};

// ---- Üye adı: önce sönük, sonra harf harf yanan tabela ----
const kacis=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
const ad=k=>{const[on,...son]=k.ad.split(' ');let i=0;const h=s=>[...s].map(c=>c===' '?' ':`<i data-h="${kacis(c)}" style="--i:${i++}">${kacis(c)}</i>`).join('');
 return`<h1 class="nd-ad" tabindex="-1" style="--harf:${on.length}"><span class="nd-gizli">${kacis(k.ad)}</span><span aria-hidden="true"><b>${h(on)}</b><em>${h(son.join(' '))}</em></span></h1>`};
const sahne='<div class="nd-sahne" aria-hidden="true"><canvas class="nd-arka"></canvas><canvas class="nd-orta"></canvas><div class="nd-canli"></div><div class="nd-tabelalar"></div></div>';

// ---- Film: sahne ekranda sabit kalır, yazılar üstünden akar, tabelalar sırayla yaklaşıp geçer ----
let film=null;
const birak=()=>{film?.();film=null};
const kur=(kok,n)=>{
 birak();
 const $=s=>kok.querySelector(s),sahne=$('.nd-sahne'),arka=$('.nd-arka'),orta=$('.nd-orta'),canli=$('.nd-canli'),bol=[...kok.querySelectorAll('.nd-bolum')],html=document.documentElement;
 const az=matchMedia('(prefers-reduced-motion:reduce)'),M=MEKAN[n],r=RENK[n],k=IKINCI[n];
 const tb=TABELA[n].map(()=>{const e=document.createElement('div');e.innerHTML='<canvas></canvas><canvas></canvas>';$('.nd-tabelalar').append(e);return{e,s:e.firstChild,y:e.lastChild,yanik:false,cizili:0}});
 let W=0,H=0,mrk=[],y=-1,kare=0,son=0,gorunur=false,bitti=false,genis=false;
 const ciz=()=>{
  const w=sahne.clientWidth,h=sahne.clientHeight;if(!w||!h)return;
  if(w!==W||h!==H){
   W=w;H=h;genis=W>900;const q=genis?1:AKICI.oran(1.5,1);
   for(const[c,f]of[[arka,M.arka],[orta,M.orta]]){c.width=Math.round(W*q);c.height=Math.round(H*q);const x=c.getContext('2d');x.scale(q,q);f(x,W,H,r,k)}
   canli.querySelectorAll('canvas').forEach(c=>{c.width=c.height=0});canli.replaceChildren();M.canli(canli,W,H,r,k);tb.forEach(t=>t.cizili=0)}
  // Bölümün ortası: yazının ekranda durduğu sürenin yarısı
  const ust=kok.getBoundingClientRect().top;mrk=bol.map(b=>{const z=b.firstElementChild,l=b.getBoundingClientRect(),d=parseFloat(getComputedStyle(z).top)||0;return[l.top-ust+(l.height-z.offsetHeight)/2-d,l.height]});
  y=-1;iste();
 };
 const cizTabela=i=>{const t=tb[i];if(!t||t.cizili)return;t.cizili=1;const b=Math.min(720,Math.round(t.e.offsetWidth*AKICI.oran(2,1.25)));tabela(t.s,TABELA[n][i],n,false,b);tabela(t.y,TABELA[n][i],n,true,b)};
 const adim=an=>{
  kare=0;if(!gorunur||bitti||!mrk.length)return;
  const dt=son?Math.min(50,an-son):16;son=an;const dur=az.matches||html.classList.contains('ef-kapali'),hedef=-kok.getBoundingClientRect().top;
  y=y<0||dur?hedef:y+(hedef-y)*(1-Math.exp(-dt/90));if(Math.abs(hedef-y)<.4)y=hedef;
  const p=Math.max(0,Math.min(1,y/Math.max(1,kok.offsetHeight-H)));
  arka.style.transform=dur?'':`scale(${1+p*.22})`;orta.style.transform=canli.style.transform=dur?'':`scale(${1+p*.5})`;
  tb.forEach((t,i)=>{
   const q=(y-mrk[i][0])/mrk[i][1],a=q<-.66||q>.52?0:q<-.42?(q+.66)/.24:q>.34?(.52-q)/.18:1;
   if(q>-1.4&&q<1)cizTabela(i);
   t.e.style.visibility=a?'visible':'hidden';if(!a){if(t.yanik){t.yanik=false;t.y.style.opacity=0}return}
   const s=dur?1:Math.exp(.5*q+7*q**3),yon=genis?(i%2?-1:1)*W*.21*Math.min(1.7,s**.5):0;
   t.e.style.opacity=a.toFixed(3);t.e.style.transform=`translate3d(${yon.toFixed(1)}px,0,0) scale(${s.toFixed(4)})`;
   const yan=q>-.34;if(yan===t.yanik)return;t.yanik=yan;t.y.style.opacity=yan?1:0;
   if(yan&&!dur)t.y.animate([{opacity:0},{opacity:.8,offset:.18},{opacity:.25,offset:.42},{opacity:1,offset:.72},{opacity:1}],{duration:800})});
  if(y!==hedef)iste();else son=0};
 const iste=()=>{if(!kare&&!bitti)kare=requestAnimationFrame(adim)};
 const gor=new IntersectionObserver(l=>{gorunur=l[l.length-1].isIntersecting;kok.classList.toggle('nd-dur',!gorunur);if(gorunur)iste()});gor.observe(sahne);
 const olc=new ResizeObserver(ciz);olc.observe(sahne);bol.forEach(b=>olc.observe(b));
 addEventListener('scroll',iste,{passive:true});
 // Açılış sahnesi ekrandaysa tabela onun bitmesini bekler
 const yak=()=>kok.classList.add('nd-yandi');document.getElementById('acilis')?addEventListener('acilisbitti',yak,{once:true}):yak();
 ciz();
 film=()=>{bitti=true;cancelAnimationFrame(kare);gor.disconnect();olc.disconnect();removeEventListener('scroll',iste);removeEventListener('acilisbitti',yak);kok.querySelectorAll('canvas').forEach(c=>{c.width=c.height=0})};
};
window.DUNYA={ad,sahne,kur,birak};
}
