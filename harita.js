// Hayran haritası: herkes yalnız şehrini seçer, haritada o şehrin ışığı yanar. Konum izni istenmez, kimse tek tek görünmez.
// Önce ülke, sonra şehir seçilir. 223 ana şehir harita-veri.js içinde; kalanı ülke seçilince sehir/xx.json dosyasından gelir.
// İki harita var: Avrupa (konik) ve Dünya (Mercator). Avrupa dışındaki ışıklar yalnız Dünya görünümünde görünür.
// Tek 2B tuval: harita görünüm değişince bir kez çizilir, her karede yalnız ışıklar yenilenir. Veri harita-veri.js, kayıt veritabani/006-harita.sql ve 015-harita-sehirler.sql.
Object.assign(window.DIL,{
"Listede olmayan şehir: “Şehrim listede yok” seçip bize gönderirsen yazdığın şehir, ülkesi ve gönderildiği gün tutulur. Kimin gönderdiğini yazmayız. Şehri listeye ekleyebilmek için gerekir, en geç 180 gün sonra silinir. Hukuki sebep: meşru menfaat (KVKK m. 5/2-f).":["City not on the list: if you choose “My city is not listed” and send it to us, we keep the city you typed, its country and the day it was sent. We do not record who sent it. Needed to add the city to the list; deleted after 180 days at the latest. Legal basis: legitimate interest (KVKK art. 5/2-f, GDPR art. 6(1)(f)).", "Stadt fehlt in der Liste: Wenn du „Meine Stadt fehlt“ wählst und sie uns schickst, speichern wir die eingegebene Stadt, das Land und den Tag. Wer sie geschickt hat, speichern wir nicht. Nötig, um die Stadt zu ergänzen; spätestens nach 180 Tagen gelöscht. Rechtsgrundlage: berechtigtes Interesse (KVKK Art. 5/2-f, Art. 6 Abs. 1 lit. f DSGVO).", "Ville absente de la liste : si tu choisis « Ma ville n’est pas dans la liste » et que tu nous l’envoies, nous gardons la ville saisie, son pays et le jour de l’envoi. Nous n’enregistrons pas qui l’a envoyée. Nécessaire pour ajouter la ville ; supprimé au plus tard après 180 jours. Base légale : intérêt légitime (KVKK art. 5/2-f, RGPD art. 6, par. 1, f)."],
"Şehrinin adı":["Name of your city", "Name deiner Stadt", "Nom de ta ville"],
"Şehrimi gönder":["Send us my city", "Meine Stadt senden", "Envoyer ma ville"],
"Yalnız şehrin ve seçtiğin ülke bize ulaşır, adın gitmez. Kontrol edip listeye ekleriz.":["We only receive your city and the country you chose, not your name. We check it and add it to the list.", "Wir bekommen nur deine Stadt und das gewählte Land, nicht deinen Namen. Wir prüfen sie und ergänzen die Liste.", "Nous recevons seulement ta ville et le pays choisi, pas ton nom. Nous vérifions, puis nous l’ajoutons à la liste."],
"Şehrinin adını yaz, yalnız harf kullan.":["Type the name of your city, letters only.", "Gib den Namen deiner Stadt ein, nur Buchstaben.", "Écris le nom de ta ville, en lettres seulement."],
"Şehrin bize ulaştı, teşekkürler! Eklenene kadar ışığını “Başka bir yer” olarak yakabilirsin.":["We got your city, thank you! Until it is added, you can light up “Somewhere else”.", "Deine Stadt ist angekommen, danke! Bis sie ergänzt ist, kannst du „Woanders“ leuchten lassen.", "Ta ville nous est parvenue, merci ! En attendant, tu peux allumer « Ailleurs »."],
"Bu şehir listede var, senin için seçtik.":["This city is on the list, we selected it for you.", "Diese Stadt steht in der Liste, wir haben sie für dich ausgewählt.", "Cette ville est dans la liste, nous l’avons choisie pour toi."],
"Gönderilemedi. Biraz sonra tekrar dene.":["Could not send. Try again in a moment.", "Senden fehlgeschlagen. Versuch es gleich noch mal.", "Échec de l’envoi. Réessaie dans un instant."],
"Kısa sürede çok fazla şehir gönderildi. Daha sonra tekrar dene.":["Too many cities were sent. Try again later.", "Es wurden zu viele Städte gesendet. Versuch es später noch mal.", "Trop de villes ont été envoyées. Réessaie plus tard."],
"Hayran haritası: yalnız listeden seçtiğin ülke ve şehir. Konum izni istemeyiz, haritada adın görünmez ve şehrini oylarınla ya da duvar mesajınla eşleştirmeyiz. Beş kişiden az hayranı olan şehirde sayı yazmaz. Haritayı göstermek için gerekir. Hukuki sebep: meşru menfaat (KVKK m. 5/2-f). “Işığımı söndür” düğmesine basınca şehrin hemen silinir.":["Fan map: only the country and city you pick from the list. We never ask for your location, your name is not on the map, and we do not link your city to your votes or wall message. Cities with fewer than five fans show no number. Needed to show the map. Legal basis: legitimate interest (KVKK art. 5/2-f, GDPR art. 6(1)(f)). “Turn off my light” deletes your city at once.", "Fan-Karte: nur Land und Stadt, die du in der Liste wählst. Wir fragen nie nach deinem Standort, dein Name steht nicht auf der Karte, und wir verknüpfen die Stadt nicht mit deinen Stimmen oder deiner Wandnachricht. Bei weniger als fünf Fans steht keine Zahl. Nötig, um die Karte zu zeigen. Rechtsgrundlage: berechtigtes Interesse (KVKK Art. 5/2-f, Art. 6 Abs. 1 lit. f DSGVO). „Licht ausmachen“ löscht deine Stadt sofort.", "Carte des fans : seulement le pays et la ville que tu choisis dans la liste. Nous ne demandons jamais ta position, ton nom n’apparaît pas sur la carte et nous ne relions pas ta ville à tes votes ni à ton message. En dessous de cinq fans, aucun nombre n’est affiché. Nécessaire pour afficher la carte. Base légale : intérêt légitime (KVKK art. 5/2-f, RGPD art. 6(1)(f)). « Éteindre ma lumière » efface aussitôt ta ville."],
"Hayran haritasındaki ışığın da bu rastgele anahtara bağlıdır. Tarayıcı verisini silmeden önce ışığını söndür, sonradan söndüremezsin.":["Your light on the fan map is tied to this random key too. Turn it off before you clear your browser data; you cannot do it afterwards.", "Auch dein Licht auf der Fan-Karte hängt an diesem Zufallsschlüssel. Mach es aus, bevor du die Browserdaten löschst, danach geht es nicht mehr.", "Ta lumière sur la carte des fans dépend aussi de cette clé aléatoire. Éteins-la avant d’effacer les données du navigateur, ensuite ce ne sera plus possible."],
"Hayran haritası":["Fan map","Fan-Karte","Carte des fans"],
"Önce ülkeni, sonra şehrini seç, haritada ışığın yansın. Adın ya da konumun görünmez, yalnız şehrin parlar.":["Pick your country, then your city, and light it up on the map. Your name and location stay hidden, only the city glows.","Wähl erst dein Land, dann deine Stadt, und bring sie auf der Karte zum Leuchten. Name und Standort bleiben verborgen, nur die Stadt leuchtet.","Choisis ton pays, puis ta ville, et allume-la sur la carte. Ton nom et ta position restent cachés, seule la ville brille."],
"Şehrine ışık yak":["Light up your city","Bring deine Stadt zum Leuchten","Allume ta ville"],
"İstanbul’dan Berlin’e, manifest hayranları nerede? Şehrini seç, ışığın haritaya eklensin.":["From Istanbul to Berlin, where are the manifest fans? Pick your city and add your light.","Von Istanbul bis Berlin: Wo sind die manifest-Fans? Wähl deine Stadt und setz dein Licht.","D’Istanbul à Berlin, où sont les fans de manifest ? Choisis ta ville et ajoute ta lumière."],
"Haritayı aç":["Open the map","Karte öffnen","Ouvrir la carte"],
"Avrupa":["Europe", "Europa", "Europe"],
"Dünya":["World", "Welt", "Monde"],
"Ülke":["Country", "Land", "Pays"],
"Ülkeni seç":["Choose your country", "Wähl dein Land", "Choisis ton pays"],
"Şehrini yaz ya da listeden seç":["Type your city or pick from the list", "Stadt tippen oder aus der Liste wählen", "Tape ta ville ou choisis dans la liste"],
"Şehirler yükleniyor.":["Loading the cities.", "Städte werden geladen.", "Chargement des villes."],
"Şehirler yüklenemedi. Ülkeyi yeniden seç.":["The cities could not be loaded. Choose the country again.", "Die Städte konnten nicht geladen werden. Wähl das Land noch einmal.", "Impossible de charger les villes. Choisis à nouveau le pays."],
"Bu adla bir şehir bulunamadı.":["No city by that name.", "Keine Stadt mit diesem Namen.", "Aucune ville de ce nom."],
"Şehir listesi":["City list", "Städteliste", "Liste des villes"],
"Şehir listesi: GeoNames (CC BY 4.0)":["City list: GeoNames (CC BY 4.0)", "Städteliste: GeoNames (CC BY 4.0)", "Liste des villes : GeoNames (CC BY 4.0)"],
"Harita görünümü":["Map view","Kartenansicht","Vue de la carte"],
"Hayranların şehirlerini ışıkla gösteren harita. Şehrini listeden de seçebilirsin.":["Map showing fans’ cities as lights. You can also pick your city from the list.","Karte mit den Städten der Fans als Lichter. Du kannst deine Stadt auch in der Liste wählen.","Carte montrant les villes des fans en lumière. Tu peux aussi choisir ta ville dans la liste."],
"Senin şehrin":["Your city","Deine Stadt","Ta ville"],
"Şehir":["City","Stadt","Ville"],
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
"Yalnız ülken ve şehrin kaydedilir. Az kişili şehirlerde sayı yazmaz, “birkaç hayran” yazar.":["Only your country and city are saved. Cities with few fans show “a few fans” instead of a number.","Gespeichert werden nur Land und Stadt. Bei wenigen Fans steht dort „ein paar Fans“ statt einer Zahl.","Seuls ton pays et ta ville sont enregistrés. S’il y a peu de fans, « quelques fans » remplace le nombre."],
"Yanan şehirler":["Lit cities","Leuchtende Städte","Villes illuminées"],
"Işığım yandı":["My light is on","Mein Licht leuchtet","Ma lumière brille"],
"Sen de şehrini yak!":["Light up your city too!","Bring auch deine Stadt zum Leuchten!","Allume ta ville, toi aussi !"],
"Şehrini haritada yak":["Put your city on the map","Deine Stadt auf der Karte","Ta ville sur la carte"]
});
window.HARITA=({$,t,dil,paylas})=>{
const V=window.HARITAVERI,ULKE=new Set(V.ulke.split(' '));
// Avrupa haritasının izdüşümü (uret.js ile aynı: Lambert konik, 38 ve 54. enlem, ortası 22 doğu 48 kuzey) ve tersi
const R=Math.PI/180,tg=e=>Math.tan((90+e)*R/2),KN=Math.log(Math.cos(38*R)/Math.cos(54*R))/Math.log(tg(54)/tg(38)),KF=Math.cos(38*R)*tg(38)**KN/KN,KC=KF/tg(48)**KN;
const avrupa=(b,e)=>{const r=KF/tg(e)**KN,a=((b-22+540)%360-180)*R*KN;return[1000+2000*r*Math.sin(a),800-2000*(KC-r*Math.cos(a))]};
const tersi=(x,y)=>{const p=(x-1000)/2000,q=KC-(800-y)/2000,r=Math.hypot(p,q);return[22+Math.atan2(p,q)/KN/R,2*Math.atan((KF/r)**(1/KN))/R-90]};
const dunya=(b,e)=>[b*R*500,-Math.log(tg(e))*500];
const SEHIR=V.sehir.map(([id,x,y,...ad],i)=>{const[wx,wy]=dunya(...tersi(x,y));return{id,x,y,wx,wy,ad,i,dg:V.takma[id]||''}}),BUL=new Map(SEHIR.map(s=>[s.id,s]));
const DIGER={id:'diger',i:3};
const ad=s=>s===DIGER?t('Başka bir yer'):s.ad[['tr','en','de','fr'].indexOf(dil())]||s.ad[0],ulkesi=s=>s.id.slice(0,2);
const RENK=['#93d321','#8f4dff','#ff8dec','#ff2b3f','#2b8cff','#f3d021'];
// Bir ülkenin bütün şehirleri, çok nüfusludan aza. Dosya bir kez iner; inemezse sonraki istekte yeniden denenir
const inen={},inmis=new Set(),ulkeAl=u=>inen[u]??=(u==='tr'?Promise.resolve([]):fetch(`sehir/${u}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()})).then(l=>[...SEHIR.filter(s=>ulkesi(s)===u),...l.map(([id,b,e,...a],i)=>{const[x,y]=avrupa(b/100,e/100),[wx,wy]=dunya(b/100,e/100),s={id:u+'-'+id,x,y,wx,wy,ad:a.slice(0,4),i,dg:a[4]||''};BUL.set(s.id,s);return s})]).then(l=>{inmis.add(u);return l}).catch(h=>{delete inen[u];throw h});
// Işık yokken de haritada yön bulmak için sönük yazılan adlar
const YON=['tr-istanbul','tr-ankara','de-berlin','be-bruksel','gb-londra','fr-paris','es-madrid','it-roma','se-stockholm','az-baku','tr-izmir','de-munih','tr-diyarbakir','tr-trabzon','tr-antalya','de-hamburg','de-koln','pl-varsova','tr-van'].map(k=>BUL.get(k));
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let veri=null,durum='yukleniyor';

// ---- Çizim ----
// Görünüm: d (dünya haritası mı) ve k (kutu: sol, üst, sağ, alt). Ülkelerinki ilk seçildiğinde hesaplanır
const kutu=(l,pay,X='x',Y='y')=>{const x=l.map(s=>s[X]),y=l.map(s=>s[Y]);return[Math.min(...x)-pay,Math.min(...y)-pay,Math.max(...x)+pay,Math.max(...y)+pay]},ulkeden=u=>SEHIR.filter(s=>u.includes(ulkesi(s)));
const GOR={avrupa:{k:kutu(ulkeden(['tr','es','no','fi','ru','az','cy','ie','gb']),45)},tr:{k:kutu(ulkeden(['tr']),38),u:'tr'},dunya:{d:1,k:[-1460,-960,1560,600]}};
const ulkeGor=(u,l)=>{
 if(GOR[u])return;
 // Uzak adalar kutuyu büyütmesin diye uçlardaki yüzde üç sayılmaz
 const orta=(X,Y)=>{const kes=a=>{const s=l.map(c=>c[a]).sort((p,q)=>p-q),n=Math.floor(s.length*.03);return[s[n],s[s.length-1-n]]};const[a,c]=kes(X),[b,e]=kes(Y);return[a,b,c,e]};
 const genis=(k,en,pay)=>{const x=Math.max(0,en-(k[2]-k[0]))/2+pay,y=Math.max(0,en*.7-(k[3]-k[1]))/2+pay;return[k[0]-x,k[1]-y,k[2]+x,k[3]+y]};
 const k=orta('x','y');GOR[u]=k[0]>150&&k[1]>-150&&k[2]<1800&&k[3]<1330?{k:genis(k,170,30),u,l}:{d:1,k:genis(orta('wx','wy'),330,30),u,l}};
const kara=new Path2D(V.kara),sinir=new Path2D(V.sinir);
let DUNYA=null,dunyaBekle=null;const dunyaAl=()=>dunyaBekle??=fetch('sehir/dunya.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(v=>{DUNYA={kara:new Path2D(v.kara),sinir:new Path2D(v.sinir)}}).catch(h=>{dunyaBekle=null;throw h});
const yap=(e,h)=>{const c=document.createElement('canvas');c.width=e;c.height=h;return c};
// Işık çubuğu: parlaması resme bir kez işlenir, her karede yalnız kopyalanır
const isik=(()=>{const h={};return r=>h[r]??=(()=>{const c=yap(96,192),x=c.getContext('2d');
 let g=x.createRadialGradient(48,144,0,48,144,46);g.addColorStop(0,'#fff');g.addColorStop(.1,r);g.addColorStop(.32,r+'66');g.addColorStop(1,r+'00');x.fillStyle=g;x.fillRect(0,96,96,96);
 g=x.createLinearGradient(0,144,0,8);g.addColorStop(0,r+'cc');g.addColorStop(1,r+'00');x.fillStyle=g;x.beginPath();x.roundRect(42,8,12,138,6);x.fill();
 g=x.createLinearGradient(0,144,0,40);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.beginPath();x.roundRect(46,40,4,106,2);x.fill();return c})()})();
const sahne=(tuval,secilen)=>{
 const x=tuval.getContext('2d'),zemin=yap(1,1),z=zemin.getContext('2d'),onceki=yap(1,1);
 let G=0,Y=0,o=1,gor=GOR.avrupa,kam=gor.k.slice(),hedef=null,gorunur=false,istek=0,sonKare=0,patlama=null,zeminM=null,oncekiM=null,adlar=[],eski=true,secili=null;
 const olc=(c=kam)=>{const k=Math.min(G/(c[2]-c[0]),Y/(c[3]-c[1]));return[k,G/2-k*(c[0]+c[2])/2,Y/2-k*(c[1]+c[3])/2]};
 const yer=(s,[k,a,b])=>s===DIGER?[G-46,Y-34]:gor.d?[s.wx*k+a,s.wy*k+b]:[s.x*k+a,s.y*k+b];
 // Noktayla gösterilip dokunulabilen şehirler: ana şehirler ve seçilen ülkenin en büyükleri
 const noktalar=()=>gor.l?[...SEHIR,...gor.l.slice(0,gor.d?120:260)]:SEHIR;
 // Harita: kara, noktalar, sınırlar, kıyı. Çizmek uzun sürer, bu yüzden adımlara bölünür: ilk seferinde her adım ayrı bir ana düşer.
 // Yalnız boy ya da görünüm değişince yeniden çizilir; yeni ışık ve dil değişikliği yalnız adları yeniler.
 let bicim='',adimlar=null;const kucuk=yap(1,1).getContext('2d'),bitir=()=>kucuk.drawImage(zemin,0,0,1,1);
 const zeminCiz=function*(m){
  const[k,a,b]=m,{kara:ka,sinir:si}=gor.d?DUNYA:{kara,sinir};zemin.width=G*o;zemin.height=Y*o;
  z.setTransform(o,0,0,o,0,0);z.fillStyle=TEMA.zemin;z.fillRect(0,0,G,Y);
  const har=()=>z.setTransform(o*k,0,0,o*k,o*a,o*b);
  z.save();har();z.clip(ka,'evenodd');z.setTransform(o,0,0,o,0,0);z.fillStyle=TEMA.kara;z.fillRect(0,0,G,Y);
  const n=yap(7*o,7*o),nx=n.getContext('2d');nx.fillStyle='#5b2a4d';nx.beginPath();nx.arc(3.5*o,3.5*o,.95*o,0,7);nx.fill();
  z.setTransform(1,0,0,1,Math.round(a*o),Math.round(b*o));z.fillStyle=z.createPattern(n,'repeat');z.fillRect(-a*o,-b*o,G*o,Y*o);z.restore();bitir();yield;
  z.lineJoin='round';har();
  z.strokeStyle='#ff76b34d';z.lineWidth=.9/k;z.stroke(si);bitir();yield;z.lineJoin='round';har();
  z.strokeStyle='#ff4f9e26';z.lineWidth=6/k;z.stroke(ka);bitir();yield;z.strokeStyle='#ff4f9ecc';z.lineWidth=1.1/k;z.stroke(ka);bitir();yield;
  z.setTransform(o,0,0,o,0,0);
  z.fillStyle='#ffffff52';if(gor!==GOR.dunya)for(const s of noktalar()){const[p,q]=yer(s,m);if(p<0||p>G||q<0||q>Y)continue;z.beginPath();z.arc(p,q,1.4,0,7);z.fill()}
  // Kenarlar karanlığa karışır
  const kn=Math.min(56,G*.1);for(const[x1,y1,x2,y2]of[[0,0,kn,0],[G,0,G-kn,0],[0,0,0,kn],[0,Y,0,Y-kn]]){const g=z.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,TEMA.zemin);g.addColorStop(1,TEMA.zemin+'00');z.fillStyle=g;z.fillRect(0,0,G,Y)}
 };
 const hazirla=()=>{const m=olc(),y=[...m,G,Y,o,TEMA.ad,gor.d,gor.u].join();if(bicim!==y||!adimlar){bicim=y;adimlar=zeminCiz(m);zeminM=null}if(adimlar.next().done){adimlar=null;zeminM=m}};
 const boya=()=>{
  const m=olc(hedef?hedef.e:kam),y=[...m,G,Y,o,TEMA.ad,gor.d,gor.u].join();if(bicim!==y||!zeminM){if(bicim!==y||!adimlar)adimlar=zeminCiz(m);bicim=y;while(!adimlar.next().done);adimlar=null}zeminM=m;
  // Adlar: önce ziyaretçinin şehri, sonra parlaklar, kalan yere yön gösterenler; üst üste binen yazılmaz
  adlar=[];
  const yanan=liste().map(l=>l.s),dolu=[],sira=[...new Set([secili,benim(),...yanan,...(gor.l||[]).slice(0,12),...YON].filter(Boolean))];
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
  if(hedef){x.fillStyle=TEMA.zemin;x.fillRect(0,0,G*o,Y*o);if(oncekiM)kaydir(onceki,oncekiM,m,1);else{x.globalAlpha=1;x.drawImage(onceki,0,0)}kaydir(zemin,zeminM,m,gecis);x.globalAlpha=1}else x.drawImage(zemin,0,0);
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
  // Aynı haritada kayar; Avrupa ile Dünya arasında kaymadan karışır
  git:g=>{const yeni=GOR[g],ayni=!gor.d===!yeni.d;if(az||!zeminM)kam=yeni.k.slice();else{onceki.width=zemin.width;onceki.height=zemin.height;onceki.getContext('2d').drawImage(zemin,0,0);oncekiM=ayni?zeminM:null;hedef={den:(ayni?kam:yeni.k).slice(),e:yeni.k,bas:0}}gor=yeni;tazele()},
  icinde:s=>{if(s===DIGER)return true;const[p,q]=yer(s,olc(hedef?hedef.e:kam));return p>10&&p<G-10&&q>50&&q<Y-10},
  patlat:s=>{if(!az)patlama={s,bas:performance.now()+500};uyan()},
  sec:s=>{secili=s;tazele()},
  yer:s=>yer(s,olc()),
  bul:(p,q)=>{const m=olc();let en=null,u=26;for(const s of new Set([...listeSon.map(l=>l.s),...noktalar()])){const[a,b]=yer(s,m),d=Math.hypot(a-p,b-q);if(d<u){u=d;en=s}}return en}}};

// ---- Veri ----
const cagir=(i,v)=>window.DEPO.cagir(i,v),sehirAl=id=>id==='diger'?DIGER:BUL.get(id);
const benim=()=>veri?.benim?sehirAl(veri.benim)||null:null;
let listeSon=[];const liste=()=>listeSon;
// Listesi henüz inmemiş ülkede ışık varsa o ülkenin dosyası iner, sonra harita yenilenir
const eksikAl=v=>{const u=new Set([...Object.keys(v.sehir),v.benim||''].filter(id=>/^[a-z]{2}-/.test(id)&&!BUL.has(id)&&ULKE.has(id.slice(0,2).toUpperCase())).map(id=>id.slice(0,2)).filter(k=>!inmis.has(k)));if(u.size)Promise.allSettled([...u].map(ulkeAl)).then(s=>{if(s.some(x=>x.status==='fulfilled')&&veri)gelen(veri)})};
const gelen=v=>{veri=v;eksikAl(v);durum='tamam';listeSon=Object.entries(v.sehir).map(([id,n])=>({s:sehirAl(id),n})).filter(l=>l.s).sort((a,b)=>b.n-a.n||ad(a.s).localeCompare(ad(b.s),dil()));yaz();sahneler.forEach(s=>s.tazele())};
let sonGetir=0,bekle=null;
const getir=zorla=>{if(bekle||!zorla&&Date.now()-sonGetir<55000)return bekle;return bekle=cagir('harita',{}).then(gelen,()=>{if(!veri){durum='hata';yaz()}}).finally(()=>{bekle=null;sonGetir=Date.now()})};
setInterval(()=>{if(!document.hidden&&(!$('harita').hidden||!$('ana').hidden&&sonGetir))getir()},60000);

// ---- Sayfa ----
const ulkeSec=$('hr-ulke'),ara=$('hr-ara'),kutuS=$('hr-sehirkutu'),lst=$('hr-secenek'),balon=$('hr-balon'),bilgi=$('hr-durum');
let istekMesaj='',mesaj=null,acikSehir=null,gorunum='avrupa',secimYazili='',secilen=null,ulkeL=[],listeDurum='',listeAcik=false,akt=-1;
const sayi=n=>n?t('{0} hayran',n.toLocaleString(dil())):t('Birkaç hayran');
const ozet=()=>durum==='yukleniyor'?t('Işıklar yükleniyor.'):durum==='hata'?t('Işıklar şu an yüklenemedi. Biraz sonra tekrar dene.'):!listeSon.length?t('Harita henüz karanlık. İlk ışığı sen yak!'):[listeSon.length===1?t('1 şehirde ışık yanıyor'):t('{0} şehirde ışık yanıyor',listeSon.length),veri.toplam?t('{0}+ hayran',veri.toplam.toLocaleString(dil())):''].filter(Boolean).join(' · ');
const ulkeAdi=u=>new Intl.DisplayNames([dil()],{type:'region'}).of(u.toUpperCase());
const secenek=()=>{
 const v=ulkeSec.value,opt=(v,y)=>{const e=document.createElement('option');e.value=v;e.textContent=y;return e};
 ulkeSec.replaceChildren(opt('',t('Ülkeni seç')),opt('tr',ulkeAdi('tr')),...[...ULKE].filter(u=>u!=='TR').map(u=>[u.toLowerCase(),ulkeAdi(u)]).sort((a,b)=>a[1].localeCompare(b[1],dil())).map(a=>opt(...a)));
 ulkeSec.value=v;listeCiz();if(secilen)ara.value=secilenAd();
};
const secilenAd=()=>secilen===DIGER?t('Şehrim listede yok'):secilen?ad(secilen):'';
// Aksan ve büyük küçük harf aranırken önemsizdir: "kobenhavn" København'ı, "sanliurfa" Şanlıurfa'yı bulur
const OZEL={ø:'o',æ:'ae',ł:'l',đ:'d',ð:'d',þ:'th',œ:'oe',ß:'ss',ı:'i',ə:'e',ħ:'h'},sadeS=s=>s.toLocaleLowerCase('tr').replace(/[øæłđðþœßıəħ]/g,c=>OZEL[c]).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const listeCiz=()=>{
 const q=secilen&&ara.value===secilenAd()?'':sadeS(ara.value),sirala=new Intl.Collator(dil()).compare,l=[];
 for(const s of ulkeL){if(!q){l.push([1,s,ad(s)]);continue}
  s.ar??=[...s.ad,...s.dg.split(',')].filter(Boolean).map(sadeS);if(s.ar.some(a=>a.startsWith(q)))l.push([0,s,ad(s)]);else if(s.ar.some(a=>a.includes(q)))l.push([1,s,ad(s)])}
 l.sort((a,b)=>a[0]-b[0]||sirala(a[2],b[2]));
 const satir=(s,y)=>{const e=document.createElement('li');e.setAttribute('role','option');e.id='hr-s-'+s.id;e.dataset.id=s.id;e.textContent=y;e.setAttribute('aria-selected',s===secilen);return e},p=document.createDocumentFragment();
 if(listeDurum||q&&!l.length){const e=document.createElement('li');e.setAttribute('role','presentation');e.className='hr-bos';e.textContent=t(listeDurum||'Bu adla bir şehir bulunamadı.');p.append(e)}
 for(const[,s,y]of l)p.append(satir(s,y));if(!listeDurum)p.append(satir(DIGER,t('Şehrim listede yok')));
 lst.replaceChildren(p);lst.scrollTop=0;akt=-1;ara.removeAttribute('aria-activedescendant');
};
const listeAc=a=>{listeAcik=a;lst.hidden=!a;ara.setAttribute('aria-expanded',a);if(a){const e=secilen&&lst.querySelector('[aria-selected=true]');if(e)lst.scrollTop=e.offsetTop-lst.clientHeight/2}};
const aktYap=i=>{const l=lst.querySelectorAll('[role=option]');if(!l.length)return;l[akt]?.classList.remove('akt');akt=(i+l.length)%l.length;l[akt].classList.add('akt');l[akt].scrollIntoView({block:'nearest'});ara.setAttribute('aria-activedescendant',l[akt].id)};
// Ülke seçilince harita oraya gider, şehirleri açılır. sessiz: sayfa açılırken kayıtlı şehrin ülkesini yazmak için
let ulkeSira=0;
const ulkeAyarla=async(u,sessiz)=>{
 const n=++ulkeSira;ulkeSec.value=u;kutuS.hidden=!u;ulkeL=[];if(!u){listeAc(false);return}
 listeDurum='Şehirler yükleniyor.';listeCiz();if(!sessiz)listeAc(true);
 try{const l=await ulkeAl(u);if(n!==ulkeSira)return;ulkeL=l;listeDurum='';ulkeGor(u,l);if(GOR[u].d)await dunyaAl();if(n!==ulkeSira)return;listeCiz();if(!sessiz)gorunumSec(u)}
 catch{if(n!==ulkeSira)return;if(ulkeL.length)listeCiz();else{listeDurum='Şehirler yüklenemedi. Ülkeyi yeniden seç.';listeCiz();ulkeSec.value=''}}
};
const sehirSec=s=>{secilen=s;ara.value=secilenAd();listeCiz();listeAc(false)};
const dugmeler=()=>{const b=benim();$('hr-istek').hidden=secilen!==DIGER||!ulkeSec.value;$('hr-istekdurum').textContent=istekMesaj?t(istekMesaj):'';$('hr-yak').textContent=t(b?'Işığımı taşı':'Işığımı yak');$('hr-yak').disabled=!secilen||secilen===b;$('hr-sondur').hidden=!b;$('hr-paylas').hidden=!b||b===DIGER};
// Listede olmayan şehir: yalnız ülke kodu ve yazılan ad gider, kimin gönderdiği tutulmaz (veritabani/016-sehir-istek.sql)
const istekGonder=async()=>{
 const g=$('hr-istekad'),d=$('hr-gonder'),y=g.value.replace(/\s+/g,' ').trim(),q=sadeS(y),bulunan=q&&ulkeL.find(s=>[...s.ad,...s.dg.split(',')].some(a=>a&&sadeS(a)===q));
 if(d.disabled)return;
 if(bulunan){g.value='';istekMesaj='';secildi(bulunan.id);mesaj=['Bu şehir listede var, senin için seçtik.'];return yaz()}
 if(y.length<2||!/^[\p{L}\p{M}\s.,'’ʻ()-]+$/u.test(y)){istekMesaj='Şehrinin adını yaz, yalnız harf kullan.';dugmeler();return g.focus()}
 d.disabled=true;istekMesaj='';dugmeler();
 try{await cagir('harita_istek',{p_ulke:ulkeSec.value,p_ad:y});g.value='';istekMesaj='Şehrin bize ulaştı, teşekkürler! Eklenene kadar ışığını “Başka bir yer” olarak yakabilirsin.'}
 catch(h){istekMesaj=/cok fazla/.test(h.message)?'Kısa sürede çok fazla şehir gönderildi. Daha sonra tekrar dene.':'Gönderilemedi. Biraz sonra tekrar dene.'}
 d.disabled=false;dugmeler()};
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
 const b=benim();if(b&&!secimYazili){secimYazili=b.id;if(b!==DIGER&&!ulkeSec.value)ulkeAyarla(ulkesi(b),true).then(()=>{if(!secilen&&ulkeSec.value===ulkesi(b)){sehirSec(b);dugmeler()}})}
 dugmeler();balonYaz();bilgi.textContent=mesaj?t(mesaj[0],...mesaj.slice(1).map(f=>f())):'';
 $('hr-listekutu').hidden=!listeSon.length;
 $('hr-liste').replaceChildren(...listeSon.slice(0,30).map(({s,n})=>{const l=document.createElement('li'),a=document.createElement('b'),i=document.createElement('span');l.style.setProperty('--c',s===b?'#fff0a3':RENK[s.i%6]);a.textContent=ad(s);if(s!==DIGER&&ulkesi(s)!=='tr'){const u=document.createElement('small');u.textContent=ulkeAdi(ulkesi(s));a.append(u)}i.textContent=sayi(n);l.append(a,i);return l}));
};
const kaydet=async id=>{
 const once=benim();$('hr-yak').disabled=true;mesaj=null;bilgi.textContent='';
 try{
  await cagir('harita_sec',{p_sehir:id});if(bekle)await bekle;
  const s=id&&sehirAl(id);acikSehir=null;
  mesaj=s?['Işığın yandı: {0}',()=>ad(s)]:['Işığın söndü, şehrin silindi.'];if(!s)secilen=null;secimYazili=id||'-';if(s)sehirSec(s);else ara.value='';
  await getir(true);
  if(s){buyuk.sec(null);if(s!==once){if(!buyuk.icinde(s)&&GOR[ulkesi(s)])gorunumSec(ulkesi(s));buyuk.patlat(s)}$('hr-kutu').scrollIntoView({block:'start'})}
 }catch{mesaj=['Kaydedilemedi. Biraz sonra tekrar dene.']}
 yaz();
};
const gorunumSec=async g=>{if(GOR[g].d&&!DUNYA)try{await dunyaAl()}catch{return}
 gorunum=g;acikSehir=null;balonYaz();$('hr-gorunum').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));buyuk.git(g)};
const buyuk=sahne($('hr-tuval'),()=>balonYaz()),kucuk=sahne($('hr-anatuval')),sahneler=[buyuk,kucuk];
$('hr-gorunum').onclick=e=>{const b=e.target.closest('button');if(b)gorunumSec(b.dataset.g)};
$('hr-tuval').onclick=async e=>{
 const s=buyuk.bul(e.offsetX,e.offsetY);acikSehir=s;buyuk.sec(s);mesaj=s?null:mesaj;yaz();if(!s||s===DIGER)return;
 if(ulkeSec.value!==ulkesi(s))await ulkeAyarla(ulkesi(s),true);if(acikSehir===s){sehirSec(s);dugmeler()}};
$('hr-tuval').onpointermove=e=>{if(e.pointerType==='mouse')e.target.style.cursor=buyuk.bul(e.offsetX,e.offsetY)?'pointer':''};
ulkeSec.onchange=()=>{mesaj=null;istekMesaj='';secilen=null;ara.value='';buyuk.sec(null);yaz();ulkeAyarla(ulkeSec.value)};
const secildi=id=>{const s=sehirAl(id);if(!s)return;mesaj=null;sehirSec(s);acikSehir=null;if(s!==DIGER){if(!buyuk.icinde(s))gorunumSec(ulkesi(s));buyuk.sec(s)}yaz()};
lst.onclick=e=>{const o=e.target.closest('[data-id]');if(o){secildi(o.dataset.id);(o.dataset.id==='diger'?$('hr-istekad'):$('hr-yak')).focus({preventScroll:o.dataset.id!=='diger'})}};
// Listeye basınca kutu odağı kaybedip listeyi kapatmasın
lst.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()};
ara.onfocus=()=>{ara.select();listeCiz();listeAc(true)};
ara.oninput=()=>{if(secilen){secilen=null;buyuk.sec(null);dugmeler()}listeCiz();if(!listeAcik)listeAc(true)};
ara.onkeydown=e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!listeAcik)listeAc(true);aktYap(akt<0&&e.key==='ArrowUp'?-1:akt+(e.key==='ArrowDown'?1:-1))}
 else if(e.key==='Enter'&&listeAcik){e.preventDefault();const l=lst.querySelectorAll('[role=option]'),o=l[akt]||(ara.value&&!secilen&&l.length>1?l[0]:null);if(o)secildi(o.dataset.id)}
 else if(e.key==='Escape'&&listeAcik){e.preventDefault();listeAc(false)}};
$('hr-form').onsubmit=e=>{e.preventDefault();if(secilen)kaydet(secilen.id)};
$('hr-gonder').onclick=istekGonder;$('hr-istekad').oninput=()=>{if(istekMesaj){istekMesaj='';dugmeler()}};
// Bu kutuda Enter ışığı yakmaz, şehri gönderir
$('hr-istekad').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();istekGonder()}};
$('hr-sondur').onclick=()=>kaydet(null);
$('hr-paylas').onclick=()=>paylas({ust:t('Işığım yandı'),buyuk:ad(benim()),alt:t('Sen de şehrini yak!'),ad:'manifest-haritam'});
return{ciz:()=>{secenek();if(veri)gelen(veri);else yaz();sahneler.forEach(s=>s.tazele())}};
};
