importScripts('version.js');
const CACHE = 'pafit-' + self.APP_VERSION;
const FILES = ['./', 'version.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'zxing.min.js'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(function (f) { return new Request(f, { cache:'reload' }); }))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pafit-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('./'))));
});
self.addEventListener('push', e => {
  e.waitUntil(caches.open('pa-cfg').then(c => c.match('./__cfg')).then(r => r ? r.json() : {}).catch(() => ({})).then(cfg => {
    const pt = (cfg && cfg.lang ? cfg.lang : 'pt') === 'pt';
    return self.registration.showNotification(pt ? 'Descanso terminado' : 'Rest is over', { body: pt ? 'Hora da próxima série.' : 'Time for your next set.', tag: 'rest', renotify: true, icon: 'icon-192.png' });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});
