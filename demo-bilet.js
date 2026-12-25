// Bilet kapısı demosu. Karekod gerçekten okunur, imzası gerçekten denetlenir; kişiler ve cevaplar örnektir. Ağ isteği yapılmaz.
{
const $=i=>document.getElementById(i),{anahtar,biletler}=window.DEMO;
const KONSER=[{gun:'2027-05-16',no:'16',sehir:'Hamburg',ek:'Mayıs 2027, Barclays Arena',c:'#d6006c',t:'#fff'},{gun:'2027-05-17',no:'17',sehir:'Köln',ek:'Mayıs 2027, LANXESS Arena',c:'#fff0a3',t:'#43061f'}];
const KISI=[{ad:'gridkizi',not:'Blok 112',c:'#3f97ff',s:['Selam! Ben de Hamburg’a ilk kez geliyorum.','Kapı açılmadan bir saat önce orada olurum.','Olur, girişte buluşalım.']},{ad:'neon_turu',not:'Ayakta',c:'#f3d021',s:['Merhaba! En sevdiğin şarkı hangisi?','Ben Amatör’ü bekliyorum.','Konserde görüşürüz!']},{ad:'altinci.vites',not:'Blok 204',c:'#93d321',s:['Hey! Bandana takacak mısın?','Biz dört kişiyiz, sen de katıl.','Harika, o gün yazışırız.']},{ad:'pitlane.m',not:'Blok 108',c:'#ff8dec',s:['Merhaba, tanıştığıma sevindim!','Trenle geliyorum, sen?','Süper.']}];
const DENETIM=[['okundu','Kod okundu'],['imza','Bileti satıcı mı imzaladı?'],['konser','Bu konserin bileti mi?'],['tek','Daha önce kullanılmamış mı?']];
const kullanilan=new Set(['HAM-001180']);
let konser,akim,zaman=0,mesgul=false,yanlis=0,kilit=0,kisi,say=0,yuzey=0;
const el=(ad,yazi,sinif)=>{const x=document.createElement(ad);if(yazi!=null)x.textContent=yazi;if(sinif)x.className=sinif;return x};
const bekle=ms=>new Promise(r=>setTimeout(r,ms));

const git=n=>{if(n!==2)kapat();for(let i=0;i<5;i++)$('s'+i).hidden=i!==n;[...$('isik').children].forEach((l,i)=>{l.className=i<n?'bitti':i===n?'simdi':''});scrollTo(0,0);$('s'+n).querySelector('[tabindex="-1"]').focus({preventScroll:true})};
for(let i=0;i<5;i++)$('isik').append(el('li'));$('isik').children[0].className='simdi';

const kart=(sinif,c,t,baslik,alt,kocan,tik)=>{const b=el('button','','bilet '+sinif),s=el('span'),k=el('span','','kocan');b.type='button';b.style.setProperty('--c',c);b.style.setProperty('--t',t);s.append(el('b',baslik),el('small',alt));k.append(kocan);b.append(s,k);b.onclick=tik;return b};
for(const k of KONSER)$('konserler').append(kart('konser',k.c,k.t,k.sehir,k.ek,k.no,()=>{konser=k;$('okubaslik').textContent=k.sehir+' biletini okut';git(1)}));

// Yaş
const yasi=d=>{const b=new Date(),y=new Date(d+'T00:00');return b.getFullYear()-y.getFullYear()-(b.getMonth()<y.getMonth()||b.getMonth()===y.getMonth()&&b.getDate()<y.getDate())};
$('dogum').max=new Date().toISOString().slice(0,10);
$('yasform').onsubmit=e=>{e.preventDefault();const y=yasi($('dogum').value);if(!(y>=0&&y<108)){$('yasdurum').textContent='Tarihi kontrol et.';return}
 if(y<18){$('yasdurum').textContent='Mesajlaşma 18 yaşından küçüklere kapalı. Konseri işaretlemeye ve blogda yazmaya devam edebilirsin.';return}
 $('yasdurum').textContent='';temizle();git(2)};

// Karekod çizimi: modüller veriden gelir
const nokta=b=>{const s=[...b.h].map(h=>parseInt(h,16).toString(2).padStart(4,'0')).join('');return(x,y)=>s[y*b.n+x]==='1'};
const ciz=(b,t,kat)=>{const q=nokta(b),x=t.getContext('2d',{willReadFrequently:true}),n=b.n+8;t.width=t.height=n*kat;x.fillStyle='#fff';x.fillRect(0,0,n*kat,n*kat);x.fillStyle='#000';for(let j=0;j<b.n;j++)for(let i=0;i<b.n;i++)if(q(i,j))x.fillRect((i+4)*kat,(j+4)*kat,kat,kat);return x};
const svg=b=>{const q=nokta(b),N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');let d='';for(let j=0;j<b.n;j++)for(let i=0;i<b.n;i++)if(q(i,j))d+=`M${i} ${j}h1v1h-1z`;s.setAttribute('viewBox',`-2 -2 ${b.n+4} ${b.n+4}`);s.setAttribute('aria-hidden','true');s.setAttribute('shape-rendering','crispEdges');p.setAttribute('d',d);s.append(p);return s};
for(const b of biletler)$('biletler').append(kart('',{ham:'#93d321',kol:'#fff0a3',sah:'#ff4053',kul:'#9d66ff'}[b.id],'#fff',b.ad,`${b.sehir}, ${b.gun}`,svg(b),()=>ornek(b)));

// Denetim ışıkları
const temizle=()=>{$('denetim').replaceChildren(...DENETIM.map(([id,ad])=>{const l=el('li'),s=el('span',ad);l.id='d-'+id;l.append(el('i'),s);return l}));$('okudurum').textContent='';$('okudurum').className='durum';$('vizor').className='vizor'};
const isaret=(id,iyi,not)=>{const l=$('d-'+id);l.className=iyi?'iyi':'red';l.firstChild.textContent=iyi?'✓':'✕';if(not)l.lastChild.append(el('small',not))};
const dur=(yazi)=>{$('vizor').classList.remove('tara');$('vizor').classList.add('red');$('okudurum').textContent=yazi;$('okudurum').className='durum kotu';mesgul=false};
const coz=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const genel=crypto.subtle.importKey('jwk',anahtar,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);

const denetle=async metin=>{
 temizle();$('vizor').classList.add('tara');await bekle(350);isaret('okundu',true);
 const p=metin.split('.');
 if(p.length!==3||p[0]!=='MNF1'){isaret('imza',false,'Bu bir demo bileti değil');dur('Bu kodu doğrulayamıyoruz. Gerçek biletler için satıcının izni gerekiyor, demoda örnek biletleri kullan.');return}
 await bekle(450);let v,iyi=false;try{iyi=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},await genel,coz(p[2]),new TextEncoder().encode(p[0]+'.'+p[1]));v=JSON.parse(new TextDecoder().decode(coz(p[1])))}catch{}
 if(!iyi){isaret('imza',false,'İmza biletle uyuşmuyor');dur('Bu biletin bilgileri değiştirilmiş, kapı açılmadı.');return}
 isaret('imza',true);await bekle(450);
 if(v.k!==konser.gun){isaret('konser',false,(KONSER.find(k=>k.gun===v.k)?.sehir||'Başka bir konser')+' bileti');dur('Bilet gerçek ama '+konser.sehir+' konserinin değil.');return}
 isaret('konser',true,konser.sehir);await bekle(450);
 if(kullanilan.has(v.n)){isaret('tek',false,'Bir hesaba bağlanmış');dur('Bu bilet daha önce kullanılmış. Bir bilet yalnız bir hesapta çalışır.');return}
 isaret('tek',true);kullanilan.add(v.n);$('vizor').className='vizor iyi';await ac(v.y)};
