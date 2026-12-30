// Keeps a copy of the app on the device. Online, it always tries for the newest files first.
const C='board-v1',F=['./','index.html','app.js','voice.js','manifest.json','baloo-500.woff2','baloo-700.woff2','baloo-800.woff2','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('board-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r).then(async s=>{if(s.ok)(await caches.open(C)).put(r,s.clone());return s}),old=()=>caches.match(r,{ignoreSearch:true});
 const slow=new Promise(ok=>setTimeout(async()=>{const m=await old();if(m)ok(m)},3000));
 e.respondWith(Promise.race([net.catch(async()=>await old()||Response.error()),slow]))});
