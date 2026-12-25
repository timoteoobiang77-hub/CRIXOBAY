/* CRIXO · service worker mínimo. Guarda SOLO la cáscara de la tienda para que abra rápido y muestre un aviso sin internet.
   NUNCA guarda respuestas de la API (pedidos, pagos, contratos): eso siempre va al servidor. */
const V = 'crixo-shell-v19', SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;           // la API (otro dominio) y cualquier envío van directos a la red
  if (/recuperar\.html$/.test(u.pathname)) return;                      // la página de recuperar contraseña va siempre a la red
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ch => ch.put('./index.html', c)); return x; }).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => { if (x.ok && /\.(png|jpg|jpeg|webp|svg|css|js|webmanifest)$/.test(u.pathname)) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.focus(); return 'navigate' in c ? c.navigate(u).catch(() => {}) : undefined; } }
    return self.clients.openWindow(u);
  }));
});
