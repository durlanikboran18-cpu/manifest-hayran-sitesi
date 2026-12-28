// Konser videoları: üyeler bir konsere video ekler, onaylanınca herkes izler ve indirir. Dosya yeniden sıkıştırılmaz.
// Konserler site.js'teki listelerden gelir. Yalnız konum ve cihaz bilgisi silinir (video-temiz.js); yükleme parça parça, doğrudan depoya gider.
Object.assign(window.DIL||={},{
"Konser videoları":["Concert videos","Konzertvideos","Vidéos de concert"],
"İzle, indir, ekle":["Watch, download, add","Ansehen, laden, teilen","Regarder, télécharger, ajouter"],
"Konser videolarını aç":["Open concert videos","Konzertvideos öffnen","Ouvrir les vidéos de concert"],
"Hayranların konserlerde çektiği videolar. Çekildiği kalitede izle, indir, sen de ekle.":["Videos fans filmed at the concerts. Watch and download them in their original quality, and add your own.","Videos, die Fans bei den Konzerten gefilmt haben. In Originalqualität ansehen, herunterladen und eigene hinzufügen.","Les vidéos filmées par les fans aux concerts. Regarde-les et télécharge-les en qualité d’origine, et ajoute les tiennes."],
"Tüm konserlere dön":["Back to all concerts","Zurück zu allen Konzerten","Retour à tous les concerts"],
"Video ekle":["Add video","Video hinzufügen","Ajouter une vidéo"],
"1 video":["1 video","1 Video","1 vidéo"],"{0} video":["{0} videos","{0} Videos","{0} vidéos"],
"İlk videoyu sen ekle":["Add the first video","Füg das erste Video hinzu","Ajoute la première vidéo"],
"Videolar yükleniyor.":["Loading videos.","Videos werden geladen.","Chargement des vidéos."],
"Videolar şu an açılamıyor.":["Videos can’t be opened right now.","Die Videos lassen sich gerade nicht öffnen.","Les vidéos ne s’ouvrent pas pour le moment."],
"Bu konserden henüz video yok. İlkini sen ekleyebilirsin.":["No videos from this concert yet. You can add the first one.","Von diesem Konzert gibt es noch kein Video. Du kannst das erste hinzufügen.","Pas encore de vidéo de ce concert. Tu peux ajouter la première."],
"Bu konserin videoları":["Videos from this concert","Videos von diesem Konzert","Vidéos de ce concert"],
"Bu konser listede yok.":["This concert isn’t on the list.","Dieses Konzert steht nicht auf der Liste.","Ce concert n’est pas dans la liste."],
"Videoyu oynat":["Play video","Video abspielen","Lire la vidéo"],
"İndir ({0})":["Download ({0})","Herunterladen ({0})","Télécharger ({0})"],
"Tarayıcın bu videoyu oynatamıyor. İndirip telefonunun oynatıcısında izleyebilirsin.":["Your browser can’t play this video. You can download it and watch it in your phone’s player.","Dein Browser kann dieses Video nicht abspielen. Lade es herunter und sieh es im Player deines Handys an.","Ton navigateur ne peut pas lire cette vidéo. Télécharge-la pour la regarder avec le lecteur de ton téléphone."],
"Onay bekliyor, şimdilik yalnız sen görüyorsun":["Awaiting approval, only you can see it for now","Wartet auf Freigabe, bisher siehst nur du es","En attente de validation, toi seul la vois pour l’instant"],
"Bu konserde miydin?":["Were you at this concert?","Warst du bei diesem Konzert?","Tu étais à ce concert ?"],
"Videoları herkes izleyip indirebilir, yalnız üyeler ekleyebilir. Üyelik ücretsiz, e-posta istemiyoruz.":["Anyone can watch and download the videos, only members can add them. Membership is free, no email needed.","Alle können die Videos ansehen und herunterladen, nur Mitglieder können welche hinzufügen. Die Mitgliedschaft ist kostenlos, ohne E-Mail.","Tout le monde peut regarder et télécharger les vidéos, seuls les membres peuvent en ajouter. C’est gratuit et sans e-mail."],
"Video seç":["Choose a video","Video auswählen","Choisir une vidéo"],
"MP4 ya da MOV, en çok 1 GB":["MP4 or MOV, up to 1 GB","MP4 oder MOV, bis 1 GB","MP4 ou MOV, 1 Go maximum"],
"iPhone, Fotoğraflar’dan seçilen videoyu küçültebilir. Tam kalite için videoyu önce Dosyalar’a kaydet, sonra buradan “Dosya Seç” ile al.":["iPhone may shrink videos picked from Photos. For full quality, save the video to Files first, then use “Choose File” here.","Das iPhone verkleinert Videos aus „Fotos“ möglicherweise. Für volle Qualität sichere das Video zuerst in „Dateien“ und wähle hier „Datei auswählen“.","L’iPhone peut réduire les vidéos choisies dans Photos. Pour la pleine qualité, enregistre d’abord la vidéo dans Fichiers, puis utilise « Choisir le fichier » ici."],
"Açıklama (isteğe bağlı)":["Caption (optional)","Beschreibung (optional)","Légende (facultatif)"],
"Örneğin: Zehir, sahnenin önünden":["For example: Zehir, from the front row","Zum Beispiel: Zehir, aus der ersten Reihe","Par exemple : Zehir, depuis le premier rang"],
"Videoyu ben çektim. Burada yayınlanmasını ve başkalarının indirmesini kabul ediyorum.":["I filmed this video. I agree to it being published here and downloaded by others.","Ich habe dieses Video gefilmt. Ich bin einverstanden, dass es hier veröffentlicht und von anderen heruntergeladen wird.","J’ai filmé cette vidéo. J’accepte qu’elle soit publiée ici et téléchargée par d’autres."],
"Video yeniden sıkıştırılmaz. İçindeki konum bilgisi, telefonundan çıkmadan silinir. Üstünde kullanıcı adın görünür ve onaylanınca yayına girer.":["The video is not recompressed. Its location data is removed before it leaves your phone. Your username is shown with it and it goes live once approved.","Das Video wird nicht neu komprimiert. Die Standortdaten werden entfernt, bevor es dein Handy verlässt. Dein Benutzername steht dabei, und nach der Freigabe geht es online.","La vidéo n’est pas recompressée. Sa localisation est effacée avant de quitter ton téléphone. Ton pseudo s’affiche avec elle et elle est publiée après validation."],
"Videoyu yükle":["Upload video","Video hochladen","Envoyer la vidéo"],
"Video hazırlanıyor.":["Preparing the video.","Video wird vorbereitet.","Préparation de la vidéo."],
"Yükleniyor: {0} / {1}. Bitene kadar bu sayfayı kapatma.":["Uploading: {0} of {1}. Keep this page open until it finishes.","Wird hochgeladen: {0} von {1}. Lass diese Seite offen, bis es fertig ist.","Envoi : {0} sur {1}. Garde cette page ouverte jusqu’à la fin."],
"{0} konserine bir video yükleniyor. Bitince buradan yenisini ekleyebilirsin.":["A video for the {0} concert is uploading. You can add another once it’s done.","Ein Video für das Konzert in {0} wird hochgeladen. Danach kannst du ein weiteres hinzufügen.","Une vidéo du concert de {0} est en cours d’envoi. Tu pourras en ajouter une autre ensuite."],
"Vazgeç":["Cancel","Abbrechen","Annuler"],
"Videon onaya gönderildi. Şimdilik yalnız sen görüyorsun.":["Your video was sent for approval. Only you can see it for now.","Dein Video wurde zur Freigabe geschickt. Bisher siehst nur du es.","Ta vidéo a été envoyée pour validation. Toi seul la vois pour l’instant."],
"Yükleme durduruldu.":["Upload cancelled.","Hochladen abgebrochen.","Envoi annulé."],
"Bir videoda sorun mu var? Öneri sayfasından bize yaz.":["Problem with a video? Tell us on the suggestions page.","Stimmt etwas mit einem Video nicht? Schreib uns über die Vorschlagsseite.","Un problème avec une vidéo ? Écris-nous via la page de suggestions."],
"Eklediğin konser videoları da silinir.":["The concert videos you added are deleted too.","Auch deine Konzertvideos werden gelöscht.","Tes vidéos de concert sont supprimées aussi."],
"Bu video eklenemedi. MP4 ya da MOV biçiminde bir telefon videosu seç.":["This video couldn’t be added. Choose a phone video in MP4 or MOV format.","Dieses Video konnte nicht hinzugefügt werden. Wähl ein Handyvideo im Format MP4 oder MOV.","Cette vidéo n’a pas pu être ajoutée. Choisis une vidéo de téléphone au format MP4 ou MOV."],
"Bu video 1 GB sınırını aşıyor. Kaliteyi bozmadan daha kısa bir parçasını kesip ekleyebilirsin.":["This video is over the 1 GB limit. You can trim it to a shorter part without losing quality.","Dieses Video überschreitet 1 GB. Du kannst es ohne Qualitätsverlust kürzen.","Cette vidéo dépasse 1 Go. Tu peux en couper un extrait plus court sans perte de qualité."],
"Bir günde en fazla on video ekleyebilirsin.":["You can add up to ten videos a day.","Du kannst höchstens zehn Videos pro Tag hinzufügen.","Tu peux ajouter dix vidéos par jour au maximum."],
"Sana ayrılan 3 GB doldu. Yeni video için eskilerden birini silebilirsin.":["Your 3 GB are full. Delete an older video to add a new one.","Deine 3 GB sind voll. Lösch ein älteres Video, um ein neues hinzuzufügen.","Tes 3 Go sont pleins. Supprime une ancienne vidéo pour en ajouter une."],
"Sitenin video alanı şu an dolu. Biraz sonra tekrar dene ya da öneri sayfasından bize yaz.":["The site’s video space is full right now. Try again later or write to us on the suggestions page.","Der Videospeicher der Seite ist gerade voll. Versuch es später oder schreib uns über die Vorschlagsseite.","L’espace vidéo du site est plein. Réessaie plus tard ou écris-nous via la page de suggestions."],
"Videonun bir parçası ulaşmadı. Tekrar dene.":["Part of the video didn’t arrive. Try again.","Ein Teil des Videos kam nicht an. Versuch es noch einmal.","Une partie de la vidéo n’est pas arrivée. Réessaie."],
"Bu yükleme artık açık değil. Videoyu yeniden seç.":["This upload is no longer open. Choose the video again.","Dieser Upload ist nicht mehr offen. Wähl das Video erneut.","Cet envoi n’est plus ouvert. Choisis à nouveau la vidéo."],
"Video bölümü şu an kapalı.":["The video section is closed right now.","Der Videobereich ist gerade geschlossen.","La rubrique vidéo est fermée pour le moment."],
"Konser videoları: eklediğin video, açıklaması, kullanıcı adın, konser ve ekleme zamanı. Onaylanınca herkes izleyebilir ve indirebilir. Hukuki sebep: üyelik sözleşmesi (KVKK m. 5/2-c). Dosyadaki konum ve cihaz bilgisi, video telefonundan çıkmadan silinir. Dosyalar Cloudflare’in Avrupa Birliği’ndeki depolarında durur. Videonu istediğin zaman silebilirsin, hesabını sildiğinde hepsi silinir. Başkalarının daha önce indirdiği kopyaları geri alamayız.":["Concert videos: the video you add, its caption, your username, the concert and the time. Once approved, anyone can watch and download it. Legal basis: the membership contract (KVKK art. 5/2-c, GDPR art. 6(1)(b)). Location and device data in the file are removed before the video leaves your phone. Files are stored with Cloudflare in the European Union. You can delete your video at any time, and deleting your account deletes them all. We can’t take back copies others have already downloaded.","Konzertvideos: dein Video, die Beschreibung, dein Benutzername, das Konzert und der Zeitpunkt. Nach der Freigabe können alle es ansehen und herunterladen. Rechtsgrundlage: Mitgliedschaftsvertrag (KVKK Art. 5/2-c, DSGVO Art. 6 Abs. 1 lit. b). Standort- und Gerätedaten in der Datei werden entfernt, bevor das Video dein Handy verlässt. Die Dateien liegen bei Cloudflare in der Europäischen Union. Du kannst dein Video jederzeit löschen; mit deinem Konto werden alle gelöscht. Bereits heruntergeladene Kopien können wir nicht zurückholen.","Vidéos de concert : la vidéo que tu ajoutes, sa légende, ton pseudo, le concert et la date d’ajout. Après validation, tout le monde peut la regarder et la télécharger. Base légale : le contrat d’adhésion (KVKK art. 5/2-c, RGPD art. 6(1)(b)). Les données de localisation et d’appareil sont effacées avant que la vidéo quitte ton téléphone. Les fichiers sont stockés chez Cloudflare dans l’Union européenne. Tu peux supprimer ta vidéo à tout moment, et supprimer ton compte les efface toutes. Nous ne pouvons pas récupérer les copies déjà téléchargées."]
});
window.VIDEOLAR=({$,t,yerel,dil,adet,aralik,konserler,neon,uyelik})=>{
const kok=$('videoalan'),IPHONE=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,SINIR=1e9;
// is: süren yükleme {g,oran,gitti,boyut,...}. Başka sayfaya geçilse de sürer
let g='',liste=null,hatali=false,say={},is=null,mesaj='',tur=0,alindi=0;
const el=(ad,sinif,yazi)=>{const e=document.createElement(ad);if(sinif)e.className=sinif;if(yazi)e.textContent=yazi;return e};
const mb=b=>b>=1e9?(b/1e9).toLocaleString(yerel[dil()],{maximumFractionDigits:2})+' GB':Math.max(1,Math.round(b/1e6)).toLocaleString(yerel[dil()])+' MB';
const sn=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
const konser=k=>konserler.find(x=>x[0]===k),acikMi=()=>/^#video(lar$|-)/.test(location.hash);
const yil=k=>`${aralik(k)} ${k[0].slice(0,4)}`;

const dugmeler=()=>{for(const a of document.querySelectorAll('[data-vd]')){const k=konser(a.dataset.vd),n=say[a.dataset.vd];a.textContent=n?adet(n,'video'):t('Video ekle');a.setAttribute('aria-label',`${t(k[2])}, ${yil(k)}: ${a.textContent}`)}};
const sayYukle=async()=>{try{say=await window.DEPO.uye('video_say',{});dugmeler();if(!g&&acikMi())ciz()}catch{}};

// Oynatıcı ancak dokununca yüklenir. Açıklama ve ad kullanıcı metnidir, HTML'e karışmaz
const oynat=(b,v)=>{
 for(const x of kok.querySelectorAll('video'))x.pause();
 const d=el('div','vd-kare'),o=el('video');d.style.aspectRatio=b.style.aspectRatio;o.controls=true;o.playsInline=true;o.autoplay=true;if(v.kapak)o.poster=v.kapak;o.src=v.izle;
 o.onerror=()=>{const p=el('p','',t('Tarayıcın bu videoyu oynatamıyor. İndirip telefonunun oynatıcısında izleyebilirsin.'));p.setAttribute('role','status');d.replaceWith(p)};
 d.append(o);b.replaceWith(d);o.focus()};
const kart=v=>{
 const li=el('li'),b=el('button','vd-kare'),dik=v.boy>v.en;b.type='button';b.setAttribute('aria-label',[t('Videoyu oynat'),v.yazi,v.ad].filter(Boolean).join(', '));if(dik)b.style.aspectRatio='4/5';
 if(v.kapak){const i=el('img');i.src=v.kapak;i.alt='';i.loading='lazy';i.onerror=()=>i.remove();b.append(i)}
 const o=el('i');o.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';b.append(o);if(v.sure)b.append(el('small','',sn(v.sure)));b.onclick=()=>oynat(b,v);
 li.append(b);if(v.yazi)li.append(el('p','',v.yazi));
 li.append(el('p','kunye',[v.ad,v.en&&v.boy?`${v.en}×${v.boy}`:'',new Date(v.zaman).toLocaleDateString(yerel[dil()],{day:'numeric',month:'long'})].filter(Boolean).join(' · ')));
 if(!v.onay)li.append(el('span','bekler',t('Onay bekliyor, şimdilik yalnız sen görüyorsun')));
 const d=el('div','islem'),a=el('a','',t('İndir ({0})',mb(v.boyut)));a.href=v.indir;a.rel='noopener';d.append(a);
 if(v.benim){const s=el('button','',t('Sil'));s.type='button';let emin=false;s.onclick=async()=>{if(!emin){emin=true;s.textContent=t('Silmek için tekrar tıkla');return}s.disabled=true;
  try{await uyelik.cagir('video_sil',{p_id:v.id});window.DEPO.video('temizle',{}).catch(()=>{});yukle();sayYukle()}catch{s.disabled=false}};d.append(s)}
 li.append(d);return li};

const formCiz=()=>{
 const y=kok.querySelector('.vd-yan');if(!y)return;
 if(!uyelik.uye()){y.innerHTML=`<div class="form"><h2>${t('Bu konserde miydin?')}</h2><p>${t('Videoları herkes izleyip indirebilir, yalnız üyeler ekleyebilir. Üyelik ücretsiz, e-posta istemiyoruz.')}</p><button type="button" class="dugme" data-gir>${t('Giriş yap ya da üye ol')}</button></div>`;y.querySelector('button').onclick=()=>uyelik.girisIste('video-'+g);return}
 if(is){
  y.innerHTML=`<div class="form"><h2>${t('Video ekle')}</h2>${is.g===g?'':`<p>${t('{0} konserine bir video yükleniyor. Bitince buradan yenisini ekleyebilirsin.',t(konser(is.g)[2]))}</p>`}<div class="vd-ilerle" role="progressbar" aria-label="${t('Videoyu yükle')}" aria-valuemin="0" aria-valuemax="100"><i></i></div><p class="vd-durum"></p><div class="islem"><button type="button" data-dur>${t('Vazgeç')}</button></div></div>`;
  y.querySelector('[data-dur]').onclick=()=>is?.dur();ilerle();return}
 y.innerHTML=`<form class="form"><h2>${t('Video ekle')}</h2><label class="vd-sec"><b>${t('Video seç')}</b><small>${t('MP4 ya da MOV, en çok 1 GB')}</small><input type="file" accept="video/mp4,video/quicktime,.mp4,.mov,.m4v" required></label>${IPHONE?`<small>${t('iPhone, Fotoğraflar’dan seçilen videoyu küçültebilir. Tam kalite için videoyu önce Dosyalar’a kaydet, sonra buradan “Dosya Seç” ile al.')}</small>`:''}<label for="vd-yazi">${t('Açıklama (isteğe bağlı)')}<input id="vd-yazi" maxlength="100" placeholder="${t('Örneğin: Zehir, sahnenin önünden')}"></label><div class="onaykutu"><label for="vd-izin"><input type="checkbox" id="vd-izin" required><span>${t('Videoyu ben çektim. Burada yayınlanmasını ve başkalarının indirmesini kabul ediyorum.')}</span></label></div><p>${t('Video yeniden sıkıştırılmaz. İçindeki konum bilgisi, telefonundan çıkmadan silinir. Üstünde kullanıcı adın görünür ve onaylanınca yayına girer.')}</p><button class="dugme">${t('Videoyu yükle')}</button><p class="durum" role="status"></p></form>`;
 const f=y.querySelector('form'),i=f.querySelector('[type=file]'),d=f.querySelector('.durum');d.textContent=mesaj&&t(mesaj);
 i.onchange=()=>{const s=i.files[0],k=f.querySelector('.vd-sec');if(!s)return;k.querySelector('b').textContent=s.name;k.querySelector('small').textContent=mb(s.size);d.textContent=s.size>SINIR?t('Bu video 1 GB sınırını aşıyor. Kaliteyi bozmadan daha kısa bir parçasını kesip ekleyebilirsin.'):''};
 f.onsubmit=e=>{e.preventDefault();const s=i.files[0];if(s&&s.size<=SINIR)gonder(s,$('vd-yazi').value.trim())}};
const ilerle=()=>{
 const y=kok.querySelector('.vd-ilerle');if(!y||!is)return;const o=is.boyut?is.gitti/is.boyut:0;
 y.firstChild.style.transform=`scaleX(${o})`;y.setAttribute('aria-valuenow',Math.round(o*100));
 kok.querySelector('.vd-durum').textContent=is.boyut?t('Yükleniyor: {0} / {1}. Bitene kadar bu sayfayı kapatma.',mb(is.gitti),mb(is.boyut)):t('Video hazırlanıyor.')};

// Kapak: videonun ilk saniyesinden küçük bir kare. Tarayıcı videoyu açamıyorsa kapaksız devam edilir
const kapakAl=veri=>new Promise(son=>{
 const v=document.createElement('video'),u=URL.createObjectURL(veri),bit=x=>{clearTimeout(z);URL.revokeObjectURL(u);v.removeAttribute('src');v.load();son(x||{})},z=setTimeout(bit,10000);
 v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=()=>bit();v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||0)/2)};
 v.onseeked=()=>{const en=v.videoWidth,boy=v.videoHeight;if(!en)return bit();const o=Math.min(1,640/Math.max(en,boy)),c=document.createElement('canvas');c.width=en*o;c.height=boy*o;c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>bit({en,boy,kapak:b&&b.size<2e5?b:null}),'image/jpeg',.8)};
 v.src=u});
