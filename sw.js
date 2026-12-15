// Cache-first so the app works offline. Bump VERSION when you change any file.
const VERSION='kyc-v6';
const FILES=['./','index.html','members.json','data.json','manifest.json','icon-180.png','icon-512.png','photos0.json','photos1.json','photos2.json','photos3.json','photos4.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))  /* skip the browser's HTTP cache so an update never stores old files */).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kyc-v')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  // Sync asks for fresh files with cache:'no-store'; let those go to the network.
  if(e.request.cache==='no-store') return e.respondWith(fetch(e.request));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const c=res.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}
    return res}).catch(()=>caches.match('index.html'))));
});
