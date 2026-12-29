// Canlı 1'e 1 quiz (#canli, davet bağlantısı #canli-KOD): arkadaşınla bağlantıyla, rastgele biriyle eşleşerek ya da robotla.
// Saati, soruları ve puanı veritabanı tutar (veritabani/011-canli-quiz.sql); burası saniyede bir sorup ekrana çizer.
// Oyuncular yazışamaz, yalnız altı hazır tepki vardır. Rastgele rakibin adı AD listesinden gelir, kimsenin yazdığı ad gösterilmez.
Object.assign(window.DIL,{
"Canlı 1’e 1":["Live 1v1","Live 1 gegen 1","Duel en direct"],
"Aynı 10 soru, aynı anda. Doğru cevap 100 puan, hızlı olana 50 puana kadar ek.":["The same 10 questions at the same moment. A right answer is worth 100 points, plus up to 50 for speed.","Dieselben 10 Fragen im selben Moment. Eine richtige Antwort bringt 100 Punkte, dazu bis zu 50 für Tempo.","Les mêmes 10 questions au même moment. Une bonne réponse vaut 100 points, plus jusqu’à 50 pour la vitesse."],
"Arkadaşınla ya da rastgele biriyle yarış.":["Race a friend or a random fan.","Tritt gegen Freunde oder Unbekannte an.","Affronte un ami ou un fan au hasard."],
"Rakip bul":["Find a rival","Gegner finden","Trouver un rival"],
"Galibiyet: {0}":["Wins: {0}","Siege: {0}","Victoires : {0}"],
"Arkadaşınla":["With a friend","Mit Freunden","Avec un ami"],
"Bağlantıyı gönder, o açınca yarış başlasın.":["Send the link. The race starts when they open it.","Schick den Link. Das Rennen startet, sobald er geöffnet wird.","Envoie le lien. La course démarre quand il est ouvert."],
"Rastgele biriyle":["With a random fan","Mit einem zufälligen Fan","Avec un fan au hasard"],
"Şu an rakip arayan başka bir hayranla eşleş. Adlar gizli kalır.":["Match with another fan looking right now. Names stay hidden.","Spiel gegen einen Fan, der gerade sucht. Namen bleiben verborgen.","Joue contre un fan qui cherche en ce moment. Les noms restent cachés."],
"Adın (yalnız arkadaşın görür)":["Your name (only your friend sees it)","Dein Name (sieht nur dein Freund)","Ton nom (visible seulement par ton ami)"],
"Davet bağlantısı oluştur":["Create an invite link","Einladungslink erstellen","Créer un lien d’invitation"],
"Rakip ara":["Look for a rival","Gegner suchen","Chercher un rival"],
"{0} galibiyet, {1} yenilgi, {2} beraberlik":["{0} wins, {1} losses, {2} draws","{0} Siege, {1} Niederlagen, {2} Unentschieden","{0} victoires, {1} défaites, {2} nuls"],
"Arkadaşını çağır":["Invite your friend","Lade deinen Freund ein","Invite ton ami"],
"Bağlantıyı gönder ve bu sayfaya dön. İkiniz de buradayken yarış kendiliğinden başlar.":["Send the link and come back to this page. The race starts by itself once you are both here.","Schick den Link und komm auf diese Seite zurück. Das Rennen startet von selbst, sobald ihr beide hier seid.","Envoie le lien et reviens sur cette page. La course démarre toute seule quand vous êtes là tous les deux."],
"Bağlantıyı gönder":["Send the link","Link senden","Envoyer le lien"],
"Bağlantıyı kopyala":["Copy the link","Link kopieren","Copier le lien"],
"Bağlantı kopyalandı.":["Link copied.","Link kopiert.","Lien copié."],
"Kopyalanamadı. Bağlantıyı seçip kendin kopyala.":["Could not copy. Select the link and copy it yourself.","Kopieren ging nicht. Markiere den Link und kopiere ihn selbst.","Copie impossible. Sélectionne le lien et copie-le toi-même."],
"Davet bağlantısı":["Invite link","Einladungslink","Lien d’invitation"],
"manifest quizinde bana rakip ol!":["Take me on in the manifest quiz!","Tritt im manifest-Quiz gegen mich an!","Affronte-moi au quiz manifest !"],
"Arkadaşın bekleniyor":["Waiting for your friend","Warten auf deinen Freund","En attente de ton ami"],
"Vazgeç":["Cancel","Abbrechen","Annuler"],
"Rakip aranıyor":["Looking for a rival","Gegner wird gesucht","Recherche d’un rival"],
"Bu sayfada kal, biri gelince yarış hemen başlar.":["Stay on this page. The race starts as soon as someone arrives.","Bleib auf dieser Seite. Das Rennen startet, sobald jemand kommt.","Reste sur cette page. La course démarre dès que quelqu’un arrive."],
"Şu an başka arayan yok gibi. Aramayı sürdürüyoruz, istersen beklemeden robotla yarış.":["Nobody else seems to be looking right now. We keep searching, or you can race the robot without waiting.","Gerade sucht wohl niemand. Wir suchen weiter, oder du fährst gleich gegen den Roboter.","Personne ne semble chercher en ce moment. On continue, ou affronte le robot sans attendre."],
"Robotla oyna":["Play the robot","Gegen den Roboter spielen","Jouer contre le robot"],
"{0} seni yarışa çağırıyor":["{0} challenges you to a race","{0} fordert dich zum Rennen heraus","{0} te défie"],
"Arkadaşın":["Your friend","Dein Freund","Ton ami"],
"Yarışa katıl":["Join the race","Mitmachen","Rejoindre la course"],
"Rakibinin gelmesi bekleniyor":["Waiting for your rival to come back","Warten auf deinen Gegner","En attente de ton rival"],
"Arkadaşın bağlantıyı gönderip sayfaya dönünce yarış başlar. Dönmezse ona haber ver.":["The race starts when your friend returns to the page. Give them a nudge if they don’t.","Das Rennen startet, wenn dein Freund auf die Seite zurückkehrt. Sag ihm sonst Bescheid.","La course démarre quand ton ami revient sur la page. Préviens-le s’il tarde."],
"Bu davetin süresi dolmuş ya da iptal edilmiş.":["This invite has expired or was cancelled.","Diese Einladung ist abgelaufen oder wurde abgebrochen.","Cette invitation a expiré ou a été annulée."],
"Bu yarışta iki kişi zaten var.":["This race already has two players.","In diesem Rennen sind schon zwei Spieler.","Il y a déjà deux joueurs dans cette course."],
"Çok fazla deneme yapıldı. Biraz sonra tekrar dene.":["Too many attempts. Try again a little later.","Zu viele Versuche. Probier es etwas später noch einmal.","Trop d’essais. Réessaie un peu plus tard."],
"Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.":["Could not connect. Check your internet and try again.","Keine Verbindung. Prüf dein Internet und versuch es noch einmal.","Connexion impossible. Vérifie ton internet et réessaie."],
"Bağlantın koptu, tekrar deneniyor.":["Connection lost, trying again.","Verbindung verloren, neuer Versuch läuft.","Connexion perdue, nouvelle tentative."],
"Yeni yarış başlat":["Start a new race","Neues Rennen starten","Lancer une nouvelle course"],
"Sen":["You","Du","Toi"],
"Robot":["Robot","Roboter","Robot"],
"Hazır ol":["Get ready","Mach dich bereit","Prépare-toi"],
"Soru {0} / {1}":["Question {0} / {1}","Frage {0} / {1}","Question {0} / {1}"],
"Yarıştan çık":["Leave the race","Rennen verlassen","Quitter la course"],
"Çıkarsan yarışı kaybedersin. Emin misin?":["If you leave, you lose the race. Are you sure?","Wenn du gehst, verlierst du das Rennen. Sicher?","Si tu pars, tu perds la course. C’est sûr ?"],
"Çık":["Leave","Verlassen","Quitter"],
"Devam et, yarışıyorum":["Keep racing","Weiterfahren","Je continue"],
"{0} cevapladı":["{0} has answered","{0} hat geantwortet","{0} a répondu"],
"Cevabın alındı. {0} düşünüyor.":["Answer in. {0} is thinking.","Antwort ist da. {0} überlegt noch.","Réponse reçue. {0} réfléchit."],
"{0} bağlantısı koptu, geri dönmezse yarışı sen kazanırsın.":["{0} lost connection. If they don’t return, you win.","{0} hat die Verbindung verloren. Ohne Rückkehr gewinnst du.","{0} a perdu la connexion. Sans retour, tu gagnes."],
"Doğru! +{0} puan.":["Correct! +{0} points.","Richtig! +{0} Punkte.","Exact ! +{0} points."],
"Süre doldu.":["Time’s up.","Zeit abgelaufen.","Temps écoulé."],
"{0} puan":["{0} points","{0} Punkte","{0} points"],
"Kazandın!":["You won!","Gewonnen!","Gagné !"],
"Bu sefer olmadı":["Not this time","Diesmal nicht","Pas cette fois"],
"Berabere!":["It’s a draw!","Unentschieden!","Égalité !"],
"{0} yarıştan çıktı":["{0} left the race","{0} hat das Rennen verlassen","{0} a quitté la course"],
"Yarış sen çıkınca bitti":["The race ended when you left","Das Rennen endete, als du gegangen bist","La course s’est terminée à ton départ"],
"Aranızdaki skor":["Score between you","Stand zwischen euch","Score entre vous"],
"Rövanş iste":["Ask for a rematch","Revanche fordern","Demander la revanche"],
"Rövanşı kabul et":["Accept the rematch","Revanche annehmen","Accepter la revanche"],
"{0} rövanş istiyor!":["{0} wants a rematch!","{0} will eine Revanche!","{0} veut sa revanche !"],
"Rövanş isteği gitti, {0} bekleniyor.":["Rematch requested, waiting for {0}.","Revanche angefragt, warten auf {0}.","Revanche demandée, en attente de {0}."],
"{0} ayrıldı.":["{0} has left.","{0} ist gegangen.","{0} est parti."],
"Yeni rakip bul":["Find a new rival","Neuen Gegner finden","Trouver un autre rival"],
"Başa dön":["Back to start","Zum Anfang","Retour au début"],
"Sorular ve cevaplar":["Questions and answers","Fragen und Antworten","Questions et réponses"],
"Doğrusu: {0}":["Correct answer: {0}","Richtig: {0}","Bonne réponse : {0}"],
"Tepki gönder":["Send a reaction","Reaktion senden","Envoyer une réaction"],
"Alkış":["Applause","Applaus","Bravo"],"Kahkaha":["Laughing","Lachen","Rire"],"Şaşkın":["Shocked","Schock","Choc"],"Ateş":["Fire","Feuer","Feu"],"Havalı":["Cool","Cool","Stylé"],"Kalp":["Heart","Herz","Cœur"],
"Neon Plak":["Neon Record","Neonplatte","Vinyle Néon"],"Mor Kaset":["Purple Tape","Lila Kassette","Cassette Violette"],"Gece Vitesi":["Night Gear","Nachtgang","Vitesse de Nuit"],"Pembe Far":["Pink Headlight","Rosa Scheinwerfer","Phare Rose"],
"Turbo Ritim":["Turbo Beat","Turbo-Beat","Rythme Turbo"],"Disko Topu":["Disco Ball","Discokugel","Boule Disco"],"Yıldız Tozu":["Stardust","Sternenstaub","Poussière d’Étoile"],"Kadife Ses":["Velvet Voice","Samtstimme","Voix de Velours"],
"Parlak Jeton":["Shiny Coin","Glanzmünze","Jeton Brillant"],"Buz Pateni":["Ice Skate","Schlittschuh","Patin à Glace"],"Son Viraj":["Last Corner","Letzte Kurve","Dernier Virage"],"Bas Gitar":["Bass Guitar","Bassgitarre","Guitare Basse"],
"Canlı 1’e 1 quiz: arkadaşınla oynarken yazdığın ad, cevapların ve puanın. Rakibini bulmak ve yarışı yürütmek için gerekir. Adını yalnız davet bağlantısını açan kişi görür, rastgele rakibe hazır bir ad gösterilir. Bir günden eski yarışlar, yeni bir yarış kurulduğunda silinir. Hukuki sebep: meşru menfaat (KVKK m. 5/2-f).":["Live 1v1 quiz: the name you type when playing a friend, your answers and your score. They are needed to find your rival and run the race. Only the person who opens the invite link sees your name; a random rival sees a ready-made name. Races older than a day are deleted when a new race is created. Legal basis: legitimate interest (KVKK art. 5/2-f).","Live-Quiz 1 gegen 1: der Name, den du beim Spiel mit Freunden eingibst, deine Antworten und Punkte. Sie werden gebraucht, um einen Gegner zu finden und das Rennen zu führen. Deinen Namen sieht nur, wer den Einladungslink öffnet; zufällige Gegner sehen einen vorgegebenen Namen. Rennen, die älter als ein Tag sind, werden gelöscht, sobald ein neues erstellt wird. Rechtsgrundlage: berechtigtes Interesse (KVKK Art. 5/2-f).","Quiz en direct 1 contre 1 : le nom que tu écris pour jouer avec un ami, tes réponses et ton score. Ils servent à trouver ton rival et à faire tourner la course. Seule la personne qui ouvre le lien d’invitation voit ton nom ; un rival au hasard voit un nom tout prêt. Les courses de plus d’un jour sont supprimées quand une nouvelle est créée. Base légale : intérêt légitime (KVKK art. 5/2-f)."]
});
window.CANLI=({$,t,quiz,sikAd,kar,sakla,js,bitince,lig})=>{
const alan=$('cq-alan'),AD=['Neon Plak','Mor Kaset','Gece Vitesi','Pembe Far','Turbo Ritim','Disko Topu','Yıldız Tozu','Kadife Ses','Parlak Jeton','Buz Pateni','Son Viraj','Bas Gitar','Robot'];
const TEPKI=[['👏','Alkış'],['😂','Kahkaha'],['😱','Şaşkın'],['🔥','Ateş'],['😎','Havalı'],['❤️','Kalp']],SURE=15000,ARA=3500,TAM=1500;
const adet=quiz.map(q=>q.sorular.length),kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const site=document.querySelector('meta[property="og:url"]').content;
// d: veritabanından gelen son durum, t0: açık sorunun başladığı an, kapandi: sorunun kapandığı an (bu cihazın saatiyle)
let d=null,t0=0,kapandi=0,secim={},karisik={},davet=null,hata='',mesgul=false,acik=false,ekran='',zaman=0,tik=0,sira=0,son=0,aramaBas=0,kopuk=0,tepkiSon=-1,tepkiAn=0,sorCik=false;
const depo=(k,v)=>{try{if(v===null)sessionStorage.removeItem(k);else if(v!==undefined)sessionStorage.setItem(k,v);return sessionStorage.getItem(k)}catch{return null}};
const topla=l=>l.reduce((a,b)=>a+(b||0),0),an=()=>performance.now();
const rakipAd=()=>kac(d.rakip.ad||t(d.tur==='arkadas'&&!d.rakip.robot?'Arkadaşın':AD[d.rakip.no]||'Robot'));
const soruBul=n=>quiz[n/1000|0]?.sorular[n%1000]||['?','?',['?','?','?'],''];
const sik=(s,i)=>kac(sikAd(s,i?s[2][i-1]:s[1]));
const anahtar=()=>d.el+'-'+d.soru;
const faz=()=>d.durum!=='oyun'?d.durum:d.bit!==null?'kapali':an()<t0?'geri':'soru';

const ARABA='<svg viewBox="0 0 64 26" aria-hidden="true"><path d="M3 18c0-5 3-7 9-8l9-1c5-5 9-7 16-7 8 0 12 3 16 8 6 1 9 3 9 8v2H3z" fill="currentColor"/><path d="M25 9c3-3 7-4 11-4v5H24zM39 5c4 0 7 2 9 5h-9z" fill="#0b0610" opacity=".75"/><circle cx="16" cy="20" r="5.500" fill="#0b0610" stroke="#fff" stroke-width="2"/><circle cx="49" cy="20" r="5.500" fill="#0b0610" stroke="#fff" stroke-width="2"/></svg>';
// Haftanın şampiyonunun arabası iki ekranda da altındır (lig.js)
const altin=k=>k==='ben'?!!d?.ben?.altin||!!window.PAKET?.():!!d?.rakip?.altin;
const serit=(kim,ad)=>`<div class="cq-serit ${kim}${altin(kim)?' altin':''}"><b class="cq-ad">${ad}</b><b class="cq-puan">0</b><span class="cq-yol"><i class="cq-araba">${ARABA}</i></span><span class="cq-balon" aria-hidden="true"></span></div>`;
const pist=()=>`<div class="cq-pist">${serit('ben',t('Sen'))}${serit('rakip',rakipAd())}</div>`;
const tepkiler=()=>d.rakip.robot?'':`<div class="cq-tepki" role="group" aria-label="${t('Tepki gönder')}">${TEPKI.map(([e,a],i)=>`<button type="button" data-tepki="${i}" aria-label="${t(a)}">${e}</button>`).join('')}</div>`;
const adAlani=()=>`<label for="cq-ad">${t('Adın (yalnız arkadaşın görür)')}<input id="cq-ad" maxlength="20" autocomplete="off" value="${kac((sakla('takma-ad')||'').slice(0,20))}"></label>`;
const hataSatir=()=>`<p class="durum" id="cq-durum" role="status">${hata?t(hata):''}</p>`;

const EKRAN={
giris(){const s=js('canli-skor');
 return`<div class="cq-kapi"><form class="cq-yan ben" data-form="kur"><i class="cq-buyuk">${ARABA}</i><h2>${t('Arkadaşınla')}</h2><p>${t('Bağlantıyı gönder, o açınca yarış başlasın.')}</p>${adAlani()}<button class="dugme" ${mesgul?'disabled':''}>${t('Davet bağlantısı oluştur')}</button></form><span class="cq-vs" aria-hidden="true">VS</span><form class="cq-yan rakip" data-form="esles"><i class="cq-buyuk">${ARABA}</i><h2>${t('Rastgele biriyle')}</h2><p>${t('Şu an rakip arayan başka bir hayranla eşleş. Adlar gizli kalır.')}</p><button class="dugme" ${mesgul?'disabled':''}>${t('Rakip ara')}</button></form></div>${hataSatir()}${s.g||s.k||s.e?`<p class="cq-karne">${t('{0} galibiyet, {1} yenilgi, {2} beraberlik',+s.g||0,+s.k||0,+s.e||0)}</p>`:''}`},
davet(){return`<div class="cq-kutu"><div class="cq-isinma"><i>${ARABA}</i></div><h2 tabindex="-1">${t('{0} seni yarışa çağırıyor',kac(davet.ad||t('Arkadaşın')))}</h2><p>${t('Aynı 10 soru, aynı anda. Doğru cevap 100 puan, hızlı olana 50 puana kadar ek.')}</p><form data-form="katil">${adAlani()}<button class="dugme" ${mesgul?'disabled':''}>${t('Yarışa katıl')}</button></form>${hataSatir()}</div>`},
kapali(){return`<div class="cq-kutu"><h2 tabindex="-1">${t(hata)}</h2><button type="button" class="dugme" data-is="bas">${t('Yeni yarış başlat')}</button></div>`},
bekliyor(){const u=site+'#canli-'+d.kod;
 return d.tur==='arkadas'?`<div class="cq-kutu"><div class="cq-isinma"><i>${ARABA}</i></div><h2 tabindex="-1">${t('Arkadaşını çağır')}</h2><p>${t('Bağlantıyı gönder ve bu sayfaya dön. İkiniz de buradayken yarış kendiliğinden başlar.')}</p><input class="cq-link" readonly value="${kac(u)}" aria-label="${t('Davet bağlantısı')}"><div class="cq-dugme">${navigator.share?`<button type="button" class="dugme" data-is="gonder">${t('Bağlantıyı gönder')}</button>`:''}<button type="button" class="dugme ${navigator.share?'ikinci':''}" data-is="kopyala">${t('Bağlantıyı kopyala')}</button><button type="button" class="dugme ikinci" data-is="vazgec">${t('Vazgeç')}</button></div><p class="durum" id="cq-durum" role="status">${t('Arkadaşın bekleniyor')}</p></div>`
 :`<div class="cq-kutu"><div class="cq-isinma ara"><i>${ARABA}</i><i>${ARABA}</i></div><h2 tabindex="-1">${t('Rakip aranıyor')}</h2><p id="cq-durum" role="status">${t('Bu sayfada kal, biri gelince yarış hemen başlar.')}</p><div class="cq-dugme"><button type="button" class="dugme" data-is="robot" id="cq-robot" hidden>${t('Robotla oyna')}</button><button type="button" class="dugme ikinci" data-is="vazgec">${t('Vazgeç')}</button></div></div>`},
hazir(){return`<div class="cq-kutu"><div class="cq-isinma"><i>${ARABA}</i></div><h2 tabindex="-1">${t('Rakibinin gelmesi bekleniyor')}</h2><p id="cq-durum" role="status">${d.tur==='arkadas'?t('Arkadaşın bağlantıyı gönderip sayfaya dönünce yarış başlar. Dönmezse ona haber ver.'):''}</p><div class="cq-dugme"><button type="button" class="dugme ikinci" data-is="ayril">${t('Yarıştan çık')}</button></div></div>`},
geri(){return`<div class="cq-carpis"><b class="ben${altin('ben')?' altin':''}">${t('Sen')}</b><b class="rakip${altin('rakip')?' altin':''}">${rakipAd()}</b><div><h2 tabindex="-1">${t('Hazır ol')}</h2><strong id="cq-say" aria-hidden="true"></strong></div></div>`},
soru(){const s=soruBul(d.sorular[d.soru]),k=karisik[anahtar()]??=kar([0,1,2,3]);
 return`${pist()}<div class="soru cq-soru"><div class="ust"><button type="button" class="cq-cik" data-is="cik">${t('Yarıştan çık')}</button><span>${t('Soru {0} / {1}',d.soru+1,10)}</span></div><div class="cq-emin" id="cq-emin" hidden><p>${t('Çıkarsan yarışı kaybedersin. Emin misin?')}</p><button type="button" class="dugme kucuk" data-is="ayril">${t('Çık')}</button><button type="button" class="dugme ikinci kucuk" data-is="kal">${t('Devam et, yarışıyorum')}</button></div><div class="cq-sure" aria-hidden="true"><i></i><b></b></div><h2 tabindex="-1">${t(s[0])}</h2><div class="sec">${k.map(i=>`<button type="button" data-sik="${i}">${sik(s,i)}<small></small></button>`).join('')}</div><p class="cq-soz" id="cq-durum" role="status"></p></div>${tepkiler()}`},
bitti(){const r=rakipAd(),y=d.ayrilan,b=y==='ben'&&!d.sonuc?'Yarış sen çıkınca bitti':d.sonuc==='ben'?'Kazandın!':d.sonuc==='rakip'?'Bu sefer olmadı':d.sonuc==='esit'?'Berabere!':'';
 return`<div class="cq-son ${d.sonuc||''}"><h2 tabindex="-1">${b?t(b):t('{0} yarıştan çıktı',r)}</h2>${b&&y==='rakip'?`<p>${t('{0} yarıştan çıktı',r)}</p>`:''}${pist()}${d.ben.gal+d.rakip.gal>0&&d.el>1?`<p class="cq-seri">${t('Aranızdaki skor')} <b>${d.ben.gal} : ${d.rakip.gal}</b></p>`:''}${lig()?.satir('canli')||''}<p class="durum" id="cq-durum" role="status"></p><div class="cq-dugme"><button type="button" class="dugme" data-is="rovans" id="cq-rov">${t('Rövanş iste')}</button>${d.tur==='rastgele'?`<button type="button" class="dugme ikinci" data-is="yeni">${t('Yeni rakip bul')}</button>`:''}<button type="button" class="dugme ikinci" data-is="bas">${t('Başa dön')}</button></div>${tepkiler()}</div>
 <details class="cq-bak"><summary>${t('Sorular ve cevaplar')}</summary><ol>${d.sorular.slice(0,d.soru+1).map((n,i)=>{const s=soruBul(n),im=(c,p)=>c===0?`<span class="d">+${p}</span>`:`<span>${c===null||c===undefined?'–':'✕'}</span>`;return`<li><b>${t(s[0])}</b><p>${t('Doğrusu: {0}',sik(s,0))}</p><small>${t('Sen')} ${im(d.ben.cevap[i],d.ben.puan[i])} ${r} ${im(d.rakip.cevap[i],d.rakip.puan[i])}</small></li>`}).join('')}</ol></details>`}};

const puanYaz=()=>{
 for(const[k,o]of[['ben',d.ben],['rakip',d.rakip]]){const e=alan.querySelector('.cq-serit.'+k);if(!e)return;const p=topla(o.puan);e.querySelector('.cq-puan').textContent=p;e.style.setProperty('--p',Math.min(1,p/TAM));e.classList.toggle('altin',altin(k))}};
const yaz=s=>{const e=$('cq-durum');if(e&&e.textContent!==s)e.textContent=s};
// Ekran yalnız aşama değişince baştan kurulur; aradaki değişiklikler var olan düğmelere işlenir
const ciz=()=>{
 if(!acik)return;
 const f=d?faz():davet?'davet':hata&&hata.startsWith('Bu ')?'kapali':'giris',ad=f==='kapali'&&d?'soru':f,im=[ad,document.documentElement.lang,d&&ad!=='bekliyor'?d.el:'',ad==='soru'?d.soru:'',!d&&mesgul,!d&&hata].join();
 if(ekran!==im){
  const eskiAd=ekran.split(',')[0],yazi=$('cq-ad')?.value;ekran=im;alan.innerHTML=EKRAN[ad]();
  if(yazi!==undefined&&$('cq-ad'))$('cq-ad').value=yazi;
  if(eskiAd&&ad!=='giris'&&(ad!==eskiAd||ad==='soru')){alan.querySelector('h2').focus({preventScroll:true});const y=alan.getBoundingClientRect().top;if(eskiAd!=='soru'||ad!=='soru')if(y<60||y>140)scrollTo({top:scrollY+y-84,behavior:'instant'})}
 }
 if(!d)return;
 puanYaz();
 const r=d.rakip&&rakipAd().replace(/&(amp|lt|gt|quot);/g,(m,x)=>({amp:'&',lt:'<',gt:'>',quot:'"'}[x]));
 if(ad==='bekliyor'&&d.tur==='rastgele'){const uzun=an()-aramaBas>12000;$('cq-robot').hidden=!uzun;if(kopuk>2)yaz(t('Bağlantın koptu, tekrar deneniyor.'));else yaz(t(uzun?'Şu an başka arayan yok gibi. Aramayı sürdürüyoruz, istersen beklemeden robotla yarış.':'Bu sayfada kal, biri gelince yarış hemen başlar.'))}
 if(ad==='soru'){
  const s=soruBul(d.sorular[d.soru]),bitti=f==='kapali',b=d.ben.cevap[d.soru]??(bitti?null:secim[anahtar()]??null),rc=d.rakip.cevap[d.soru];
  alan.querySelectorAll('[data-sik]').forEach(e=>{const i=+e.dataset.sik;e.disabled=b!==null||bitti||an()>t0+SURE+300;e.classList.toggle('secili',i===b);e.classList.toggle('dogru',(b!==null||bitti)&&i===0);e.classList.toggle('yanlis',b===i&&i!==0);
   e.lastChild.textContent=bitti?[b===i&&t('Sen'),rc===i&&r].filter(Boolean).join(', '):''});
  $('cq-emin').hidden=!sorCik;
  yaz(kopuk>2?t('Bağlantın koptu, tekrar deneniyor.'):bitti?(b===0?t('Doğru! +{0} puan.',d.ben.puan[d.soru]):b===null?t('Süre doldu.'):t('Yanlış.'))+' '+(s[3]?t(s[3]):''):d.rakip.yok>9000?t('{0} bağlantısı koptu, geri dönmezse yarışı sen kazanırsın.',r):b!==null?t('Cevabın alındı. {0} düşünüyor.',r):d.rakip.cevapladi?t('{0} cevapladı',r):'');
  alan.querySelector('.cq-serit.rakip').classList.toggle('hazir',d.rakip.cevapladi&&!bitti);
 }
 if(ad==='bitti'){
  const gitti=d.ayrilan||d.rakip.yok>12000,rov=$('cq-rov');rov.hidden=!!gitti||d.ben.rov;rov.textContent=t(d.rakip.rov?'Rövanşı kabul et':'Rövanş iste');
  const tp=alan.querySelector('.cq-tepki');if(tp)tp.hidden=!!gitti;
  yaz(gitti?d.ayrilan?'':t('{0} ayrıldı.',r):d.ben.rov?t('Rövanş isteği gitti, {0} bekleniyor.',r):d.rakip.rov?t('{0} rövanş istiyor!',r):'');
 }
 if(d.rakip&&d.rakip.tepki!==tepkiSon){if(tepkiSon>=0&&d.rakip.tepki)ucur('rakip',d.rakip.tepki%10);tepkiSon=d.rakip.tepki}
};
const ucur=(kim,i)=>{const e=alan.querySelector(`.cq-serit.${kim} .cq-balon`);if(!e)return;e.textContent=TEPKI[i][0];e.classList.remove('uc');void e.offsetWidth;e.classList.add('uc')};

// Saniyenin dörtte birinde bir: süre çubuğu, geri sayım ve kapanan sorudan sonrakine geçiş
const saat=()=>{
 if(!acik||!d)return;
 if(d.durum==='oyun'){
  if(d.bit!==null&&d.soru<9&&an()>=kapandi+ARA){t0=kapandi+ARA;d.soru++;d.bit=null;d.rakip.cevapladi=false;sorCik=false}
  const f=faz();ciz();
  if(f==='geri'){const s=$('cq-say'),n=String(Math.min(3,Math.ceil((t0-an())/1000)));if(s&&s.textContent!==n){s.textContent=n;if(!EFEKT.sakin())s.animate([{transform:'scale(1.7)',opacity:.2},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.4,.4,1)'})}}
  if(f==='soru'){const k=Math.max(0,1-(an()-t0)/SURE),e=alan.querySelector('.cq-sure');if(e){e.style.setProperty('--k',k);e.classList.toggle('az',k<.34);e.lastChild.textContent=Math.ceil(k*15)}}
 }else if(d.durum==='bekliyor')ciz();
};
let ligSon='',arabaKod='';
const kaydet=()=>{
 if(d.durum==='bitti'&&ligSon!==d.kod+':'+d.el){ligSon=d.kod+':'+d.el;if(topla(d.ben.puan))lig()?.mac(d.kod,d.el)}
 if(d.durum!=='bitti'||d.rakip.robot||!d.sonuc)return;const k=d.kod+':'+d.el,s=js('canli-skor');if(s.son===k)return;
 const a={ben:'g',rakip:'k',esit:'e'}[d.sonuc];s[a]=(+s[a]||0)+1;s.son=k;sakla('canli-skor',JSON.stringify(s));bitince?.()};
// Yanıtı işler. bas: isteğin gönderildiği an; gecikme gidiş dönüşün yarısı sayılır
const isle=(y,n,bas)=>{
 if(n<son)return;son=n;kopuk=0;
 if(!y||['yok','dolu','cok','davet'].includes(y.durum)){
  d=null;depo('canli-kod',null);davet=y?.durum==='davet'?y:null;hata=davet?'':{dolu:'Bu yarışta iki kişi zaten var.',cok:'Çok fazla deneme yapıldı. Biraz sonra tekrar dene.'}[y?.durum]||'Bu davetin süresi dolmuş ya da iptal edilmiş.';ciz();return}
 // Bu cihaz sonraki soruya geçmişken eski soruyu anlatan yanıt gelirse beklenir
 if(d&&d.kod===y.kod&&d.durum==='oyun'&&y.durum==='oyun'&&y.el===d.el&&y.soru<d.soru)return;
 const yeni=!d||d.kod!==y.kod,once=d?.durum,orta=(bas+an())/2;
 if(yeni){secim={};karisik={};tepkiSon=-1}if(yeni||d.el!==y.el||d.soru!==y.soru)sorCik=false;
 d=y;davet=null;hata='';t0=orta-y.ms;kapandi=y.bit===null?0:orta-y.bit;depo('canli-kod',d.kod);
 if(d.durum==='bitti'){d.bit??=0;kaydet()}
 if(arabaKod!==d.kod&&d.durum!=='bitti'){arabaKod=d.kod;lig()?.araba(d.kod)}
 ciz();
 if(d.durum==='bitti'&&once==='oyun'&&d.sonuc==='ben')EFEKT.kutla(null,{buyuk:true});
};
const cagir=async(ad,v)=>{const n=++sira,b=an();isle(await DEPO.cagir('mac_'+ad,v),n,b)};
const bekle=()=>{clearTimeout(zaman);if(!acik||!d||d.durum==='bitti'&&(d.ayrilan||d.rakip.robot))return;zaman=setTimeout(sor,d.durum==='oyun'?900:d.durum==='hazir'?1000:d.durum==='bitti'?1800:1500)};
const sor=async()=>{
 clearTimeout(zaman);if(!d||!acik)return;const n=++sira,b=an(),k=d.kod;
 try{const y=await DEPO.cagir('mac_bak',{p_kod:k});if(d?.kod===k&&acik)isle(y,n,b)}catch{kopuk++;ciz()}
 bekle()};
const baslat=async(ad,v)=>{
 if(mesgul)return;mesgul=true;hata='';ciz();
 try{await cagir(ad,v);if(d&&ad==='esles')aramaBas=an()}catch{hata='Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.'}
 mesgul=false;ciz();bekle()};
const birak=()=>{const k=d?.kod;d=null;davet=null;hata='';sorCik=false;son=++sira;clearTimeout(zaman);depo('canli-kod',null);if(location.hash.startsWith('#canli-'))history.replaceState(history.state,'','#canli');return k?DEPO.cagir('mac_ayril',{p_kod:k}).catch(()=>{}):Promise.resolve()};

alan.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target.dataset.form,ad=$('cq-ad')?.value.trim().slice(0,20)||'';
 if(f!=='esles'&&ad)sakla('takma-ad',ad);
 if(f==='kur')baslat('kur',{p_ad:ad,p_adet:adet});else if(f==='esles')baslat('esles',{p_adet:adet});else baslat('katil',{p_kod:davet.kod,p_ad:ad})});
const cevapla=async(i,k,v)=>{
 for(let n=0;n<4;n++)try{await cagir('cevap',v);return}catch{if(!d||anahtar()!==k)return;kopuk++;await new Promise(r=>setTimeout(r,500))}
 // Sunucuya hiç ulaşmadıysa seçim geri alınır
 if(d&&anahtar()===k){delete secim[k];ciz()}};
const IS={
 async gonder(){try{await navigator.share({title:t('Canlı 1’e 1'),text:t('manifest quizinde bana rakip ol!'),url:site+'#canli-'+d.kod})}catch{}},
 async kopyala(){const e=alan.querySelector('.cq-link');try{await navigator.clipboard.writeText(e.value);yaz(t('Bağlantı kopyalandı.')+' '+t('Arkadaşın bekleniyor'))}catch{e.select();yaz(t('Kopyalanamadı. Bağlantıyı seçip kendin kopyala.'))}},
 vazgec(){birak();ciz()},ayril(){birak();ciz()},bas(){birak();ciz()},
 cik(){sorCik=true;ciz();alan.querySelector('[data-is=kal]').focus()},kal(){sorCik=false;ciz()},
 robot(){cagir('robot',{p_kod:d.kod}).catch(()=>{kopuk=3;ciz()}).then(bekle)},
 rovans(){d.ben.rov=true;ciz();cagir('rovans',{p_kod:d.kod}).catch(()=>{if(d){d.ben.rov=false;ciz()}}).then(bekle)},
 async yeni(){await birak();baslat('esles',{p_adet:adet})}
};
alan.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const v=b.dataset;
 if(v.is)IS[v.is]();
 else if('sik'in v){const k=anahtar(),i=+v.sik;if(k in secim||faz()!=='soru')return;secim[k]=i;ciz();if(i===0)EFEKT.kutla(EFEKT.nokta(b),{});cevapla(i,k,{p_kod:d.kod,p_el:d.el,p_soru:d.soru,p_sik:i})}
 else if('tepki'in v){if(an()-tepkiAn<700)return;tepkiAn=an();ucur('ben',+v.tepki);DEPO.cagir('mac_tepki',{p_kod:d.kod,p_t:+v.tepki}).catch(()=>{})}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&acik&&d)sor()});

