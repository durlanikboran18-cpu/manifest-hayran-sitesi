// Haftalık lig (#lig), ana sayfadaki şampiyon sahnesi ve Şampiyon paketi. Puanı ve şampiyonu veritabanı belirler (veritabani/014-lig.sql).
// Paket yalnız birincinin kendi ekranını ve kendi adını değiştirir, öbür ziyaretçilerin sitesine dokunmaz.
Object.assign(window.DIL,{
"Haftalık lig":["Weekly league","Wochenliga","Ligue de la semaine"],
"Oyunlardan puan topla. Pazartesi gece yarısı birinci olan, bir hafta boyunca Şampiyon paketini kullanır.":["Collect points in the games. Whoever is first at midnight on Monday gets the Champion pack for a week.","Sammle Punkte in den Spielen. Wer Montag um Mitternacht vorn liegt, bekommt eine Woche lang das Champion-Paket.","Gagne des points dans les jeux. La personne en tête lundi à minuit reçoit le pack Champion pour une semaine."],
"Birinci ol, paketi kap":["Finish first, win the pack","Werde Erster, hol das Paket","Finis en tête, gagne le pack"],
"Bu haftanın bitmesine":["This week ends in","Diese Woche endet in","Fin de la semaine dans"],
"{0} gün {1} sa":["{0} d {1} h","{0} T. {1} Std.","{0} j {1} h"],
"{0} sa {1} dk":["{0} h {1} min","{0} Std. {1} Min.","{0} h {1} min"],
"Lig yükleniyor.":["Loading the league.","Liga wird geladen.","Chargement de la ligue."],
"Lig şu an açılamıyor. Biraz sonra tekrar dene.":["The league can’t be opened right now. Try again shortly.","Die Liga lässt sich gerade nicht öffnen. Versuch es gleich noch einmal.","La ligue est indisponible. Réessaie dans un instant."],
"Lige katıl":["Join the league","Mitmachen","Rejoindre la ligue"],
"Lig için üye ol":["Sign up for the league","Für die Liga registrieren","S’inscrire à la ligue"],
"Katılınca kullanıcı adın ve puanın bu sayfada herkese görünür. Puanlar katıldığın andan sonra sayılır.":["Once you join, your username and score are visible to everyone on this page. Points count from the moment you join.","Wenn du mitmachst, sehen alle deinen Benutzernamen und deine Punkte auf dieser Seite. Punkte zählen ab deinem Beitritt.","Une fois dans la ligue, ton pseudo et ton score sont visibles par tous sur cette page. Les points comptent dès ton arrivée."],
"Ligde puanlar üye hesabına yazılır. Üyelik ücretsiz, e-posta istemiyoruz.":["League points are saved to a member account. Membership is free and we don’t ask for an email.","Ligapunkte werden im Mitgliedskonto gespeichert. Die Mitgliedschaft ist kostenlos, eine E-Mail brauchen wir nicht.","Les points sont liés à un compte. L’inscription est gratuite, sans e-mail."],
"Bu hafta":["This week","Diese Woche","Cette semaine"],
"{0}. sıradasın":["You are number {0}","Du bist auf Platz {0}","Tu es à la place {0}"],
"Henüz puanın yok":["No points yet","Noch keine Punkte","Pas encore de points"],
"Bir oyun seç, ilk puanını al.":["Pick a game and score your first points.","Wähl ein Spiel und hol dir die ersten Punkte.","Choisis un jeu et marque tes premiers points."],
"Zirvedesin, yerini koru.":["You’re on top. Hold your place.","Du liegst vorn. Verteidige deinen Platz.","Tu es en tête. Garde ta place."],
"Bir üst sıraya {0} puan var.":["{0} points to the next place.","{0} Punkte bis zum nächsten Platz.","{0} points jusqu’à la place suivante."],
"Bugünkü turların":["Your rounds today","Deine Runden heute","Tes manches du jour"],
"Her oyunda günün en iyi turları sayılır. Boş ışıkları doldur, düşük turu geçmek için yeniden oyna.":["In every game your best rounds of the day count. Fill the empty lights, and play again to beat a low round.","In jedem Spiel zählen deine besten Runden des Tages. Füll die leeren Lichter und spiel nochmal, um eine schwache Runde zu schlagen.","Dans chaque jeu, tes meilleures manches du jour comptent. Allume les cases vides et rejoue pour battre une manche faible."],
"Doğru cevap 10 puan":["10 points per right answer","10 Punkte pro richtiger Antwort","10 points par bonne réponse"],
"Doğru cevap 4, en çok 100 puan":["4 points per right answer, up to 100","4 Punkte pro richtiger Antwort, höchstens 100","4 points par bonne réponse, 100 au plus"],
"Az hamle, çok puan: en çok 60":["Fewer moves, more points: up to 60","Weniger Züge, mehr Punkte: höchstens 60","Moins de coups, plus de points : 60 au plus"],
"Rakibini yen, 125 puana kadar al":["Beat your rival for up to 125 points","Schlag deinen Gegner für bis zu 125 Punkte","Bats ton rival, jusqu’à 125 points"],
"Doğru 50, yanlış 10 puan":["Right 50, wrong 10 points","Richtig 50, falsch 10 Punkte","Juste 50, faux 10 points"],
"Bu haftanın yarışı":["This week’s race","Das Rennen dieser Woche","La course de la semaine"],
"Pist boş. İlk puanı alan öne geçer.":["The track is empty. The first to score takes the lead.","Die Strecke ist leer. Wer zuerst punktet, führt.","La piste est vide. Le premier point prend la tête."],
"{0} kişi yarışıyor":["{0} racing","{0} im Rennen","{0} en course"],
"1 kişi yarışıyor":["1 racing","1 im Rennen","1 en course"],
"{0} puan":["{0} points","{0} Punkte","{0} points"],
"Şampiyon paketi":["Champion pack","Champion-Paket","Pack Champion"],
"Satılmaz, yalnız kazanılır. Bir hafta senin olur.":["Not for sale, only won. Yours for one week.","Nicht zu kaufen, nur zu gewinnen. Eine Woche lang deins.","Il ne s’achète pas, il se gagne. À toi pendant une semaine."],
"Paket şu an sende. Bitmesine {0} var.":["The pack is yours right now. {0} left.","Das Paket gehört gerade dir. Noch {0}.","Le pack est à toi en ce moment. Encore {0}."],
"Hareketli neon ad ve çerçeve":["Moving neon name and frame","Bewegter Neonname mit Rahmen","Nom néon animé et cadre"],
"Adın ligde ve blogda altın çerçevede yanar.":["Your name glows in a gold frame in the league and on the blog.","Dein Name leuchtet in Liga und Blog im goldenen Rahmen.","Ton nom brille dans un cadre doré, dans la ligue et sur le blog."],
"Senin adın":["Your name","Dein Name","Ton nom"],
"Altın site teması":["Gold site theme","Goldenes Design","Thème doré"],
"Site senin ekranında altın bir konsere döner.":["On your screen the site turns into a golden concert.","Auf deinem Bildschirm wird die Seite zum goldenen Konzert.","Sur ton écran, le site devient un concert doré."],
"Altın temayı aç":["Turn on the gold theme","Goldenes Design einschalten","Activer le thème doré"],
"Altın temayı kapat":["Turn off the gold theme","Goldenes Design ausschalten","Désactiver le thème doré"],
"Altın araba":["Golden car","Goldenes Auto","Voiture dorée"],
"Canlı 1’e 1 yarışta araban altın olur, arkasından alev çıkar. Rakibin de görür.":["In live 1v1 your car turns gold and trails fire. Your rival sees it too.","Im Live-Duell wird dein Auto golden und zieht Flammen. Dein Gegner sieht es auch.","En duel, ta voiture devient dorée et crache des flammes. Ton rival la voit aussi."],
"Işık çubuğu desenleri":["Light stick patterns","Lightstick-Muster","Motifs du lightstick"],
"Altın dalga, halkalar ve taç yağmuru yalnız sende yanar.":["Gold wave, rings and crown rain light up only for you.","Goldwelle, Ringe und Kronenregen leuchten nur bei dir.","Vague dorée, anneaux et pluie de couronnes, rien que pour toi."],
"Işık çubuğunu aç":["Open the light stick","Lightstick öffnen","Ouvrir le lightstick"],
"Günde iki kart":["Two cards a day","Zwei Karten am Tag","Deux cartes par jour"],
"Kart koleksiyonunda her gün bir kart daha açarsın.":["You open one more card every day in the collection.","Du öffnest jeden Tag eine Karte mehr.","Tu ouvres une carte de plus chaque jour."],
"Kartını aç":["Open your card","Karte öffnen","Ouvrir ta carte"],
"Sana özel giriş":["An entrance just for you","Ein Auftritt nur für dich","Une entrée rien que pour toi"],
"Siteyi açınca adın neonla yazılır, konfeti patlar.":["When you open the site your name lights up and confetti flies.","Beim Öffnen der Seite leuchtet dein Name auf und Konfetti fliegt.","À l’ouverture du site, ton nom s’allume et les confettis volent."],
"Girişi izle":["Watch the entrance","Auftritt ansehen","Voir l’entrée"],
"Kalıcı şampiyon kartı":["A champion card to keep","Champion-Karte für immer","Une carte de champion à vie"],
"Haftası ve adın yazan kart hep sende kalır. İkinciye gümüş, üçüncüye bronz kart var.":["A card with your name and week stays yours forever. Second place gets silver, third gets bronze.","Eine Karte mit deinem Namen und der Woche bleibt dir für immer. Platz zwei bekommt Silber, Platz drei Bronze.","Une carte à ton nom, avec la semaine, reste à toi. Argent pour la deuxième place, bronze pour la troisième."],
"Seri ödülü":["Streak reward","Serienpreis","Prix de la série"],
"İki hafta üst üste kazanan elmas çerçeve alır. Üç hafta kazanan “Efsane” olur, çerçevesi hiç sönmez.":["Win two weeks in a row for a diamond frame. Win three and you become a “Legend” whose frame never goes out.","Zwei Wochen in Folge bringen den Diamantrahmen. Nach drei wirst du „Legende“ und der Rahmen erlischt nie.","Deux semaines de suite donnent le cadre diamant. Trois, et tu deviens « Légende » : ton cadre ne s’éteint plus."],
"Efsane":["Legend","Legende","Légende"],
"Şampiyonlar duvarı":["Wall of champions","Wand der Champions","Mur des champions"],
"İlk şampiyon {0} günü buraya yazılacak.":["The first champion will be written here on {0}.","Der erste Champion steht hier ab {0}.","Le premier nom sera inscrit ici le {0}."],
"{0} haftası":["Week of {0}","Woche ab {0}","Semaine du {0}"],
"Haftanın şampiyonu":["Champion of the week","Champion der Woche","Champion de la semaine"],
"{0} haftadır zirvede":["On top for {0} weeks","Seit {0} Wochen ganz oben","En tête depuis {0} semaines"],
"Alkışla":["Applaud","Applaudieren","Applaudir"],
"{0} alkış":["{0} claps","{0} Applaus","{0} bravos"],
"Alkışın ulaştı, bu hafta için hepsini kullandın.":["Your applause arrived. You’ve used all of it for this week.","Dein Applaus ist angekommen. Für diese Woche hast du alles gegeben.","Tes bravos sont arrivés. Tu as tout donné pour cette semaine."],
"Tahtını al":["Take the throne","Hol dir den Thron","Prends le trône"],
"Sahne ilk şampiyonunu bekliyor":["The stage awaits its first champion","Die Bühne wartet auf den ersten Champion","La scène attend son premier champion"],
"Sahne yeni şampiyonunu bekliyor":["The stage awaits a new champion","Die Bühne wartet auf einen neuen Champion","La scène attend un nouveau champion"],
"{0} günü bu sahnede birincinin adı yanacak.":["On {0} the winner’s name will light up on this stage.","Am {0} leuchtet hier der Name des Siegers.","Le {0}, le nom du gagnant s’allumera sur cette scène."],
"Yarışa katıl":["Join the race","Mitmachen","Rejoindre la course"],
"Lige bak":["See the league","Zur Liga","Voir la ligue"],
"Haftalık lig: puanlar pazartesi sıfırlanır, birinci Şampiyon paketini alır.":["Weekly league: points reset on Monday, first place wins the Champion pack.","Wochenliga: Montag geht es bei null los, Platz eins holt das Champion-Paket.","Ligue de la semaine : remise à zéro le lundi, le premier gagne le pack Champion."],
"Haftalık lig: {0}. sıradasın, {1} puan.":["Weekly league: you are number {0} with {1} points.","Wochenliga: Platz {0} mit {1} Punkten.","Ligue de la semaine : place {0}, {1} points."],
"Lig puanın yazılıyor.":["Saving your league points.","Ligapunkte werden gespeichert.","Enregistrement de tes points."],
"+{0} lig puanı. {1}. sıradasın.":["+{0} league points. You are number {1}.","+{0} Ligapunkte. Du bist auf Platz {1}.","+{0} points de ligue. Tu es à la place {1}."],
"Bu tur {0} puan. Bugünkü daha iyi turların sayıldığı için lig puanın değişmedi.":["This round scored {0}. Your better rounds today count, so your league score didn’t change.","Diese Runde: {0} Punkte. Heute zählen deine besseren Runden, dein Ligastand bleibt gleich.","Cette manche : {0} points. Tes meilleures manches du jour comptent, ton score ne change pas."],
"Bu tur lige yazılamadı.":["This round couldn’t be added to the league.","Diese Runde konnte nicht gewertet werden.","Cette manche n’a pas pu être comptée."],
"Bu tur haftalık lige yazılmadı.":["This round didn’t count for the weekly league.","Diese Runde zählte nicht für die Wochenliga.","Cette manche n’a pas compté pour la ligue."],
"Lige katıl, puanın sayılsın":["Join the league and make it count","Mach mit, damit es zählt","Rejoins la ligue pour que ça compte"],
"Ligden ayrıl":["Leave the league","Liga verlassen","Quitter la ligue"],
"Puanların, kazandığın haftalar ve şampiyon kartların kalıcı olarak silinir.":["Your points, the weeks you won and your champion cards are deleted for good.","Deine Punkte, gewonnenen Wochen und Champion-Karten werden endgültig gelöscht.","Tes points, tes victoires et tes cartes de champion sont supprimés définitivement."],
"Ayrılmak için tekrar bas":["Press again to leave","Zum Verlassen nochmal drücken","Appuie encore pour quitter"],
"Bu hafta lig dışındasın. Bir yanlışlık olduğunu düşünüyorsan öneri sayfasından yaz.":["You are out of the league this week. If you think this is a mistake, write to us on the ideas page.","Du bist diese Woche von der Liga ausgeschlossen. Wenn das ein Fehler ist, schreib uns über die Ideenseite.","Tu es hors ligue cette semaine. Si c’est une erreur, écris-nous depuis la page des idées."],
"Şampiyon kartların":["Your champion cards","Deine Champion-Karten","Tes cartes de champion"],
"Bunlar ligden kazanıldı, albümdeki 24 karta sayılmaz ve hiç kaybolmaz.":["Won in the league. They don’t count toward the 24 album cards and never disappear.","In der Liga gewonnen. Sie zählen nicht zu den 24 Albumkarten und verschwinden nie.","Gagnées en ligue. Elles ne comptent pas dans les 24 cartes de l’album et ne disparaissent jamais."],
"Şampiyon":["Champion","Champion","Champion"],"İkinci":["Second","Zweiter Platz","Deuxième"],"Üçüncü":["Third","Dritter Platz","Troisième"],
"Kartı paylaş":["Share the card","Karte teilen","Partager la carte"],
"Haftalık ligde kazandım":["I won it in the weekly league","In der Wochenliga gewonnen","Gagnée dans la ligue de la semaine"],
"Siteye gir":["Enter the site","Zur Seite","Entrer sur le site"],
"Bu hafta site senin sahnen.":["This week the stage is yours.","Diese Woche gehört die Bühne dir.","Cette semaine, la scène est à toi."],
"Puanlar nasıl kontrol ediliyor?":["How are points checked?","Wie werden Punkte geprüft?","Comment les points sont-ils vérifiés ?"],
"Canlı yarışın sonucu doğrudan sunucudan alınır. Öbür oyunlarda turun süresi sunucuda ölçülür, günde sayılan tur ve alınabilecek puan sınırlıdır. Hile yaptığı anlaşılan üye ligden çıkarılır, ödül sıradaki kişiye geçer.":["Live race results come straight from the server. In the other games the server times each round, and the rounds and points that count per day are limited. Members caught cheating are removed and the prize passes to the next in line.","Ergebnisse der Live-Rennen kommen direkt vom Server. Bei den anderen Spielen misst der Server die Zeit, und gewertete Runden und Punkte pro Tag sind begrenzt. Wer schummelt, fliegt raus, der Preis geht an den Nächsten.","Les résultats des duels viennent directement du serveur. Dans les autres jeux, le serveur chronomètre chaque manche, et les manches et points comptés par jour sont limités. En cas de triche, la personne est exclue et le prix passe à la suivante."],
"Altın":["Gold","Gold","Or"],
"Altın, yalnız haftanın şampiyonuna açık":["Gold, only for the champion of the week","Gold, nur für den Champion der Woche","Or, réservé au champion de la semaine"],
"Şampiyon hakkın: bir kart daha aç":["Champion’s right: open one more card","Champion-Recht: noch eine Karte öffnen","Droit du champion : ouvre une autre carte"],
"Ligde yarış":["Weekly prize race","Rennen um den Preis","La course au prix"],
"Blogda ve katılırsan ligde bu ad görünür. Gerçek adını kullanma.":["This name appears on the blog, and in the league if you join. Don’t use your real name.","Dieser Name erscheint im Blog und, wenn du mitmachst, in der Liga. Nimm nicht deinen echten Namen.","Ce nom apparaît sur le blog, et dans la ligue si tu y participes. N’utilise pas ton vrai nom."],
"Lig puanların ve şampiyon kartların da silinir.":["Your league points and champion cards are deleted too.","Auch deine Ligapunkte und Champion-Karten werden gelöscht.","Tes points de ligue et tes cartes de champion sont aussi supprimés."],
"Haftalık lig: yalnız katılırsan, oyun sonuçların, puanların ve turların başlama ile bitiş anı hesabına yazılır. Kullanıcı adın, sıran ve puanın herkese görünür. Sıralamayı yapmak ve hileyi önlemek için gerekir. Hukuki sebep: üyelik sözleşmesi ve meşru menfaat (KVKK m. 5/2-c ve 5/2-f). Turlar birkaç hafta sonra silinir, ilk üçe girenlerin adı ve puanı şampiyonlar duvarında kalır. Ligden ayrılınca ya da hesabını silince hepsi hemen silinir. Alkış gönderirsen ziyaretçi anahtarının özeti ve alkış sayın bir iki hafta tutulur.":["Weekly league: only if you join, your game results, points and the start and end time of each round are saved to your account. Your username, rank and score are visible to everyone. This is needed to rank players and prevent cheating. Legal basis: membership contract and legitimate interest (KVKK art. 5/2-c and 5/2-f). Rounds are deleted after a few weeks; the names and scores of the top three stay on the wall of champions. Leaving the league or deleting your account removes everything at once. If you applaud, a hash of your visitor key and your clap count are kept for a week or two.","Wochenliga: Nur wenn du mitmachst, werden Spielergebnisse, Punkte sowie Beginn und Ende jeder Runde in deinem Konto gespeichert. Benutzername, Platz und Punkte sind für alle sichtbar. Das ist für die Rangliste und gegen Schummeln nötig. Rechtsgrundlage: Mitgliedschaftsvertrag und berechtigtes Interesse (KVKK Art. 5/2-c und 5/2-f). Runden werden nach einigen Wochen gelöscht, Namen und Punkte der ersten drei bleiben an der Wand der Champions. Verlässt du die Liga oder löschst dein Konto, wird alles sofort gelöscht. Wenn du applaudierst, werden ein Hash deines Besucherschlüssels und die Anzahl ein bis zwei Wochen gespeichert.","Ligue de la semaine : seulement si tu participes, tes résultats, tes points et l’heure de début et de fin de chaque manche sont liés à ton compte. Ton pseudo, ton rang et ton score sont visibles par tous. C’est nécessaire pour établir le classement et éviter la triche. Base légale : contrat d’adhésion et intérêt légitime (KVKK art. 5/2-c et 5/2-f). Les manches sont supprimées après quelques semaines ; le nom et le score des trois premiers restent sur le mur des champions. Quitter la ligue ou supprimer ton compte efface tout immédiatement. Si tu applaudis, une empreinte de ta clé de visite et ton nombre de bravos sont gardés une à deux semaines."],
"Haftalık ligde birinciysen paketinin bitiş tarihi, kullanıcı adın ve altın tema tercihin de tarayıcında durur. Işık çubuğu desenleri internetsiz de açılsın diye gerekir.":["If you win the weekly league, the end date of your pack, your username and your gold theme choice are kept in your browser too, so the light stick patterns also work offline.","Wenn du die Wochenliga gewinnst, liegen auch das Enddatum deines Pakets, dein Benutzername und die Wahl des goldenen Designs im Browser, damit die Lightstick-Muster auch offline gehen.","Si tu gagnes la ligue, la date de fin de ton pack, ton pseudo et ton choix du thème doré restent aussi dans ton navigateur, pour que les motifs du lightstick marchent hors ligne."],
"Lig ücretsizdir. Ödüller yalnız site içinde kullanılır, para karşılığı yoktur ve başkasına devredilmez. Birden fazla hesapla, otomatik araçla ya da sonucu değiştirerek puan toplamak yasaktır; böyle kazanılan puanı ve ödülü geri alabiliriz.":["The league is free. Prizes work only on this site, have no cash value and can’t be transferred. Collecting points with several accounts, automated tools or altered results is not allowed; we may take back points and prizes won that way.","Die Liga ist kostenlos. Preise gelten nur auf dieser Seite, haben keinen Geldwert und sind nicht übertragbar. Punkte mit mehreren Konten, automatischen Werkzeugen oder veränderten Ergebnissen zu sammeln ist verboten; so gewonnene Punkte und Preise können wir zurücknehmen.","La ligue est gratuite. Les prix ne servent que sur ce site, n’ont aucune valeur monétaire et ne se cèdent pas. Il est interdit d’accumuler des points avec plusieurs comptes, des outils automatiques ou des résultats modifiés ; nous pouvons retirer les points et prix ainsi obtenus."]
});
window.LIG=({$,t,yerel,dil,adet,uyelik,paylas,sakla,koleksiyon})=>{
// Oyunların günde sayılan tur sayısı ve en yüksek puanı: 014-lig.sql ile aynı olmalı
const OYUN=[['quiz','Quiz','Doğru cevap 10 puan',3,100],['sureli','60 saniye','Doğru cevap 4, en çok 100 puan',3,100],['kartlar','Kart eşleştirme','Az hamle, çok puan: en çok 60',2,60],['canli','Canlı 1’e 1','Rakibini yen, 125 puana kadar al',5,125],['gunun','Günün sorusu','Doğru 50, yanlış 10 puan',1,50]];
const alan=$('lig-alan'),sahne=$('lig-sahne'),serit=$('lig-serit'),BAS=Date.parse('2026-12-21');
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gun=(h,s={day:'numeric',month:'long'})=>new Date(BAS+(h-1)*6048e5).toLocaleDateString(yerel[dil()],{...s,timeZone:'UTC'});
const sayi=n=>(+n||0).toLocaleString(yerel[dil()]);
const TAC='<svg class="lg-tac" viewBox="0 0 32 24" aria-hidden="true"><path d="M3 21h26L31 5l-9 7-6-11-6 11L1 5z" fill="currentColor"/></svg>';
const ARABA='<svg viewBox="0 0 64 26" aria-hidden="true"><path d="M3 18c0-5 3-7 9-8l9-1c5-5 9-7 16-7 8 0 12 3 16 8 6 1 9 3 9 8v2H3z" fill="currentColor"/><path d="M25 9c3-3 7-4 11-4v5H24zM39 5c4 0 7 2 9 5h-9z" fill="#0b0610" opacity=".75"/><circle cx="16" cy="20" r="5.500" fill="#0b0610" stroke="#fff" stroke-width="2"/><circle cx="49" cy="20" r="5.500" fill="#0b0610" stroke="#fff" stroke-width="2"/></svg>';
let v=null,hata=false,fark=0,mesgul=false,durum='',emin=false,oncekiPuan=0,bekleyen=Promise.resolve();
const kalanMs=()=>v?v.bitis-(Date.now()+fark):0;
const kalan=ms=>{const d=Math.max(0,Math.ceil(ms/6e4)),g=d/1440|0,s=(d%1440)/60|0;return g?t('{0} gün {1} sa',g,s):t('{0} sa {1} dk',s,d%60)};
const katildi=()=>!!v?.ben?.katildi;

// Adın çerçevesi: haftanın şampiyonu altın, iki hafta üst üste kazanan elmas, üç hafta kazanan kalıcı efsane
const sinif=ad=>!v?'':v.efsane.includes(ad)?'efsane':v.sampiyon?.ad===ad?v.sampiyon.seri>=2?'elmas':'altin':'';
const adYaz=(ad,s=sinif(ad))=>s?`<span class="lg-ad ${s}">${TAC}<b>${kac(ad)}</b>${s==='efsane'?`<small>${t('Efsane')}</small>`:''}</span>`:`<b>${kac(ad)}</b>`;

// ---- Paket: bitişi tarayıcıda da durur; tema.js ve isik.js internetsizken oradan okur ----
const paketYaz=()=>{
 const b=v?.ben,once=!!PAKET();
 if(b?.sampiyon)sakla('lig-paket',JSON.stringify({bitis:v.bitis-fark,ad:uyelik.uye()?.ad||'',seri:b.seri,efsane:b.efsane}));
 else try{localStorage.removeItem('lig-paket')}catch{}
 if(once!==!!PAKET()){TEMA.denetle();EFEKT.ciz();koleksiyon.ciz()}
};

// ---- Şampiyon kartı: 600x960 tuval, yazı tipleri sitenin kendi tipleri ----
const METAL={1:['#fff6c9','#ffcf4a','#a86a05','#2a1700'],2:['#ffffff','#c9d3e2','#6d7a90','#141a24'],3:['#ffe0c4','#e09a5c','#8a4a1c','#251004']};
const kartCiz=(c,[h,sira,puan,seri],ad)=>{
 c.width=600;c.height=960;const x=c.getContext('2d'),[a,b,d,k]=METAL[sira],yol=(p,r)=>{x.beginPath();x.roundRect(p,p,600-2*p,960-2*p,r);};
 const g=x.createLinearGradient(0,0,600,960);[[0,a],[.25,b],[.5,d],[.72,b],[1,a]].forEach(s=>g.addColorStop(...s));
 yol(0,48);x.fillStyle=g;x.fill();yol(20,32);x.fillStyle=k;x.fill();x.save();x.clip();
 // Arkada sahne ışıkları
 for(let i=0;i<7;i++){const s=x.createLinearGradient(300,330,300+(i-3)*190,-60);s.addColorStop(0,b+'70');s.addColorStop(1,b+'00');x.fillStyle=s;x.beginPath();x.moveTo(300,350);x.lineTo(300+(i-3)*200-40,0);x.lineTo(300+(i-3)*200+40,0);x.fill()}
 const r=x.createRadialGradient(300,340,20,300,340,330);r.addColorStop(0,b+'8c');r.addColorStop(1,b+'00');x.fillStyle=r;x.fillRect(0,0,600,960);
 x.fillStyle=g;x.save();x.translate(300,300);x.scale(9,9);x.fill(new Path2D('M-13 9h26l2-16-9 7-6-11-6 11-9-7zM-13 11h26v3h-26z'));x.restore();
 x.fillStyle=k;x.font='800 92px Unbounded,sans-serif';x.textAlign='center';x.fillText(sira,300,366);
 x.fillStyle=b;x.fillRect(20,520,560,8);x.fillRect(20,768,560,8);x.fillStyle='#ffffff12';x.fillRect(20,528,560,240);
 const yaz=(s,y,boy,renk,en=500)=>{do x.font=`800 ${boy}px Unbounded,sans-serif`;while(x.measureText(s).width>en&&(boy-=2)>16);x.fillStyle=renk;x.fillText(s,300,y)};
 yaz(ad,632,64,'#fff');yaz(t(['','Şampiyon','İkinci','Üçüncü'][sira]),706,36,b);
 yaz(t('{0} haftası',gun(h,{day:'numeric',month:'long',year:'numeric'})),836,30,'#fff');yaz(t('{0} puan',sayi(puan))+(seri>1?' · ×'+seri:''),890,28,b);
 x.restore();return c};
const TIP=()=>Promise.race([document.fonts.load('800 60px Unbounded','AğŞç10'),new Promise(o=>setTimeout(o,1500))]).catch(()=>{});
const tuvaller=k=>k.querySelectorAll('canvas[data-kart]').forEach(c=>{const d=JSON.parse(c.dataset.kart),ad=c.dataset.ad;kartCiz(c,d,ad);TIP().then(()=>kartCiz(c,d,ad))});
const tuval=(k,ad)=>`<span class="kl-yuz parlak lg-kart"><canvas width="600" height="960" data-kart="${JSON.stringify(k)}" data-ad="${kac(ad)}" role="img" aria-label="${kac(ad)}, ${t(['','Şampiyon','İkinci','Üçüncü'][k[1]])}, ${t('{0} haftası',gun(k[0]))}"></canvas></span>`;
const kartlarCiz=()=>{
 const l=v?.ben?.kartlar||[],k=$('lig-kartlar'),ad=uyelik.uye()?.ad||'';k.hidden=!l.length;if(!l.length){k.innerHTML='';return}
 k.innerHTML=`<div class="in"><h2>${t('Şampiyon kartların')}</h2><p>${t('Bunlar ligden kazanıldı, albümdeki 24 karta sayılmaz ve hiç kaybolmaz.')}</p><ul class="lg-kartlar">${l.map((x,i)=>`<li>${tuval(x,ad)}<button type="button" class="dugme ikinci kucuk" data-kartpay="${i}">${t('Kartı paylaş')}</button></li>`).join('')}</ul></div>`;tuvaller(k)};
$('lig-kartlar').onclick=async e=>{
 const b=e.target.closest('[data-kartpay]');if(!b)return;const k=v.ben.kartlar[b.dataset.kartpay];await TIP();
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,METAL[k[1]][3]);g.addColorStop(.5,METAL[k[1]][2]);g.addColorStop(1,METAL[k[1]][3]);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.drawImage(kartCiz(document.createElement('canvas'),k,uyelik.uye().ad),165,330,750,1200);x.textAlign='center';x.fillStyle='#fff';
 const yaz=(s,y,b)=>{do x.font=`800 ${b}px Unbounded,sans-serif`;while(x.measureText(s).width>940&&(b-=2)>20);x.fillText(s,540,y)};
 yaz('manifest',190,96);yaz(t('Haftalık ligde kazandım'),272,46);yaz(t('Hayran sitesi, resmî değil'),1850,28);
 paylas({tuval:c,ad:'manifest-sampiyon-karti'})};

