// Minimal service worker for PWA installability
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});

self.addEventListener('fetch', (event) => {
  // Required for PWA criteria, even if it just passes through
  event.respondWith(fetch(event.request));
});
