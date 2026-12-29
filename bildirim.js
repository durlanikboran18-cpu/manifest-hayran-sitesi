// Haber ver (#bildirim): yeni şarkı, konser ya da bilet satışı duyurulunca telefona bildirim (Web Push).
// Bildirimler yonetim.html'den yazılır; veritabanı: veritabani/013-bildirim.sql, gönderen işlev: veritabani/bildirim-islevi.ts.
// Mobil uygulamada tarayıcı bildirimi yoktur, uygulama aynı üç işi window.UYGULAMA_HABER ile kendisi yapar.
Object.assign(window.DIL,{
"Haber ver":["Get alerts","Benachrichtigungen","Alertes"],
"Yeni şarkı, konser, bilet":["New songs, concerts, tickets","Neue Songs, Konzerte, Tickets","Chansons, concerts, billets"],
"Haberi ilk sen al":["Be the first to know","Erfahr es als Erstes","Sois au courant avant tout le monde"],
"Yeni şarkı çıkınca, konser açıklanınca ya da biletler satışa girince telefonuna bildirim gelsin.":["Get a notification when a new song drops, a concert is announced or tickets go on sale.","Bekomm eine Nachricht aufs Handy, wenn ein Song erscheint, ein Konzert angekündigt wird oder der Vorverkauf startet.","Reçois une notification quand une chanson sort, qu’un concert est annoncé ou que les billets sont en vente."],
"Yeni şarkı":["New song","Neuer Song","Nouvelle chanson"],
"Şarkı ya da klip çıktığı gün":["The day a song or video comes out","Am Tag, an dem Song oder Video erscheint","Le jour où une chanson ou un clip sort"],
"Yeni konser":["New concert","Neues Konzert","Nouveau concert"],
"Tarih ve şehir açıklanınca":["When a date and city are announced","Sobald Datum und Stadt feststehen","Dès que la date et la ville sont annoncées"],
"Bilet satışı":["Ticket sales","Ticketverkauf","Vente de billets"],
"Biletler satışa girince":["When tickets go on sale","Sobald es Tickets gibt","Dès que les billets sont en vente"],
"Hangi haberler gelsin?":["What should we tell you about?","Worüber sollen wir dich informieren?","De quoi veux-tu être informé ?"],
"Bildirimleri aç":["Turn on notifications","Benachrichtigungen einschalten","Activer les notifications"],
"Bildirimleri kapat":["Turn off notifications","Benachrichtigungen ausschalten","Désactiver les notifications"],
"Bildirimler açılıyor.":["Turning on notifications.","Benachrichtigungen werden eingeschaltet.","Activation des notifications."],
"Bildirimler açık. Yeni bir haber olunca telefonuna gelecek.":["Notifications are on. You’ll hear from us when there’s news.","Benachrichtigungen sind an. Wir melden uns, wenn es Neues gibt.","Notifications activées. On te prévient dès qu’il y a du nouveau."],
"Bildirimler kapandı.":["Notifications are off.","Benachrichtigungen sind aus.","Notifications désactivées."],
"Seçimin kaydedildi.":["Your choice is saved.","Deine Auswahl ist gespeichert.","Ton choix est enregistré."],
"En az bir haber türü seç.":["Pick at least one kind of news.","Wähle mindestens eine Art von Nachricht.","Choisis au moins un type de nouvelle."],
"Bildirim izni vermedin. Fikrini değiştirirsen düğmeye yeniden bas.":["You didn’t allow notifications. Tap the button again if you change your mind.","Du hast Benachrichtigungen nicht erlaubt. Tippe noch einmal, falls du es dir anders überlegst.","Tu n’as pas autorisé les notifications. Touche à nouveau le bouton si tu changes d’avis."],
"Bildirimler bu site için engelli. Adres çubuğundaki simgeye dokun, izinlerden Bildirimler’i aç, sonra bu sayfayı yenile.":["Notifications are blocked for this site. Tap the icon in the address bar, allow Notifications in the permissions, then reload this page.","Benachrichtigungen sind für diese Seite blockiert. Tippe auf das Symbol in der Adressleiste, erlaube Benachrichtigungen und lade die Seite neu.","Les notifications sont bloquées pour ce site. Touche l’icône dans la barre d’adresse, autorise les notifications, puis recharge la page."],
"Bildirimler engelli. Telefonunun ayarlarından bu uygulamanın bildirimlerini aç.":["Notifications are blocked. Turn them on for this app in your phone’s settings.","Benachrichtigungen sind blockiert. Schalte sie für diese App in den Handy-Einstellungen ein.","Les notifications sont bloquées. Active-les pour cette appli dans les réglages du téléphone."],
"Bildirimler açılamadı. Biraz sonra tekrar dene.":["Couldn’t turn on notifications. Try again in a bit.","Benachrichtigungen konnten nicht eingeschaltet werden. Versuch es gleich noch einmal.","Impossible d’activer les notifications. Réessaie dans un instant."],
"Seçimin kaydedilemedi. Biraz sonra tekrar dene.":["Your choice wasn’t saved. Try again in a bit.","Deine Auswahl wurde nicht gespeichert. Versuch es gleich noch einmal.","Ton choix n’a pas été enregistré. Réessaie dans un instant."],
"iPhone’da önce siteyi ana ekranına ekle":["On iPhone, add the site to your home screen first","Auf dem iPhone zuerst zum Home-Bildschirm hinzufügen","Sur iPhone, ajoute d’abord le site à l’écran d’accueil"],
"Safari’de Paylaş düğmesine dokun.":["In Safari, tap the Share button.","Tippe in Safari auf „Teilen“.","Dans Safari, touche le bouton Partager."],
"“Ana Ekrana Ekle”yi seç.":["Choose “Add to Home Screen”.","Wähle „Zum Home-Bildschirm“.","Choisis « Sur l’écran d’accueil »."],
"Siteyi ana ekrandaki simgesinden aç, bu sayfaya dön ve bildirimleri aç.":["Open the site from its icon, come back to this page and turn on notifications.","Öffne die Seite über das Symbol, komm hierher zurück und schalte die Benachrichtigungen ein.","Ouvre le site depuis son icône, reviens sur cette page et active les notifications."],
"Bu tarayıcı bildirim gösteremiyor. Siteyi Chrome, Samsung Internet, Edge ya da Firefox ile aç.":["This browser can’t show notifications. Open the site in Chrome, Samsung Internet, Edge or Firefox.","Dieser Browser kann keine Benachrichtigungen anzeigen. Öffne die Seite in Chrome, Samsung Internet, Edge oder Firefox.","Ce navigateur ne peut pas afficher de notifications. Ouvre le site dans Chrome, Samsung Internet, Edge ou Firefox."],
"Son bildirimler":["Latest notifications","Letzte Benachrichtigungen","Dernières notifications"],
"Yalnız haber olunca yazarız. Adın ya da e-postan gerekmez, istediğin an kapatırsın.":["We only write when there’s news. No name or email needed, and you can turn it off any time.","Wir melden uns nur bei Neuigkeiten. Kein Name, keine E-Mail, jederzeit abschaltbar.","On n’écrit que s’il y a du nouveau. Ni nom ni e-mail, et tu peux arrêter quand tu veux."],
"Yeni konser çıkınca haber ver":["Tell me about new concerts","Bei neuen Konzerten benachrichtigen","Préviens-moi des nouveaux concerts"],
"Telefonuma haber ver":["Send it to my phone","Aufs Handy schicken","Préviens-moi sur mon téléphone"],
"Bildirimler: yalnız “Haber ver” sayfasında açarsan, tarayıcının verdiği teslim adresi ile şifreleme anahtarı, seçtiğin haber türleri ve dilin tutulur. Bildirimi sana ulaştırmak için gerekir; adınla, hesabınla ya da oylarınla eşleştirilmez. Hukuki sebep: açık rızan (KVKK m. 5/1). Bildirim, tarayıcına göre Google, Apple, Mozilla ya da Microsoft’un sunucularından geçer, içeriği şifrelidir. Kapattığında kayıt hemen silinir.":["Notifications: only if you turn them on under “Get alerts”, we keep the delivery address and encryption key your browser gives us, the kinds of news you picked and your language. We need them to reach you and never match them with your name, account or votes. Legal basis: your explicit consent (KVKK Art. 5/1). Depending on your browser, notifications pass through servers of Google, Apple, Mozilla or Microsoft; their content is encrypted. When you turn them off, the record is deleted right away.","Benachrichtigungen: Nur wenn du sie unter „Benachrichtigungen“ einschaltest, speichern wir die Zustelladresse und den Schlüssel deines Browsers, deine gewählten Themen und deine Sprache. Das ist für die Zustellung nötig und wird nicht mit Name, Konto oder Stimmen verknüpft. Rechtsgrundlage: deine ausdrückliche Einwilligung (KVKK Art. 5/1). Je nach Browser laufen Benachrichtigungen über Server von Google, Apple, Mozilla oder Microsoft; der Inhalt ist verschlüsselt. Beim Ausschalten wird der Eintrag sofort gelöscht.","Notifications : seulement si tu les actives dans « Alertes », nous gardons l’adresse de livraison et la clé de chiffrement fournies par ton navigateur, les types de nouvelles choisis et ta langue. C’est nécessaire pour te joindre et jamais relié à ton nom, ton compte ou tes votes. Base légale : ton consentement explicite (KVKK art. 5/1). Selon ton navigateur, les notifications passent par les serveurs de Google, Apple, Mozilla ou Microsoft ; leur contenu est chiffré. Dès que tu les désactives, l’enregistrement est supprimé."],
"Bildirimleri açtıysan seçtiğin haber türleri ve tarayıcının verdiği teslim adresi de burada durur. Bildirimleri kapatınca silinir.":["If you turned on notifications, the kinds of news you picked and the delivery address from your browser are kept here too. They’re deleted when you turn notifications off.","Wenn du Benachrichtigungen eingeschaltet hast, stehen hier auch deine Themen und die Zustelladresse deines Browsers. Beim Ausschalten werden sie gelöscht.","Si tu as activé les notifications, les types de nouvelles choisis et l’adresse de livraison de ton navigateur sont aussi ici. Ils sont supprimés quand tu désactives les notifications."],
"Son güncelleme: 29 Aralık 2026":["Last updated: 29 December 2026","Zuletzt aktualisiert: 29. Dezember 2026","Dernière mise à jour : 29 décembre 2026"]
});
window.BILDIRIM=({$,t,sakla,yerel,dil})=>{
const TUR=[['sarki','Yeni şarkı','Şarkı ya da klip çıktığı gün'],['konser','Yeni konser','Tarih ve şehir açıklanınca'],['bilet','Bilet satışı','Biletler satışa girince']];
const kac=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const alan=$('bl-alan'),uygulama=window.UYGULAMA_HABER;
let kayit=null;try{kayit=JSON.parse(sakla('bildirim'))}catch{}
const yaz=k=>{kayit=k;k?sakla('bildirim',JSON.stringify(k)):localStorage.removeItem('bildirim')};
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;

// ---- Tarayıcı bildirimi ----
const kapi=()=>navigator.serviceWorker.getRegistration('./').then(r=>r||navigator.serviceWorker.register('site-sw.js')).then(()=>navigator.serviceWorker.ready);
const coz=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const gonder=async(a,turler)=>{const j=a.toJSON();await DEPO.uye('bildirim_abone',{p_uc:a.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_turler:turler,p_dil:dil(),p_eski:kayit?.uc||null});yaz({turler,uc:a.endpoint,dil:dil()})};
const web={
 destek:()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window?'':ios?'ios':'yok',
 engelli:()=>Notification.permission==='denied',
 // İzin sorusu dokunuşun hemen ardından gelmeli, yoksa Safari göstermez
 ac:async turler=>{
  const izin=await Notification.requestPermission();if(izin!=='granted')return izin==='denied'?'engel':'vazgecti';
  const k=await kapi();await gonder(await k.pushManager.getSubscription()||await k.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:coz(DEPO.bildirimAnahtari)}),turler)},
 degis:async turler=>gonder(await(await kapi()).pushManager.getSubscription(),turler),
 kapat:async()=>{const a=await(await kapi()).pushManager.getSubscription(),uc=a?.endpoint||kayit?.uc;if(uc)await DEPO.uye('bildirim_birak',{p_uc:uc});await a?.unsubscribe();yaz(null)},
 // Tarayıcı adresi değiştirmiş, izni kaldırmış ya da dil değişmiş olabilir: site açılınca kayıt düzeltilir
 esitle:async()=>{if(!kayit)return;
  if(Notification.permission!=='granted'){await DEPO.uye('bildirim_birak',{p_uc:kayit.uc});return yaz(null)}
  const k=await kapi(),a=await k.pushManager.getSubscription()||await k.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:coz(DEPO.bildirimAnahtari)});
  if(a.endpoint!==kayit.uc||kayit.dil!==dil())await gonder(a,kayit.turler)}};
