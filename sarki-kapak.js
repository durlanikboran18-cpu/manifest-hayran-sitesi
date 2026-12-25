// Şarkı kapakları: hepsi sitenin kendi çizimi. Her şarkının rengi, tünel şekli ve deseni STIL içinde, şarkı adına göre durur.
// Gerçek kapak kullanılacaksa şarkıya kapak:'yol.webp' yazmak yeter, çizimin yerine o görünür.
{
// c: iki neon renk ve koyu zemin, k: tünelin köşe sayısı, d: her halkada dönme, v: dakikadaki vuruş (yalnız ışıklar için, şarkının gerçek temposu değil)
const STIL={
 'Tralala':{c:['#ffd21f','#ff3b30','#3a0710'],k:8,d:.03,v:122,m:'nota'},
 'Toz Pembe':{c:['#ff9ec2','#c9a2ff','#5b1f3f'],k:12,d:0,v:100,m:'bulut'},
 'Hileli':{c:['#ff2347','#ffe9c9','#30030c'],k:4,d:0,v:116,m:'zar'},
 'Daha İyi':{c:['#ff9a1f','#ffe45c','#4a1405'],k:5,d:0,v:108,m:'basamak'},
 'Başrol Sensin':{c:['#ffe07a','#ff4f9e','#2a0620'],k:6,d:0,v:112,m:'spot'},
 'Amatör':{c:['#ff2b3f','#f4f4ff','#17070c'],k:4,d:.045,v:126,m:'bayrak'},
 'Rüya':{c:['#6fd6ff','#d08bff','#120b46'],k:12,d:.02,v:104,m:'ay'},
 'Intro':{c:['#ff3140','#93d321','#0f0a10'],k:4,d:0,v:90,m:'isik'},
 'Snap':{c:['#d8ff2e','#ff3dbb','#1c0526'],k:3,d:.12,v:120,m:'patlama'},
 'KTS':{c:['#2f8bff','#ff5a1f','#03103a'],k:4,d:.09,v:128,m:'harf'},
 'Arıyo':{c:['#25e0b0','#ffe45c','#04302c'],k:8,d:0,v:110,m:'telefon'},
 'Manifest':{c:['#ff4f9e','#8f4dff','#1b0522'],k:6,d:.05,v:124,m:'alti'},
 'Zehir':{c:['#8cff2e','#a23dff','#10082a'],k:3,d:0,v:106,m:'damla'},
 'Hayır':{c:['#ff3b1f','#ffc9dd','#3a0505'],k:4,d:.785,v:118,m:'carpi'},
 'Zamansızdık':{c:['#ffc76b','#5fa8ff','#0b1838'],k:12,d:0,v:96,m:'saat'},
 'Yaşanacaksa':{c:['#ff5f8f','#ffb03b','#3b0719'],k:6,d:.02,v:102,m:'kalp'},
 'Durma':{c:['#00d5ff','#ff2b8a','#04182e'],k:3,d:0,v:130,m:'ok'},
 'Outro':{c:['#ff7a3c','#b04bff','#1d0838'],k:12,d:0,v:88,m:'batis'},
 'pVg (manifest Live Remix)':{c:['#b6ff3c','#2f8bff','#06122a'],k:6,d:.1,v:132,m:'cubuk'},
 'Amateur':{c:['#3c8cff','#ffffff','#06102c'],k:4,d:.045,v:126,m:'bayrak'},
 'Rampapapam (Arem & Arman Remix)':{c:['#ff8a1f','#ff3d7f','#33090e'],k:8,d:.06,v:128,m:'davul'},
 'Zehir (Arem & Arman Remix)':{c:['#2effc0','#ff3dbb','#0c0726'],k:3,d:.08,v:124,m:'damla'},
 'Manifest (Arem & Arman Remix)':{c:['#ffd21f','#ff4f9e','#2a0618'],k:6,d:.1,v:126,m:'alti'},
 'Arıyo (Zeki Arkun Remix)':{c:['#ff7ad0','#4cc4ff','#1e0738'],k:8,d:.05,v:124,m:'telefon'},
 'Zehir (Motive Remix)':{c:['#ff5030','#d8ff2e','#260607'],k:3,d:.05,v:120,m:'damla'},
 'Hayır (AYDEED Remix)':{c:['#9a5bff','#4dffd2','#140636'],k:4,d:.4,v:128,m:'carpi'},
 'Outro (Extended Version)':{c:['#ff4f9e','#46b6ff','#0c0a35'],k:12,d:.02,v:92,m:'batis'}};
const BOS={c:['#ff4f9e','#ffe07a','#24061a'],k:6,d:.03,v:110,m:'cubuk'};
const T=Math.PI*2,ALTI=['#93d321','#8f4dff','#ff8dec','#ff2b3f','#2b8cff','#f3d021'];
// Bütün desenler 100 birimlik karede çizilir. x: 2B bağlam, a ve b: neon renkler, k: koyu zemin
const daire=(x,cx,cy,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(cx,cy,r,0,T);x.fill()};
const halka=(x,cx,cy,r,w,f)=>{x.strokeStyle=f;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,T);x.stroke()};
const cokgen=(x,n,f)=>{x.fillStyle=f;x.beginPath();n.forEach(p=>x.lineTo(...p));x.closePath();x.fill()};
const yildiz=(x,cx,cy,r,ic,n,f,aci=-Math.PI/2)=>cokgen(x,[...Array(n*2)].map((_,i)=>{const q=i%2?ic:r,w=aci+i*Math.PI/n;return[cx+Math.cos(w)*q,cy+Math.sin(w)*q]}),f);
const kutu=(x,cx,cy,w,h,r,f,aci=0)=>{x.save();x.translate(cx,cy);x.rotate(aci);x.fillStyle=f;x.beginPath();x.roundRect(-w/2,-h/2,w,h,r);x.fill();x.restore()};
const kalpYol=(x,cx,cy,r)=>{x.beginPath();x.moveTo(cx,cy+r*.95);x.bezierCurveTo(cx-r*1.7,cy-r*.15,cx-r*.85,cy-r*1.25,cx,cy-r*.42);x.bezierCurveTo(cx+r*.85,cy-r*1.25,cx+r*1.7,cy-r*.15,cx,cy+r*.95);x.closePath()};
const DESEN={
 nota(x,a,b,k){for(let j=0;j<5;j++){x.strokeStyle=b;x.lineWidth=1.7;x.beginPath();for(let i=-2;i<=102;i+=2)x.lineTo(i,22+j*9+Math.sin(i*.075+.4)*8);x.stroke()}
  for(const[cx,cy,r]of[[24,52,8.5],[56,40,8.5]]){x.save();x.translate(cx,cy);x.rotate(-.35);x.scale(1.25,1);daire(x,0,0,r,a);x.restore()}
  x.strokeStyle=a;x.lineWidth=3.6;x.lineJoin='miter';x.beginPath();x.moveTo(33,49);x.lineTo(33,18);x.lineTo(65,6);x.lineTo(65,37);x.stroke();cokgen(x,[[31.2,17],[66.8,3.6],[66.8,14],[31.2,27.4]],a);yildiz(x,84,60,8,3,4,'#fff')},
 bulut(x,a,b){daire(x,66,32,21,'#fff3d6');for(const[dy,f,ka]of[[0,b,0],[13,a,9],[27,'#ffd7e6',-6]])for(const[cx,cy,r]of[[8,54,15],[26,46,17],[47,51,16],[66,46,14],[84,52,16],[99,56,13]])daire(x,cx+ka,cy+dy,r,f),x.fillRect(0,cy+dy,100,60)},
 zar(x,a,b,k){for(let i=0;i<8;i++)cokgen(x,[[50,44],[50+90*Math.cos(i*T/8),44+90*Math.sin(i*T/8)],[50+90*Math.cos((i+.5)*T/8),44+90*Math.sin((i+.5)*T/8)]],a+'55');
  const zar=(cx,cy,g,aci,f,n,p)=>{kutu(x,cx+2.5,cy+3.5,g,g,g*.2,'#0007',aci);kutu(x,cx,cy,g,g,g*.2,f,aci);x.save();x.translate(cx,cy);x.rotate(aci);for(const[u,v]of p)daire(x,u*g*.27,v*g*.27,g*.085,n);x.restore()};
  zar(68,28,31,.45,a,b,[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]]);zar(38,48,42,-.24,b,k,[[-1,-1],[1,1],[1,-1],[-1,1]]);x.save();x.translate(38,48);x.rotate(-.24);kalpYol(x,0,0,6.5);x.fillStyle=a;x.fill();x.restore()},
 basamak(x,a,b){daire(x,72,25,16,'#fff6cf');for(let i=0;i<9;i++){const w=i*T/18-Math.PI;x.save();x.translate(72,25);x.rotate(w*2);kutu(x,25,0,8,2.2,1,b);x.restore()}for(let i=0;i<6;i++){x.fillStyle=i%2?b:a;x.fillRect(4+i*16,72-i*8.5,16,60)}},
 spot(x,a,b,k){for(const[u,v,f]of[[6,28,a],[94,72,b]]){const g=x.createLinearGradient(u,0,100-v,74);g.addColorStop(0,f+'ee');g.addColorStop(1,f+'33');cokgen(x,[[u-3,-2],[u+3,-2],[u<50?86:58,72],[u<50?42:14,72]],g)}
  x.save();x.translate(50,71);x.scale(1,.26);daire(x,0,0,38,'#fff3cf');x.restore();yildiz(x,50,40,24,10.5,5,k);yildiz(x,50,38.5,23,10,5,'#fffdf2')},
 bayrak(x,a,b,k){const f=(i,j)=>[i*12.5-4,8+j*10.5+Math.sin(i*.85+j*.25)*5];for(let i=0;i<9;i++)for(let j=0;j<6;j++)cokgen(x,[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)],(i+j)%2?b:k);
  x.fillStyle=a;x.beginPath();x.moveTo(-2,56);x.lineTo(102,30);x.lineTo(102,44);x.lineTo(-2,70);x.fill()},
 ay(x,a,b,k){daire(x,50,38,33,a+'2b');daire(x,50,38,25,'#fff5d2');daire(x,60,32,21.5,'#2b2470');
  for(const y of[-1,1]){x.fillStyle=b;x.beginPath();x.moveTo(56,46);x.bezierCurveTo(56+y*10,22,56+y*31,26,56+y*25,43);x.bezierCurveTo(56+y*20,52,56+y*8,50,56,46);x.fill();x.fillStyle=a;x.beginPath();x.moveTo(56,47);x.bezierCurveTo(56+y*14,50,56+y*20,60,56+y*11,64);x.bezierCurveTo(56+y*4,64,56,54,56,47);x.fill()}kutu(x,56,48,2.2,19,1,'#fff');
  for(const[u,v,r]of[[14,16,4],[86,14,5.5],[20,62,3],[90,62,3.5],[33,8,2.5]])yildiz(x,u,v,r,r*.3,4,'#fff')},
 isik(x,a,b,k){kutu(x,50,38,94,46,7,'#2b222e');for(let i=0;i<5;i++)for(let j=0;j<2;j++){const cx=14+i*18,cy=28+j*20,yan=j===0;daire(x,cx,cy,7.8,'#0c080d');daire(x,cx,cy,6.6,yan?a:i===4?b:'#3a2024');if(yan||i===4){daire(x,cx-2,cy-2,2.2,'#ffffffb0')}}},
 patlama(x,a,b,k){yildiz(x,50,40,62,30,14,b);yildiz(x,50,40,43,21,12,k,.1);yildiz(x,50,40,37,18,12,a,.1);cokgen(x,[[56,14],[36,45],[49,45],[42,67],[66,35],[52,35]],k)},
 harf(x,a,b){x.font='800 41px Unbounded,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';[[a+'55',22],[a,43],[b,64]].forEach(([f,y],i)=>{x.fillStyle=f;x.save();x.translate(50,y+4);x.scale(.86,.62);x.fillText('KTS',0,0);x.restore()})},
 telefon(x,a,b,k){for(let i=0;i<4;i++){x.strokeStyle=i%2?a:b;x.lineWidth=3.2;x.beginPath();x.arc(35,53,30+i*10,-1.25,-.15);x.stroke()}
  x.save();x.translate(39,46);x.rotate(-.78);x.strokeStyle='#fff';x.lineWidth=13;x.lineCap='butt';x.beginPath();x.arc(0,-26,36,.62,Math.PI-.62);x.stroke();kutu(x,29,-5,19,15,5,b,.55);kutu(x,-29,-5,19,15,5,b,-.55);x.restore()},
 alti(x,a,b,k,ozel){for(let i=0;i<6;i++){x.save();x.translate(50,39);x.rotate(i*T/6);x.fillStyle=ozel?[a,b,'#fff'][i%3]:ALTI[i];x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(16,-12,14,-34,0,-38);x.bezierCurveTo(-14,-34,-16,-12,0,-4);x.fill();x.restore()}daire(x,50,39,9,k);daire(x,50,39,5.5,'#fff')},
 damla(x,a,b,k){x.fillStyle=b;x.beginPath();x.moveTo(-1,-1);[[9,16],[24,31],[38,12],[63,14],[78,37],[92,20]].forEach(([u,h])=>{x.lineTo(u-5,8);x.lineTo(u-5,h);x.arc(u,h,5,Math.PI,0,true);x.lineTo(u+5,8)});x.lineTo(101,-1);x.fill();
  const d=(f,r,dy)=>{x.fillStyle=f;x.beginPath();x.moveTo(50,14+dy);x.bezierCurveTo(55,30,50+r,36,50+r,51);x.arc(50,51,r,0,Math.PI);x.bezierCurveTo(50-r,36,45,30,50,14+dy);x.fill()};d(a,20,0);d(k,14,14);d(a,10,20);x.strokeStyle='#fff';x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.arc(50,51,16.8,2.5,3.3);x.stroke()},
 carpi(x,a,b,k){halka(x,50,38,33,7,b);for(const s of[1,-1]){kutu(x,51.5,40,82,15,1,'#0006',s*.785);kutu(x,50,38,82,15,1,a,s*.785)}},
 saat(x,a,b,k){daire(x,50,38,33,b);daire(x,50,38,28,'#fff7e2');for(let i=0;i<12;i++){x.save();x.translate(50,38);x.rotate(i*T/12);kutu(x,0,-23,i%3?1.6:3,i%3?4:7,.5,k);x.restore()}daire(x,50,38,2.6,a);
  kutu(x,79,62,4,27,2,a,.95);kutu(x,20,62,3.2,34,1.6,a,-1.150)},
 kalp(x,a,b,k){[[37,a+'40'],[30,b],[23,k],[18,a],[9,'#fff']].forEach(([r,f])=>{kalpYol(x,50,41,r);x.fillStyle=f;x.fill()})},
 ok(x,a,b){[[-6,a+'50'],[16,a+'a0'],[38,a],[60,b]].forEach(([u,f])=>cokgen(x,[[u,8],[u+16,8],[u+40,38],[u+16,68],[u,68],[u+24,38]],f))},
 batis(x,a,b,k){const g=x.createLinearGradient(0,8,0,68);g.addColorStop(0,'#ffe58a');g.addColorStop(1,a);daire(x,50,38,31,g);x.fillStyle=k;for(let i=0;i<6;i++)x.fillRect(0,38+i*5.6,100,1+i*.65);x.fillStyle=b;for(let i=0;i<5;i++)x.fillRect(8+i*7,66+i*3.5,84-i*14,1.4)},
 cubuk(x,a,b){[22,44,30,62,50,66,38,56,26,40].forEach((h,i)=>{for(let y=0;y<h;y+=5.5){x.fillStyle=y>h*.62?'#fff':i%2?a:b;x.fillRect(5+i*9.2,68-y,7,4)}})},
 davul(x,a,b,k){x.fillStyle=b;x.fillRect(20,40,60,26);x.save();x.translate(50,66);x.scale(1,.3);daire(x,0,0,30,b);x.restore();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();for(let i=0;i<=6;i++)x.lineTo(20+i*10,i%2?68:44);x.stroke();x.save();x.translate(50,40);x.scale(1,.32);daire(x,0,0,32,a);daire(x,0,0,26,'#fff4e0');x.restore();
  for(const s of[1,-1]){kutu(x,50+s*20,21,3,42,1.5,a,s*.85);daire(x,50+s*4.5,34.5,4,'#fff')}for(const[u,v]of[[12,20],[88,20],[50,10]])yildiz(x,u,v,5,1.6,4,'#fff')}};
