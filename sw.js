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
    const pt = (cfg && cfg.lang ? cfg.lang : 'pt') === 'pt', now = Date.now();
    const rest = !cfg.rem || (cfg.restAt && Math.abs(now - cfg.restAt) < 5 * 60000);
    if (rest) return self.registration.showNotification(pt ? 'Descanso terminado' : 'Rest is over', { body: pt ? 'Hora da próxima série.' : 'Time for your next set.', tag: 'rest', renotify: true, icon: 'icon-192.png' });
    const d = new Date(), td = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), n = cfg.d === td ? (cfg.n || 0) : 0;
    const body = n ? (pt ? 'Seu dia tem ' + n + ' registro' + (n > 1 ? 's' : '') + '. Falta alguma refeição?' : 'Your day has ' + n + ' entr' + (n > 1 ? 'ies' : 'y') + '. Any meal missing?') : (pt ? 'Você ainda não registrou nada hoje. Toque para registrar.' : 'Nothing logged today yet. Tap to log.');
    return self.registration.showNotification(pt ? 'Registro do dia' : 'Today\'s log', { body, tag: 'rem', renotify: true, icon: 'icon-192.png', data: { go: 'nutri' } });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = e.notification.data && e.notification.data.go;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    if (cs.length) { if (go) cs[0].postMessage({ go }); return cs[0].focus(); }
    return self.clients.openWindow(go ? './?go=' + go : './');
  }));
});
