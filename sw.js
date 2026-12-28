'use strict';
// Cambiar versión al modificar los recursos de la interfaz.
const prefix = 'brasil-app:' + self.registration.scope + ':';
const version = prefix + 'v9';
const assets = ['index.html','style.css','app.js','frases.js','respuestas.js',
  'pronunciar.js','translator.js','guia.js','playas.js','manifest.json',
  'icono-brasil.png','preview.js','preview.css','idioma.js','guide-ui.js','costa.svg',
  'mapa.js','vendor/leaflet.js','vendor/leaflet.css'];
const urls = assets.map(file => new URL(file, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(urls.map(url => new Request(url, {cache:'reload'})))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== version) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Los datos de playas, cotizaciones y traducciones siguen sus propios flujos.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  const key = url.href === self.registration.scope ? urls[0] : url.href;
  if (!urls.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const saved = await cache.match(key);
    if (saved) return saved;
    const response = await fetch(event.request);
    if (response.ok) await cache.put(key, response.clone());
    return response;
  })());
});

self.addEventListener('message', event => {
  if (event.data !== 'check-offline') return;
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    const keys = new Set((await cache.keys()).map(request => request.url));
    event.ports[0].postMessage(urls.every(url => keys.has(url)));
  })());
});
