// Atari salonu (#oyunlar): her oyun bir makine, ekranında o oyunun küçük piksel gösterisi döner.
// Makinelerin adı ve yazıları index.html'de; burada ekran çizimleri, rekorlar, jeton ve rastgele seçim var.
// Yeni oyun: index.html'deki listeye bir <li> ekle, data-o adıyla EKRAN'a bir çizim yaz.
Object.assign(window.DIL,{
"Atari salonu. Makineni seç, jeton bizden.":["The arcade. Pick a machine, the coin is on us.","Die Spielhalle. Wähl einen Automaten, die Münze geht auf uns.","La salle d’arcade. Choisis ta borne, on t’offre le jeton."],
"Rastgele oyun":["Random game","Zufallsspiel","Jeu au hasard"],
"Karar veremedin mi? Makine seçsin.":["Can’t decide? Let the machine choose.","Unentschlossen? Der Automat wählt.","Tu hésites ? La borne choisit."],
"Kolu çek":["Pull the lever","Zieh den Hebel","Tire le levier"],
"Rekor: {0}":["Record: {0}","Rekord: {0}","Record : {0}"],
"Albümün: {0} / {1}":["Your album: {0} / {1}","Dein Album: {0} / {1}","Ton album : {0} / {1}"],
"Bitirdiğin şarkı: {0} / {1}":["Songs finished: {0} / {1}","Songs geschafft: {0} / {1}","Chansons finies : {0} / {1}"],
"Sende: {0} / {1}":["You have: {0} / {1}","Du hast: {0} / {1}","Tu as : {0} / {1}"]
});
window.ATARI=({$,t,skorlar})=>{
const EN=72,BOY=54,HIZ=125,UYE=window.ICERIK.neon,SARI='#ffe07a',PEMBE='#ff4f9e',YESIL='#7df09a',BEYAZ='#fff',KOYU='#3a2a47';
const kok=document.documentElement,azalt=matchMedia('(prefers-reduced-motion:reduce)');
const sakin=()=>azalt.matches||kok.classList.contains('ef-kapali');
const alan=$('atari');
// Son sırada tek makine kalacaksa salonu tamamlamak için konan "Rastgele oyun" kalkar
if(alan.querySelectorAll('.at-mak').length%12===1)alan.querySelector('[data-o=rastgele]').closest('li').remove();
const mak=[...alan.querySelectorAll('.at-mak')];

// ---- Piksel çizim araçları ----
let x;
const k=(a,b,e,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(e),Math.round(h))};
const resim=(s,a,b,c,n=1)=>s.forEach((r,j)=>[...r].forEach((p,i)=>{if(p!=='.')k(a+i*n,b+j*n,n,n,c)}));
const daire=(a,b,r,c)=>{for(let j=-r;j<=r;j++){const e=Math.floor(Math.sqrt(r*r-j*j+r*.6));k(a-e,b+j,e*2+1,1,c)}};
const cizgi=(a,b,a2,b2,c,n=2)=>{const s=Math.max(Math.abs(a2-a),Math.abs(b2-b))||1;for(let i=0;i<=s;i++)k(a+(a2-a)*i/s,b+(b2-b)*i/s,n,n,c)};
const SEKIL=[['###','#.#','#.#','#.#','###'],['.#.','##.','.#.','.#.','###'],['###','..#','###','#..','###'],['###','..#','###','..#','###'],['#.#','#.#','###','..#','..#'],['###','#..','###','..#','###'],['###','#..','###','#.#','###'],['###','..#','..#','..#','..#'],['###','#.#','###','#.#','###'],['###','#.#','###','..#','###']];
const sayi=(s,a,b,c,n)=>[...String(s)].forEach((r,i)=>resim(SEKIL[r],a+i*4*n,b,c,n));
const KALP=['.##...##.','####.####','#########','#########','.#######.','..#####..','...###...','....#....'];
const YILDIZ=['....#....','...###...','#########','.#######.','..#####..','.###.###.','.#.....#.'];
const SORU=['.####.','##..##','....##','...##.','..##..','......','..##..'];
const NOTA=['..####','..#..#','..#..#','..#..#','###.##','###.##'];
const TIK=['......#','.....##','#...##.','##.##..','.###...','..#....'];
const TAC=['#...#...#','##.###.##','#########','#########'];
const sahne=c=>{k(0,0,EN,BOY,'#0a0510');for(let i=0;i<9;i++)k(i*9,0,1,BOY,c);for(let i=0;i<7;i++)k(0,i*9,EN,1,c)};

