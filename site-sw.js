// Siteyi internetsiz de açar. İnternet varken her zaman yeni dosya gelir, kayıtlı kopya yalnız bağlantı yokken kullanılır.
// Bu yüzden siteye yeni dosya eklenince burada bir şey değiştirmek gerekmez. Işık çubuğu kendi isik-sw.js dosyasını kullanır.
const AD='site-1',KOK=new URL('./',location).href;
const haric=u=>/\.(mp4|webm)$|\/(yonetim|demo-bilet|isik)[^/]*$/.test(u.pathname);
// Kurulurken sayfanın çağırdığı betik, stil ve yazı tipleri alınır
addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(AD),y=await fetch(KOK);if(!y.ok)throw Error(y.status);
 const h=await y.clone().text();await c.put(KOK,y);
 const l=new Set([...h.matchAll(/(?:<script src|<link [^>]*href)="([^":]+)"/g)].map(m=>m[1]));
 for(const m of h.matchAll(/url\((fonts\/[^)]+)\)/g))l.add(m[1]);
 await Promise.allSettled([...l].map(d=>c.add(d)));
 await skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('site-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.href.startsWith(KOK)||r.headers.has('range')||haric(u))return;
 const sayfa=r.mode==='navigate',anahtar=sayfa&&/\/(index\.html)?$/.test(u.pathname)?KOK:u.origin+u.pathname;
 e.respondWith((async()=>{
  try{
   // GitHub dosyaları 10 dakika saklatır; sormadan kullanılırsa güncellemeden hemen sonra eski ve yeni dosyalar karışıp sayfayı bozar
   const y=await fetch(r,/\.(js|css|html)$|\/$/.test(u.pathname)?{cache:'no-cache'}:undefined);
   if(y.status===200&&y.type==='basic'){const k=y.clone();e.waitUntil(caches.open(AD).then(c=>c.put(anahtar,k)).catch(()=>{}))}
   return y;
  }catch(h){const y=await(await caches.open(AD)).match(anahtar);if(y)return y;throw h}
 })())});

// ---- Bildirimler (bildirim.js): metin yönetim sayfasında yazılır, burada gösterilir ----
addEventListener('push',e=>{
 let v={};try{v=e.data.json()}catch{}
 e.waitUntil(registration.showNotification(v.b||'manifest',{body:v.m||'',lang:v.d||'tr',tag:v.t,icon:'simge/neon-192.png',badge:'simge/bildirim-96.png',data:/^#[a-z]+$/.test(v.u)?v.u:'#haberler'}))});
addEventListener('notificationclick',e=>{
 e.notification.close();const u=KOK+(e.notification.data||'');
 e.waitUntil((async()=>{
  // Açık sekme varsa o öne gelir, yoksa yenisi açılır
  const l=await clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(c=>/^(index\.html)?([?#]|$)/.test(c.url.slice(KOK.length))&&c.url.startsWith(KOK));
  if(c)try{await c.focus();await c.navigate(u);return}catch{}
  await clients.openWindow(u)})())});
