const CACHE_NAME = 'solvrik-store-pwa-v1';
const ASSETS = ['/app.html', '/index.html', '/manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('store.json')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
