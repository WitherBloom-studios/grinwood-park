/* Newest version when online, saved copy when offline. */
const CACHE = 'grinwood-v1', CORE = ['./', 'index.html', 'manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(async c => {
  await Promise.all(CORE.map(u => c.add(u).catch(() => { })));
  // the many-file version: also save each script and stylesheet the page names
  const page = await c.match('index.html'); if (!page) return; const html = await page.text();
  await Promise.all([...html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m => c.add(m[1]).catch(() => { })));
})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('grinwood-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || (u.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; })
    .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});