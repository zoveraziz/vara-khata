// Minimal, safe PWA Service Worker for Vara Khata
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through network fetch so data is always fresh
  event.respondWith(fetch(event.request));
});
