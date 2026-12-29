// Eski önbelleği siler ve service worker'ı kaldırır
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith("omref-chess")).map(k => caches.delete(k)));
  await self.registration.unregister();
  const pages = await self.clients.matchAll({ type: "window" });
  pages.forEach(p => p.navigate(p.url));
})()));