// ---- Ana sayfadaki sahne ve Oyunlar'daki satır ----
let alkisim=0,yollanacak=0,alkisSaat;
const ALKIS=()=>{const x=v.sampiyon,[h,n]=(sakla('lig-alkis')||'').split(':');return h===x.hafta+'/'+x.ad?+n||0:0};
const sahneCiz=()=>{
 if(!v){sahne.hidden=true;return}
 const s=v.sampiyon,odak=sahne.contains(document.activeElement)&&document.activeElement.matches('[data-alkis]');sahne.hidden=false;
 if(s){alkisim=ALKIS();const c=sinif(s.ad);
  sahne.innerHTML=`<div class="in"><h2>${t('Haftanın şampiyonu')}</h2><p class="lg-dev ${c}" style="--h:${Math.max(6,s.ad.length)}">${TAC}<b>${kac(s.ad)}</b></p><p class="lg-puan">${t('{0} puan',sayi(s.puan))}${s.seri>1?` · ${t('{0} haftadır zirvede',s.seri)}`:''}${c==='efsane'?` · ${t('Efsane')}`:''}</p><div class="lg-dugme"><button type="button" class="dugme" data-alkis ${alkisim>=50?'disabled':''}><span aria-hidden="true">👏</span> ${t('Alkışla')}</button><a class="dugme ikinci" href="#lig">${t('Tahtını al')}</a></div><p class="lg-alkis" role="status"><b>${t('{0} alkış',sayi(s.alkis))}</b>${alkisim>=50?` ${t('Alkışın ulaştı, bu hafta için hepsini kullandın.')}`:''}</p></div>`}
 else sahne.innerHTML=`<div class="in"><h2>${t('Haftanın şampiyonu')}</h2><p class="lg-dev bos">${t(v.gecmis.length?'Sahne yeni şampiyonunu bekliyor':'Sahne ilk şampiyonunu bekliyor')}</p><p class="lg-puan">${t('{0} günü bu sahnede birincinin adı yanacak.',gun(v.hafta+1,{weekday:'long',day:'numeric',month:'long'}))}</p><div class="lg-dugme"><a class="dugme" href="#lig">${t(katildi()?'Lige bak':'Yarışa katıl')}</a></div></div>`;
 if(odak)sahne.querySelector('[data-alkis]')?.focus({preventScroll:true})};
