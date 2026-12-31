// Dans stüdyosu (#dans): resmî dans videosunu yavaşlatır, seçilen bölümü döndürür, öğrenilen bölümleri işaretler.
// Video siteye kopyalanmaz, YouTube'un kendi oynatıcısında çalar. İçerik güvenlik kuralı dış betiğe izin vermediği için
// oynatıcıya YouTube'un betiğiyle değil, aynı betiğin kullandığı postMessage iletileriyle komut verilir.
// Oynatıcının üstüne hiçbir şey konmaz ve görüntüsü değiştirilmez (YouTube kuralı).
// Yeni şarkı: SARKI'ya {ad: site.js'teki adıyla, v: video numarası, sn: videonun saniyesi, bpm}. Bölümler sekizlik sayılardan hesaplanır.
Object.assign(window.DIL,{
"Dans stüdyosu":["Dance studio","Tanzstudio","Studio de danse"],
"Koreografiyi bölüm bölüm öğren. Videoyu yavaşlat, zor yeri seç, oturana kadar dönsün.":["Learn the choreography piece by piece. Slow the video down, pick the hard part and let it loop until it sticks.","Lern die Choreografie Stück für Stück. Mach das Video langsamer, wähl die schwere Stelle und lass sie laufen, bis sie sitzt.","Apprends la chorégraphie morceau par morceau. Ralentis la vidéo, choisis le passage difficile et laisse-le tourner jusqu’à ce qu’il rentre."],
"Dans videoları grubun YouTube kanalından oynatılır. Tralala’nın baştan sona aynı tempoda bir dans videosu henüz yok, çıkınca eklenecek.":["The dance videos play from the group’s YouTube channel. Tralala has no dance video at one steady tempo yet. It will be added when there is one.","Die Tanzvideos laufen über den YouTube-Kanal der Gruppe. Für Tralala gibt es noch kein Tanzvideo in gleichbleibendem Tempo. Sobald es eins gibt, kommt es dazu.","Les vidéos de danse viennent de la chaîne YouTube du groupe. Tralala n’a pas encore de vidéo de danse à tempo constant. Elle sera ajoutée dès sa sortie."],
"Dansını öğren":["Learn the dance","Tanz lernen","Apprendre la danse"],
"Yavaşlat, tekrarla":["Slow it, loop it","Langsam, nochmal","Ralentis, répète"],
"Sahneye çık":["Hit the floor","Ab aufs Parkett","Entre en piste"],
"Koreografiyi yavaşlatarak bölüm bölüm öğren.":["Learn the moves slowly, part by part.","Lern die Schritte langsam, Teil für Teil.","Apprends les pas lentement, partie par partie."],
"Öğrendiğin dans: {0} / {1}":["Dances learned: {0} / {1}","Tänze gelernt: {0} / {1}","Danses apprises : {0} / {1}"],
"Başlamadın":["Not started","Noch nicht begonnen","Pas commencé"],
"{0} / {1} bölüm":["{0} / {1} parts","{0} / {1} Teile","{0} / {1} parties"],
"Tamamladın":["Completed","Geschafft","Terminé"],
"Hız":["Speed","Tempo","Vitesse"],
"Ne dönsün?":["What to loop","Was soll laufen?","Que répéter ?"],
"Bu bölüm":["This part","Dieser Teil","Cette partie"],
"Baştan buraya":["Start to here","Anfang bis hier","Du début à ici"],
"Tamamı":["Whole dance","Ganzer Tanz","Toute la danse"],
"Oynat":["Play","Abspielen","Lire"],
"Duraklat":["Pause","Pause","Pause"],
"Her turda hızlan":["Speed up each loop","Jede Runde schneller","Accélérer à chaque tour"],
"Başlamadan 3’e kadar say":["Count to 3 first","Erst bis 3 zählen","Compter jusqu’à 3 avant"],
"Bu bölümü öğrendim":["I’ve got this part","Diesen Teil kann ich","Je maîtrise cette partie"],
"Öğrendim işaretini kaldır":["Unmark this part","Markierung entfernen","Retirer la marque"],
"Bölümler":["Parts","Teile","Parties"],
"Bölüm {0}":["Part {0}","Teil {0}","Partie {0}"],
"Bölüm {0}, öğrenildi":["Part {0}, learned","Teil {0}, gelernt","Partie {0}, apprise"],
"Bölüm {0}, {1}. tur":["Part {0}, round {1}","Teil {0}, Runde {1}","Partie {0}, tour {1}"],
"Baştan bölüm {0} sonuna, {1}. tur":["Start to end of part {0}, round {1}","Anfang bis Ende von Teil {0}, Runde {1}","Du début à la fin de la partie {0}, tour {1}"],
"Dansın tamamı, {0}. tur":["Whole dance, round {0}","Ganzer Tanz, Runde {0}","Toute la danse, tour {0}"],
"Hareket ortasında mı kesiliyor?":["Cut off mid-move?","Mitten in der Bewegung geschnitten?","Coupé en plein mouvement ?"],
"Başlangıç":["Start","Anfang","Début"],
"Bitiş":["End","Ende","Fin"],
"Başlangıcı 1 saniye geri al":["Start 1 second earlier","Anfang 1 Sekunde früher","Début 1 seconde plus tôt"],
"Başlangıcı 1 saniye ileri al":["Start 1 second later","Anfang 1 Sekunde später","Début 1 seconde plus tard"],
"Bitişi 1 saniye geri al":["End 1 second earlier","Ende 1 Sekunde früher","Fin 1 seconde plus tôt"],
"Bitişi 1 saniye ileri al":["End 1 second later","Ende 1 Sekunde später","Fin 1 seconde plus tard"],
"{0} artık sende!":["{0} is yours now!","{0} hast du drauf!","{0} est à toi !"],
"Bütün bölümleri öğrendin. Şimdi hepsini tam hızda dene.":["You’ve learned every part. Now try the whole thing at full speed.","Du kannst alle Teile. Jetzt versuch alles in vollem Tempo.","Tu connais toutes les parties. Essaie maintenant le tout à pleine vitesse."],
"Tam hızda oynat":["Play at full speed","In vollem Tempo","Lire à pleine vitesse"],
"Koreografi tamam":["Choreography done","Choreografie sitzt","Chorégraphie maîtrisée"],
"Dans stüdyosunda bir şarkının bütün bölümlerini öğren.":["Learn every part of a song in the dance studio.","Lern im Tanzstudio alle Teile eines Songs.","Apprends toutes les parties d’une chanson dans le studio de danse."],
"Dansın hepsini öğrendim":["I learned the whole dance","Ich kann den ganzen Tanz","J’ai appris toute la danse"],
"Video başlamadıysa üstüne dokun.":["If the video didn’t start, tap it.","Wenn das Video nicht startet, tippe darauf.","Si la vidéo n’a pas démarré, touche-la."],
"Oynatıcıya ulaşılamadı. İnternetini kontrol edip şarkıyı yeniden aç.":["Couldn’t reach the player. Check your connection and open the song again.","Der Player ist nicht erreichbar. Prüf deine Verbindung und öffne den Song erneut.","Lecteur injoignable. Vérifie ta connexion et rouvre la chanson."],
"Bu video şu an burada açılmıyor.":["This video can’t be played here right now.","Dieses Video lässt sich hier gerade nicht abspielen.","Cette vidéo ne peut pas être lue ici pour le moment."],
"Reklam bitince dans başlar.":["The dance starts after the ad.","Der Tanz startet nach der Werbung.","La danse commence après la pub."],
"YouTube’da aç":["Open on YouTube","Auf YouTube öffnen","Ouvrir sur YouTube"],
"Dans stüdyosunda öğrendiğin bölümler ve hız tercihin de tarayıcında durur. Bize gönderilmez.":["The parts you’ve learned in the dance studio and your speed setting also stay in your browser. They are not sent to us.","Auch die im Tanzstudio gelernten Teile und dein Tempo bleiben in deinem Browser. Sie werden nicht an uns gesendet.","Les parties apprises dans le studio de danse et ta vitesse restent aussi dans ton navigateur. Elles ne nous sont pas envoyées."]
});
{
const SARKI=[
 {ad:'Toz Pembe',v:'Jj_3IkE76Cs',sn:159,bpm:130},
 {ad:'Hileli',v:'fn-V2mIei2M',sn:233,bpm:114},
 {ad:'Daha İyi',v:'glFl2_IPSAQ',sn:198,bpm:98},
 {ad:'Amatör',v:'IfAAZ9Ax8Uc',sn:163,bpm:103},
 {ad:'Rüya',v:'kDb-LKqU08w',sn:221,bpm:160},
 {ad:'Snap',v:'HQHJ4AXPZ2o',sn:151,bpm:146},
 {ad:'KTS',v:'hkiHJw1rQWQ',sn:145,bpm:110},
 {ad:'Arıyo',v:'qEAkQO_TSMs',sn:135,bpm:110},
 {ad:'Manifest',v:'GSPsRWn0tyk',sn:151,bpm:110},
 {ad:'Zamansızdık',v:'uM73YQxFlnM',sn:170,bpm:100}];
// Bir bölüm, en az 14 saniye süren tam sekizliklerden oluşur. Sonda kalan kısa parça öncekine katılır
for(const s of SARKI){const k=480/s.bpm,L=Math.ceil(14/k)*k,n=Math.max(1,Math.round(s.sn/L));s.b=Array.from({length:n},(_,i)=>[i*L,i===n-1?s.sn:(i+1)*L])}

const oku=()=>{try{const v=JSON.parse(localStorage.getItem('dans'));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return{}}};
const bilinen=(k,s)=>{const l=k[s.ad]?.o;return Array.isArray(l)?[...new Set(l)].filter(i=>Number.isInteger(i)&&i>=0&&i<s.b.length):[]};
const biten=()=>{const k=oku();return SARKI.filter(s=>bilinen(k,s).length===s.b.length).length};
let istenen='';
// Şarkılar sayfasındaki "Dansını öğren" düğmesi hangi şarkıyı açacağını buraya yazar
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-dans]');if(a)istenen=a.dataset.dans},true);

