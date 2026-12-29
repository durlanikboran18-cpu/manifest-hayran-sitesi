// Yalnız mobil uygulamada çalışır (hazirla.mjs ekler). Sitenin tarayıcıdan istediği şeyleri telefonun kendi özelliklerine bağlar:
// paylaşma, titreşim, ekranı açık tutma ve parlaklık, hatırlatmalar, geri tuşu.
{
const C=window.Capacitor,yerli=C.isNativePlatform(),IOS=C.getPlatform()==='ios',VERI=window.UYGULAMA_VERI;
const P=Object.fromEntries(['App','Haptics','Share','Filesystem','LocalNotifications','SplashScreen','Preferences','KeepAwake','ScreenBrightness','SystemBars'].map(a=>[a,C.registerPlugin(a)]));
const sessiz=p=>Promise.resolve(p).catch(()=>{});
const oku=(k,y)=>{try{return JSON.parse(localStorage.getItem(k))??y}catch{return y}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const isik=/isik\.html$/.test(location.pathname);
const koy=(n,ad,deger)=>Object.defineProperty(n,ad,{value:deger,configurable:true,writable:true});

// Site kendini ana ekrandan açılmış sayar: açılış sahnesi yalnız ilk sefer oynar, "telefonuna ekle" kutuları görünmez
koy(navigator,'standalone',true);
document.documentElement.classList.add('mobil');
// Dosyalar zaten telefonda, internetsiz açılış betiğine gerek yok
try{delete Navigator.prototype.serviceWorker}catch{}

// ---- Yedek: telefon yer açmak için sayfa kaydını silerse kartlar, rekorlar ve seçimler geri gelir ----
if(yerli){
 const eksik=!localStorage.getItem('uygulama-1');try{localStorage.setItem('uygulama-1',1)}catch{}
 // Geri yükleme bitmeden ya da kayıt boşken yedeğin üstüne yazılmaz
 let hazir=!eksik;
 if(eksik)sessiz(P.Preferences.get({key:'yedek'}).then(({value})=>{if(!value){hazir=true;return}for(const[k,v]of Object.entries(JSON.parse(value)))localStorage.setItem(k,v);location.reload()}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&hazir&&localStorage.getItem('uygulama-1'))sessiz(P.Preferences.set({key:'yedek',value:JSON.stringify({...localStorage})}))});
}

// ---- Paylaşma ----
const temiz=u=>u&&String(u).startsWith(location.origin)?VERI.adres+String(u).slice(location.origin.length+1).replace(/^index\.html/,''):u;
const b64=b=>new Promise((o,r)=>{const f=new FileReader();f.onload=()=>o(f.result.split(',')[1]);f.onerror=()=>r(f.error);f.readAsDataURL(b)});
const dosyaYaz=async(ad,b)=>(await P.Filesystem.writeFile({path:ad,data:await b64(b),directory:'CACHE'})).uri;
if(yerli){
 koy(navigator,'canShare',()=>true);
 koy(navigator,'share',async({files,title,text,url}={})=>{
  const uri=[];for(const f of files||[])uri.push(await dosyaYaz(f.name,f));
  try{await P.Share.share({title,text,...uri.length?{files:uri}:{url:temiz(url)}})}
  catch(e){throw/cancel/i.test(e?.message)?new DOMException(e.message,'AbortError'):e}});
 // Takvim dosyası iPhone'da indirilemez; paylaşma penceresinden Takvim'e eklenir
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[download]');if(!a||!a.getAttribute('href')?.startsWith('takvim/'))return;
  e.preventDefault();sessiz(fetch(a.href).then(r=>r.blob()).then(b=>dosyaYaz(a.download,b)).then(u=>P.Share.share({files:[u]})))});
}

// ---- Titreşim ----
if(yerli){
 koy(navigator,'vibrate',s=>{sessiz(P.Haptics.impact({style:(Array.isArray(s)?s[0]:s)>30?'HEAVY':'MEDIUM'}));return true});
 document.addEventListener('click',e=>{if(e.target.closest?.('#altmenu a,#altmenu button,.uy-satir,.uy-sehir button,#renkler button'))sessiz(P.Haptics.impact({style:'LIGHT'}))});
}