const seritCiz=()=>{serit.innerHTML=`${TAC}<span>${v?.ben?.sira?t('Haftalık lig: {0}. sıradasın, {1} puan.',v.ben.sira,sayi(v.ben.puan)):t('Haftalık lig: puanlar pazartesi sıfırlanır, birinci Şampiyon paketini alır.')}</span><i>${t(katildi()?'Lige bak':'Lige katıl')}</i>`};
const alkisYolla=async()=>{const n=yollanacak,s=v?.sampiyon;yollanacak=0;if(!n)return;try{const top=await DEPO.cagir('lig_alkis',{p_adet:n});if(v?.sampiyon===s){s.alkis=Math.max(+top,+top+yollanacak);sahneCiz()}}catch{}};
sahne.addEventListener('click',e=>{
 const b=e.target.closest('[data-alkis]');if(!b||b.disabled)return;const s=v.sampiyon;
 alkisim++;yollanacak++;s.alkis=+s.alkis+1;sakla('lig-alkis',s.hafta+'/'+s.ad+':'+alkisim);
 if(!EFEKT.sakin()){const r=b.getBoundingClientRect(),u=document.createElement('i');u.className='lg-el';u.textContent='👏';u.style.left=(20+Math.random()*60)+'%';u.style.setProperty('--x',(Math.random()*120-60)+'px');b.parentElement.append(u);u.onanimationend=()=>u.remove();if(alkisim%10===0)EFEKT.kutla({x:r.x+r.width/2,y:r.y},{renkler:['#ffcf4a']})}
 if(alkisim>=50)sahneCiz();else sahne.querySelector('.lg-alkis b').textContent=t('{0} alkış',sayi(s.alkis));
 clearTimeout(alkisSaat);alkisSaat=setTimeout(alkisYolla,900)});