window.DANS=({$,t,paylas,rozetBak})=>{
const alan=$('dansalan'),NEON=window.ICERIK.neon,HIZ=[.25,.5,.75,1];
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dk=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
let kayit=oku();
const yaz=()=>{try{localStorage.setItem('dans',JSON.stringify(kayit))}catch{}};
const sk=()=>kayit[o.s.ad]&&typeof kayit[o.s.ad]==='object'?kayit[o.s.ad]:kayit[o.s.ad]={};
let o=null,f=null,saat=0,sayim=0;

// ---- Aralık ----
const sinir=i=>{const y=sk().k?.[i],b=o.s.b[i];return Array.isArray(y)&&y.every(Number.isFinite)?[b[0]+y[0],b[1]+y[1]]:b};
const aralik=()=>{const son=Math.min(o.sure||o.s.sn,1e4)-.7,[a,b]=o.kip==='tam'?[0,son]:o.kip==='buraya'?[0,sinir(o.i)[1]]:sinir(o.i);return[Math.max(0,a),Math.min(b,son)]};

// ---- Oynatıcı ----
const yolla=(event,func,args)=>{if(f?.contentWindow)try{f.contentWindow.postMessage(JSON.stringify({event,func,args,id:'dans',channel:'widget'}),new URL(f.src).origin)}catch{}};
// Oynatıcı ilk ileti olarak "listening" bekler; ondan önce komut giderse hiç yanıt vermez
const komut=(func,...args)=>{if(o?.bagli)yolla('command',func,args)};
const simdi=()=>o.t+(o.caliyor?(performance.now()-o.an)/1000*o.gercek:0);
const sayDur=()=>{clearTimeout(sayim);sayim=0;const e=alan.querySelector('.ds-say');if(e){e.hidden=true;e.textContent=''}};
const cal=()=>{o.bekle=0;komut('playVideo');komut('setPlaybackRate',o.hiz)};
const bastan=()=>{
 sayDur();if(!o.basladi){cal();return}
 const[a]=aralik();o.t=a;o.an=performance.now();o.ara=o.an;
 komut('seekTo',a,true);
 if(!kayit.say){cal();return}
 // Geri sayım: video durur, altındaki alanda büyük rakamlar görünür
 komut('pauseVideo');o.bekle=1;let n=3;const e=alan.querySelector('.ds-say');
 const adim=()=>{if(!o)return;if(!n){sayDur();cal();return}e.hidden=false;e.textContent=n--;sayim=setTimeout(adim,800)};adim();
};
const tikla=()=>{
 if(!o||!o.caliyor||o.bekle||performance.now()-o.ara<900)return;
 if(simdi()<aralik()[1])return;
 o.tur++;if(kayit.artan){const n=HIZ.indexOf(o.hiz);if(n<HIZ.length-1){o.hiz=HIZ[n+1];hizYaz()}}
 bastan();durumYaz();
};
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow||typeof e.data!=='string')return;
 let v;try{v=JSON.parse(e.data)}catch{return}
 if(!o||!v)return;
 if(!o.bagli){o.bagli=true;komut('addEventListener','onError');hataYaz('')}
 if(v.event==='onError'){hataYaz('Bu video şu an burada açılmıyor.');return}
 const b=v.info;if(!b||typeof b!=='object')return;
 // Reklam sürerken oynatıcı "başlamadı" der ama süre ilerler; o süre dansın süresi değildir
 if(Number.isInteger(b.playerState)&&b.playerState!==-1&&o.reklam){o.reklam=false;durumYaz()}
 if((b.playerState??o.drm)===-1){if(b.currentTime>.3&&!o.reklam){o.reklam=true;durumYaz()}delete b.currentTime;delete b.duration}
 if(b.duration>5)o.sure=b.duration;
 if(b.playbackRate>0)o.gercek=b.playbackRate;
 // Başa sarınca eski konum bir süre daha gelebilir
 if(Number.isFinite(b.currentTime)&&(performance.now()-o.ara>900||Math.abs(b.currentTime-aralik()[0])<1)){o.t=b.currentTime;o.an=performance.now()}
 if(Number.isInteger(b.playerState)){
  const c=b.playerState===1,eski=o.caliyor;o.drm=b.playerState;
  if(c&&!eski){
   if(o.gercek!==o.hiz)komut('setPlaybackRate',o.hiz);
   // Video yüklenirken başka bölüm seçildiyse ya da geri sayım açıksa ilk oynatışta başa alınır
   if(!o.basladi){o.basladi=true;const[a,z]=aralik();if(kayit.say||o.t<a-1.5||o.t>z)bastan()}}
  if(!c&&eski)o.t=simdi();
  o.caliyor=c;o.an=performance.now();
  if(b.playerState===0&&!o.bekle){o.tur++;bastan();durumYaz()}
  if(c!==eski)durumYaz();
 }
});
const videoAc=()=>{
 const[a]=aralik();f?.remove();f=document.createElement('iframe');
 f.src=`https://www.youtube-nocookie.com/embed/${o.s.v}?enablejsapi=1&origin=${encodeURIComponent(location.origin)}&start=${Math.floor(a)}&autoplay=1&playsinline=1&rel=0`;
 f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=o.s.ad;
 const bu=o;let n=0;
 const selam=()=>{if(o!==bu||bu.bagli)return;if(n++>40){hataYaz('Oynatıcıya ulaşılamadı. İnternetini kontrol edip şarkıyı yeniden aç.');return}yolla('listening');setTimeout(selam,300)};
 f.onload=()=>{n=0;if(!bu.bagli)selam()};
 alan.querySelector('.ds-ekran').append(f);
 clearInterval(saat);saat=setInterval(tikla,60);
};

