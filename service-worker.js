const CACHE_NAME = "kajimate-cache-v4";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./firebase-sync.js",
  "./manifest.json",
  "./assets/icons/kajimate-hero.png",
  "./assets/icons/icon-complete.png",
  "./assets/icons/icon-undo.png",
  "./assets/icons/icon-add.png",
  "./assets/icons/icon-reroll.png",
  "./assets/icons/icon-team-complete.png",
  "./assets/icons/icon-reset-history.png",
  "./assets/icons/icon-handicap-none.png",
  "./assets/icons/app-icon-192.png",
  "./assets/icons/app-icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