// ---- Lig sayfası ----
const pist=()=>{
 const l=v.tablo,en=l[0]?.[2]||1,ben=uyelik.uye()?.ad,b=v.ben,satir=([s,ad,p])=>`<li class="${ad===ben?'ben':''} ${s<4?'ilk'+s:''}" style="--p:${Math.max(0,p/en).toFixed(3)};--k:${['#ffcf4a','#d5deea','#e09a5c'][s-1]||EFEKT.NEON[s%6]}"><em>${s}</em><span class="lg-kim">${adYaz(ad)}</span><strong>${sayi(p)}</strong><span class="lg-yol" aria-hidden="true"><i>${ARABA}</i></span></li>`;
 return l.length?`<p class="lg-kisi">${adet(v.kisi,'kişi yarışıyor')}</p><ol class="lg-pist">${l.map(satir).join('')}${b?.sira>l.length?satir([b.sira,ben,b.puan]):''}</ol>`:`<p class="lg-bos">${t('Pist boş. İlk puanı alan öne geçer.')}</p>`};
const benCiz=()=>{
 const b=v.ben;
 if(!b)return`<div class="lg-ben cagri"><h2>${t('Birinci ol, paketi kap')}</h2><p>${t('Ligde puanlar üye hesabına yazılır. Üyelik ücretsiz, e-posta istemiyoruz.')}</p><button type="button" class="dugme" data-lig="uye">${t('Lig için üye ol')}</button></div>`;
 if(!b.katildi)return`<div class="lg-ben cagri"><h2>${t('Birinci ol, paketi kap')}</h2><p>${t('Katılınca kullanıcı adın ve puanın bu sayfada herkese görünür. Puanlar katıldığın andan sonra sayılır.')}</p><button type="button" class="dugme" data-lig="katil" ${mesgul?'disabled':''}>${t('Lige katıl')}</button><p class="durum" role="status">${durum?t(durum):''}</p></div>`;
 const ust=b.sira>1&&v.tablo.find(x=>x[0]===b.sira-1);
 return`<div class="lg-ben"><div class="lg-durum"><p>${t('Bu hafta')}</p><h2>${b.sira?t('{0}. sıradasın',b.sira):t('Henüz puanın yok')}</h2><b>${t('{0} puan',sayi(b.puan))}</b><p>${b.ceza?t('Bu hafta lig dışındasın. Bir yanlışlık olduğunu düşünüyorsan öneri sayfasından yaz.'):!b.sira?t('Bir oyun seç, ilk puanını al.'):b.sira===1?t('Zirvedesin, yerini koru.'):ust?t('Bir üst sıraya {0} puan var.',sayi(ust[2]-b.puan)):''}</p></div>
 <div class="lg-turlar"><h3>${t('Bugünkü turların')}</h3><p>${t('Her oyunda günün en iyi turları sayılır. Boş ışıkları doldur, düşük turu geçmek için yeniden oyna.')}</p><ul>${OYUN.map(([id,ad,nasil,hak,en],i)=>{const p=(b.bugun[id]||[]).slice(0,hak);return`<li style="--k:${EFEKT.NEON[i]}"><a href="#${id}"><span><b>${t(ad)}</b><small>${t(nasil)}</small></span><span class="lg-isik">${Array.from({length:hak},(_,n)=>`<i class="${p[n]===undefined?'':'v'}" style="--d:${p[n]===undefined?0:(p[n]/en).toFixed(2)}">${p[n]??''}</i>`).join('')}</span></a></li>`}).join('')}</ul></div></div>`};
