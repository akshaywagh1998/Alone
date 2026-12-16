/* Offline cache for the MCQ drill. Install caches index.html and every file it links;
 * later requests are served from the cache and refreshed in the background. */
const CACHE = 'ifosmcq-v1';

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const html = await (await fetch('index.html', { cache: 'no-cache' })).text();
    const linked = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
    const cache = await caches.open(CACHE);
    await cache.addAll([...new Set(['./', 'index.html', ...linked])]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter((k) => k.startsWith('ifosmcq-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  ev.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
    if (hit) { ev.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })());
});
