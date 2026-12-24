// O jogo mudou para ../atlas-gt/. Este arquivo só tira a cópia antiga do aparelho.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('rota-brasil-')).map((k) => caches.delete(k)))).then(() => self.registration.unregister())); });
