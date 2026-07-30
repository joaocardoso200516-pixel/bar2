const CACHE_NAME = 'barbearia-imperial-v2';
const ARQUIVOS = ['./index.html', './manifest.json'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ARQUIVOS)));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(nomes => Promise.all(nomes.filter(n => n !== CACHE_NAME).map(c => caches.delete(c)))));
});

self.addEventListener('fetch', e => {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});