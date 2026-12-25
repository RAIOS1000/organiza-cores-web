// Guarda o jogo para abrir sem internet. Tenta a rede primeiro, para pegar a versão mais nova.
const CACHE = 'junta-fruta-v10';
const FILES = ['./', 'index.html', 'estilo.css', 'regras.js', 'arte.js', 'som.js', 'fuga.js', 'cenarios.js', 'premios.js', 'historias.js', 'jogo.js', 'corrida.js', 'videos/manguinha.mp4', 'privacidade.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-512-maskable.png', 'fonts/sansita.woff2', 'fonts/atkinson-400.woff2', 'fonts/atkinson-700.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// Só apaga versões antigas deste jogo: os outros jogos do mesmo site têm o cache deles.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('junta-fruta-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((h) => h || c.match('index.html')))));
});
