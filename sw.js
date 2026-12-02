// önce ağ (hep en yeni sürüm), internet yoksa önbellek: çevrimdışı da açılır
const AD = "kelime-v11", DOSYALAR = ["./", "index.html", "kelimeler.js", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request)));
});
