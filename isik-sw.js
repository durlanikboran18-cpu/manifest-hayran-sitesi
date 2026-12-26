// Işık çubuğunu internetsiz açar. Yalnız isik.html'i yönetir, sitenin kalanına karışmaz.
// Aşağıdaki dosyalardan biri değişince SURUM artırılmalı; yoksa telefonlarda eski hali kalır.
const SURUM='isik-2';
const DOSYA=['isik.html','isik.css','isik.js','isik-dil.js','isik.webmanifest','simge/isik-192.png','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2','fonts/unbounded-latin.woff2','fonts/unbounded-latin-ext.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYA.map(d=>new Request(d,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('isik-')&&k!==SURUM).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(SURUM).then(c=>c.match(e.request,{ignoreSearch:true})).then(y=>y||fetch(e.request)))});
