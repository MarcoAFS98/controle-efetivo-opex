const CACHE='efetivo-opex-pwa-2.6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('efetivo-opex-pwa-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Rede primeiro (3 s); sem sinal, usa a cópia salva
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(async c=>{try{const n=await fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(3000)});if(!n.ok)throw 0;await c.put(r,n.clone());return n}catch(x){return await c.match(r,{ignoreSearch:true})||Response.error()}}))});
