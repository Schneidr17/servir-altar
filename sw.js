// Servir ao Altar: guarda o app para abrir mesmo sem internet.
// a versão de teste (pasta /teste/) tem memória própria e não mexe na do app de verdade
const PREF = self.location.pathname.includes('/teste/') ? 'servir-teste-' : 'servir-altar-';
const CACHE = PREF + 'v18';
const FILES = ['./', './index.html', './manifest.webmanifest', './js/app.js', './js/dados.js', './js/liturgia.js', './js/aprender.js', './js/extras.js', './js/firebase.js', './img/emblema.jpg', './img/sao-tarcisio.jpg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREF) && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// primeiro a rede (para as atualizações chegarem); sem internet, o que está guardado
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/dados/')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
// tocar no lembrete abre o app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./index.html');
  }));
});