// ---- Işık çubuğu: ekran kapanmaz, parlaklık sona çıkar, ışık sönünce eski haline döner ----
if(yerli){
 let eski=null,acik=false;
 const birak=()=>{if(!acik)return;acik=false;sessiz(P.KeepAwake.allowSleep());sessiz(P.SystemBars.show());if(eski!==null)sessiz(P.ScreenBrightness.setBrightness({brightness:IOS?eski:-1}))};
 const kilit={request:async()=>{
  if(!acik){acik=true;
   await sessiz(P.KeepAwake.keepAwake());sessiz(P.SystemBars.hide());
   if(isik){const p=await sessiz(P.ScreenBrightness.getBrightness());if(acik&&p){eski=p.brightness;sessiz(P.ScreenBrightness.setBrightness({brightness:1}))}}}
  return{release:async()=>birak()}}};
 koy(navigator,'wakeLock',kilit);
 // Arkaya atılınca telefonun parlaklığı geri verilir, dönünce isik.js yeniden ister
 document.addEventListener('visibilitychange',()=>{if(document.hidden)birak()});
 addEventListener('pagehide',birak);
 // Android'de sayfanın tam ekran isteği hemen kapanır ve ışığı söndürür; uygulama zaten tam ekran
 koy(Element.prototype,'requestFullscreen',undefined);
}

// ---- iPhone'da YouTube: uygulamadan gelen isteği açmadığı için sitenin ara sayfası kullanılır ----
if(IOS){
 const s=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'src');
 Object.defineProperty(HTMLIFrameElement.prototype,'src',{...s,set(u){
  const m=/^https:\/\/www\.youtube-nocookie\.com\/embed\/([\w-]{11})\?(.*)$/.exec(u);
  s.set.call(this,m?`${VERI.adres}video.html?v=${m[1]}&${m[2]}`:u)}});
}

// ---- Geri tuşu ----
if(yerli)P.App.addListener('backButton',({canGoBack})=>{
 const d=[...document.querySelectorAll('dialog[open]')].at(-1);
 if(d){if(d.dispatchEvent(new Event('cancel',{cancelable:true}))&&d.open)d.close();return}
 if(canGoBack&&history.length>1)history.back();else sessiz(P.App.minimizeApp())});

addEventListener('load',()=>setTimeout(()=>sessiz(P.SplashScreen.hide()),80));

