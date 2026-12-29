// Hayran haritası: herkes yalnız şehrini seçer, haritada o şehrin ışığı yanar. Konum izni istenmez, kimse tek tek görünmez.
// Tek 2B tuval: harita görünüm değişince bir kez çizilir, her karede yalnız ışıklar yenilenir. Veri harita-veri.js, kayıt veritabani/006-harita.sql.
Object.assign(window.DIL,{
"Hayran haritası: yalnız listeden seçtiğin şehir. Konum izni istemeyiz, haritada adın görünmez ve şehrini oylarınla ya da duvar mesajınla eşleştirmeyiz. Beş kişiden az hayranı olan şehirde sayı yazmaz. Haritayı göstermek için gerekir. Hukuki sebep: meşru menfaat (KVKK m. 5/2-f). “Işığımı söndür” düğmesine basınca şehrin hemen silinir.":["Fan map: only the city you pick from the list. We never ask for your location, your name is not on the map, and we do not link your city to your votes or wall message. Cities with fewer than five fans show no number. Needed to show the map. Legal basis: legitimate interest (KVKK art. 5/2-f, GDPR art. 6(1)(f)). “Turn off my light” deletes your city at once.", "Fan-Karte: nur die Stadt, die du in der Liste wählst. Wir fragen nie nach deinem Standort, dein Name steht nicht auf der Karte, und wir verknüpfen die Stadt nicht mit deinen Stimmen oder deiner Wandnachricht. Bei weniger als fünf Fans steht keine Zahl. Nötig, um die Karte zu zeigen. Rechtsgrundlage: berechtigtes Interesse (KVKK Art. 5/2-f, Art. 6 Abs. 1 lit. f DSGVO). „Licht ausmachen“ löscht deine Stadt sofort.", "Carte des fans : seulement la ville que tu choisis dans la liste. Nous ne demandons jamais ta position, ton nom n’apparaît pas sur la carte et nous ne relions pas ta ville à tes votes ni à ton message. En dessous de cinq fans, aucun nombre n’est affiché. Nécessaire pour afficher la carte. Base légale : intérêt légitime (KVKK art. 5/2-f, RGPD art. 6(1)(f)). « Éteindre ma lumière » efface aussitôt ta ville."],
"Hayran haritasındaki ışığın da bu rastgele anahtara bağlıdır. Tarayıcı verisini silmeden önce ışığını söndür, sonradan söndüremezsin.":["Your light on the fan map is tied to this random key too. Turn it off before you clear your browser data; you cannot do it afterwards.", "Auch dein Licht auf der Fan-Karte hängt an diesem Zufallsschlüssel. Mach es aus, bevor du die Browserdaten löschst, danach geht es nicht mehr.", "Ta lumière sur la carte des fans dépend aussi de cette clé aléatoire. Éteins-la avant d’effacer les données du navigateur, ensuite ce ne sera plus possible."],
"Hayran haritası":["Fan map","Fan-Karte","Carte des fans"],
"Şehrini seç, haritada ışığın yansın. Adın ya da konumun görünmez, yalnız şehrin parlar.":["Pick your city and light it up on the map. Your name and location stay hidden, only the city glows.","Wähl deine Stadt und bring sie auf der Karte zum Leuchten. Name und Standort bleiben verborgen, nur die Stadt leuchtet.","Choisis ta ville et allume-la sur la carte. Ton nom et ta position restent cachés, seule la ville brille."],
"Şehrine ışık yak":["Light up your city","Bring deine Stadt zum Leuchten","Allume ta ville"],
"İstanbul’dan Berlin’e, manifest hayranları nerede? Şehrini seç, ışığın haritaya eklensin.":["From Istanbul to Berlin, where are the manifest fans? Pick your city and add your light.","Von Istanbul bis Berlin: Wo sind die manifest-Fans? Wähl deine Stadt und setz dein Licht.","D’Istanbul à Berlin, où sont les fans de manifest ? Choisis ta ville et ajoute ta lumière."],
"Haritayı aç":["Open the map","Karte öffnen","Ouvrir la carte"],
"Harita görünümü":["Map view","Kartenansicht","Vue de la carte"],
"Tümü":["All","Alles","Tout"],
"Orta Avrupa":["Central Europe","Mitteleuropa","Europe centrale"],
"Hayranların şehirlerini ışıkla gösteren harita. Şehrini aşağıdaki listeden de seçebilirsin.":["Map showing fans’ cities as lights. You can also pick your city from the list below.","Karte mit den Städten der Fans als Lichter. Du kannst deine Stadt auch unten in der Liste wählen.","Carte montrant les villes des fans en lumière. Tu peux aussi choisir ta ville dans la liste ci-dessous."],
"Senin şehrin":["Your city","Deine Stadt","Ta ville"],
"Şehir":["City","Stadt","Ville"],
"Bir şehir seç":["Choose a city","Stadt wählen","Choisis une ville"],
"Başka bir yer":["Somewhere else","Woanders","Ailleurs"],
"Şehrim listede yok":["My city is not listed","Meine Stadt fehlt","Ma ville n’est pas dans la liste"],
"Işığımı yak":["Light it up","Licht anmachen","Allumer"],
"Işığımı taşı":["Move my light","Licht versetzen","Déplacer ma lumière"],
"Işığımı söndür":["Turn off my light","Licht ausmachen","Éteindre ma lumière"],
"Kartını paylaş":["Share your card","Karte teilen","Partager ta carte"],
"Burada ışık yak":["Light up here","Hier Licht anmachen","Allumer ici"],
"Senin ışığın burada.":["Your light is here.","Dein Licht ist hier.","Ta lumière est ici."],
"Henüz ışık yok. İlkini sen yak.":["No light yet. Be the first.","Noch kein Licht. Mach das erste an.","Pas encore de lumière. Allume la première."],
"Birkaç hayran":["A few fans","Ein paar Fans","Quelques fans"],
"{0} hayran":["{0} fans","{0} Fans","{0} fans"],
"{0}+ hayran":["{0}+ fans","{0}+ Fans","{0}+ fans"],
"1 şehirde ışık yanıyor":["1 city lit up","1 Stadt leuchtet","1 ville illuminée"],
"{0} şehirde ışık yanıyor":["{0} cities lit up","{0} Städte leuchten","{0} villes illuminées"],
"Harita henüz karanlık. İlk ışığı sen yak!":["The map is still dark. Light the first one!","Die Karte ist noch dunkel. Mach das erste Licht an!","La carte est encore sombre. Allume la première lumière !"],
"Işıklar yükleniyor.":["Loading the lights.","Lichter werden geladen.","Chargement des lumières."],
"Işıklar şu an yüklenemedi. Biraz sonra tekrar dene.":["The lights could not be loaded. Try again in a moment.","Die Lichter konnten nicht geladen werden. Versuch es gleich noch mal.","Impossible de charger les lumières. Réessaie dans un instant."],
"Işığın yandı: {0}":["Your light is on: {0}","Dein Licht leuchtet: {0}","Ta lumière brille : {0}"],
"Işığın söndü, şehrin silindi.":["Your light is off and your city is deleted.","Dein Licht ist aus, deine Stadt ist gelöscht.","Ta lumière est éteinte et ta ville effacée."],
"Kaydedilemedi. Biraz sonra tekrar dene.":["Could not save. Try again in a moment.","Speichern fehlgeschlagen. Versuch es gleich noch mal.","Échec de l’enregistrement. Réessaie dans un instant."],
"Yalnız şehir adı kaydedilir. Az kişili şehirlerde sayı yazmaz, “birkaç hayran” yazar.":["Only the city is saved. Cities with few fans show “a few fans” instead of a number.","Gespeichert wird nur die Stadt. Bei wenigen Fans steht dort „ein paar Fans“ statt einer Zahl.","Seule la ville est enregistrée. S’il y a peu de fans, « quelques fans » remplace le nombre."],
"Yanan şehirler":["Lit cities","Leuchtende Städte","Villes illuminées"],
"Işığım yandı":["My light is on","Mein Licht leuchtet","Ma lumière brille"],
"Sen de şehrini yak!":["Light up your city too!","Bring auch deine Stadt zum Leuchten!","Allume ta ville, toi aussi !"],
"Şehrini haritada yak":["Put your city on the map","Deine Stadt auf der Karte","Ta ville sur la carte"]
});
window.HARITA=({$,t,dil,paylas})=>{
const V=window.HARITAVERI,SEHIR=V.sehir.map(([id,x,y,...ad],i)=>({id,x,y,ad,i})),BUL=new Map(SEHIR.map(s=>[s.id,s]));
const DIGER={id:'diger',i:3};
const ad=s=>s===DIGER?t('Başka bir yer'):s.ad[['tr','en','de','fr'].indexOf(dil())]||s.ad[0];
const RENK=['#93d321','#8f4dff','#ff8dec','#ff2b3f','#2b8cff','#f3d021'];
// Işık yokken de haritada yön bulmak için sönük yazılan adlar
const YON=['tr-istanbul','tr-ankara','de-berlin','be-bruksel','gb-londra','fr-paris','es-madrid','it-roma','se-stockholm','az-baku','tr-izmir','de-munih','tr-diyarbakir','tr-trabzon','tr-antalya','de-hamburg','de-koln','pl-varsova','tr-van'].map(k=>BUL.get(k));
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let veri=null,durum='yukleniyor';

// ---- Çizim ----
const kutu=(on,pay)=>{const l=SEHIR.filter(s=>on.includes(s.id.slice(0,2))),x=l.map(s=>s.x),y=l.map(s=>s.y);return[Math.min(...x)-pay,Math.min(...y)-pay,Math.max(...x)+pay,Math.max(...y)+pay]};
const GOR={hepsi:kutu(['tr','es','no','fi','ru','az','cy','ie','gb'],45),tr:kutu(['tr'],38),orta:kutu(['de','be','nl','lu','ch','at'],38)};
const gorunumu=s=>!s||s===DIGER?'hepsi':Object.keys(GOR).slice(1).find(g=>(g==='tr'?['tr']:['de','be','nl','lu','ch','at']).includes(s.id.slice(0,2)))||'hepsi';
const kara=new Path2D(V.kara),sinir=new Path2D(V.sinir);
const yap=(e,h)=>{const c=document.createElement('canvas');c.width=e;c.height=h;return c};
// Işık çubuğu: parlaması resme bir kez işlenir, her karede yalnız kopyalanır
const isik=(()=>{const h={};return r=>h[r]??=(()=>{const c=yap(96,192),x=c.getContext('2d');
 let g=x.createRadialGradient(48,144,0,48,144,46);g.addColorStop(0,'#fff');g.addColorStop(.1,r);g.addColorStop(.32,r+'66');g.addColorStop(1,r+'00');x.fillStyle=g;x.fillRect(0,96,96,96);
 g=x.createLinearGradient(0,144,0,8);g.addColorStop(0,r+'cc');g.addColorStop(1,r+'00');x.fillStyle=g;x.beginPath();x.roundRect(42,8,12,138,6);x.fill();
 g=x.createLinearGradient(0,144,0,40);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.beginPath();x.roundRect(46,40,4,106,2);x.fill();return c})()})();
const sahne=(tuval,secilen)=>{
 const x=tuval.getContext('2d'),zemin=yap(1,1),z=zemin.getContext('2d'),onceki=yap(1,1);
 let G=0,Y=0,o=1,kam=GOR.hepsi.slice(),hedef=null,gorunur=false,istek=0,sonKare=0,patlama=null,zeminM=null,oncekiM=null,adlar=[],eski=true,secili=null;
 const olc=(c=kam)=>{const k=Math.min(G/(c[2]-c[0]),Y/(c[3]-c[1]));return[k,G/2-k*(c[0]+c[2])/2,Y/2-k*(c[1]+c[3])/2]};
 const yer=(s,[k,a,b])=>s===DIGER?[G-46,Y-34]:[s.x*k+a,s.y*k+b];
 // Harita: kara, noktalar, sınırlar, kıyı. Çizmek uzun sürer, bu yüzden adımlara bölünür: ilk seferinde her adım ayrı bir ana düşer.
 // Yalnız boy ya da görünüm değişince yeniden çizilir; yeni ışık ve dil değişikliği yalnız adları yeniler.
 let bicim='',adimlar=null;const kucuk=yap(1,1).getContext('2d'),bitir=()=>kucuk.drawImage(zemin,0,0,1,1);
 const zeminCiz=function*(m){
  const[k,a,b]=m;zemin.width=G*o;zemin.height=Y*o;
  z.setTransform(o,0,0,o,0,0);z.fillStyle=TEMA.zemin;z.fillRect(0,0,G,Y);
  const har=()=>z.setTransform(o*k,0,0,o*k,o*a,o*b);
  z.save();har();z.clip(kara,'evenodd');z.setTransform(o,0,0,o,0,0);z.fillStyle=TEMA.kara;z.fillRect(0,0,G,Y);
  const n=yap(7*o,7*o),nx=n.getContext('2d');nx.fillStyle='#5b2a4d';nx.beginPath();nx.arc(3.5*o,3.5*o,.95*o,0,7);nx.fill();
  z.setTransform(1,0,0,1,Math.round(a*o),Math.round(b*o));z.fillStyle=z.createPattern(n,'repeat');z.fillRect(-a*o,-b*o,G*o,Y*o);z.restore();bitir();yield;
  z.lineJoin='round';har();
  z.strokeStyle='#ff76b34d';z.lineWidth=.9/k;z.stroke(sinir);bitir();yield;z.lineJoin='round';har();
  z.strokeStyle='#ff4f9e26';z.lineWidth=6/k;z.stroke(kara);bitir();yield;z.strokeStyle='#ff4f9ecc';z.lineWidth=1.1/k;z.stroke(kara);bitir();yield;
  z.setTransform(o,0,0,o,0,0);
  z.fillStyle='#ffffff52';for(const s of SEHIR){const[p,q]=yer(s,m);z.beginPath();z.arc(p,q,1.4,0,7);z.fill()}
  // Kenarlar karanlığa karışır
  const kn=Math.min(56,G*.1);for(const[x1,y1,x2,y2]of[[0,0,kn,0],[G,0,G-kn,0],[0,0,0,kn],[0,Y,0,Y-kn]]){const g=z.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,TEMA.zemin);g.addColorStop(1,TEMA.zemin+'00');z.fillStyle=g;z.fillRect(0,0,G,Y)}
 };
 const hazirla=()=>{const m=olc(),y=[...m,G,Y,o,TEMA.ad].join();if(bicim!==y||!adimlar){bicim=y;adimlar=zeminCiz(m);zeminM=null}if(adimlar.next().done){adimlar=null;zeminM=m}};
 const boya=()=>{
  const m=olc(hedef?hedef.e:kam),y=[...m,G,Y,o,TEMA.ad].join();if(bicim!==y||!zeminM){if(bicim!==y||!adimlar)adimlar=zeminCiz(m);bicim=y;while(!adimlar.next().done);adimlar=null}zeminM=m;
  // Adlar: önce ziyaretçinin şehri, sonra parlaklar, kalan yere yön gösterenler; üst üste binen yazılmaz
  adlar=[];
  const yanan=liste().map(l=>l.s),dolu=[],sira=[...new Set([secili,benim(),...yanan,...YON].filter(Boolean))];
  z.font='600 13px Figtree,sans-serif';z.textBaseline='middle';
  for(const s of sira){if(adlar.length>=(G<600?9:16))break;const[p,q]=yer(s,m),w=z.measureText(ad(s)).width,sag=p+12+w<G-8&&s!==DIGER,l=sag?p+10:p-10-w,r=[l-3,q-9,l+w+3,q+9];
   if(q<56||q>Y-14||l<6||p<4||p>G-4||dolu.some(d=>r[0]<d[2]&&r[2]>d[0]&&r[1]<d[3]&&r[3]>d[1]))continue;
   dolu.push(r,[p-7,q-16,p+7,q+7]);adlar.push([ad(s),l,q,s===benim()?'#fff0a3':yanan.includes(s)||s===secili?'#fff':'#bfa9b7'])}
 };
 // Görünüm kayarken harita yeniden çizilmez: eski ve yeni resim aynı kameraya göre büyütülüp birbirine karışır
 const kaydir=(r,[k0,a0,b0],[k,a,b],alfa)=>{const u=k/k0;x.setTransform(u,0,0,u,o*(a-a0*u),o*(b-b0*u));x.globalAlpha=alfa;x.drawImage(r,0,0)};
 const ciz=zaman=>{
  let gecis=1;
  if(eski){eski=false;boya()}
  if(hedef){hedef.bas||=performance.now();const p=Math.max(0,Math.min(1,(zaman-hedef.bas)/650)),e=1-(1-p)**3;kam=hedef.den.map((v,i)=>v+(hedef.e[i]-v)*e);if(p===1)hedef=null;else gecis=e}
  const m=olc(),ben=benim();x.setTransform(1,0,0,1,0,0);
  if(hedef){x.fillStyle=TEMA.zemin;x.fillRect(0,0,G*o,Y*o);kaydir(onceki,oncekiM,m,1);kaydir(zemin,zeminM,m,gecis);x.globalAlpha=1}else x.drawImage(zemin,0,0);
  x.setTransform(o,0,0,o,0,0);
  x.globalCompositeOperation='lighter';
  for(const{s,n}of liste()){const[p,q]=yer(s,m),b=(s===ben?34:22)+8*Math.log2(1+(n||2)),u=Math.min(b,96)*(G<600?.85:1);if(p<-u||p>G+u||q<-u||q>Y+u*2)continue;
   x.globalAlpha=az?.95:.8+.2*Math.sin(zaman/520+s.i*2.4);x.drawImage(isik(s===ben?'#fff0a3':RENK[s.i%6]),p-u/2,q-u*1.5,u,u*2)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  if(!hedef)for(const[y,l,q,r]of adlar){x.font='600 13px Figtree,sans-serif';x.textBaseline='middle';x.lineWidth=4;x.lineJoin='round';x.strokeStyle='#070508d9';x.strokeText(y,l,q);x.fillStyle=r;x.fillText(y,l,q)}
  if(ben){const[p,q]=yer(ben,m);x.strokeStyle='#fff0a3';x.lineWidth=2;x.beginPath();x.arc(p,q,9,0,7);x.stroke()}
  if(patlama){const g=(zaman-patlama.bas)/1500;if(g>=1)patlama=null;else if(g>0){const[p,q]=yer(patlama.s,m);x.strokeStyle='#fff0a3';for(const f of[0,.18,.36]){const h=g*1.4-f;if(h>0&&h<1){x.globalAlpha=1-h;x.lineWidth=4*(1-h)+.5;x.beginPath();x.arc(p,q,9+h*120,0,7);x.stroke()}}x.globalAlpha=1}}
 };
 // Işıklar yavaş nefes alır, 30 kare yeter; görünüm kayarken ve patlamada tam hız
 const dongu=zaman=>{istek=0;if(!gorunur||!G)return;if(!zeminM&&!hedef){hazirla();uyan();return}if(hedef||patlama||eski||zaman-sonKare>(AKICI.hafif?64:32)){sonKare=zaman;ciz(zaman)}if(!az||hedef||patlama)uyan()};
 const uyan=()=>{if(!istek&&gorunur)istek=requestAnimationFrame(dongu)};
 const tazele=()=>{eski=true;uyan()};
 new ResizeObserver(([e])=>{const w=Math.round(e.contentRect.width),h=Math.round(e.contentRect.height);if(!w||!h||w===G&&h===Y)return;G=w;Y=h;o=AKICI.oran(2,1.25);tuval.width=G*o;tuval.height=Y*o;tazele();secilen?.()}).observe(tuval);
 new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;if(gorunur){getir();uyan()}}).observe(tuval);
 // Harita ekrana gelmeden, boş zamanda hazırlanır
 const onden=()=>{if(G&&!zeminM&&!hedef){hazirla();if(!zeminM)AKICI.bosta(onden)}};
 new IntersectionObserver(([e],g)=>{if(e.isIntersecting){g.disconnect();AKICI.bosta(onden)}},{rootMargin:'1400px'}).observe(tuval);
 document.fonts?.ready.then(tazele);document.addEventListener('temadegisti',tazele);
 return{tazele,
  git:g=>{const e=GOR[g];if(az||!zeminM)kam=e.slice();else{onceki.width=zemin.width;onceki.height=zemin.height;onceki.getContext('2d').drawImage(zemin,0,0);oncekiM=zeminM;hedef={den:kam.slice(),e,bas:0}}tazele()},
  patlat:s=>{if(!az)patlama={s,bas:performance.now()+500};uyan()},
  sec:s=>{secili=s;tazele()},
  yer:s=>yer(s,olc()),
  bul:(p,q)=>{const m=olc();let en=null,u=26;for(const s of[...SEHIR,...veri?.sehir.diger!==undefined?[DIGER]:[]]){const[a,b]=yer(s,m),d=Math.hypot(a-p,b-q);if(d<u){u=d;en=s}}return en}}};