// Sayfa açılınca: davet bağlantısı varsa ona, yoksa yarım kalan yarışa bakılır
const ac=async kod=>{
 acik=true;ekran='';tik||=setInterval(saat,250);
 const k=kod||d?.kod||depo('canli-kod');
 if(!k||d&&d.kod===k){ciz();if(d)sor();return}
 if(d)birakSessiz();
 mesgul=true;ciz();const n=++sira,b=an();
 try{const y=await DEPO.cagir('mac_bak',{p_kod:k});if(!acik)return;
  if(y?.durum==='davet')y.kod=k;
  // Yarım kalan yarış silinmişse sessizce başa dönülür
  if(!kod&&y?.durum==='yok'){depo('canli-kod',null);son=n}else isle(y,n,b)}
 catch{hata='Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.'}
 finally{mesgul=false}
 if(d?.durum==='bekliyor')aramaBas=an();ciz();bekle()};
const birakSessiz=()=>{const k=d.kod;d=null;DEPO.cagir('mac_ayril',{p_kod:k}).catch(()=>{})};
// Başka sayfaya geçince rakip araması biter; süren yarışa 25 saniye içinde dönülebilir
const kapat=()=>{if(!acik)return;acik=false;clearTimeout(zaman);clearInterval(tik);tik=0;if(d&&(d.durum==='bekliyor'&&d.tur==='rastgele'||d.durum==='bitti'))birak()};
return{ac,kapat,ciz};
};
