// Guarda o jogo para abrir sem internet. Rede primeiro, para pegar a versão mais nova.
const CACHE = 'pula-pandeiro-v2';
const FILES = ['./', 'index.html', 'estilo.css', 'fisica.js', 'fases.js', 'musica.js', 'cenarios.js', 'arte.js', 'jogo.js', 'editor.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/londrina-400.woff2', 'fonts/londrina-900.woff2', 'fonts/zilla-500.woff2', 'fonts/zilla-700.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pula-pandeiro-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
