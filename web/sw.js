const CACHE_NAME = 'bbpp-site-v60';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './guide.html',
  './public/assets/styles/styles.css?v=11',
  './public/assets/scripts/app.js?v=12',
  './public/assets/scripts/pads.js?v=7',
  './public/assets/scripts/store.js?v=10',
  './public/assets/scripts/radio.js?v=2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // `cache.add` reads through the HTTP cache, which can bake a stale copy
      // into the shell; `cache: 'reload'` forces it to come from the network.
      // Also cache per-URL rather than addAll(), so one bad path can't reject
      // the whole install the way it used to.
      .then((cache) => Promise.all(
        APP_SHELL.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('bbpp-site-v') && key !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for same-origin GETs. The old cache-first handler meant a
// visitor kept whatever they first downloaded until CACHE_NAME changed, so
// shipped updates never reached anyone. Cache is now the offline fallback.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range') || req.destination === 'video') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(req, req.mode === 'navigate' ? { cache: 'no-cache' } : undefined)
      .then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const shell = await cache.match('./index.html');
          if (shell) return shell;
        }
        return Response.error();
      })
  );
});
