// Guarda o jogo para abrir sem internet. Rede primeiro, para pegar a versão mais nova.
const CACHE = 'vitralia-v2';
const FILES = ['./', 'index.html', 'estilo.css', 'regras.js', 'sacro.js', 'vitrais.js', 'som.js', 'jogo.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/grenze-600.woff2', 'fonts/alegreya-500.woff2', 'fonts/alegreya-800.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('vitralia-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
