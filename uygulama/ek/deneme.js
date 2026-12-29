// Yalnız `node hazirla.mjs --deneme` ile eklenir: sahneleri gezer, "KARE ad" yazınca derleme makinesi ekran görüntüsü alır,
// "DENETIM" satırlarında telefon özelliklerinin gerçekten çalışıp çalışmadığını yazar. Sunucuya hiçbir şey yazmaz.
(async()=>{
const C=window.Capacitor,P=a=>C.registerPlugin(a),bekle=ms=>new Promise(o=>setTimeout(o,ms)),yaz=(...a)=>console.log('DENETIM '+a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));
// Sahnede çalışan animasyon sayısı ve saniyedeki kare de yazılır
const hareket=async ad=>{const calisan=document.getAnimations().filter(a=>a.playState==='running').length;let n=0,b=performance.now();await Promise.race([bekle(4000),new Promise(o=>{const f=()=>{n++;performance.now()-b<2000?requestAnimationFrame(f):o()};requestAnimationFrame(f)})]);
 yaz('hareket',ad,{calisan,kare:Math.round(n*1000/(performance.now()-b)),azalt:matchMedia('(prefers-reduced-motion:reduce)').matches,hafif:document.documentElement.classList.contains('hafif'),kapali:document.documentElement.classList.contains('ef-kapali')})};
const kare=async ad=>{console.log('KARE '+ad+' .');await bekle(4000);await hareket(ad)};
const adim=+localStorage.getItem('deneme')||0,gec=(n,u)=>{localStorage.setItem('deneme',n);if(u)location.href=u;else location.reload()};
addEventListener('error',e=>yaz('HATA',e.message));addEventListener('unhandledrejection',e=>yaz('REDDEDILDI',String(e.reason?.message||e.reason)));
document.addEventListener('securitypolicyviolation',e=>yaz('CSP',e.blockedURI,e.violatedDirective));
const kay=async(s,b='center')=>{document.querySelector(s)?.scrollIntoView({block:b,behavior:'instant'});await bekle(1500)};
if(adim===0){
 await bekle(3000);await kare('00-acilis');
 // Yedekten dönüş: sayfa kaydı silinmiş gibi yapılır
 await P('Preferences').set({key:'yedek',value:JSON.stringify({'yedek-deneme':'1',acilis:'1','uygulama-1':'1',deneme:'1',dil:'tr',hatirlatma:JSON.stringify({sehir:['Köln','Berlin'],hafta:true,kart:true})})});
 localStorage.clear();location.reload();return}
if(adim===1){
 await bekle(3500);
 const o=document.createElement('div');o.style.cssText='position:fixed;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';document.body.append(o);const g=getComputedStyle(o);
 yaz('yedek',localStorage.getItem('yedek-deneme')==='1');
 yaz('ortam',{adres:location.href,guvenli:isSecureContext,ozet:!!crypto.subtle,sw:'serviceWorker'in navigator,ust:g.paddingTop,alt:g.paddingBottom,en:innerWidth,boy:innerHeight,tarayici:navigator.userAgent});
 try{yaz('veritabani',Array.isArray(await window.DEPO.cagir('oku',{p_tur:'duvar'})))}catch(e){yaz('veritabani HATA',e.message)}
 try{let b=[];for(let i=0;i<15&&!b.length;i++){b=(await P('LocalNotifications').getPending()).notifications;await bekle(1000)}yaz('bildirim',b.length,b.map(x=>x.title+' | '+x.body))}catch(e){yaz('bildirim HATA',e.message)}
 try{await P('Filesystem').writeFile({path:'d.txt',data:btoa('1'),directory:'CACHE'});yaz('dosya',true)}catch(e){yaz('dosya HATA',e.message)}
 await kare('01-ana');
 location.hash='sarkilar';await bekle(2500);await kare('02-sarkilar');
 location.hash='biletler';await bekle(2500);await kare('03-biletler');
 location.hash='sueda';await bekle(2500);await kare('04-uye');
 location.hash='oyunlar';await bekle(2500);await kare('05-oyunlar');
 location.hash='koleksiyon';await bekle(2500);await kare('06-koleksiyon');
 location.hash='hayranlar';await bekle(1500);await kay('#duvarform');await kare('07-duvar');
 location.hash='biletler';await bekle(1200);document.querySelector('[data-uy-ac]').click();await kare('08-hatirlatma');document.getElementById('uy-kapat').click();
 document.getElementById('menuac').click();await bekle(800);await kare('09-menu');document.getElementById('menukapat').click();
 const a=document.querySelector('a[href^="#album-"]');location.hash=a?a.hash:'sarkilar';await bekle(2500);
 const v=document.querySelector('main:not([hidden]) button[data-v]');if(v){v.scrollIntoView({block:'center'});v.click();await bekle(6000);yaz('video',document.querySelector('main:not([hidden]) iframe')?.src||'yok')}else yaz('video','dugme yok');
 await kare('10-video');
 location.hash='bildirim';await bekle(1500);yaz('haber sayfasi',!document.getElementById('bildirim').hidden,document.querySelectorAll('#bl-alan [data-tur]').length);await kare('10b-haber');
 // Uygulamadan çıkınca telefonun yeni haberi bulup göstermesi android-dene.sh içinde denetlenir; veritabanı yerine depodaki örnek liste okunur
 await P('Preferences').set({key:'haber-son',value:'1'});
 await P('Preferences').set({key:'haber',value:JSON.stringify({turler:['konser'],dil:'tr',kanal:'Haberler',anahtar:'x',adres:`https://raw.githubusercontent.com/durlanikboran18-cpu/manifest-hayran-sitesi/${window.UYGULAMA_VERI.dal}/uygulama/araclar/deneme-haber.json`})});
 gec(2,'isik.html#sueda');return}
if(adim===3)yaz('haber acildi',location.pathname+location.hash);
if(adim===2){
 await bekle(1500);await kare('11-isik-ayar');
 const B=P('ScreenBrightness'),K=P('KeepAwake'),o=async()=>{try{return(await B.getBrightness()).brightness}catch(e){return'HATA '+e.message}};
 const once=await o();document.getElementById('yak').click();await bekle(1500);
 yaz('isik',{once,yanarken:await o(),uyanik:(await K.isKeptAwake()).isKeptAwake,sahne:!document.getElementById('sahne').hidden});
 await kare('12-isik');document.getElementById('kapat').click();await bekle(1000);
 yaz('isik sonrasi',{parlaklik:await o(),uyanik:(await K.isKeptAwake()).isKeptAwake});
 localStorage.setItem('deneme',3);yaz('BITTI')}
})();