const ornekAd=()=>uyelik.uye()?.ad||t('Senin adın');
const vitrin=()=>{
 const p=PAKET(),ad=ornekAd(),d=(is,yazi)=>p?`<button type="button" class="dugme kucuk" data-lig="${is}">${t(yazi)}</button>`:'',a=(h,yazi)=>p?`<a class="dugme kucuk" href="${h}">${t(yazi)}</a>`:'';
 const oge=(s,b,y,gor,ek='')=>`<li class="${s}"><div class="lg-gor" aria-hidden="true">${gor}</div><div><h3>${t(b)}</h3><p>${t(y)}</p>${ek}</div></li>`;
 return`<h2>${t('Şampiyon paketi')}</h2><p>${p?t('Paket şu an sende. Bitmesine {0} var.',kalan(kalanMs())):t('Satılmaz, yalnız kazanılır. Bir hafta senin olur.')}</p><ul class="lg-vitrin">
 ${oge('kartli','Kalıcı şampiyon kartı','Haftası ve adın yazan kart hep sende kalır. İkinciye gümüş, üçüncüye bronz kart var.',[3,2,1].map(s=>tuval([v.hafta,s,s===1?1250:s===2?980:760,1],ad)).join(''))}
 ${oge('adli','Hareketli neon ad ve çerçeve','Adın ligde ve blogda altın çerçevede yanar.',adYaz(ad,'altin'))}
 ${oge('temali','Altın site teması','Site senin ekranında altın bir konsere döner.','<img src="photos/tema/altin-yatay.webp" alt="" loading="lazy" decoding="async">',d('tema',TEMA.ad==='altin'?'Altın temayı kapat':'Altın temayı aç'))}
 ${oge('arabali','Altın araba','Canlı 1’e 1 yarışta araban altın olur, arkasından alev çıkar. Rakibin de görür.',`<span class="cq-araba altin">${ARABA}</span>`,a('#canli','Rakip bul'))}
 ${oge('isikli','Işık çubuğu desenleri','Altın dalga, halkalar ve taç yağmuru yalnız sende yanar.','<span><i></i></span><span><i></i><i></i></span><span>'+TAC.repeat(3)+'</span>',a('isik.html','Işık çubuğunu aç'))}
 ${oge('girisli','Sana özel giriş','Siteyi açınca adın neonla yazılır, konfeti patlar.',`<b>${kac(ad)}</b>`,d('giris','Girişi izle'))}
 ${oge('ciftli','Günde iki kart','Kart koleksiyonunda her gün bir kart daha açarsın.',`<span class="kl-yuz">${KARTCIZ.arka()}</span><span class="kl-yuz">${KARTCIZ.arka()}</span>`,a('#koleksiyon','Kartını aç'))}
 ${oge('serili','Seri ödülü','İki hafta üst üste kazanan elmas çerçeve alır. Üç hafta kazanan “Efsane” olur, çerçevesi hiç sönmez.',adYaz(ad,'elmas')+adYaz(ad,'efsane'))}</ul>`};
