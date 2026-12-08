const CACHE = 'pmtl-static-v2';
const BASE = new URL('./', self.registration.scope);
const FILES = [
  'index.html', 'styles.css', 'data.js', 'bank.js', 'app.js',
  'question-bank-manifest.json', 'manifest.webmanifest',
  'favicon.svg', 'icon-192.svg', 'icon-512.svg'
];
const CORE = FILES.map(file => new URL(file, BASE).href);
const HOME = new URL('index.html', BASE).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('pmtl-static-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(BASE.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && CORE.includes(url.href)) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return cached || (request.mode === 'navigate' ? await cache.match(HOME) : Response.error());
    }
  })());
});