// ---- Ekranlar: f kaçıncı kare olduğu, saniyede 8 kare ----
const EKRAN={
koleksiyon(f){
 sahne('#24102a');const d=f%40,a=Math.cos(d/40*Math.PI*2),e=Math.max(2,Math.abs(a)*26),c=UYE[(f/40|0)%6];
 k(36-e/2,8,e,38,BEYAZ);k(36-e/2+1,9,Math.max(1,e-2),36,a>0?c:PEMBE);
 if(e>16){if(a>0)resim(YILDIZ,32,23,BEYAZ);else resim(SORU,33,23,BEYAZ)}
 [[8,12],[60,10],[12,40],[58,42],[20,24],[52,28]].forEach(([p,q],i)=>{const s=(f+i*3)%12;if(s<4){k(p-1,q,3,1,SARI);k(p,q-1,1,3,SARI)}});
},
quiz(f){
 sahne('#2b2410');const d=f%32,s=d<20?(d/4|0)%3:1;
 resim(SORU,30,[3,2,1,2][(f>>1)%4],SARI,2);
 for(let i=0;i<3;i++){const y=20+i*11;k(10,y,52,9,i===s?(d>=20?YESIL:SARI):KOYU);k(14,y+3,[24,30,20][i],3,i===s?'#0a0510':'#8a7499')}
 if(d>=20)resim(TIK,51,32,'#0a0510');
},
canli(f){
 sahne('#0f2a1a');const d=f%48,a=Math.min(1,d/40),b=Math.min(1,d/40*(.86+.2*Math.sin(d/6)));
 k(0,16,EN,2,PEMBE);k(0,50,EN,2,'#5cc8ff');for(let i=-1;i<8;i++)k(i*11-(f*3)%11,33,6,2,'#5b6b60');
 for(let i=0;i<8;i++)k(66,18+i*4,i%2?3:3,4,i%2?BEYAZ:'#0a0510');
 [[4+a*42,24,PEMBE],[4+b*42,41,'#5cc8ff']].forEach(([p,q,c])=>{k(p,q,17,5,c);k(p+4,q-3,8,3,c);k(p+6,q-2,4,2,'#0a0510');k(p+2,q+4,4,3,BEYAZ);k(p+11,q+4,4,3,BEYAZ)});
 sayi(d>40?1:0,26,4,PEMBE,2);k(35,6,2,2,BEYAZ);k(35,10,2,2,BEYAZ);sayi(0,40,4,'#5cc8ff',2);
},
kimsoyluyor(f){
 sahne('#0d2430');const kim=(f>>4)%6;
 for(let i=0;i<12;i++){const h=5+Math.abs(Math.sin(f*.55+i*1.3)*Math.sin(f*.21+i*.7))*26;for(let j=0;j<h;j+=4)k(5+i*5.300,47-j,4,3,(i>>1)===kim?UYE[i>>1]:j>16?'#5d4b6b':KOYU)}
 daire(36,9,5,UYE[kim]);k(35,15,3,7,BEYAZ);k(32,12,9,2,'#0a0510');
},
dans(f){
 sahne('#22102e');const O=[['..#..','.##..','#####','.##..','..#..'],['..#..','..#..','#####','.###.','..#..'],['..#..','.###.','#####','..#..','..#..'],['..#..','..##.','#####','..##.','..#..']],C=[UYE[2],UYE[4],UYE[0],UYE[3]];
 for(let i=0;i<4;i++){const v=(f>>1)%4===[0,2,1,3][i];k(7+i*15,4,13,13,v?C[i]:KOYU);resim(O[i],9+i*15,6,v?'#0a0510':'#8a7499',2);
  for(let j=0;j<2;j++){const y=54-(f*2+i*13+j*27)%54;if(y>18)resim(O[i],9+i*15,y,C[i],2)}}
},
test(f){
 sahne('#301222');const b=f%8<2?4:3,c=UYE[(f>>3)%6];
 resim(KALP,36-4.5*b,25-4*b,c,b);k(36-3*b,25-3*b,b,b,BEYAZ);
 UYE.forEach((r,i)=>k(9+i*9.500,46,7,4,i===(f>>3)%6?r:KOYU));
},
kartlar(f){
 sahne('#0f2333');const S=[0,1,2,3,2,0,3,1],d=f%72,A=[[0,5],[2,4],[1,7],[3,6]];
 S.forEach((r,i)=>{const n=A.findIndex(p=>p.includes(i)),b=n*14+(A[n][1]===i?5:0),acik=d>=b&&d<66,don=d===b||d===66,p=5+i%4*16,q=5+(i>>2)*23;
  if(don){k(p+5,q,4,20,BEYAZ);return}k(p,q,14,20,acik?UYE[[0,1,4,5][r]]:'#5a3f8f');k(p+1,q+1,12,18,acik?'#160c1c':'#7a5ab8');
  if(acik)resim([KALP,YILDIZ,KALP,YILDIZ][r],p+3,q+6,UYE[[0,1,4,5][r]]);else resim(['.#.','###','.#.'],p+5,q+8,'#cdb8ff')});
},
gunun(f){
 sahne('#2e1c0c');const d=f%40;
 k(17,8,38,40,BEYAZ);k(17,8,38,10,'#ff8a3d');k(25,5,3,7,'#5a2a08');k(44,5,3,7,'#5a2a08');
 for(let i=0;i<15;i++)k(21+i%5*6.500,22+(i/5|0)*8,4,5,i<Math.min(d,12)?'#ffc79c':'#e4dce8');
 if(d>14){const n=Math.min(1,(d-14)/3);resim(TIK.map(r=>r.slice(0,Math.ceil(7*n))),23,19,'#1f9d4d',4)}
},
sureli(f){
 sahne('#331018');const s=60-(f>>1)%61,c=s<=10?'#ff4053':BEYAZ;
 sayi(String(s).padStart(2,'0'),15,10,c,6);
 k(6,46,60,4,KOYU);k(6,46,60*s/60,4,s<=10?'#ff4053':YESIL);
},
rozetler(f){
 sahne('#2b2410');const d=f%48;
 for(let i=0;i<6;i++){const a=15+i%3*21,b=13+(i/3|0)*25,v=d>i*5+4,c=UYE[i];
  if(v){k(a-4,b+5,3,9,c);k(a+2,b+5,3,9,c)}daire(a,b,8,v?c:KOYU);daire(a,b,5,v?'#160c1c':'#2a1d35');if(v)resim(['.#.','###','.#.'],a-1,b-1,SARI);
  if(d===i*5+5)daire(a,b,8,BEYAZ)}
},
haftanin(f){
 sahne('#0d2a26');daire(30,28,22,'#1c1322');daire(30,28,18,'#2b1f34');daire(30,28,15,'#1c1322');
 const a=f*.35;for(const g of[0,Math.PI])cizgi(30+Math.cos(a+g)*9,28+Math.sin(a+g)*9,30+Math.cos(a+g)*19,28+Math.sin(a+g)*19,'#7f6d8c',1);
 daire(30,28,7,'#6ff0d0');daire(30,28,1,'#0a0510');
 cizgi(62,6,60,28,BEYAZ);cizgi(60,28,49,36,BEYAZ);k(46,34,5,5,PEMBE);resim(NOTA,60,44-(f>>1)%6,SARI);resim(TAC,25,1,SARI);
},
duello(f){
 sahne('#31121a');const d=f%16,v=d>5&&d<9?1:0,tur=(f>>4)%6,sol=tur&1,h=d<6?d:d<9?6:Math.max(0,14-d);
 k(4,4,28,4,KOYU);k(40,4,28,4,KOYU);k(4,4,28-(tur+1>>1)*7,4,'#3f97ff');k(40+(tur>>1)*9,4,28-(tur>>1)*9,4,'#ff4053');
 for(const[a,c,y]of[[16+(sol?0:h),'#3f97ff',1],[56-(sol?h:0),'#ff4053',-1]]){daire(a,28,11,'#1c1322');daire(a,28,9,'#2b1f34');daire(a,28,4,c);k(a-4,40,3,6,c);k(a+2,40,3,6,c);k(a+(y>0?8:-10),27,3,3,BEYAZ)}
 if(v){resim(YILDIZ,32,16,SARI)}k(0,47,EN,2,'#ff8792');
},
setlist(f){
 sahne('#241436');k(14,3,44,48,BEYAZ);const d=f%48;
 for(let i=0;i<5;i++){const v=d>i*7+4;k(27,9+i*8.500,[24,18,26,20,23][i],3,v?'#6a35b5':'#cfc3d8');daire(20,10+i*8.500,2,v?PEMBE:'#cfc3d8')}
 resim(NOTA,61,40-(d%24),'#c9a6ff');resim(NOTA,4,46-((d+12)%24),'#c9a6ff');
},
rastgele(f,m){
 sahne('#33102a');k(5,9,62,36,SARI);k(7,11,58,32,'#160c1c');
 const S=[[KALP,'#ff4053'],[YILDIZ,SARI],[NOTA,'#6ff0d0'],[SORU,'#ff8dec'],[TIK,YESIL]],d=m.don?99:f%40;
 for(let i=0;i<3;i++){const y=d>=10+i*7&&!m.don?0:(f*7+i*13)%22,n=y?f*7+i*13:0;x.save();x.beginPath();x.rect(9+i*19,12,16,30);x.clip();
  for(let j=-1;j<2;j++){const[s,c]=S[((y?Math.floor(n/22)+i:f/40|0)-j+500)%5];resim(s,13+i*19-(s===KALP||s===YILDIZ),23+j*22+y,c)}x.restore();if(i)k(7+i*19,11,1,32,KOYU)}
 k(3,26,3,2,BEYAZ);k(66,26,3,2,BEYAZ);
 for(let i=0;i<11;i++){const c=(i+(f>>2))%2?SARI:'#5b3d12';k(7+i*5.600,4,3,3,c);k(7+i*5.600,48,3,3,c)}
}};

