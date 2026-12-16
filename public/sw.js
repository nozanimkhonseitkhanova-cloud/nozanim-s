// SpeakLevel service worker: makes the installed app open instantly.
// - App code, fonts, icons: served from the phone's cache (their file names change on every update).
// - Pages: shown from the cache straight away, refreshed in the background for next time.
// - API calls (students, recordings, marking) are never cached.
const STATIC_CACHE = 'speaklevel-static-v1';
const PAGE_CACHE = 'speaklevel-pages-v1';
const MAX_STATIC_ENTRIES = 300;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGE_CACHE).then((cache) => cache.addAll(['/', '/dashboard']).catch(() => undefined)),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [STATIC_CACHE, PAGE_CACHE];
    for (const key of await caches.keys()) {
      if (!keep.includes(key)) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function trimCache(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_STATIC_ENTRIES; i++) await cache.delete(keys[i]);
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    cache.put(request, response.clone()).then(() => trimCache(cache));
  }
  return response;
}

async function pageStaleWhileRevalidate(event) {
  const cache = await caches.open(PAGE_CACHE);
  const url = new URL(event.request.url);
  const key = url.origin + url.pathname; // ignore query strings for the page shell
  const cached = await cache.match(key);
  const network = fetch(event.request)
    .then((response) => {
      if (response.ok && response.type === 'basic' && !response.redirected) {
        cache.put(key, response.clone());
      }
      return response;
    });
  if (cached) {
    event.waitUntil(network.catch(() => undefined));
    return cached;
  }
  return network;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/recordings/')) return;
  // Next.js in-app navigation data: always fresh.
  if (request.headers.get('RSC') || url.searchParams.has('_rsc')) return;

  if (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/splash/')
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(pageStaleWhileRevalidate(event));
  }
});