const arka=uygulama||web,turler=()=>uygulama?uygulama.turler():kayit?.turler;

let secili=turler()||TUR.map(x=>x[0]),mesgul=false,mesaj='',son=null;
const satir=([id,ad,alt])=>`<label class="bl-satir"><span><b>${t(ad)}</b><small>${t(alt)}</small></span><input type="checkbox" role="switch" data-tur="${id}"${secili.includes(id)?' checked':''}${mesgul?' disabled':''}></label>`;
const listele=()=>son?.length?`<h2>${t('Son bildirimler')}</h2><ul class="bl-son">${son.map(b=>{const en=dil()!=='tr'&&b.baslik_en;return`<li><small>${t(TUR.find(x=>x[0]===b.tur)?.[1]||'')}, <time datetime="${kac(b.zaman)}">${new Date(b.zaman).toLocaleDateString(yerel[dil()],{day:'numeric',month:'long'})}</time></small><b>${kac(en?b.baslik_en:b.baslik)}</b><p>${kac(en?b.metin_en:b.metin)}</p></li>`}).join('')}</ul>`:'';
const ciz=()=>{
 if($('bildirim').hidden)return;
 const d=arka.destek(),acik=!!turler();$('bildirim').classList.toggle('acik',acik);
 alan.innerHTML=(d==='ios'?`<div class="bl-kutu"><h2>${t('iPhone’da önce siteyi ana ekranına ekle')}</h2><ol class="bl-adim"><li>${t('Safari’de Paylaş düğmesine dokun.')}</li><li>${t('“Ana Ekrana Ekle”yi seç.')}</li><li>${t('Siteyi ana ekrandaki simgesinden aç, bu sayfaya dön ve bildirimleri aç.')}</li></ol></div>`
  :d?`<div class="bl-kutu"><p>${t('Bu tarayıcı bildirim gösteremiyor. Siteyi Chrome, Samsung Internet, Edge ya da Firefox ile aç.')}</p></div>`
  :`<form class="bl-kutu"><fieldset><legend>${t('Hangi haberler gelsin?')}</legend>${TUR.map(satir).join('')}</fieldset><button class="dugme${acik?' ikinci':''}"${mesgul?' disabled':''}>${t(acik?'Bildirimleri kapat':'Bildirimleri aç')}</button><p class="durum" role="status">${mesaj?t(mesaj):''}</p><p class="bl-not">${uygulama?t(uygulama.not)+' ':''}${t('Yalnız haber olunca yazarız. Adın ya da e-postan gerekmez, istediğin an kapatırsın.')} <a href="#gizlilik">${t('Kişisel verilerin ve KVKK')}</a></p></form>`)+`<div>${listele()}</div>`;
};
const ENGEL=uygulama?'Bildirimler engelli. Telefonunun ayarlarından bu uygulamanın bildirimlerini aç.':'Bildirimler bu site için engelli. Adres çubuğundaki simgeye dokun, izinlerden Bildirimler’i aç, sonra bu sayfayı yenile.';
const calis=async(is,hata)=>{mesgul=true;ciz();try{mesaj=await is()}catch(e){console.warn('bildirim',e.message);mesaj=hata}mesgul=false;ciz()};
alan.addEventListener('submit',e=>{e.preventDefault();if(mesgul)return;
 const n=EFEKT.nokta(e.target.querySelector('button'));
 if(turler())return calis(async()=>{await arka.kapat();return'Bildirimler kapandı.'},'Seçimin kaydedilemedi. Biraz sonra tekrar dene.');
 if(!secili.length){mesaj='En az bir haber türü seç.';return ciz()}
 mesaj='Bildirimler açılıyor.';
 calis(async()=>{const r=await arka.ac(secili);if(r)return r==='engel'?ENGEL:'Bildirim izni vermedin. Fikrini değiştirirsen düğmeye yeniden bas.';EFEKT.kutla(n);return'Bildirimler açık. Yeni bir haber olunca telefonuna gelecek.'},'Bildirimler açılamadı. Biraz sonra tekrar dene.')});
alan.addEventListener('change',e=>{
 const id=e.target.dataset.tur;if(!id)return;const once=secili,yeni=TUR.map(x=>x[0]).filter(x=>x===id?e.target.checked:secili.includes(x)),odak=()=>alan.querySelector(`[data-tur="${id}"]`)?.focus();
 if(!turler()){secili=yeni;mesaj='';return}
 // Açıkken son tür kapatılamaz, onun yerine "Bildirimleri kapat" var
 if(!yeni.length){mesaj='En az bir haber türü seç.';ciz();return odak()}
 secili=yeni;calis(async()=>{try{await arka.degis(yeni)}catch(h){secili=once;throw h}return'Seçimin kaydedildi.'},'Seçimin kaydedilemedi. Biraz sonra tekrar dene.').then(odak)});
const ac=()=>{mesaj=!arka.destek()&&arka.engelli()?ENGEL:'';ciz();DEPO.uye('bildirim_son',{}).then(l=>{son=l;ciz()}).catch(()=>{})};
addEventListener('load',()=>setTimeout(()=>!arka.destek()&&arka.esitle?.().catch(()=>{}),4000));
return{ciz,ac};
};