const koy=(i,adres,veri,tip,ilerledi)=>new Promise((ok,hata)=>{
 const x=new XMLHttpRequest();i.istekler.add(x);x.open('PUT',adres);if(tip)x.setRequestHeader('content-type',tip);x.timeout=6e5;
 if(ilerledi)x.upload.onprogress=e=>ilerledi(e.loaded);
 x.onloadend=()=>{i.istekler.delete(x);x.status>=200&&x.status<300?ok():hata(Error('yukleme '+x.status))};x.send(veri)});
const bekle=ms=>new Promise(o=>setTimeout(o,ms));
const gonder=async(dosya,yazi)=>{
 const i=is={g,gitti:0,boyut:0,istekler:new Set(),iptal:false,dur(){i.iptal=true;i.istekler.forEach(x=>x.abort());i.uyan?.()}};
 let id='',kilit=null;mesaj='';formCiz();
 const uyar=e=>e.preventDefault();addEventListener('beforeunload',uyar);
 const dene=()=>{if(i.iptal)throw Error('iptal')};
 try{
  navigator.wakeLock?.request('screen').then(k=>{kilit=k;if(is!==i)k.release()}).catch(()=>{});
  let s;try{s=await window.VIDEOTEMIZ(dosya)}catch{mesaj='Bu video eklenemedi. MP4 ya da MOV biçiminde bir telefon videosu seç.';return}
  const k=await kapakAl(s.veri);dene();
  const r=await uyelik.video('basla',{konser:i.g,boyut:s.veri.size,tur:s.tur,yazi,sure:s.sure,en:k.en||null,boy:k.boy||null,kapak:k.kapak?.size||0});id=r.id;dene();
  let kapak=false;if(r.kapak)try{await koy(i,r.kapak,k.kapak,'image/jpeg');kapak=true}catch{}
  i.boyut=s.veri.size;ilerle();
  // Üç parça birlikte gider. Kopan parça beş kez, araları açılarak yeniden denenir
  const giden=r.adresler.map(()=>0);let sira=0;
  const isci=async()=>{while(sira<giden.length){const n=sira++;for(let d=0;;d++){dene();
   try{await koy(i,r.adresler[n],s.veri.slice(n*r.parca,(n+1)*r.parca),'',b=>{giden[n]=b;i.gitti=giden.reduce((a,x)=>a+x,0);ilerle()});break}
   catch(h){dene();if(d===5)throw h;giden[n]=0;await Promise.race([bekle(1500*2**d),new Promise(o=>{i.uyan=o})])}}}};
  await Promise.all([isci(),isci(),isci()]);dene();
  await uyelik.video('bitir',{id,kapak});id='';mesaj='Videon onaya gönderildi. Şimdilik yalnız sen görüyorsun.';
 }catch(h){mesaj=i.iptal?'Yükleme durduruldu.':uyelik.neden(h);i.iptal=true;i.istekler.forEach(x=>x.abort())}
 finally{
  is=null;removeEventListener('beforeunload',uyar);kilit?.release().catch(()=>{});
  if(id)uyelik.cagir('video_sil',{p_id:id}).then(()=>window.DEPO.video('temizle',{})).catch(()=>{});
  formCiz();if(g===i.g&&!mesaj.startsWith('Yükleme'))yukle()}
};

