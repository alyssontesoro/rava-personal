/* Offline copy of the trip map. Serves the saved copy first, then refreshes it in the background when there is a connection. */
const CACHE='bkk-trip-v11';
const FILES=['./','index.html','art.js','map.js','photos.js','photos/watarun.jpg','photos/watpho.jpg','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:same});
    const fresh=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(fresh);return hit}
    return (await fresh)||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}});
  }));
});
