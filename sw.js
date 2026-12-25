const CACHE='escala360-pwa-6.51';
const FILES=['./','./index.html','./apresentacao.html','./novidades.html','./privacidade.html','./termos.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./vendor/apexcharts.min.js','./vendor/sweetalert2.all.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('efetivo-opex-pwa-')||n.startsWith('escala360-pwa-'))&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
// Rede primeiro (5 s); sem sinal, usa a cópia salva (nunca intercepta version.json)
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||u.pathname.endsWith('/version.json'))return;
e.respondWith(caches.open(CACHE).then(async c=>{try{const n=await fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(5000)});if(!n.ok)throw 0;await c.put(r,n.clone());return n}catch(x){return await c.match(r,{ignoreSearch:true})||Response.error()}}))});
