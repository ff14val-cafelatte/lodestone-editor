const CACHE = 'lodestone-editor-v2';
const ASSETS = ['./editor-v2.html', './manifest.webmanifest', './icon.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lodestone-editor-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  e.respondWith(fetch(e.request).catch(async () => {
    if (e.request.mode === 'navigate') return (await caches.match('./editor-v2.html')) || Response.error();
    return (await caches.match(e.request)) || Response.error();
  }));
});