// ---- Kurulum ----
const KOL='<svg viewBox="0 0 180 56" aria-hidden="true"><path d="M10 6h160l10 38v12H0V44z" fill="#2c2234"/><path d="M0 44h180v12H0z" fill="var(--c)"/><path d="M10 6h160l1.500 5H8.500z" fill="#fff" opacity=".18"/><ellipse cx="46" cy="33" rx="17" ry="7" fill="#120b17"/><g class="cubuk"><path d="M46 34V6" stroke="#b9aec2" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="2" r="11" fill="var(--c)"/><circle cx="42" cy="-2" r="3.500" fill="#fff" opacity=".7"/></g><g stroke="#120b17" stroke-width="3"><ellipse cx="94" cy="31" rx="11" ry="7" fill="#ff4f9e"/><ellipse cx="121" cy="23" rx="11" ry="7" fill="#fff0a3"/><ellipse cx="148" cy="28" rx="11" ry="7" fill="#6ff0d0"/></g></svg>';
const M=mak.map((e,i)=>{
 const c=e.querySelector('canvas');c.width=EN;c.height=BOY;
 e.querySelector('.at-kol').innerHTML=KOL;
 return{e,li:e.parentElement,x:c.getContext('2d'),ad:e.dataset.o,f:i*11,led:e.querySelector('.at-led i'),gorunur:false,don:false};
});
const ciz1=m=>{x=m.x;EKRAN[m.ad]?.(m.f,m)};
M.forEach(ciz1);
// Tabelanın ampulleri dört kenara eşit aralıkla dizilir
{const a=alan.querySelector('.at-ampul'),N=[];for(let i=0;i<=14;i++)N.push([i/14*100,0]);for(let i=1;i<4;i++)N.push([100,i*25]);for(let i=14;i>=0;i--)N.push([i/14*100,100]);for(let i=3;i>0;i--)N.push([0,i*25]);
 a.innerHTML=N.map(([p,q])=>`<i style="left:${p}%;top:${q}%"></i>`).join('')}

