// Malenaadu service worker: offline support for the app shell, visited pages and images.
// Bump CACHE_VERSION whenever this file changes so old caches are cleared.
const CACHE_VERSION = "malenaadu-v1";
const PAGES_CACHE = `${CACHE_VERSION}-pages`;
const ASSETS_CACHE = `${CACHE_VERSION}-assets`;
const IMAGES_CACHE = `${CACHE_VERSION}-images`;
const OFFLINE_URL = "/offline.html";

// Main pages cached on install so they work offline straight away.
const PRECACHE_PAGES = ["/", "/places", "/gallery", "/trip-planner", "/heritage-archive", "/contact"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES_CACHE);
      await Promise.all(
        [...PRECACHE_PAGES, OFFLINE_URL].map((url) =>
          fetch(url, { cache: "reload" })
            .then((res) => res.ok && pages.put(url, res))
            .catch(() => {}) // a failed page should not block installation
        )
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => !key.startsWith(CACHE_VERSION)).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

const isSameOrigin = (url) => url.origin === self.location.origin;

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || network;
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const offline = await cache.match(OFFLINE_URL);
    return offline || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Live data (weather, YouTube) and third-party requests go straight to the network.
  if (!isSameOrigin(url) || url.pathname.startsWith("/api/")) return;

  // Hashed build assets never change, so cache them first.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request, ASSETS_CACHE));
    return;
  }

  if (request.destination === "image" || url.pathname.startsWith("/imageForProject/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(staleWhileRevalidate(request, IMAGES_CACHE));
    return;
  }

  // Page navigations: fresh when online, saved copy (or offline page) when not.
  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
  }
});
