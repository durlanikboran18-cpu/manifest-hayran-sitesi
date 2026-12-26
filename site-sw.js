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
   const y=await fetch(r);
   if(y.status===200&&y.type==='basic'){const k=y.clone();e.waitUntil(caches.open(AD).then(c=>c.put(anahtar,k)).catch(()=>{}))}
   return y;
  }catch(h){const y=await(await caches.open(AD)).match(anahtar);if(y)return y;throw h}
 })())});
