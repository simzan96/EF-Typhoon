const CACHE = 'typhoon-v1';
const FILES = ['./', 'index.html', 'checklist.html', 'armamento.html', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(
    k.filter(n => n.startsWith('typhoon-') && n !== CACHE).map(n => caches.delete(n))
  )).then(() => self.clients.claim()));
});
// Prima la rete (così gli aggiornamenti arrivano), poi la copia salvata se sei offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
