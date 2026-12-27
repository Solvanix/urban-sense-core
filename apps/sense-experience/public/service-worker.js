// Retire the previous runtime cache. Never cache user-specific responses, API
// requests, navigation documents, or any runtime response in a service worker.
// Draft data remains localStorage-only; a fresh offline reload is not supported.
const legacyCachePrefix = "sense-experience-shell-";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith(legacyCachePrefix)).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

// Deliberately no fetch handler: the normal network and HTTP caching policies
// govern all requests; we never serve a response from a previous session.
