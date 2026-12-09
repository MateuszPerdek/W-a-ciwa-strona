/* Service worker: działanie offline. Po każdej zmianie treści podnieś numer wersji. */
const VERSION = "moja-mapa-v2.3.0";
const FILES = ["./", "./index.html", "./styles.css", "./manifest.webmanifest",
  "./js/content-lessons.js", "./js/content-exercises.js", "./js/app.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./polityka-prywatnosci.html", "./fonts.css",
  "./fonts/inter-latin-400-normal.woff2", "./fonts/inter-latin-500-normal.woff2", "./fonts/inter-latin-600-normal.woff2", "./fonts/inter-latin-ext-400-normal.woff2", "./fonts/inter-latin-ext-500-normal.woff2", "./fonts/inter-latin-ext-600-normal.woff2", "./fonts/lora-latin-400-italic.woff2", "./fonts/lora-latin-400-normal.woff2", "./fonts/lora-latin-500-italic.woff2", "./fonts/lora-latin-500-normal.woff2", "./fonts/lora-latin-600-normal.woff2", "./fonts/lora-latin-ext-400-italic.woff2", "./fonts/lora-latin-ext-400-normal.woff2", "./fonts/lora-latin-ext-500-italic.woff2", "./fonts/lora-latin-ext-500-normal.woff2", "./fonts/lora-latin-ext-600-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Najpierw sieć (świeże treści), a bez internetu – kopia z pamięci. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
