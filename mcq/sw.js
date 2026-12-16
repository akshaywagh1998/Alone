/* Offline cache for the MCQ drill. Install caches index.html and every file it links;
 * later requests are served from the cache and refreshed in the background. A refreshed
 * index.html also caches any newly linked file (e.g. a new bank), so the next offline load has it. */
const CACHE = 'ifosmcq-v1';
const linked = (html) => [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => new URL(m[1], self.registration.scope).href);

async function cacheLinked(cache, html) {
  const missing = [];
  for (const url of linked(html)) if (!(await cache.match(url, { ignoreSearch: true }))) missing.push(url);
  await cache.addAll(missing);
}

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const res = await fetch('index.html', { cache: 'no-cache' });
    const cache = await caches.open(CACHE);
    await cache.addAll(['./', 'index.html', ...linked(await res.text())]); // a new worker refetches every file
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
    const fresh = fetch(req).then(async (res) => {
      if (!res.ok) return res;
      await cache.put(req, res.clone());
      if (req.mode === 'navigate') await cacheLinked(cache, await res.clone().text());
      return res;
    });
    if (hit) { ev.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })());
});
