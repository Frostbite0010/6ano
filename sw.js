const VERSION = 'ano6-v32';

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './shared/polish.css',
  './shared/profile.js',
  './shared/mascots.js',
  './shared/tests.js',
  './shared/games.js',
  './shared/cards.js',
  './shared/illus-ciencias.js',
  './shared/illus-espanhol.js',
  './shared/illus-ingles.js',
  './shared/illus-portugues.js',
  './shared/illus-matematica.js',
  './shared/fonts/outfit-latin.woff2',
  './shared/fonts/outfit-latin-ext.woff2',
  './shared/fonts/baloo2-latin.woff2',
  './shared/fonts/baloo2-latin-ext.woff2',
  './shared/fonts/lexend-latin.woff2',
  './shared/fonts/lexend-latin-ext.woff2',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './matematica/',
  './matematica/index.html',
  './ciencias/',
  './ciencias/index.html',
  './hgp/',
  './hgp/index.html',
  './portugues/',
  './portugues/index.html',
  './ingles/',
  './ingles/index.html',
  './espanhol/',
  './espanhol/index.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(PRECACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNetworkFirst =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('/shared/profile.js') ||
    url.pathname.endsWith('/shared/polish.css') ||
    url.pathname.endsWith('/shared/mascots.js');

  if (isNetworkFirst) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
    })
  );
});