const stil=ad=>STIL[ad]||BOS;
// "Zehir (Motive Remix)" -> ["Zehir","Motive Remix"]
const parcala=ad=>{const m=ad.match(/^(.*?) \((.*)\)$/);return m?[m[1],m[2]]:[ad,'']};
const ciz=(s,boy)=>{
 const tv=document.createElement('canvas'),x=tv.getContext('2d'),{c:[a,b,k],m}=stil(s.ad),[ad,alt]=parcala(s.ad);tv.width=tv.height=boy;x.scale(boy/100,boy/100);
 const g=x.createLinearGradient(0,0,70,100);g.addColorStop(0,`color-mix(in srgb,${a} 34%,${k})`);g.addColorStop(1,k);x.fillStyle=g;x.fillRect(0,0,100,100);
 x.save();DESEN[m](x,a,b,k,!!alt);x.restore();
 // Remikslerde desen yatay şeritler halinde kayar
 if(alt){const e=document.createElement('canvas');e.width=e.height=boy;e.getContext('2d').drawImage(tv,0,0);[[12,5,7],[24,3,-9],[36,7,5],[50,4,-6],[58,3,10]].forEach(([y,h,d])=>{const q=boy/100;for(const w of[0,d>0?-100:100])x.drawImage(e,0,y*q,boy,h*q,d+w,y,100,h)})}
 const p=x.createLinearGradient(0,60,0,78);p.addColorStop(0,k+'00');p.addColorStop(1,k);x.fillStyle=p;x.fillRect(0,60,100,40);
 x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#fff';let f=15;do x.font=`800 ${f}px Unbounded,sans-serif`;while(x.measureText(ad).width>88&&(f-=.5)>5);
 x.fillText(ad,6,alt?86:92);if(alt){x.fillStyle=a;let h=5.6;do x.font=`800 ${h}px Figtree,sans-serif`;while(x.measureText(alt).width>88&&(h-=.2)>3);x.fillText(alt,6,94)}
 return tv;
};
window.SARKIKAPAK={ciz,stil,parcala};
}