// ---- Yazılar ----
const hataYaz=s=>{if(o)o.hata=s;const e=alan.querySelector('.ds-hata');if(e)e.innerHTML=s?`${t(s)} <a href="https://www.youtube.com/watch?v=${o.s.v}" target="_blank" rel="noopener">${t('YouTube’da aç')}</a>`:''};
const hizYaz=()=>alan.querySelectorAll('[data-hiz]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hiz===o.hiz));
const durumYaz=()=>{
 const e=alan.querySelector('.ds-durum');if(!e)return;
 e.textContent=o.reklam?t('Reklam bitince dans başlar.'):!o.basladi?t('Video başlamadıysa üstüne dokun.'):o.kip==='tam'?t('Dansın tamamı, {0}. tur',o.tur):t(o.kip==='buraya'?'Baştan bölüm {0} sonuna, {1}. tur':'Bölüm {0}, {1}. tur',o.i+1,o.tur);
 const b=alan.querySelector('[data-cal]'),c=o.caliyor||o.bekle;b.setAttribute('aria-label',t(c?'Duraklat':'Oynat'));b.classList.toggle('calar',!!c);
 alan.querySelector('.ds-oda').classList.toggle('calar',!!o.caliyor)};

const serit=(s,l)=>`<span class="ds-led" aria-hidden="true">${s.b.map((_,i)=>`<i${l.includes(i)?' class="y"':''} style="--k:${NEON[i%6]}"></i>`).join('')}</span>`;
const listeCiz=()=>{
 alan.innerHTML=`<ul class="ds-ayna">${SARKI.map((s,i)=>{const l=bilinen(kayit,s),n=s.b.length;return`<li style="--c:${NEON[i%6]}"><button type="button" data-ac="${i}"><span class="ds-cam"><img src="https://i.ytimg.com/vi/${s.v}/mqdefault.jpg" width="320" height="180" alt="" loading="lazy"></span>${serit(s,l)}<b>${kac(s.ad)}</b><small>${!l.length?t('Başlamadın'):l.length===n?t('Tamamladın'):t('{0} / {1} bölüm',l.length,n)}</small></button></li>`}).join('')}</ul><p class="not">${t('Dans videoları grubun YouTube kanalından oynatılır. Tralala’nın baştan sona aynı tempoda bir dans videosu henüz yok, çıkınca eklenecek.')}</p>`;
};
const OK={sol:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 11h12"/></svg>',sag:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 11h12M11 5v12"/></svg>'};
// Oynatıcı yerinden oynarsa video baştan yüklenir; bu yüzden yalnız altındaki kumandalar yeniden çizilir
const altCiz=()=>{
 const l=bilinen(kayit,o.s),n=o.s.b.length,tamam=l.length===n,[a,b]=sinir(o.i),bu=l.includes(o.i);
 const sec=(ad,v,secili,yazi)=>`<button type="button" data-${ad}="${v}" aria-pressed="${secili}">${yazi}</button>`;
 const ince=(ad,z,uc)=>`<div><span>${t(ad)} <b>${dk(Math.max(0,z))}</b></span><button type="button" data-ince="${uc},-1" aria-label="${t(uc?'Bitişi 1 saniye geri al':'Başlangıcı 1 saniye geri al')}">${OK.sol}</button><button type="button" data-ince="${uc},1" aria-label="${t(uc?'Bitişi 1 saniye ileri al':'Başlangıcı 1 saniye ileri al')}">${OK.sag}</button></div>`;
 alan.querySelector('.ds-alt').innerHTML=`<p class="ds-hata" role="alert"></p>
 <div class="ds-pist"><div class="ds-karo" role="group" aria-label="${t('Bölümler')}">${o.s.b.map((x,i)=>`<button type="button" data-b="${i}" style="--k:${NEON[i%6]}" class="${l.includes(i)?'y':''}" ${i===o.i?'aria-current="true"':''} aria-label="${t(l.includes(i)?'Bölüm {0}, öğrenildi':'Bölüm {0}',i+1)}"><b>${i+1}</b><small>${dk(Math.max(0,sinir(i)[0]))}</small></button>`).join('')}</div></div>
 <div class="ds-cal"><button type="button" class="ds-oynat" data-cal><svg viewBox="0 0 40 40" aria-hidden="true"><path class="oy" d="M13 8v24l19-12z"/><path class="du" d="M11 8h6v24h-6zM23 8h6v24h-6z"/></svg></button><p class="ds-durum"></p><button type="button" class="dugme${bu?' ikinci':''}" data-ogren>${t(bu?'Öğrendim işaretini kaldır':'Bu bölümü öğrendim')}</button></div>
 ${tamam?`<div class="ds-tamam"><h3>${t('{0} artık sende!',kac(o.s.ad))}</h3><p>${t('Bütün bölümleri öğrendin. Şimdi hepsini tam hızda dene.')}</p><button type="button" class="dugme" data-hepsi>${t('Tam hızda oynat')}</button><button type="button" class="dugme ikinci" data-kart>${t('Paylaşım kartı yap')}</button></div>`:''}
 <div class="ds-ayar"><fieldset><legend>${t('Hız')}</legend><div class="ds-sec">${HIZ.map(h=>sec('hiz',h,h===o.hiz,document.documentElement.lang==='tr'?'%'+h*100:h*100+(document.documentElement.lang==='en'?'%':' %'))).join('')}</div></fieldset>
 <fieldset><legend>${t('Ne dönsün?')}</legend><div class="ds-sec">${[['bolum','Bu bölüm'],['buraya','Baştan buraya'],['tam','Tamamı']].map(([k,y])=>sec('kip',k,k===o.kip,t(y))).join('')}</div></fieldset>
 <div class="ds-anahtar">${[['artan','Her turda hızlan'],['say','Başlamadan 3’e kadar say']].map(([k,y])=>`<button type="button" role="switch" aria-checked="${!!kayit[k]}" data-an="${k}"><i aria-hidden="true"></i>${t(y)}</button>`).join('')}</div>
 <fieldset class="ds-ince"><legend>${t('Hareket ortasında mı kesiliyor?')}</legend>${ince('Başlangıç',a,0)}${ince('Bitiş',b,1)}</fieldset></div>`;
 hataYaz(o.hata||'');durumYaz();
};
const ac=i=>{
 const s=SARKI[i];kayit=oku();o={s,i:0,kip:'bolum',tur:1,hiz:HIZ.includes(kayit.hiz)?kayit.hiz:.5,gercek:1,t:0,an:0,ara:performance.now(),sure:0};
 if(kayit.artan)o.hiz=.5;
 // Kaldığı yer: öğrenilmemiş ilk bölüm
 const l=bilinen(kayit,s),ilk=s.b.findIndex((_,n)=>!l.includes(n));o.i=Math.max(0,ilk);
 alan.innerHTML=`<div class="ds-oda" style="--c:${NEON[i%6]};--v:${60/s.bpm}s"><div class="ds-ust"><button type="button" class="dugme ikinci kucuk" data-don>${t('Şarkılara dön')}</button><h2 tabindex="-1">${kac(s.ad)}</h2></div><div class="ds-duzen"><div class="ds-yapis"><div class="ds-ekran"></div><div class="ds-say" aria-hidden="true" hidden></div></div><div class="ds-alt"></div></div></div>`;
 altCiz();videoAc();
 alan.querySelector('h2').focus({preventScroll:true});alan.scrollIntoView({block:'start',behavior:'instant'});
};
const birak=()=>{sayDur();clearInterval(saat);saat=0;f?.remove();f=null;o=null};
const don=i=>{birak();kayit=oku();listeCiz();if(i>=0)alan.querySelector(`[data-ac="${i}"]`)?.focus({preventScroll:true})};
const odakla=s=>alan.querySelector(s)?.focus({preventScroll:true});

alan.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('ac'in d){ac(+d.ac);return}
 if(!o)return;
 if('don'in d){don(SARKI.indexOf(o.s));$('dans').scrollIntoView({block:'start',behavior:'instant'})}
 else if('b'in d){o.i=+d.b;if(o.kip==='tam')o.kip='bolum';o.tur=1;altCiz();bastan();odakla(`[data-b="${o.i}"]`)}
 else if('cal'in d){
  if(o.bekle){sayDur();o.bekle=0;durumYaz()}
  else if(o.caliyor)komut('pauseVideo');
  else{const[a,z]=aralik(),y=simdi();if(y<a-.5||y>=z-.3||kayit.say)bastan();else cal();durumYaz()}}
 else if('hiz'in d){o.hiz=kayit.hiz=+d.hiz;yaz();komut('setPlaybackRate',o.hiz);hizYaz()}
 else if('kip'in d){o.kip=d.kip;o.tur=1;altCiz();bastan();odakla(`[data-kip="${o.kip}"]`)}
 else if('an'in d){kayit[d.an]=!kayit[d.an];yaz();b.setAttribute('aria-checked',kayit[d.an]);
  if(d.an==='artan'&&kayit.artan&&o.hiz>.5){o.hiz=.5;komut('setPlaybackRate',.5);hizYaz()}
  if(d.an==='say'&&!kayit.say&&o.bekle){sayDur();cal()}}
 else if('ince'in d){const[u,y]=d.ince.split(',').map(Number),k=sk().k??={},v=Array.isArray(k[o.i])?[...k[o.i]]:[0,0],t0=o.s.b[o.i];v[u]+=y;
  const x=t0[0]+v[0],z=t0[1]+v[1];if(x<0||z>o.s.sn||z-x<3)return;
  k[o.i]=v;yaz();o.tur=1;if(o.kip==='tam')o.kip='bolum';altCiz();bastan();odakla(`[data-ince="${d.ince}"]`)}
 else if('ogren'in d){
  const s=sk(),l=bilinen(kayit,o.s),bu=o.i,p=EFEKT.nokta(alan.querySelector(`[data-b="${bu}"]`));
  if(l.includes(bu)){s.o=l.filter(i=>i!==bu);yaz();altCiz();odakla('[data-ogren]');return}
  s.o=[...l,bu];yaz();
  const n=o.s.b.length,sira=[...Array(n).keys()].map(i=>(bu+1+i)%n).find(i=>!s.o.includes(i));
  if(sira===undefined){altCiz();EFEKT.kutla(p,{buyuk:true});odakla('[data-hepsi]')}
  else{o.i=sira;o.tur=1;if(kayit.artan)o.hiz=.5;altCiz();EFEKT.kutla(p,{renkler:[NEON[bu%6]]});bastan();odakla('[data-ogren]')}
  rozetBak()}
 else if('hepsi'in d){o.kip='tam';o.tur=1;o.hiz=1;altCiz();bastan()}
 else if('kart'in d)paylas({ust:t('Dans stüdyosu'),buyuk:`${o.s.b.length}/${o.s.b.length}`,alt:`${o.s.ad}: ${t('Dansın hepsini öğrendim')}`,ad:'manifest-dans'});
});
document.addEventListener('kayitgeldi',()=>{kayit=oku();if(!o)listeCiz()});
return{birak,
 gir(){const i=SARKI.findIndex(s=>s.ad===istenen);istenen='';if(i>=0){ac(i);return true}don()},
 // Dil değişince video kesilmez
 ciz(){if(!o){listeCiz();return}sayDur();if(o.bekle){o.bekle=0;cal()}alan.querySelector('[data-don]').textContent=t('Şarkılara dön');altCiz()}};
};
Object.assign(window.DANS,{biten,adet:SARKI.length,var:ad=>SARKI.some(s=>s.ad===ad)});
}
