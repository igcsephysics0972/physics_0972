const CACHE = 'dalia-physics-shell-v1';
const SHELL = ['./','./index.html','./style.css','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Network first for HTML and JS: never serve outdated authentication or app logic.
  if (req.mode === 'navigate' || /\.js$/.test(new URL(req.url).pathname)) return;
  event.respondWith(fetch(req).catch(() => caches.match(req)));
});