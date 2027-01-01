// Network first, so updates show straight away. The saved copy is only used when there is no connection.
const CACHE = "clearway-v2";
const FILES = ["./", "index.html", "app.html", "riverwatch.html", "lab.html", "plan.html", "theme.css", "site.js", "i18n.js", "core.js", "look.css", "floodtext.js", "riverwatch.js", "world.js", "roads.json", "examples.json", "riverwatch.json", "icon.svg", "manifest.webmanifest",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || (url.origin !== location.origin && url.host !== "cdnjs.cloudflare.com")) return;   // live data and map tiles are never stored
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
