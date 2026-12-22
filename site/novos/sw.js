// Guarda os protótipos para abrir sem internet. Rede primeiro, para pegar a versão mais nova.
const CACHE = 'jogos-novos-v3';
const FILES = ['./', 'index.html', 'base.css', 'base.js', 'pipa.html', 'pipa.js', 'capivara.html', 'capivara.css', 'capivara.js', 'capilogica.js', 'capifases.js', 'falta.html', 'falta.js', 'grau.html', 'grau.js', 'bairro.html', 'bairro.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/bungee.woff2', 'fonts/gabarito.woff2', 'capa-pipa.webp', 'capa-capivara.webp', 'capa-falta.webp', 'capa-grau.webp', 'capa-bairro.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('jogos-novos-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
