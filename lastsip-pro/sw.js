// Minimal service worker — required by browsers for "Add to Home Screen" to count as an installable PWA.
const CACHE = "lastsip-v1";
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(['./index.html']))
  );
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
