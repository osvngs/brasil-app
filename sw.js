const cacheName='mi-viaje-brasil-v15';
const files=['./','./index.html','./style.css','./app.js','./frases.js','./respuestas.js','./guia.js','./playas.js','./pronunciar.js','./translator.js','./manifest.json','./icon180.png','./icon192.png','./icon512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('mi-viaje-brasil-')&&n!==cacheName).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(event.request.mode==='navigate'?'./index.html':event.request))||fetch(event.request)))});
