// önbellekten hemen aç (hızlı, çevrimdışı çalışır), arkada güncelle: yeni sürüm bir sonraki açılışta gelir
const AD = "kelime-v7", DOSYALAR = ["./", "index.html", "kelimeler.js", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(AD).then(async c => {
    const eski = await c.match(e.request);
    const ag = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => eski);
    if (eski) { e.waitUntil(ag); return eski; }
    return ag;
  }));
});
