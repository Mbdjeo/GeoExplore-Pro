const CACHE_NAME = 'geoexplore-pro-v4-pwa-2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
const CDN_ASSETS = [
  'https://cdn.plot.ly/plotly-2.35.2.min.js',
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'
];
const CDN_HOSTS = ['cdn.plot.ly', 'cdn.sheetjs.com'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await Promise.allSettled(
      CDN_ASSETS.map(async (url) => {
        try {
          const resp = await fetch(url, { mode: 'cors' });
          if (resp && resp.ok) {
            await cache.put(url, resp);
            return;
          }
        } catch (e) {}
        try {
          const resp = await fetch(url, { mode: 'no-cors' });
          if (resp) await cache.put(url, resp);
        } catch (e) {}
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCdn = CDN_HOSTS.includes(url.hostname);

  if (event.request.mode === 'navigate' && isSameOrigin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(event.request, { ignoreSearch: true }))
        || (await cache.match('./index.html'))
        || (await cache.match('./'));

      const networkPromise = fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          cache.put('./index.html', resp.clone());
        }
        return resp;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      return (await networkPromise) || new Response(
        'Çevrimdışı önbellek henüz hazır değil. İnternet varken sayfayı bir kez yenileyin.',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
      );
    })());
    return;
  }

  if (!isSameOrigin && !isAllowedCdn) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = (await cache.match(event.request, { ignoreSearch: true }))
      || (await cache.match(event.request.url));

    const networkPromise = fetch(event.request).then((resp) => {
      if (resp && (resp.status === 200 || resp.type === 'opaque')) {
        cache.put(event.request, resp.clone());
      }
      return resp;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(networkPromise);
      return cached;
    }
    return (await networkPromise) || Response.error();
  })());
});
