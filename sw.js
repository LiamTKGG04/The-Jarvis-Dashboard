/* J.A.R.V.I.S. Dashboard — unified service worker v3.1 */
const CACHE_NAME = "jarvis-dashboard-v3-1";
const CORE_FILES = [
  "./",
  "./index.html",
  "./brain-core.jpg",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.filter((name) => name.startsWith("jarvis-dashboard-") && name !== CACHE_NAME)
             .map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for the app shell and image so updates appear promptly.
  const isAppShell = request.mode === "navigate" ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/brain-core.jpg") ||
    url.pathname.endsWith("/manifest.webmanifest");

  if (isAppShell) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) =>
          cached || (request.mode === "navigate" ? caches.match("./index.html") : undefined)
        ))
    );
    return;
  }

  // Cache-first for small app icons, with network fallback.
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});