// ---- Veri ----
const cagir=(i,v)=>window.DEPO.cagir(i,v),sehirAl=id=>id==='diger'?DIGER:BUL.get(id);
const benim=()=>veri?.benim?sehirAl(veri.benim)||null:null;
let listeSon=[];const liste=()=>listeSon;
const gelen=v=>{veri=v;durum='tamam';listeSon=Object.entries(v.sehir).map(([id,n])=>({s:sehirAl(id),n})).filter(l=>l.s).sort((a,b)=>b.n-a.n||ad(a.s).localeCompare(ad(b.s),dil()));yaz();sahneler.forEach(s=>s.tazele())};
let sonGetir=0,bekle=null;
const getir=zorla=>{if(bekle||!zorla&&Date.now()-sonGetir<55000)return bekle;return bekle=cagir('harita',{}).then(gelen,()=>{if(!veri){durum='hata';yaz()}}).finally(()=>{bekle=null;sonGetir=Date.now()})};
setInterval(()=>{if(!document.hidden&&(!$('harita').hidden||!$('ana').hidden&&sonGetir))getir()},60000);

// ---- Sayfa ----
const sec=$('hr-sehir'),balon=$('hr-balon'),bilgi=$('hr-durum');let mesaj=null,acikSehir=null,gorunum='hepsi',secimYazili='';
const sayi=n=>n?t('{0} hayran',n.toLocaleString(dil())):t('Birkaç hayran');
const ozet=()=>durum==='yukleniyor'?t('Işıklar yükleniyor.'):durum==='hata'?t('Işıklar şu an yüklenemedi. Biraz sonra tekrar dene.'):!listeSon.length?t('Harita henüz karanlık. İlk ışığı sen yak!'):[listeSon.length===1?t('1 şehirde ışık yanıyor'):t('{0} şehirde ışık yanıyor',listeSon.length),veri.toplam?t('{0}+ hayran',veri.toplam.toLocaleString(dil())):''].filter(Boolean).join(' · ');
const secenek=()=>{
 const eskiDeger=sec.value,ulke=new Intl.DisplayNames([dil()],{type:'region'}),g=new Map(),oncelik=['TR','DE','BE'];
 for(const s of SEHIR){const u=s.id.slice(0,2).toUpperCase();g.has(u)||g.set(u,[]);g.get(u).push(s)}
 const opt=(v,y)=>{const e=document.createElement('option');e.value=v;e.textContent=y;return e};
 sec.replaceChildren(opt('',t('Bir şehir seç')),...[...g].map(([u,l])=>[u,ulke.of(u),l]).sort((a,b)=>(oncelik.indexOf(b[0])>=0)-(oncelik.indexOf(a[0])>=0)||oncelik.indexOf(a[0])-oncelik.indexOf(b[0])||a[1].localeCompare(b[1],dil())).map(([,y,l])=>{const e=document.createElement('optgroup');e.label=y;e.append(...l.sort((a,b)=>ad(a).localeCompare(ad(b),dil())).map(s=>opt(s.id,ad(s))));return e}),opt('diger',t('Şehrim listede yok')));
 sec.value=eskiDeger;
};
const dugmeler=()=>{const b=benim();$('hr-yak').textContent=t(b?'Işığımı taşı':'Işığımı yak');$('hr-yak').disabled=!sec.value||sec.value===b?.id;$('hr-sondur').hidden=!b;$('hr-paylas').hidden=!b||b===DIGER};
const balonYaz=()=>{
 if(!acikSehir){balon.hidden=true;return}
 const s=acikSehir,k=listeSon.find(l=>l.s===s),b=benim()===s;
 balon.innerHTML='<b></b><span></span>';balon.firstChild.textContent=ad(s);balon.lastChild.textContent=[k?sayi(k.n):durum==='tamam'?t('Henüz ışık yok. İlkini sen yak.'):'',b?t('Senin ışığın burada.'):''].filter(Boolean).join(' · ');
 if(!b){const d=document.createElement('button');d.type='button';d.className='dugme kucuk';d.textContent=t('Burada ışık yak');d.onclick=()=>kaydet(s.id);balon.append(d)}
 balon.hidden=false;const[x,y]=buyuk.yer(s),W=$('hr-tuval').clientWidth,w=balon.offsetWidth,h=balon.offsetHeight,ust=y-h-22;
 balon.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';balon.style.top=(ust>56?ust:y+20)+'px';
};
const yaz=()=>{
 $('hr-ozet').textContent=ozet();$('hr-anaozet').textContent=durum==='tamam'?ozet():'';
 const b=benim();if(b&&!secimYazili){sec.value=b.id;secimYazili=b.id}
 dugmeler();balonYaz();bilgi.textContent=mesaj?t(mesaj[0],...mesaj.slice(1).map(f=>f())):'';
 $('hr-listekutu').hidden=!listeSon.length;
 $('hr-liste').replaceChildren(...listeSon.slice(0,30).map(({s,n})=>{const l=document.createElement('li'),a=document.createElement('b'),i=document.createElement('span');l.style.setProperty('--c',s===b?'#fff0a3':RENK[s.i%6]);a.textContent=ad(s);i.textContent=sayi(n);l.append(a,i);return l}));
};
const kaydet=async id=>{
 const once=benim();$('hr-yak').disabled=true;mesaj=null;bilgi.textContent='';
 try{
  await cagir('harita_sec',{p_sehir:id});if(bekle)await bekle;
  const s=id&&sehirAl(id);acikSehir=null;
  mesaj=s?['Işığın yandı: {0}',()=>ad(s)]:['Işığın söndü, şehrin silindi.'];sec.value=id||'';secimYazili=id||'-';
  await getir(true);
  if(s){buyuk.sec(null);if(gorunum!=='hepsi'||s!==once){gorunumSec(gorunumu(s));buyuk.patlat(s)}$('hr-kutu').scrollIntoView({block:'nearest'})}
 }catch{mesaj=['Kaydedilemedi. Biraz sonra tekrar dene.']}
 yaz();
};
const gorunumSec=g=>{gorunum=g;acikSehir=null;balonYaz();$('hr-gorunum').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));buyuk.git(g)};
const buyuk=sahne($('hr-tuval'),()=>balonYaz()),kucuk=sahne($('hr-anatuval')),sahneler=[buyuk,kucuk];
$('hr-gorunum').onclick=e=>{const b=e.target.closest('button');if(b)gorunumSec(b.dataset.g)};
$('hr-tuval').onclick=e=>{const s=buyuk.bul(e.offsetX,e.offsetY);acikSehir=s;buyuk.sec(s);if(s){sec.value=s.id;mesaj=null}yaz()};
$('hr-tuval').onpointermove=e=>{if(e.pointerType==='mouse')e.target.style.cursor=buyuk.bul(e.offsetX,e.offsetY)?'pointer':''};
sec.onchange=()=>{mesaj=null;const s=sec.value&&sehirAl(sec.value);if(s&&s!==DIGER){const g=gorunumu(s);if(g!==gorunum)gorunumSec(g);buyuk.sec(s)}yaz()};
$('hr-form').onsubmit=e=>{e.preventDefault();if(sec.value)kaydet(sec.value)};
$('hr-sondur').onclick=()=>kaydet(null);
$('hr-paylas').onclick=()=>paylas({ust:t('Işığım yandı'),buyuk:ad(benim()),alt:t('Sen de şehrini yak!'),ad:'manifest-haritam'});
return{ciz:()=>{secenek();if(veri)gelen(veri);else yaz();sahneler.forEach(s=>s.tazele())}};
};
