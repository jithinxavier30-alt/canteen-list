const CACHE = "canteen-list-v22";
const FILES = ["./", "index.html", "app.js", "firebase.js", "logo.png", "icon-192.png", "icon-512.png", "manifest.json",
  "fonts/baloo-chettan-2-latin-400-normal.woff2", "fonts/baloo-chettan-2-latin-600-normal.woff2", "fonts/baloo-chettan-2-latin-700-normal.woff2",
  "fonts/noto-sans-malayalam-malayalam-400-normal.woff2", "fonts/noto-sans-malayalam-malayalam-600-normal.woff2", "fonts/noto-sans-malayalam-malayalam-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request.url,{cache:"no-store"}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