// Ekranlar yalnız görünürken çizilir; görünen makine kalmayınca saat durur
let saat=0;
const kare=()=>{if(document.hidden||sakin())return;for(const m of M)if(m.gorunur){m.f++;ciz1(m)}};
const bak=()=>{const v=M.some(m=>m.gorunur);if(v&&!saat)saat=setInterval(kare,HIZ);else if(!v&&saat){clearInterval(saat);saat=0}};
if(window.IntersectionObserver){
 alan.classList.add('at-hazir');
 const g=new IntersectionObserver(l=>{let n=0;for(const y of l){const m=M.find(m=>m.li===y.target);m.gorunur=y.isIntersecting;
  if(m.gorunur&&!m.li.classList.contains('yan')){m.li.style.setProperty('--g',n++*.09+'s');m.li.classList.add('yan')}}bak()},{threshold:.12});
 M.forEach(m=>g.observe(m.li));
}

// ---- Jeton ve giriş ----
let mesgul=false;
const gir=(m,hash)=>{
 if(sakin()){location.hash=hash;return}
 mesgul=true;m.e.classList.add('oynuyor');
 setTimeout(()=>{mesgul=false;location.hash=hash;setTimeout(()=>m.e.classList.remove('oynuyor'),200)},320);
};
// Kendi kaydı olmayan oylamalar ve rozet rafı rastgele seçime girmez
const TORBA=['koleksiyon','quiz','kimsoyluyor','test','kartlar','gunun','sureli'];
let sonSecim='';
const rastgele=m=>{
 const L=M.filter(y=>TORBA.includes(y.ad)&&y.ad!==sonSecim),s=L[Math.random()*L.length|0],adi=y=>y.e.querySelector('b').textContent;
 sonSecim=s.ad;
 const bitir=()=>{m.don=false;m.led.textContent=adi(s);if(!sakin())ciz1(m)};
 if(sakin()){bitir();gir(m,'#'+s.ad);return}
 mesgul=true;m.don=true;let n=0;
 const cevir=()=>{if(n<9){m.led.textContent=adi(L[n%L.length]);setTimeout(cevir,70+n++*14);return}bitir();setTimeout(()=>gir(m,'#'+s.ad),550)};
 cevir();
};
alan.addEventListener('click',e=>{
 const b=e.target.closest('.at-mak');if(!b)return;
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();if(mesgul)return;
 const m=M.find(m=>m.e===b);b.hash?gir(m,b.hash):rastgele(m);
});

// Rekoru olan makinenin ışıklı satırında rekor, olmayanda çağrı yazar
const CAGRI=M.map(m=>m.led.textContent.trim());
const ciz=()=>{const r=skorlar();M.forEach((m,i)=>{if(!m.don)m.led.textContent=r[m.ad]||t(CAGRI[i])})};
return{ciz};
};
