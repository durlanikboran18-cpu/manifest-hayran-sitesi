// Hikâye kaseti (ana sayfa, #yolculuk): grubun yolculuğu dokuz dönem halinde bir kasete kayıtlıdır.
// Bant sürüklenince ya da tuşlara basılınca kaset o döneme sarılır, dönemin metni ve kayıtları açılır.
// Hareketli her katman yalnız transform ve opacity değiştirir. Hareketi azaltan ziyaretçide kaset sarmadan atlar.
Object.assign(window.DIL,{
"Dönem dönem manifest":["manifest, era by era","manifest, Ära für Ära","manifest, époque par époque"],
"Bandı sürükle ya da tuşlara bas, kaset o döneme sarılsın.":["Drag the tape or press a key, and the cassette winds to that era.","Zieh am Band oder drück eine Taste, dann spult die Kassette zu dieser Ära.","Fais glisser la bande ou appuie sur une touche : la cassette s’enroule jusqu’à l’époque choisie."],
"Dönemler":["Eras","Ären","Époques"],
"Önceki döneme sar":["Rewind to the previous era","Zur vorigen Ära zurückspulen","Rembobiner jusqu’à l’époque précédente"],
"Sonraki döneme sar":["Wind to the next era","Zur nächsten Ära vorspulen","Avancer jusqu’à l’époque suivante"],
"Oynat":["Play","Abspielen","Lecture"],
"Durdur":["Stop","Stopp","Arrêter"],
"A yüzü":["Side A","Seite A","Face A"],
"B yüzü":["Side B","Seite B","Face B"],
"Nisan 2024 – Ocak 2025":["April 2024 – January 2025","April 2024 – Januar 2025","avril 2024 – janvier 2025"],
"Şubat – Mayıs 2025":["February – May 2025","Februar – Mai 2025","février – mai 2025"],
"Haziran – Eylül 2025":["June – September 2025","Juni – September 2025","juin – septembre 2025"],
"Ekim – Aralık 2025":["October – December 2025","Oktober – Dezember 2025","octobre – décembre 2025"],
"Şubat – Nisan 2026":["February – April 2026","Februar – April 2026","février – avril 2026"],
"Mayıs – Haziran 2026":["May – June 2026","Mai – Juni 2026","mai – juin 2026"],
"Temmuz – Ağustos 2026":["July – August 2026","Juli – August 2026","juillet – août 2026"],
"Ekim – Aralık 2026":["October – December 2026","Oktober – Dezember 2026","octobre – décembre 2026"],
"Big5 dönemi":["The Big5 era","Die Big5-Zeit","L’époque Big5"],
"Ortada henüz grup yoktu, bir fikir ve binlerce başvuru vardı. Kampın sonunda altı isim kaldı.":["There was no group yet, just an idea and thousands of applications. By the end of the camp, six names remained.","Es gab noch keine Gruppe, nur eine Idee und Tausende Bewerbungen. Am Ende des Camps blieben sechs Namen.","Il n’y avait pas encore de groupe, juste une idée et des milliers de candidatures. À la fin du camp, il restait six noms."],
"İlk şarkılar":["The first songs","Die ersten Songs","Les premières chansons"],
"Dört ayda dört şarkı. KTS ve Snap, Türkiye listesinde ilk ona girdi.":["Four songs in four months. KTS and Snap reached the top ten in Turkey.","Vier Songs in vier Monaten. KTS und Snap kamen in der Türkei in die Top Ten.","Quatre chansons en quatre mois. KTS et Snap sont entrées dans le top 10 en Turquie."],
"Manifestival yazı":["The Manifestival summer","Der Manifestival-Sommer","L’été Manifestival"],
"İlk albüm çıktı, aynı adla kendi festivallerini kurdular. Yaz bitene kadar sahneden inmediler.":["The first album came out, and they started their own festival with the same name. They stayed on stage all summer.","Das erste Album erschien, und sie gründeten ihr eigenes Festival mit demselben Namen. Den ganzen Sommer standen sie auf der Bühne.","Le premier album est sorti et elles ont créé leur propre festival du même nom. Elles ont passé l’été sur scène."],
"Manifestival, ilk albüm":["Manifestival, first album","Manifestival, erstes Album","Manifestival, premier album"],
"Manifestival, Life Park":["Manifestival, Life Park","Manifestival, Life Park","Manifestival, Life Park"],
"Rüya ve Amatör":["Rüya and Amatör","Rüya und Amatör","Rüya et Amatör"],
"Albümden sonraki ilk şarkılar. Amatör beş numaraya çıktı, ardından İngilizcesi de geldi.":["The first songs after the album. Amatör reached number five, and an English version followed.","Die ersten Songs nach dem Album. Amatör stieg auf Platz fünf, danach kam auch die englische Fassung.","Les premières chansons après l’album. Amatör est montée à la cinquième place, puis la version anglaise a suivi."],
"Birinci yıl":["Year one","Das erste Jahr","La première année"],
"Birinci yaşlarını Başrol Sensin ile kutladılar. Daha İyi, Türkiye listesinde bir numara oldu.":["They marked their first anniversary with Başrol Sensin. Daha İyi went to number one in Turkey.","Ihren ersten Geburtstag feierten sie mit Başrol Sensin. Daha İyi wurde in der Türkei Nummer eins.","Elles ont fêté leur premier anniversaire avec Başrol Sensin. Daha İyi est devenue numéro un en Turquie."],
"Arena geceleri":["Arena nights","Arena-Nächte","Les nuits d’arène"],
"Ajda Pekkan’lı Hileli bir numaradayken Ülker Arena’da dört gece çaldılar. 50.000’den fazla kişi geldi.":["Hileli with Ajda Pekkan reached number one, and they played four nights at Ülker Arena. More than 50,000 people came.","Hileli mit Ajda Pekkan wurde Nummer eins, und sie spielten vier Abende in der Ülker Arena. Über 50.000 Menschen kamen.","Hileli avec Ajda Pekkan est devenue numéro un, et elles ont joué quatre soirs à l’Ülker Arena devant plus de 50 000 personnes."],
"Ülker Arena, dört gece":["Ülker Arena, four nights","Ülker Arena, vier Abende","Ülker Arena, quatre soirs"],
"Festival yazı":["The festival summer","Der Festivalsommer","L’été des festivals"],
"Toz Pembe bir numara oldu. Yaz, İstanbul’dan Priştine’ye ve İzmir’e festivallerle geçti.":["Toz Pembe went to number one. The summer was all festivals, from Istanbul to Pristina and Izmir.","Toz Pembe wurde Nummer eins. Der Sommer verging auf Festivals, von Istanbul über Pristina bis Izmir.","Toz Pembe est devenue numéro un. L’été s’est passé en festivals, d’Istanbul à Pristina et Izmir."],
"Manifestival, İzmir":["Manifestival, Izmir","Manifestival, Izmir","Manifestival, Izmir"],
"Dünyaya açılış":["Going global","Hinaus in die Welt","À la conquête du monde"],
"İlk İngilizce şarkıları Tralala çıktı, bir hafta sonra Wembley’deydiler. Yılı Almanya’da kapattılar.":["Tralala, their first English song, came out, and a week later they were at Wembley. They closed the year in Germany.","Tralala, ihr erster englischer Song, erschien, und eine Woche später standen sie in Wembley. Das Jahr beendeten sie in Deutschland.","Tralala, leur première chanson en anglais, est sortie, et une semaine plus tard elles étaient à Wembley. Elles ont fini l’année en Allemagne."],
"Boş bant":["Blank tape","Leeres Band","Bande vierge"],
"Kasetin bu bölümü henüz boş. Avrupa turnesi burada kaydedilecek.":["This part of the tape is still blank. The European tour will be recorded here.","Dieser Teil der Kassette ist noch leer. Hier wird die Europatour aufgenommen.","Cette partie de la cassette est encore vierge. La tournée européenne sera enregistrée ici."]
});
window.KASET=({$,t,sarkilar,sarkiAc,konser})=>{
const kok=$('kaset'),K=window.SARKIKAPAK,ay=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const gunYaz=g=>{const[y,a,d]=g.split('-');return`${+d} ${ay[a-1]} ${y}`};
// Dönemler. bas: başladığı ay (yıl, ay). iz: kayıtlar [ad, tarih, bağlantı]; bağlantısı olmayan ad şarkı listelerinde varsa o şarkıyı açar.
const DONEM=[
 {ad:'Big5 dönemi',ne:'Nisan 2024 – Ocak 2025',bas:[2024,4],c:'#3f97ff',yazi:'Ortada henüz grup yoktu, bir fikir ve binlerce başvuru vardı. Kampın sonunda altı isim kaldı.',
  iz:[['Fikir duyuruluyor','9 Nisan 2024'],['15 aday kampta','8 Ekim 2024'],['Altı isim okundu','30 Ocak 2025']],git:'#big5',dugme:'Big5 günlüğünü aç'},
 {ad:'İlk şarkılar',ne:'Şubat – Mayıs 2025',bas:[2025,2],c:'#93d321',yazi:'Dört ayda dört şarkı. KTS ve Snap, Türkiye listesinde ilk ona girdi.',
  iz:[['Zamansızdık','7 Şubat 2025'],['İlk konser','16 Şubat 2025','#album-ilk'],['Arıyo','Nisan 2025'],['KTS','Mayıs 2025'],['Snap','Mayıs 2025']]},
 {ad:'Manifestival yazı',ne:'Haziran – Eylül 2025',bas:[2025,6],c:'#f3d021',yazi:'İlk albüm çıktı, aynı adla kendi festivallerini kurdular. Yaz bitene kadar sahneden inmediler.',
  iz:[['Manifestival, ilk albüm','13 Haziran 2025','#sarkilar'],['Manifestival, Life Park','28 Haziran 2025'],['Harbiye','19 Temmuz 2025','#album-harbiye'],['İstanbul Festivali','1 Ağustos 2025','#album-yenikapi'],['KüçükÇiftlik Park','6 Eylül 2025']]},
 {ad:'Rüya ve Amatör',ne:'Ekim – Aralık 2025',bas:[2025,10],c:'#ff8dec',yazi:'Albümden sonraki ilk şarkılar. Amatör beş numaraya çıktı, ardından İngilizcesi de geldi.',
  iz:[['Rüya','2 Ekim 2025'],['Amatör','5 Aralık 2025'],['Amateur','19 Aralık 2025']]},
 {ad:'Birinci yıl',ne:'Şubat – Nisan 2026',bas:[2026,2],c:'#ff4053',yazi:'Birinci yaşlarını Başrol Sensin ile kutladılar. Daha İyi, Türkiye listesinde bir numara oldu.',
  iz:[['Başrol Sensin','13 Şubat 2026'],['Manifest (Arem & Arman Remix)','27 Şubat 2026'],['Zehir (Arem & Arman Remix)','6 Mart 2026'],['Daha İyi','3 Nisan 2026']]},
 {ad:'Arena geceleri',ne:'Mayıs – Haziran 2026',bas:[2026,5],c:'#9d66ff',yazi:'Ajda Pekkan’lı Hileli bir numaradayken Ülker Arena’da dört gece çaldılar. 50.000’den fazla kişi geldi.',
  iz:[['Hileli','8 Mayıs 2026'],['Ülker Arena, dört gece','15 Mayıs 2026','#album-ulker'],['Rotterdam','13 Haziran 2026','#album-rotterdam']]},
 {ad:'Festival yazı',ne:'Temmuz – Ağustos 2026',bas:[2026,7],c:'#ff8a3d',yazi:'Toz Pembe bir numara oldu. Yaz, İstanbul’dan Priştine’ye ve İzmir’e festivallerle geçti.',
  iz:[['Toz Pembe','3 Temmuz 2026'],['Manifestival XL','10 Temmuz 2026'],['pVg (manifest Live Remix)','24 Temmuz 2026'],['Sunny Hill','31 Temmuz 2026','#album-sunnyhill'],['Manifestival, İzmir','28 Ağustos 2026']]},
 {ad:'Dünyaya açılış',ne:'Ekim – Aralık 2026',bas:[2026,10],c:'#ff4f9e',yazi:'İlk İngilizce şarkıları Tralala çıktı, bir hafta sonra Wembley’deydiler. Yılı Almanya’da kapattılar.',
  iz:[['Tralala','9 Ekim 2026'],['Wembley','16 Ekim 2026','#album-wembley'],['Düsseldorf','12 Aralık 2026'],['Münih','24 Aralık 2026']]},
 {ad:'Boş bant',ne:'Mayıs 2027',bas:[2027,5],c:'#e6dde8',bos:1,yazi:'Kasetin bu bölümü henüz boş. Avrupa turnesi burada kaydedilecek.',
  iz:konser.filter(k=>!k.konuk).map(k=>[k.sehir,gunYaz(k.gun)]),git:'#biletler',dugme:'Biletlere bak'}];
// CEVIR: B yüzünün başladığı dönem. PAY: durulunca okuma çizgisi dönemin bu kadar içinde kalır. SURE: oynatırken bir dönem
const N=DONEM.length,CEVIR=4,PAY=.04,SON=N-.02,SURE=9000;
const kod=i=>i<CEVIR?`A${i+1}`:`B${i-CEVIR+1}`,yuzu=p=>p<CEVIR?0:1;
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const azalt=matchMedia('(prefers-reduced-motion:reduce)'),sakin=()=>azalt.matches||document.documentElement.classList.contains('ef-kapali');
const im=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const OYNAT='M7 4.5v15l12.5-7.5z',DURDUR='M6 5h4.5v14H6zM13.5 5H18v14h-4.5z';

// Banttaki ses izi: her dönemin çizimi hep aynı, boş bantta düz çizgi
const iz=(i,bos)=>{if(bos)return'M0 32H300';let r=i*977+13,s='';const rnd=()=>(r=r*16807%2147483647)/2147483647;
 for(let x=3;x<300;x+=6){const h=2+24*(.25+.75*Math.abs(Math.sin(x*.021*(1+i%3)+i)))*(.35+.65*rnd());s+=`M${x} ${(32-h).toFixed(1)}v${(h*2).toFixed(1)}`}return s};
const vida=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#0b080d" stroke="#ffffff38" stroke-width="1.5"/><path d="M${x-4.5} ${y}h9M${x} ${y-4.5}v9" stroke="#ffffff66" stroke-width="2"/>`;
const GOVDE='M26 2H614Q638 2 638 26V378Q638 402 614 402H26Q2 402 2 378V26Q2 2 26 2Z';
const makara=s=>`<div class="kst-makara ${s}"><i class="kst-sargi"></i><svg class="kst-gobek" viewBox="-50 -50 100 100"><circle r="47" fill="#f4eef6"/><circle r="30" fill="#0b080d"/>${[0,60,120,180,240,300].map(a=>`<path d="M-4.5-31h9v13h-9z" fill="#f4eef6" transform="rotate(${a})"/>`).join('')}<path d="M-3-45h6v11h-6z" style="fill:var(--e)"/></svg></div>`;
kok.innerHTML=`<div class="kst-isik" aria-hidden="true"><i></i><i></i></div>
<div class="kst-duzen">
<div class="kst-yer" aria-hidden="true"><div class="kst-kaset">
 <svg class="kst-arka" viewBox="0 0 640 404"><path d="${GOVDE}" fill="#17111b"/><path d="${GOVDE}" style="fill:var(--e)" opacity=".1"/><g fill="none" stroke="#5b3d33" stroke-width="3"><path d="M52 352 98 215M588 352 542 215M52 366H588"/></g><g fill="#2c2331" stroke="#ffffff40" stroke-width="2"><circle cx="52" cy="354" r="13"/><circle cx="588" cy="354" r="13"/></g></svg>
 ${makara('sol')}${makara('sag')}
 <svg class="kst-on" viewBox="0 0 640 404"><defs><linearGradient id="kst-cam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity=".03"/><stop offset=".48" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <path d="M132 402 152 326H488L508 402Z" fill="#0d0910e8" stroke="#ffffff2e" stroke-width="2"/><circle cx="214" cy="372" r="11" fill="#000" stroke="#ffffff40" stroke-width="2"/><circle cx="426" cy="372" r="11" fill="#000" stroke="#ffffff40" stroke-width="2"/><rect x="296" y="352" width="48" height="26" rx="4" fill="#5b3d33"/>
  <path d="${GOVDE}" fill="url(#kst-cam)"/><path d="${GOVDE}" fill="none" style="stroke:var(--e)" stroke-width="4"/><path d="M28 11H612Q629 11 629 28V376Q629 393 612 393H28Q11 393 11 376V28Q11 11 28 11Z" fill="none" stroke="#ffffff1f" stroke-width="1.5"/>
  ${vida(27,27)}${vida(613,27)}${vida(27,377)}${vida(613,377)}${vida(320,306)}</svg>
 <div class="kst-etiket"><b></b><p><strong></strong><span></span></p><i></i></div>
</div></div>
<div class="kst-bant" aria-hidden="true"><div class="kst-serit"></div><i class="kst-igne"></i></div>
<div class="kst-tuslar" role="group"><div class="kst-sayac" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`${i===2?'<em>.</em>':''}<span><i>${'0123456789'.split('').join('<br>')}</i></span>`).join('')}</div>
 <button type="button" data-is="geri">${im('M12 5v14L2.500 12zM21.500 5v14L12 12z')}</button><button type="button" data-is="oynat">${im(OYNAT)}<span></span></button><button type="button" data-is="ileri">${im('M12 5v14l9.500-7zM2.500 5v14l9.500-7z')}</button><button type="button" data-is="cevir">${im('M7 3 2 8l5 5V9.500h13v-3H7zM17 11l5 5-5 5v-3.500H4v-3h13z')}<span></span></button></div>
<div class="kst-donem"></div>
<p class="kst-ses" role="status"></p>
</div>`;
const bul=s=>kok.querySelector(s),kaset=bul('.kst-kaset'),yer=bul('.kst-yer'),bant=bul('.kst-bant'),serit=bul('.kst-serit'),igne=bul('.kst-igne'),panel=bul('.kst-donem'),ses=bul('.kst-ses');
const sargi=[...kok.querySelectorAll('.kst-sargi')],gobek=[...kok.querySelectorAll('.kst-gobek')],hane=[...kok.querySelectorAll('.kst-sayac span i')],isik=[...bul('.kst-isik').children];
const tus=Object.fromEntries([...kok.querySelectorAll('[data-is]')].map(b=>[b.dataset.is,b]));

let poz=PAY,akt=-1,yuz=0,oynar=false,gidis=null,kare=0,son=0,aci=[0,0],W=300,bas=0,gorunur=false,tanitildi=false,cevirme=null,sayi='';
// Dolu ve boş makaranın yarıçapı (kaset çizimindeki birimle); alanların toplamı sabit kalır
const RD=118,RB=54,cap=f=>Math.sqrt(RB*RB+f*(RD*RD-RB*RB));
const kesir=p=>yuz?(p-CEVIR)/(N-CEVIR):p/CEVIR;
const yerles=()=>{
 const f=Math.min(1,Math.max(0,kesir(poz)));
 [1-f,f].forEach((v,i)=>{sargi[i].style.transform=`scale(${(cap(v)/RD).toFixed(4)})`;gobek[i].style.transform=`rotate(${aci[i].toFixed(3)}rad)`});
 serit.style.transform=`translate3d(${(bas-poz*W).toFixed(1)}px,0,0)`;
 // Sayaç, okuma çizgisinin altındaki ayı gösterir
 const i=Math.min(N-1,Math.floor(poz)),a=([y,m])=>y*12+m-1,x=a(DONEM[i].bas),z=i<N-1?a(DONEM[i+1].bas):x,o=x+Math.floor((z-x)*(poz-i)),s=String(o%12+1).padStart(2,'0')+(o/12|0);
 if(s!==sayi){sayi=s;[...s].forEach((h,k)=>hane[k].style.transform=`translateY(${-h*10}%)`)}
};
const etiketYaz=()=>{const d=DONEM[akt];kaset.style.setProperty('--e',d.c);bul('.kst-etiket b').textContent=yuz?'B':'A';bul('.kst-etiket strong').textContent=t(d.ad);bul('.kst-etiket span').textContent=t(d.ne)};
const tusYaz=()=>{tus.geri.disabled=akt===0;tus.ileri.disabled=akt===N-1;tus.cevir.lastChild.textContent=t(yuzu(akt)?'A yüzü':'B yüzü')};
// Uzağa sararken kaset yola çıkarken döner, sürüklerken yüz değiştiği anda
const olacak=()=>yuzu(gidis&&!gidis.kay?gidis.b:poz);
const cevir=()=>{
 // Kaset dönerken yalnız yan durduğu anda yeni yüzün etiketi ve sargısı takılır
 const tak=()=>{yuz=olacak();etiketYaz();yerles()};
 if(sakin()||!kaset.animate){tak();return}
 const y=olacak()?1:-1;cevirme=kaset.animate([{transform:'none'},{transform:`rotateY(${90*y}deg) scale(.94)`}],{duration:190,easing:'ease-in'});
 cevirme.onfinish=()=>{tak();cevirme=kaset.animate([{transform:`rotateY(${-90*y}deg) scale(.94)`},{transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.9,.3,1.1)'});cevirme.onfinish=()=>{cevirme=null;if(yuz!==olacak())cevir()}};
};
const ac=(i,soyle)=>{
 if(i!==akt){akt=i;const d=DONEM[i];
  [...panel.children].forEach((e,j)=>e.classList.toggle('on',j===i));[...serit.children].forEach((e,j)=>e.classList.toggle('on',j===i));
  const[a,b]=isik[0].classList.contains('on')?[isik[0],isik[1]]:[isik[1],isik[0]];b.style.setProperty('--e',d.c);b.classList.add('on');a.classList.remove('on');kok.style.setProperty('--e',d.c);
  etiketYaz();tusYaz()}
 if(soyle)ses.textContent=`${kod(i)}, ${t(DONEM[i].ad)}, ${t(DONEM[i].ne)}`;
};
const sar=(yeni,dt)=>{const d=yeni-poz;poz=yeni;
 // Çok hızlı sararken dişler titremesin diye dönüş hızı sınırlanır
 const f=Math.min(1,Math.max(0,kesir(poz)));[1-f,f].forEach((v,i)=>{const a=-d*1500/cap(v),en=dt*.02;aci[i]=(aci[i]+Math.min(en,Math.max(-en,a)))%(Math.PI*2)});
 if(yuz!==olacak()&&!cevirme)cevir();yerles()};
const adim=an=>{
 kare=0;const dt=son?Math.min(60,an-son):16;son=an;
 if(gidis){const g=gidis;g.s+=dt;const u=Math.min(1,g.s/g.sure),e=g.kay?1-(1-u)**3:u<.5?4*u*u*u:1-(-2*u+2)**3/2;sar(g.a+(g.b-g.a)*e,dt);if(g.kay)ac(Math.floor(poz));if(u===1)gidis=null}
 else if(oynar){const y=Math.min(SON,poz+dt/SURE);sar(y,dt);ac(Math.floor(poz));if(y===SON)oynat(false)}
 surdur();
};
const surdur=()=>{if((gidis||oynar)&&!kare){kare=requestAnimationFrame(adim)}else if(!gidis&&!oynar)son=0};
const git=(b,{kay=false}={})=>{
 b=Math.min(SON,Math.max(PAY,b));if(!kay)ac(Math.floor(b),true);
 if(sakin()){gidis=null;poz=b;yuz=yuzu(b);etiketYaz();ac(Math.floor(b));yerles();return}
 gidis={a:poz,b,s:0,kay,sure:kay?650:Math.min(1900,520+300*Math.abs(b-poz))};surdur()};
const oynat=v=>{oynar=v&&!sakin();if(oynar&&poz>=SON-.01)git(0);tus.oynat.setAttribute('aria-pressed',oynar);tus.oynat.querySelector('path').setAttribute('d',oynar?DURDUR:OYNAT);tus.oynat.lastChild.textContent=t(oynar?'Durdur':'Oynat');surdur()};

// Galeri gizliyken albüm bağlantıları düz yazı olur
const kapali=l=>!!l?.startsWith('#album-')&&!!window.DEPO?.gizli?.includes('galeri');
const yaz=()=>{
 kok.setAttribute('aria-label',t('Dönemler'));bul('.kst-tuslar').setAttribute('aria-label',t('Dönemler'));
 tus.geri.setAttribute('aria-label',t('Önceki döneme sar'));tus.ileri.setAttribute('aria-label',t('Sonraki döneme sar'));
 serit.innerHTML=DONEM.map((d,i)=>`<div class="kst-parca${d.bos?' bos':''}" style="--e:${d.c}"><span><b>${kod(i)}</b> ${t(d.ad)}</span><svg viewBox="0 0 300 64" preserveAspectRatio="none"><path d="${iz(i,d.bos)}"/></svg></div>`).join('');
 panel.innerHTML=DONEM.map(d=>`<article${d.bos?' class="bos"':''} style="--e:${d.c}"><p class="kst-ne">${t(d.ne)}</p><h3>${t(d.ad)}</h3><p>${t(d.yazi)}</p><ol>${d.iz.map(([ad,ne,link],n)=>{
  if(kapali(link))link='';
  const sarki=!link&&sarkilar.some(s=>s.ad===ad),[a,e]=sarki?K.parcala(ad):[t(ad),''],ic=`${sarki?`<i class="kst-kapak" data-kapak="${kac(ad)}"></i>`:''}<b>${kac(a)}${e?` <small>${kac(e)}</small>`:''}</b><time>${t(ne)}</time>`;
  return`<li style="--n:${n}">${sarki||link?`<a href="${link||'#sarkilar'}"${sarki?` data-sarki="${kac(ad)}"`:''}>${ic}</a>`:`<div>${ic}</div>`}</li>`}).join('')}</ol>${d.git&&!kapali(d.git)?`<a class="pill" href="${d.git}">${t(d.dugme)}</a>`:''}</article>`).join('');
 const a=Math.max(0,akt);akt=-1;ac(a);oynat(oynar);kapakla();
};
// Küçük kapaklar yazı tipi hazır olunca çizilir
const kapakla=()=>document.fonts.load('800 40px Unbounded','Ağİş1').catch(()=>{}).then(()=>panel.querySelectorAll('[data-kapak]').forEach(e=>{e.append(K.ciz({ad:e.dataset.kapak},96));e.removeAttribute('data-kapak')}));

const olc=()=>{const b=bant.getBoundingClientRect(),k=yer.getBoundingClientRect();if(!b.width)return;W=serit.firstElementChild.offsetWidth;bas=k.x+k.width/2-b.x;igne.style.transform=`translateX(${bas}px)`;yerles()};
kok.addEventListener('click',e=>{
 const s=e.target.closest('[data-sarki]');if(s){e.preventDefault();sarkiAc(s.dataset.sarki);return}
 const b=e.target.closest('[data-is]');if(!b)return;const i=b.dataset.is;tanitildi=true;
 if(i==='oynat')oynat(!oynar);
 else git((i==='cevir'?(yuzu(akt)?0:CEVIR):akt+(i==='ileri'?1:-1))+PAY);
});
// Bandı ya da kaseti sürüklemek sarar, banttaki bir döneme dokunmak oraya götürür
let tut=null;
const basla=e=>{if(e.button||tut)return;tanitildi=true;gidis=null;tut={id:e.pointerId,x:e.clientX,ilk:e.clientX,poz,an:e.timeStamp,v:0,el:e.currentTarget,oynar,kaydi:false};tut.el.setPointerCapture(e.pointerId)};
const surukle=e=>{if(!tut||e.pointerId!==tut.id)return;const dx=e.clientX-tut.x,dt=Math.max(1,e.timeStamp-tut.an);
 if(!tut.kaydi){if(Math.abs(e.clientX-tut.ilk)<6)return;tut.kaydi=true;oynat(false)}
 tut.v=tut.v*.6+dx/dt*.4;tut.x=e.clientX;tut.an=e.timeStamp;sar(Math.min(SON,Math.max(0,poz-dx/W)),dt+8);ac(Math.floor(poz))};
const birak=e=>{if(!tut||e.pointerId!==tut.id)return;const u=tut;tut=null;
 if(u.kaydi){if(e.timeStamp-u.an<90&&Math.abs(u.v)>.15)git(poz-u.v*230/W,{kay:true});ses.textContent=`${kod(akt)}, ${t(DONEM[akt].ad)}`;return}
 if(e.type==='pointercancel')return;
 if(u.el===bant){const i=Math.floor(poz+(e.clientX-bant.getBoundingClientRect().x-bas)/W);if(i>=0&&i<N)git(i+PAY)}else oynat(!oynar)};
for(const el of[bant,yer]){el.addEventListener('pointerdown',basla);el.addEventListener('pointermove',surukle);el.addEventListener('pointerup',birak);el.addEventListener('pointercancel',birak)}

yaz();yerles();new ResizeObserver(olc).observe(bant);
document.addEventListener('visibilitychange',()=>{if(document.hidden)oynat(false)});
// Kaset ilk göründüğünde başa sarar; ekrandan çıkınca durur
new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;if(!gorunur){if(oynar)oynat(false);return}
 if(!tanitildi&&!sakin()){tanitildi=true;poz=CEVIR-.1;gidis={a:poz,b:PAY,s:-250,sure:1700};surdur()}},{threshold:.35}).observe(yer);
return{yaz};
};