const duvar=()=>{
 const h=[...new Set(v.gecmis.map(x=>x[0]))];
 return`<h2>${t('Şampiyonlar duvarı')}</h2>${h.length?`<ol class="lg-duvar">${h.map(n=>`<li><time>${t('{0} haftası',gun(n))}</time>${v.gecmis.filter(x=>x[0]===n).map(([,s,ad,p])=>`<p class="s${s}"><em>${s}</em>${s===1?`<span class="lg-ad ${v.efsane.includes(ad)?'efsane':'altin'}">${TAC}<b>${kac(ad)}</b></span>`:`<b>${kac(ad)}</b>`}<span>${sayi(p)}</span></p>`).join('')}</li>`).join('')}</ol>`:`<p class="lg-bos">${t('İlk şampiyon {0} günü buraya yazılacak.',gun(v.hafta+1,{weekday:'long',day:'numeric',month:'long'}))}</p>`}`};
let resimli='';
const ciz=()=>{
 sahneCiz();seritCiz();kartlarCiz();satirlar();
 $('lig-kalan').hidden=!v;if(v)$('lig-kalan').innerHTML=`${t('Bu haftanın bitmesine')}<b>${kalan(kalanMs())}</b>`;
 if($('lig').hidden)return;
 if(!v){alan.innerHTML=`<p class="durum" role="status">${t(hata?'Lig şu an açılamıyor. Biraz sonra tekrar dene.':'Lig yükleniyor.')}</p>`;return}
 const o=alan.contains(document.activeElement)&&document.activeElement.dataset.lig;
 alan.innerHTML=`${benCiz()}<section class="lg-yaris"><h2>${t('Bu haftanın yarışı')}</h2>${pist()}</section><section class="lg-paket">${vitrin()}</section><section>${duvar()}</section><details class="lg-nasil"><summary>${t('Puanlar nasıl kontrol ediliyor?')}</summary><p>${t('Canlı yarışın sonucu doğrudan sunucudan alınır. Öbür oyunlarda turun süresi sunucuda ölçülür, günde sayılan tur ve alınabilecek puan sınırlıdır. Hile yaptığı anlaşılan üye ligden çıkarılır, ödül sıradaki kişiye geçer.')}</p>${katildi()?`<p>${t('Puanların, kazandığın haftalar ve şampiyon kartların kalıcı olarak silinir.')}</p><button type="button" class="dugme ikinci kucuk" data-lig="ayril">${t(emin?'Ayrılmak için tekrar bas':'Ligden ayrıl')}</button>`:''}</details>`;
 tuvaller(alan);if(o){if(o==='ayril')alan.querySelector('.lg-nasil').open=true;alan.querySelector(`[data-lig="${o}"]`)?.focus({preventScroll:true})}
};
const benYaz=b=>{if(!b||b.hata||!('katildi'in b))return;v.ben=b};
alan.addEventListener('click',async e=>{
 const b=e.target.closest('[data-lig]');if(!b||b.disabled)return;const is=b.dataset.lig;
 if(is==='uye'){uyelik.girisIste('lig','yeni');return}
 if(is==='tema'){TEMA.sec(TEMA.ad==='altin'?'':'altin');EFEKT.ciz();ciz();return}
 if(is==='giris'){giris();return}
 if(is==='ayril'&&!emin){emin=true;ciz();return}
 if(mesgul)return;mesgul=true;durum='';b.disabled=true;
 try{v.ben=await uyelik.cagir('lig_katil',{p_var:is==='katil'});if(is==='katil')EFEKT.kutla(EFEKT.nokta(b),{buyuk:true});await yukle()}catch(x){durum=uyelik.neden(x)}
 mesgul=false;emin=false;ciz()});

