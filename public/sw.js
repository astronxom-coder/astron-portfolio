// Self-unregistering cleanup Service Worker.
// Automatically clears legacy cached shells/assets from previous PWA versions (v1-v4)
// so returning browsers on desktop and mobile never get stuck on a blank screen
// after a new deployment or network hiccup.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clients) {
        if ('navigate' in client) {
          client.navigate(client.url).catch(() => {});
        }
      }
    })(),
  );
});
