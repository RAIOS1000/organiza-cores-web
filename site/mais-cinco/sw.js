// Guarda os protótipos para abrir sem internet. Rede primeiro, para pegar a versão mais nova.
const CACHE = 'mais-cinco-v1';
const FILES = ['./', 'index.html', 'base.css', 'base.js', 'curupira.html', 'curupira.js', 'tatu.html', 'tatu.js', 'mico.html', 'mico.js', 'elevador.html', 'elevador.js', 'tampinha.html', 'tampinha.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/bungee.woff2', 'fonts/gabarito.woff2', 'capa-curupira.webp', 'capa-tatu.webp', 'capa-mico.webp', 'capa-elevador.webp', 'capa-tampinha.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('mais-cinco-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
