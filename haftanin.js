// Haftanın şarkısı (#haftanin): her hafta bir oy, kazanan sonraki hafta şarkılar tünelinin girişinde durur.
// Haftanın ne zaman değiştiğine ve kimin kazandığına veritabanı karar verir (veritabani/005-haftanin-sarkisi.sql).
Object.assign(window.DIL,{
"Haftanın şarkısı":["Song of the week","Song der Woche","La chanson de la semaine"],
"Her hafta tek oy hakkın var. Pazar gecesi en çok oy alan şarkı, yeni hafta boyunca şarkılar tünelinin girişinde durur.":["You get one vote a week. The song with the most votes on Sunday night stands at the entrance of the song tunnel for the whole next week.","Du hast eine Stimme pro Woche. Der Song mit den meisten Stimmen am Sonntagabend steht die ganze nächste Woche am Eingang des Songtunnels.","Tu as un vote par semaine. La chanson en tête le dimanche soir reste à l’entrée du tunnel des chansons toute la semaine suivante."],
"Kazanan bir hafta tünelin girişinde durur.":["The winner gets the tunnel entrance for a week.","Der Sieger steht eine Woche am Tunneleingang.","La gagnante garde l’entrée du tunnel une semaine."],
"Şarkını seç":["Pick your song","Wähl deinen Song","Choisis ta chanson"],
"Oylamanın bitmesine":["Voting ends in","Die Abstimmung endet in","Fin du vote dans"],
"{0} gün":["{0} days","{0} Tagen","{0} jours"],
"Oylama":["Voting","Die Abstimmung","Le vote"],
"bugün bitiyor":["ends today","endet heute","se termine aujourd’hui"],
"Oylama yükleniyor.":["Loading the vote.","Abstimmung wird geladen.","Chargement du vote."],
"Şu an tünelin girişinde":["At the tunnel entrance now","Jetzt am Tunneleingang","À l’entrée du tunnel en ce moment"],
"Tünelin girişi ilk şarkısını bekliyor":["The tunnel entrance is waiting for its first song","Der Tunneleingang wartet auf seinen ersten Song","L’entrée du tunnel attend sa première chanson"],
"İlk kazanan belli olunca burada ve tünelin girişinde duracak: {0}.":["The first winner will appear here and at the tunnel entrance on {0}.","Der erste Sieger steht hier und am Tunneleingang ab {0}.","La première gagnante sera ici et à l’entrée du tunnel le {0}."],
"Tünelin girişine git":["Go to the tunnel entrance","Zum Tunneleingang","Aller à l’entrée du tunnel"],
"Bu haftanın oylaması":["This week’s vote","Die Abstimmung dieser Woche","Le vote de cette semaine"],
"Plağına dokunduğun şarkı oyunu alır.":["Tap a record to give that song your vote.","Tippe auf eine Platte, um dem Song deine Stimme zu geben.","Touche un vinyle pour donner ton vote à la chanson."],
"Oyun kaydediliyor.":["Saving your vote.","Deine Stimme wird gespeichert.","Enregistrement de ton vote."],
"Senin oyun":["Your vote","Deine Stimme","Ton vote"],
"Şimdilik öndekiler":["In the lead so far","Bisher vorn","En tête pour l’instant"],
"Önceki haftaların kazananları":["Winners of past weeks","Sieger der letzten Wochen","Gagnantes des semaines passées"],
"{0} haftası":["Week of {0}","Woche ab {0}","Semaine du {0}"],
"Haftanın şarkısı, {0}":["Song of the week, {0}","Song der Woche, {0}","La chanson de la semaine, {0}"],
"Haftanın şarkısı yükleniyor.":["Loading the song of the week.","Song der Woche wird geladen.","Chargement de la chanson de la semaine."],
"Girişte hangi şarkı dursun, sen seç.":["You choose which song stands at the entrance.","Du entscheidest, welcher Song am Eingang steht.","À toi de choisir la chanson de l’entrée."],
"Oy ver":["Vote","Abstimmen","Voter"]
});
window.HAFTANIN=({$,t,adet,gruplar,yerel,dil,bugun,degisti})=>{
const K=window.SARKIKAPAK,alan=$('hs-alan'),kalan=$('hs-kalan'),L=gruplar.flatMap(([,l])=>l),BAS=Date.parse('2026-12-21'),GUN=864e5;
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bulS=ad=>L.find(s=>s.ad===ad),oy=n=>adet(n,'oy');
let son=null,hata='',mesgul='',denen='',kurulu='',ses='';
// Sitede artık bulunmayan bir ad kazanmış görünürse sıradaki şarkıya geçilir
const birinci=g=>{const x=g.ilk.find(([ad])=>bulS(ad));return x&&{sarki:bulS(x[0]),oy:x[1],hafta:g.hafta}};
const gecen=()=>(son?.gecen||[]).map(birinci).filter(Boolean);
// Şarkılar tüneli bunu kullanır. undefined: henüz bilinmiyor, null: kazanan yok
const kazanan=()=>son?gecen()[0]||null:hata?null:undefined;
const tarih=(h,o)=>new Date(BAS+(h-1)*7*GUN).toLocaleDateString(yerel[dil()],{day:'numeric',month:'long',timeZone:'UTC',...o});
const ad2=ad=>{const[a,e]=K.parcala(ad);return`<b>${kac(a)}</b>${e?`<small>${kac(e)}</small>`:''}`};
const plak=(s,ek='')=>{const c=K.stil(s.ad).c;return`<span class="hs-plak ${ek}" style="--c:${c[0]}" data-etiket="${kac(s.ad)}" aria-hidden="true"><i></i></span>`};
// Plağın ortasındaki çizim yazı tipi hazır olunca konur
const etiketle=()=>document.fonts.load('800 40px Unbounded','Ağİş1').catch(()=>{}).then(()=>alan.querySelectorAll('[data-etiket]').forEach(e=>{e.firstChild.append(K.ciz({ad:e.dataset.etiket},160));e.removeAttribute('data-etiket')}));

const sahneCiz=()=>{
 const el=$('hs-sahne'),k=kazanan(),im=k?k.sarki.ad+k.oy+k.hafta+dil():'yok'+dil();if(el.dataset.im===im)return;el.dataset.im=im;
 if(k){const s=k.sarki;el.style.setProperty('--c',K.stil(s.ad).c[0]);
  el.innerHTML=`<div class="hs-kapak">${plak(s,'don')}${s.kapak?`<img src="https://i.ytimg.com/vi/${s.kapak}/hqdefault.jpg" alt="">`:''}</div><div><h2>${t('Şu an tünelin girişinde')}</h2><p class="hs-ad">${ad2(s.ad)}</p><p>${oy(k.oy)}</p><div class="hs-dugme"><a class="pill" href="#sarkilar">${t('Tünelin girişine git')}</a><a class="dugme ikinci" href="${kac(s.yt)}" target="_blank" rel="noopener">YouTube</a><a class="dugme ikinci" href="${kac(s.sp)}" target="_blank" rel="noopener">Spotify</a></div></div>`;
  const r=el.querySelector('img');if(r)r.onerror=()=>r.replaceWith(K.ciz(s,320));else el.querySelector('.hs-kapak').append(K.ciz(s,320));
 }else el.innerHTML=`<div class="hs-kapak bos">${plak({ad:t('Haftanın şarkısı')},'don')}</div><div><h2>${t('Tünelin girişi ilk şarkısını bekliyor')}</h2><p>${t('İlk kazanan belli olunca burada ve tünelin girişinde duracak: {0}.',tarih(son.hafta+1,{weekday:'long'}))}</p></div>`;
 etiketle();
};
const ciz=()=>{
 if($('haftanin').hidden)return;
 const g=7-((Math.round((Date.parse(bugun())-BAS)/GUN)%7+7)%7);
 kalan.innerHTML=g===1?`${t('Oylama')}<b>${t('bugün bitiyor')}</b>`:`${t('Oylamanın bitmesine')}<b>${t('{0} gün',g)}</b>`;
 if(!son){kurulu='';alan.innerHTML=`<p class="durum" role="status">${t(hata||'Oylama yükleniyor.')}${hata?' '+t('Biraz sonra tekrar dene.'):''}</p>`;return}
 // Plaklar bir kez kurulur; oy gelince yalnız sayılar ve halkalar değişir, basılan plak yerinden oynamaz
 if(kurulu!==dil()){kurulu=dil();
  alan.innerHTML=`<div class="hs-sahne" id="hs-sahne"></div><h2 id="hs-bas">${t('Bu haftanın oylaması')}</h2><p class="durum" id="hs-durum" role="status"></p>${gruplar.map(([a,l],i)=>`<h3 id="hs-g${i}">${t(a)}</h3><ul class="hs-raf" aria-labelledby="hs-g${i}">${l.map(s=>`<li><button type="button" data-oy="${kac(s.ad)}" aria-pressed="false" style="--c:${K.stil(s.ad).c[0]}">${plak(s)}${ad2(s.ad)}<em></em></button></li>`).join('')}</ul>`).join('')}<div id="hs-son"></div>`;etiketle()}
 sahneCiz();
 const say=new Map(son.say.filter(([ad])=>bulS(ad))),top=[...say.values()].reduce((a,b)=>a+b,0),benim=son.benim;
 alan.querySelectorAll('[data-oy]').forEach(b=>{const ad=b.dataset.oy,n=say.get(ad)||0,v=benim===ad;b.setAttribute('aria-pressed',v);b.classList.toggle('bekle',mesgul===ad);
  b.style.setProperty('--o',benim&&top?n/top:0);b.querySelector('em').textContent=hata&&denen===ad?t(hata):benim?[v&&t('Senin oyun'),n&&oy(n)].filter(Boolean).join(', '):''});
 const d=mesgul?t('Oyun kaydediliyor.'):hata?t(hata)+' '+t('Biraz sonra tekrar dene.'):benim?t('Oyun: {0}. Hafta bitene kadar değiştirebilirsin.',benim):t('Plağına dokunduğun şarkı oyunu alır.')+' '+t('Sonucu görmek için oyunu ver.');
 if(d!==ses||$('hs-durum').textContent!==d)$('hs-durum').textContent=ses=d;
 const sira=(l,f)=>`<ol class="hs-sira">${l.map(f).join('')}</ol>`,ilk=[...say].slice(0,5),eski=gecen().slice(1);
 $('hs-son').innerHTML=(benim&&ilk.length?`<h2>${t('Şimdilik öndekiler')}</h2>${sira(ilk,([ad,n])=>`<li style="--c:${K.stil(ad).c[0]};--o:${n/ilk[0][1]}"><span>${ad2(ad)}</span><i></i><em>${oy(n)}</em></li>`)}`:'')
  +(eski.length?`<h2>${t('Önceki haftaların kazananları')}</h2>${sira(eski,k=>`<li class="eski" style="--c:${K.stil(k.sarki.ad).c[0]}"><span>${ad2(k.sarki.ad)}</span><small>${t('{0} haftası',tarih(k.hafta))}</small><em>${oy(k.oy)}</em></li>`)}`:'');
};
const yenile=async()=>{try{son=await DEPO.cagir('hafta_oku',{});hata=''}catch{if(!son)hata='Oylama şu an kullanılamıyor.'}degisti?.();ciz()};
alan.addEventListener('click',async e=>{
 const b=e.target.closest('[data-oy]'),ad=b?.dataset.oy;if(!ad||mesgul||son.benim===ad)return;
 const p=EFEKT.nokta(b);mesgul=denen=ad;hata='';ciz();
 try{await DEPO.cagir('hafta_yaz',{p_sarki:ad});son=await DEPO.cagir('hafta_oku',{});EFEKT.kutla(p,{renkler:K.stil(ad).c.slice(0,2)})}catch{hata='Oyun kaydedilemedi.'}
 mesgul='';ciz()});
// Sayfa açıkken başkalarının oyları dakikada bir gelir; hafta değişince de yeni kazanan kendiliğinden görünür
const bak=()=>{if(!document.hidden&&(!$('haftanin').hidden||!$('sarkilar').hidden))yenile()};
setInterval(bak,60000);
return{ciz,yenile,kazanan};
};
