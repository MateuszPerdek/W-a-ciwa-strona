/* Service worker: offline support. Bump the version after every content change. */
const VERSION = "my-map-en-v1.1.0";
const FILES = ["./", "./index.html", "./styles.css", "./manifest.webmanifest",
  "./js/content-lessons.js", "./js/content-exercises.js", "./js/app.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./privacy-policy.html", "../fonts.css",
  "../fonts/inter-latin-400-normal.woff2", "../fonts/inter-latin-500-normal.woff2", "../fonts/inter-latin-600-normal.woff2", "../fonts/inter-latin-ext-400-normal.woff2", "../fonts/inter-latin-ext-500-normal.woff2", "../fonts/inter-latin-ext-600-normal.woff2", "../fonts/lora-latin-400-italic.woff2", "../fonts/lora-latin-400-normal.woff2", "../fonts/lora-latin-500-italic.woff2", "../fonts/lora-latin-500-normal.woff2", "../fonts/lora-latin-600-normal.woff2", "../fonts/lora-latin-ext-400-italic.woff2", "../fonts/lora-latin-ext-400-normal.woff2", "../fonts/lora-latin-ext-500-italic.woff2", "../fonts/lora-latin-ext-500-normal.woff2", "../fonts/lora-latin-ext-600-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Network first (fresh content); offline – the cached copy. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.includes("/en/") && !url.pathname.includes("/fonts")) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