const ac=async yer=>{$('okudurum').textContent='Bilet doğrulandı.';await bekle(900);mesgul=false;$('acbaslik').textContent=konser.sehir+' kapısı açıldı';$('acyazi').textContent=`Biletin doğrulandı (${yer}). Artık aynı konsere gelenlere arkadaşlık isteği gönderebilirsin.`;kisiler();git(3)};

// Örnek bilet: karekod tuvale çizilir, jsQR ile piksellerden okunur
const ornek=async b=>{if(mesgul)return;mesgul=true;kapat();yol(true);temizle();$('vizoryazi').hidden=true;const t=$('tuval'),x=ciz(b,t,6);t.hidden=false;$('vizor').classList.add('tara');$('vizor').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});await bekle(700);
 const r=jsQR(x.getImageData(0,0,t.width,t.height).data,t.width,t.height);if(!r)return dur('Kod okunamadı, tekrar dene.');await denetle(r.data)};

// Kamera: görüntü yalnız bu sayfada işlenir
const kapat=()=>{yuzey++;clearTimeout(zaman);akim?.getTracks().forEach(t=>t.stop());akim=null;$('video').hidden=true;$('video').srcObject=null;$('kamera').textContent='Kamerayı aç';if($('tuval').hidden)$('vizoryazi').hidden=false;$('vizor').classList.remove('tara')};
$('kamera').onclick=async()=>{
 if(akim){kapat();return}if(mesgul)return;temizle();$('tuval').hidden=true;const benim=++yuzey;
 try{const a=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280}},audio:false});if(benim!==yuzey){a.getTracks().forEach(t=>t.stop());return}akim=a}
 catch(e){$('vizoryazi').hidden=false;$('okudurum').textContent=e.name==='NotAllowedError'?'Kamera izni verilmedi. Tarayıcı ayarından izin verebilir ya da PNR ile devam edebilirsin.':'Kamera açılamadı. PNR ile devam edebilirsin.';$('okudurum').className='durum kotu';return}
 const v=$('video');v.srcObject=akim;v.hidden=false;$('vizoryazi').hidden=true;$('kamera').textContent='Kamerayı kapat';$('vizor').classList.add('tara');await v.play().catch(()=>{});
 const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
 const tara=()=>{if(!akim)return;const k=Math.min(v.videoWidth,v.videoHeight);if(k){c.width=c.height=Math.min(k,640);x.drawImage(v,(v.videoWidth-k)/2,(v.videoHeight-k)/2,k,k,0,0,c.width,c.width);const r=jsQR(x.getImageData(0,0,c.width,c.width).data,c.width,c.width,{inversionAttempts:'dontInvert'});if(r?.data){mesgul=true;kapat();denetle(r.data);return}}zaman=setTimeout(tara,140)};tara()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&akim)kapat()});

