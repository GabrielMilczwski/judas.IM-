// Guarda o jogo no aparelho para abrir sem internet. Mude a versão a cada atualização.
const V = 'impostor-1', ARQ = ['./', 'index.html', 'estilo.css', 'temas.js', 'icones.js', 'jogo.js', 'fonte.woff2', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-mascara-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQ.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('impostor-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))) });
