'use strict';

const CACHE_PREFIX = 'promptador-html-';
const CACHE_VERSION = '__BUILD_HASH__';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/marca-favicon-cor-16.png',
  './icons/marca-favicon-cor-32.png',
  './icons/marca-favicon-cor-32.svg',
  './icons/marca-icone-cor-192.png',
  './icons/marca-icone-cor-512.png',
  './icons/marca-icone-mascara-192.png',
  './icons/marca-icone-mascara-512.png',
  './icons/marca-icone-mono-192.png',
  './icons/marca-icone-mono-512.png',
];

function preCacheAppShell() {
  return caches.open(CACHE_NAME).then((cache) =>
    Promise.all(
      APP_SHELL.map((url) =>
        cache.add(url).catch(() => {
          // Falha individual de pré-cache não impede o service worker de instalar.
        }),
      ),
    ),
  );
}

function removeOldCaches() {
  return caches
    .keys()
    .then((names) =>
      Promise.all(
        names
          .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      ),
    );
}

function fetchFromCacheFirst(request) {
  return caches
    .match(request)
    .then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(request).catch((error) => {
        if (request.mode === 'navigate') {
          return caches.match('./index.html').then((fallback) => {
            if (fallback) {
              return fallback;
            }

            throw error;
          });
        }

        throw error;
      });
    })
    .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    preCacheAppShell()
      .catch(() => {
        // Cache indisponível: o app continua funcionando e tenta de novo na próxima ativação.
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    removeOldCaches()
      .catch(() => {
        // Falha ao limpar caches antigos não impede a ativação do novo service worker.
      })
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(fetchFromCacheFirst(request));
});