const listeCiz=()=>{
 const l=kok.querySelector('.vd-ic');if(!l)return;
 if(!liste){l.replaceChildren(el('p','',t(hatali?'Videolar şu an açılamıyor.':'Videolar yükleniyor.')));if(hatali){const b=el('button','dugme kucuk',t('Tekrar dene'));b.type='button';b.style.marginTop='14px';b.onclick=yukle;l.append(b)}return}
 if(!liste.length){l.replaceChildren(el('p','',t('Bu konserden henüz video yok. İlkini sen ekleyebilirsin.')));return}
 const u=el('ul','vd-liste');u.append(...liste.map(kart));l.replaceChildren(u)};
const yukle=async()=>{
 if(!konser(g))return;const no=++tur;if(hatali){hatali=false;listeCiz()}
 try{const l=await uyelik.video('liste',{konser:g});if(no!==tur)return;liste=l;alindi=Date.now()}catch{if(no!==tur)return;hatali=!liste}
 listeCiz()};
const ciz=()=>{
 dugmeler();const k=konser(g),b=$('vd-geri');
 $('vd-baslik').textContent=k?t(k[2]):t('Konser videoları');
 $('vd-alt').textContent=k?`${yil(k)}, ${t(k[4])}, ${t(k[3])}`:t('Hayranların konserlerde çektiği videolar. Çekildiği kalitede izle, indir, sen de ekle.');
 b.hash=k?'#videolar':'#biletler';b.textContent=t(k?'Tüm konserlere dön':'Biletlere dön');
 if(!k){
  kok.innerHTML=(g?`<p>${t('Bu konser listede yok.')}</p>`:'')+[...new Set(konserler.map(x=>x[0].slice(0,4)))].map(y=>`<h2>${y}</h2><ul class="vd-konserler">${konserler.filter(x=>x[0].startsWith(y)).map(x=>`<li><a href="#video-${x[0]}" style="--c:${neon[konserler.indexOf(x)%neon.length]}"><b>${t(x[2])}</b><span>${aralik(x)}, ${t(x[4])}</span><small>${say[x[0]]?adet(say[x[0]],'video'):t('İlk videoyu sen ekle')}</small></a></li>`).join('')}</ul>`).join('');return}
 kok.innerHTML=`<div class="vd-duzen"><div><h2>${t('Bu konserin videoları')}</h2><div class="vd-ic" style="margin-top:14px"></div><p class="not"><a href="#oneri">${t('Bir videoda sorun mu var? Öneri sayfasından bize yaz.')}</a></p></div><div class="vd-yan"></div></div>`;
 listeCiz();formCiz()};
const ac=yeni=>{
 // İzleme bağlantıları altı saat geçerli, eskimeden yenilenir
 if(yeni===g&&liste&&Date.now()-alindi<36e5)return;
 g=yeni;liste=null;hatali=false;mesaj='';tur++;ciz();if(g)yukle();else sayYukle()};
document.addEventListener('uyedegisti',()=>{if(is&&!uyelik.uye())is.dur();mesaj='';if(!acikMi()||!g){liste=null;return}liste=null;ciz();yukle()});
// Sayfadan çıkınca oynayan video durur
addEventListener('hashchange',()=>{for(const v of kok.querySelectorAll('video'))v.pause()});
sayYukle();
return{ac,ciz};
};