// ---- Haber ver sayfası (bildirim.js): yeni haberlere telefon kendi bakar (HaberIsi.java, Haber.swift) ----
if(yerli&&!isik){
 let kayit=oku('haber',null),izinli=true;
 const cev=s=>window.DIL?.[s]?.[['en','de','fr'].indexOf(document.documentElement.lang)]??s;
 const koyHaber=async turler=>{await P.Preferences.set({key:'haber',value:JSON.stringify({turler,dil:document.documentElement.lang,kanal:cev('Haberler'),...VERI.haber})});kayit={turler};yaz('haber',kayit)};
 const izinBak=()=>P.LocalNotifications.checkPermissions().then(i=>{izinli=i.display!=='denied';return i.display});
 sessiz(izinBak());
 window.UYGULAMA_HABER={
  not:IOS?'Telefonun yeni haberlere arada bir bakar. Haber bazen birkaç saat gecikebilir.':'Telefonun yeni haberlere yaklaşık 15 dakikada bir bakar. Pil tasarrufu açıksa haber gecikebilir.',
  destek:()=>'',engelli:()=>!izinli,turler:()=>kayit?.turler,
  ac:async turler=>{
   let i=await izinBak();if(i.startsWith('prompt'))i=(await P.LocalNotifications.requestPermissions()).display;
   if(i!=='granted')return i==='denied'?'engel':'vazgecti';
   // Açmadan önceki haberler gelmesin
   const l=await window.DEPO.uye('bildirim_son',{});
   await P.Preferences.set({key:'haber-son',value:String(l[0]?.id??0)});await koyHaber(turler)},
  degis:koyHaber,
  kapat:async()=>{await P.Preferences.remove({key:'haber'});kayit=null;localStorage.removeItem('haber')}};
 // Sayfa kaydı silinip yedekten dönmüş ya da dil değişmiş olabilir
 addEventListener('load',()=>{const esitle=()=>kayit&&sessiz(koyHaber(kayit.turler));esitle();new MutationObserver(esitle).observe(document.documentElement,{attributeFilter:['lang']})});
}
// Android'de bildirime dokununca ilgili sayfa açılır; sayfa yenilenince yeniden gidilmez
if(yerli){
 const git=u=>{const m=/^app\.neonhayran\.mobil:\/\/haber\?n=\d+#(sarkilar|biletler)$/.exec(u||'');if(!m||oku('haber-acilan','')===u)return;yaz('haber-acilan',u);if(isik)location.href='index.html#'+m[1];else location.hash=m[1]};
 P.App.addListener('appUrlOpen',({url})=>git(url));
 addEventListener('load',()=>sessiz(P.App.getLaunchUrl().then(r=>git(r?.url))));
}

// ---- Hatırlatmalar ve gizlenen kişiler: yalnız ana sayfada ----
if(!isik)addEventListener('DOMContentLoaded',()=>{
 const $=i=>document.getElementById(i),DILLER=['en','de','fr'];
 const dil=()=>document.documentElement.lang,t=(s,...a)=>(window.DIL?.[s]?.[DILLER.indexOf(dil())]??s).replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const pencere=$('uy'),durum=s=>$('uy-durum').textContent=s?t(s):'';
 let ayar={sehir:[],hafta:false,kart:false,...oku('hatirlatma',{})};
 const yarin=new Date();yarin.setHours(0,0,0,0);
 const an=(gun,ek,saat)=>{const[y,a,g]=gun.split('-');return new Date(y,a-1,+g+ek,saat)};
 const siradaki=VERI.konser.filter(k=>an(k.gun,0,0)>=yarin);

 const kur=async()=>{
  if(!yerli)return;
  const eski=(await P.LocalNotifications.getPending()).notifications;
  if(eski.length)await P.LocalNotifications.cancel({notifications:eski.map(({id})=>({id}))});
  const l=[],simdi=Date.now(),ekle=(id,title,body,schedule,hash)=>l.push({id,title,body,schedule,extra:{hash},channelId:'hatirlatma',isExactNotification:false,smallIcon:'ic_bildirim',iconColor:'#ff4f9e'});
  siradaki.forEach(k=>{
   if(!ayar.sehir.includes(k.sehir))return;
   // Numara tarihten gelir, konser listesi değişse de aynı kalır
   const no=+k.gun.replace(/-/g,''),yer=`${k.salon}${k.saat?'. '+t(k.saat):''}`,once=an(k.gun,-1,19),sabah=an(k.gun,0,10);
   if(+once>simdi)ekle(no*10,t('Yarın {0} konseri var',t(k.sehir)),yer,{at:once},'biletler');
   if(+sabah>simdi)ekle(no*10+1,t('Bugün {0} konseri var',t(k.sehir)),yer,{at:sabah},'biletler')});
  if(ayar.hafta)ekle(1,t('Yeni haftanın oylaması başladı'),t('Bu haftanın şarkısını seç.'),{on:{weekday:2,hour:12,minute:0}},'haftanin');
  if(ayar.kart)ekle(2,t('Bugünün kartı seni bekliyor'),t('Kartını aç, koleksiyonunu büyüt.'),{on:{hour:18,minute:30}},'koleksiyon');
  // İzin yalnız kullanıcı bir hatırlatma seçince sorulur, uygulama açılırken değil
  if(!l.length||(await P.LocalNotifications.checkPermissions()).display!=='granted')return;
  if(!IOS)await sessiz(P.LocalNotifications.createChannel({id:'hatirlatma',name:t('Hatırlatmalar'),importance:4}));
  await P.LocalNotifications.schedule({notifications:l});
 };
 const izin=async()=>{if(!yerli)return true;let i=await P.LocalNotifications.checkPermissions();if(i.display.startsWith('prompt'))i=await P.LocalNotifications.requestPermissions();return i.display==='granted'};
 const ciz=()=>{
  $('uy-sehir').replaceChildren(...siradaki.map(k=>{
   const b=document.createElement('button'),g=document.createElement('small');b.type='button';b.textContent=t(k.sehir);
   g.textContent=an(k.gun,0,0).toLocaleDateString(dil(),{day:'numeric',month:'short'});b.append(g);
   b.setAttribute('aria-pressed',ayar.sehir.includes(k.sehir));
   b.onclick=()=>degis(a=>{a.sehir=a.sehir.includes(k.sehir)?a.sehir.filter(s=>s!==k.sehir):[...a.sehir,k.sehir]});return b}));
  pencere.querySelectorAll('[data-uy]').forEach(e=>e.checked=ayar[e.dataset.uy]);
  $('uy-gizli').hidden=!gizli.length};
 const degis=async f=>{
  const yeni=structuredClone(ayar);f(yeni);
  const acti=yeni.sehir.length>ayar.sehir.length||yeni.hafta&&!ayar.hafta||yeni.kart&&!ayar.kart;
  try{
   if(acti&&!await izin()){ciz();durum('Bildirim izni kapalı. Telefonun ayarlarından açabilirsin.');return}
   ayar=yeni;yaz('hatirlatma',ayar);await kur();ciz();durum(acti?'Tamam, haber vereceğiz.':'Kaydedildi.');
  }catch{ciz();durum('Hatırlatma kurulamadı. Tekrar dene.')}};
 pencere.querySelectorAll('[data-uy]').forEach(e=>e.onchange=()=>degis(a=>{a[e.dataset.uy]=e.checked}));
 document.addEventListener('click',e=>{if(e.target.closest('[data-uy-ac]')){$('menu').open&&$('menu').close();durum('');ciz();pencere.showModal()}});
 $('uy-kapat').onclick=()=>pencere.close();
 pencere.onclick=e=>{if(e.target===pencere)pencere.close()};
 if(yerli)P.LocalNotifications.addListener('localNotificationActionPerformed',({notification:n})=>{const h=n.extra?.hash;if(h)location.hash=h});

 // ---- Başkasının yazısını bildir ya da yazanı gizle. Mağazalar, kullanıcı yazısı olan uygulamada ikisini de ister. ----
 let gizli=oku('gizlenen',[]);
 const adsiz=()=>[t('İsimsiz'),t('Anonim')];
 const dugme=(ad,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t(ad);b.onclick=f;return b};
 const isle=(kap,secici,bul)=>{
  const l=$(kap);if(!l)return;
  const bak=()=>l.querySelectorAll(secici).forEach(el=>{
   const v=bul(el);if(!v)return;
   // Adsız yazıda kişi bilinmez, yalnız o yazı gizlenir
   const anahtar=adsiz().includes(v.ad)?'yazı:'+v.metin.slice(0,80):v.ad;
   el.hidden=gizli.includes(anahtar);
   if(el.querySelector('.uy-islem'))return;
   const s=document.createElement('div');s.className='uy-islem';
   s.append(dugme('Bildir',()=>{
     location.hash='oneri';const m=$('o-metin');$('o-tur').value='İçerik kaldırma isteği';
     m.value=`${t('Bildirdiğim yazı')} (${v.ad}): “${v.metin.slice(0,200)}”\n${t('Nedeni')}: `;setTimeout(()=>{m.focus();m.setSelectionRange(m.value.length,m.value.length)},300)}),
    dugme('Gizle',()=>{gizli.push(anahtar);yaz('gizlenen',gizli);bak()}));
   el.append(s)});
  // subtree kapalı: düğme eklemek yeniden tetiklemesin
  new MutationObserver(bak).observe(l,{childList:true});bak();return bak};
 const bakan=[
  isle('mesajlar','li',li=>li.querySelector(':scope>button,.bekler')?null:{ad:li.querySelector('b').textContent,metin:li.querySelector('p').textContent}),
  isle('bloglist','article',a=>[...a.querySelectorAll('.islem button')].some(b=>b.textContent===t('Sil'))||a.querySelector('.bekler')?null:{ad:a.querySelector('.kunye').textContent.split(' · ')[1],metin:a.querySelector('h3').textContent})];
 $('uy-goster').onclick=()=>{gizli=[];yaz('gizlenen',gizli);bakan.forEach(f=>f?.());ciz()};

 // Dil değişince pencere ve kurulmuş bildirimler yeni dilde yazılır
 let once=dil();new MutationObserver(()=>{if(dil()===once)return;once=dil();ciz();kur().catch(e=>console.warn('hatirlatma',e.message))}).observe(document.documentElement,{attributeFilter:['lang']});
 ciz();kur().catch(e=>console.warn('hatirlatma',e.message));
});
}
