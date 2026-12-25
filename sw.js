// siempre busca la versión nueva; sin internet usa la guardada
const C='tarjetas-v15',BASE=['./','index.html','textos.js','textos-dorso.js','mis-posiciones.js','extras.js','ejemplos.js','plantilla2.js','logo.png','manifest.webmanifest','icono-192.png','plantillas/frente-01.png','plantillas/dorso-01.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(BASE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
