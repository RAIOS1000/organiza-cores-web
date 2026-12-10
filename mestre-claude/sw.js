// Guarda os arquivos do jogo para ele abrir sem internet.
// Tenta a rede primeiro, para pegar sempre a versão mais nova; sem rede, usa o que está guardado.
const CACHE = 'mestre-claude-v3';
const FILES = ['./', 'index.html', 'fonts.css', 'fonts/cormorant-latin-1.woff2', 'fonts/cormorant-latin-ext-0.woff2', 'fonts/manrope-latin-3.woff2', 'fonts/manrope-latin-ext-2.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-512-maskable.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((ca) => ca.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html'))),
  );
});
