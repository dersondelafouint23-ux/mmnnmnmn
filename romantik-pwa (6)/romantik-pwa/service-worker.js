const CACHE_NAME = 'romantik-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/logo.png',
  '/icon-192.png',
  '/icon-512.png'
];

// Installation du Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// Activation du Service Worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Stratégie de cache: Network First pour l'URL principale
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  // Pour l'URL romantik.puter.site, toujours aller sur le réseau
  if (url.hostname === 'romantik.puter.site') {
    event.respondWith(
      fetch(event.request)
        .catch(() => caches.match('/index.html'))
    );
    return;
  }
  
  // Pour les autres ressources, utiliser le cache en priorité
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
