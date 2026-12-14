const C='nh-affiliate-v4-mandiri';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>
  c.addAll(['.','index.html','manifest.webmanifest','browser-render.js','nh-lokal.js','icon-192.png','icon-512.png']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>
  Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.url.includes('/api/'))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