// PNR: beş yanlış denemeden sonra kapanır
const yol=k=>{$('kamerayol').hidden=!k;$('pnryol').hidden=k;$('pnryol').style.display=k?'none':'grid';$('kamerayol').style.display=k?'grid':'none';for(const[i,v]of[['y-kamera',k],['y-pnr',!k]]){$(i).setAttribute('aria-pressed',v);$(i).className=v?'':'ikinci'}};
$('y-kamera').onclick=()=>{if(!mesgul){temizle();yol(true)}};$('y-pnr').onclick=()=>{if(!mesgul){kapat();temizle();yol(false)}};yol(true);
$('pnryol').onsubmit=async e=>{e.preventDefault();if(mesgul)return;const h=y=>{$('okudurum').textContent=y;$('okudurum').className='durum kotu'};temizle();
 if(Date.now()<kilit){h(`Çok fazla yanlış deneme oldu. ${Math.ceil((kilit-Date.now())/1000)} saniye sonra tekrar dene.`);return}
 mesgul=true;await bekle(600);
 if($('pnr').value.trim().toUpperCase()!=='MNF7K2'||$('soyad').value.trim().toLocaleLowerCase('tr')!=='deneme'){mesgul=false;if(++yanlis>=5){yanlis=0;kilit=Date.now()+30000;h('Beş yanlış deneme oldu, giriş 30 saniye kapandı.')}else h(`PNR ve soyadı eşleşmiyor. Kalan deneme: ${5-yanlis}`);return}
 isaret('okundu',true,'PNR bulundu');await bekle(350);isaret('imza',true);await bekle(350);
 if(konser.gun!=='2027-05-16'){isaret('konser',false,'Hamburg bileti');dur('Bilet gerçek ama '+konser.sehir+' konserinin değil.');return}
 isaret('konser',true,konser.sehir);await bekle(350);if(kullanilan.has('PNR')){isaret('tek',false,'Bir hesaba bağlanmış');dur('Bu bilet daha önce kullanılmış. Bir bilet yalnız bir hesapta çalışır.');return}
 kullanilan.add('PNR');isaret('tek',true);await ac('Blok 112')};

// Arkadaşlık isteği ve sohbet
const kisiler=()=>$('kisiler').replaceChildren(...KISI.filter(k=>k.d!=='engelli').map(k=>{const d=el('div','','kisi'),i=el('i',k.ad[0].toUpperCase()),a=el('div'),s=el('div','','sira'),b=el('button',k.d==='arkadas'?'Mesaj yaz':k.d==='bekliyor'?'İstek gönderildi':'Arkadaşlık isteği gönder');d.style.setProperty('--c',k.c);i.setAttribute('aria-hidden','true');a.append(el('h3',k.ad),el('small',`Bileti doğrulandı, ${k.not}`));b.type='button';b.disabled=k.d==='bekliyor';if(k.d!=='arkadas')b.className='ikinci';
 b.onclick=async()=>{if(k.d==='arkadas'){sohbet(k);return}k.d='bekliyor';kisiler();await bekle(1600);if(k.d==='bekliyor'){k.d='arkadas';kisiler()}};s.append(b);d.append(i,a,s);return d}));
const balon=(y,s)=>{const p=el('p',y,s);$('akis').append(p);$('akis').scrollTop=1e6};
const sohbet=k=>{kisi=k;say=0;$('kimle').textContent=k.ad;$('akis').replaceChildren();$('mesaj').disabled=false;git(4);balon('Telefon numarası, adres ve bağlantı paylaşılamaz.','sis');balon(k.s[0])};
const yasak=m=>/https?:|www\.|\b[\w-]+\.(com|net|org|me|gg|de|tr)\b|@\w{3,}/i.test(m)||(m.match(/\d/g)||[]).length>=7;
$('yazform').onsubmit=async e=>{e.preventDefault();const m=$('mesaj').value.trim(),k=kisi;if(!m||k.d!=='arkadas')return;if(yasak(m)){balon('Mesaj gönderilmedi. Güvenliğin için iletişim bilgisi ve bağlantı paylaşımı kapalı.','sis');return}
 balon(m,'ben');$('mesaj').value='';const c=k.s[++say]||'Bu demo burada bitiyor, gerçek cevaplar gerçek hayranlardan gelecek.';await bekle(1100);if(kisi===k&&k.d==='arkadas'&&!$('s4').hidden)balon(c)};
$('bildir').onclick=()=>balon('Bildirimin alındı. Gerçek sürümde konuşma yönetim sayfasına düşer.','sis');
$('engelle').onclick=()=>{kisi.d='engelli';kisiler();git(3)};
$('listeye').onclick=()=>{kisiler();git(3)};
temizle();
}
