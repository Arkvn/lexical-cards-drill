/* Lexicon service worker
   Strategy:
     - the document: network first, fall back to cache (so an update lands as
       soon as there is signal, but the app still opens on a plane)
     - local assets: cache first (they only change with a version bump)
     - Google Fonts: cache first, filled opportunistically on the first online
       run; the app falls back to the bundled Lora if they never arrive
*/

const VERSION = "lexicon-v2.2";
const SHELL = VERSION + "-shell";
const FONTS = VERSION + "-fonts";

const PRECACHE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "tip.html",
  "lora.woff",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "icon-512-maskable.png",
  "favicon-32.png"
];

const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(SHELL)
      .then(cache => cache.addAll(PRECACHE))
      .catch(() => {})   // a missing optional asset must not abort the install
  );
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Google Fonts: cache first, then network, then give up quietly
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(FONTS);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
        return res;
      } catch (e) {
        return new Response("", { status: 504, statusText: "font unavailable offline" });
      }
    })());
    return;
  }

  // anything off-origin: leave it alone
  if (url.origin !== self.location.origin) return;

  // navigations and the document itself: network first
  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        const cache = await caches.open(SHELL);
        cache.put("index.html", res.clone());
        return res;
      } catch (e) {
        const cache = await caches.open(SHELL);
        return (await cache.match("index.html")) || (await cache.match("./")) ||
               new Response("Offline and nothing cached yet.", { status: 503 });
      }
    })());
    return;
  }

  // local assets: cache first
  event.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const hit = await cache.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return new Response("", { status: 504 });
    }
  })());
});
