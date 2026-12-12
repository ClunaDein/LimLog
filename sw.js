/* ============================================================================
 * LimLog V1.5 Service Worker
 * Offline-Nutzung + kontrollierte Update-Übernahme für /LimLog/
 * ============================================================================ */
const CACHE_VERSION = 'limlog-pwa-v1.5.0';
const STATIC_CACHE_NAME = `limlog-static-${CACHE_VERSION}`;

const APP_SHELL_ASSETS = [
  '/LimLog/',
  '/LimLog/index.html',
  '/LimLog/manifest.webmanifest',
  '/LimLog/sw.js',
  '/LimLog/icons/icon-192.png',
  '/LimLog/icons/icon-512.png',
  '/LimLog/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL_ASSETS);
    })
  );
  // Wartet absichtlich auf Nutzerfreigabe über SKIP_WAITING, damit laufende Eingaben nicht unterbrochen werden.
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key.startsWith('limlog-static-') && key !== STATIC_CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  // Navigationsanfragen (Seitenaufrufe) offline auf /LimLog/index.html zurückführen
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          const copy = networkResponse.clone();
          caches.open(STATIC_CACHE_NAME).then((cache) => cache.put('/LimLog/index.html', copy));
          return networkResponse;
        })
        .catch(async () => {
          const cachedIndex = await caches.match('/LimLog/index.html');
          return cachedIndex || caches.match('/LimLog/');
        })
    );
    return;
  }

  // Statische Programmdateien & Icons: Cache-First für zuverlässige Offline-Nutzung
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && requestUrl.pathname.startsWith('/LimLog/')) {
          const copy = networkResponse.clone();
          caches.open(STATIC_CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkResponse;
      });
    })
  );
});