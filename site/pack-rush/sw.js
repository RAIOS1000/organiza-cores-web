// Guarda o jogo para abrir sem internet. Rede primeiro, para pegar a versão mais nova.
const CACHE = 'pack-rush-v7';
const FILES = ['./', 'index.html', 'estilo.css', 'regras.js', 'textos.js', 'som.js', 'desenho.js', 'jogo.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/bungee.woff2', 'fonts/gabarito.woff2', 'img/caramelo.png', 'img/coffee.png', 'img/slipper.png', 'img/badge.png', 'img/gem.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pack-rush-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