// ---- Oyunlardan gelen turlar. Sıra bozulmasın diye istekler birbirini bekler ----
const son={};
const satirYaz=id=>{const s=son[id];
 return !s?'':s.d==='bekle'?t('Lig puanın yazılıyor.'):s.d==='yok'?`${t('Bu tur haftalık lige yazılmadı.')} <a href="#lig">${t('Lige katıl, puanın sayılsın')}</a>`:s.d==='hata'?t('Bu tur lige yazılamadı.'):s.artis>0&&s.sira?`<b>${t('+{0} lig puanı. {1}. sıradasın.',s.artis,s.sira)}</b> <a href="#lig">${t('Lige bak')}</a>`:t('Bu tur {0} puan. Bugünkü daha iyi turların sayıldığı için lig puanın değişmedi.',s.p)};
const satirlar=()=>document.querySelectorAll('[data-ligsatir]').forEach(e=>{e.innerHTML=satirYaz(e.dataset.ligsatir)});
const sirayla=f=>(bekleyen=bekleyen.then(f,f));
const dene=async f=>{for(let n=0;;n++)try{return await f()}catch(x){if(n>1||uyelik.neden(x)===x.message)throw x;await new Promise(o=>setTimeout(o,1500))}};
const isle=(id,ad,ek)=>{
 if(!v)return;
 if(!katildi()){son[id]={d:'yok'};satirlar();return}
 son[id]={d:'bekle'};satirlar();
 sirayla(async()=>{const once=v.ben?.puan||0;
  try{const y=await dene(()=>uyelik.cagir(ad,ek));if(y?.son===undefined){son[id]={d:'hata'};satirlar();return}
   benYaz(y);son[id]={d:'tamam',p:y.son,artis:y.puan-once,sira:y.sira};ciz();if(y.puan>once&&y.sira===1&&once<y.puan)EFEKT.kutla(null,{renkler:['#ffcf4a']});yukle()}
  catch{son[id]={d:'hata'};satirlar()}})};
