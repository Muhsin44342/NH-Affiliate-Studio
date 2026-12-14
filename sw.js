const C='nh-affiliate-v24-matriks-semua-produk';
const C_OCR='nh-ocr-cdn-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>
  c.addAll(['.','index.html','manifest.webmanifest','filmcraft-fx.js','motion-fx.js','hidup-fx.js','rig-presenter.js','paket-sari.js','browser-render.js','nh-lokal.js','presenter-hidup.js','sederhana.js','multi-ai.js','icon.svg','icon-192.png','icon-512.png'])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>
  Promise.all(ks.filter(k=>k!==C&&k!==C_OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const url=e.request.url;
  if(url.includes('/api/'))return;
  if(/cdn\.jsdelivr\.net|unpkg\.com/.test(url)&&/tesseract/.test(url)){
    e.respondWith(caches.open(C_OCR).then(async c=>{
      const hit=await c.match(e.request);
      if(hit)return hit;
      const r=await fetch(e.request);
      if(r.ok)c.put(e.request,r.clone());
      return r;}));
    return;}
  e.respondWith(fetch(e.request).then(r=>{
    if(e.request.method==='GET'&&r.ok&&url.startsWith(self.location.origin)){
      const salin=r.clone();
      caches.open(C).then(c=>c.put(e.request,salin));}
    return r;}).catch(()=>caches.match(e.request)));});
