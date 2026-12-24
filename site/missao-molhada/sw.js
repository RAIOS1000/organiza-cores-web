// Guarda o jogo para abrir sem internet. Tenta a rede primeiro, para pegar a versão mais nova.
const CACHE = 'missao-molhada-v3';
const FILES = ['./', 'index.html', 'estilo.css', 'arte.js', 'cenas.js', 'fases.js', 'som.js', 'motor.js', 'jogo.js', 'privacidade.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'fonts/chango.woff2', 'fonts/grandstander.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// Só apaga versões antigas deste jogo: os outros jogos do mesmo site têm o cache deles.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('missao-molhada-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const guardado = () => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }));
  const rede = fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); } return r; });
  // internet ruim: espera 2,5 segundos e abre o que já está guardado
  const demora = new Promise((k) => setTimeout(k, 2500)).then(guardado).then((h) => h || rede);
  e.waitUntil(rede.catch(() => {}));
  e.respondWith(Promise.race([rede.catch(() => guardado().then((h) => h || caches.match('index.html'))), demora]));
});