const basla=id=>{delete son[id];satirlar();if(katildi())sirayla(()=>dene(()=>uyelik.cagir('lig_basla',{p_oyun:id})).catch(()=>{}))};
const bitir=(id,s)=>isle(id,'lig_bitir',{p_oyun:id,p_sonuc:s});

// ---- Şampiyon girişi: sekme başına bir kez, yarış açılışının yerine ----
const giris=()=>{
 const p=PAKET();if(!p||$('lig-giris'))return;
 const d=document.createElement('dialog'),ad=p.ad||'';d.id='lig-giris';d.className=p.efsane?'efsane':p.seri>1?'elmas':'';d.setAttribute('aria-label',t('Haftanın şampiyonu'));
 d.innerHTML=`<span class="lg-far" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div>${TAC}<p>${t('Haftanın şampiyonu')}</p><h2 style="--h:${Math.max(6,ad.length)}" aria-label="${kac(ad)}">${[...ad].map((h,i)=>`<span style="--i:${i}" aria-hidden="true">${kac(h)}</span>`).join('')}</h2><p>${t('Bu hafta site senin sahnen.')}</p><button type="button" class="dugme">${t('Siteye gir')}</button></div>`;
 document.body.append(d);document.documentElement.style.overflow='hidden';d.showModal();
 const saat=[900+ad.length*90,2600+ad.length*90].map(m=>setTimeout(()=>EFEKT.kutla({x:innerWidth/2,y:innerHeight*.45},{renkler:['#ffcf4a','#fff0a3'],buyuk:true}),m));
 d.onclose=()=>{saat.forEach(clearTimeout);document.documentElement.style.overflow='';d.remove()};d.querySelector('button').onclick=()=>d.close()};
const girisBak=()=>{let g=true;try{g=sessionStorage.getItem('lig-giris')}catch{}
 if(g||!PAKET()||location.hash.startsWith('#canli')||document.querySelector('dialog[open]'))return;
 try{sessionStorage.setItem('lig-giris',1)}catch{}giris()};

let istekNo=0;
const yukle=async()=>{
 const n=++istekNo;
 try{const y=await uyelik.cagir('lig_oku',{});if(n!==istekNo)return;v=y;hata=false;fark=y.simdi-Date.now()}
 catch{if(n===istekNo)hata=true}
 if(v)paketYaz();ciz();document.dispatchEvent(new Event('ligdegisti'));if(v)girisBak()};
document.addEventListener('uyedegisti',yukle);
// Oturum varsa üyelik denetimi bitince zaten 'uyedegisti' gelir
if(!sakla('uye-jeton'))yukle();
girisBak();
// Geri sayım dakikada bir yenilenir; hafta dönünce yeni tablo gelir
setInterval(()=>{if(document.hidden||!v)return;if(kalanMs()<=0){yukle();return}const b=$('lig-kalan').querySelector('b');if(b)b.textContent=kalan(kalanMs())},60000);
return{ciz,yukle,ac:()=>{emin=false;durum='';ciz();if(!hata&&v&&Date.now()+fark-v.simdi<4000)return;yukle()},basla,bitir,
 gunun:d=>isle('gunun','lig_gunun',{p_dogru:d}),
 mac:(kod,el)=>isle('canli','lig_mac',{p_anahtar:DEPO.anahtar(),p_kod:kod,p_el:el}),
 araba:kod=>{if(PAKET())uyelik.cagir('lig_araba',{p_anahtar:DEPO.anahtar(),p_kod:kod}).catch(()=>{})},
 satir:id=>`<p class="lg-satir" data-ligsatir="${id}" role="status">${satirYaz(id)}</p>`,sinif,adYaz};
};
