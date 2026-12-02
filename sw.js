/* The build you are running changes when you ask it to, and not before.
   Every page is served from one cache, which nothing replaces on its own:
   installing a newer worker only adds files that are missing. The Update
   button in the top bar clears the cache and reloads. */
const VERSION = "1.67.0";
const CACHE = "deutsch-lernen-shell";

const FILES = [
  "./",
  "./index.html",
  "./a1.html",
  "./b1.html",
  "./themen.html",
  "./translate.js",
  "./karten.js",
  "./karten.css",
  "./exam.js",
  "./schreiben.js",
  "./speak.js",
  "./hilfe.js",
  "./start.js",
  "./test.js",
  "./test.css",
  "./test-a1.js",
  "./test-b1.js",
  "./me.js",
  "./woerter.html",
  "./woerter-data.js",
  "./woerter-lex.js",
  "./haeufig-data.js",
  "./grammatik.html",
  "./grammatik-data.js",
  "./grammatik-en.js",
  "./artikel.js",
  "./saetze-data.js",
  "./satzbau-data.js",
  "./satzbau-themen.js",
  "./satzbau.js",
  "./grammatik-tipps.js",
  "./alltag.html",
  "./gespraeche-data.js",
  "./briefe-data.js",
  "./hoeren-data.js",
  "./ueben.html",
  "./ueben-lib.js",
  "./fehler.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  /* Sprechen Teil 2 photos (B1 Modelltests) */
  "./fotos/b1-1.jpg",
  "./fotos/b1-2.jpg",
  "./fotos/b1-3.jpg",
  "./fotos/b1-4.jpg",
  "./fotos/b1-5.jpg",
  "./fotos/b1-6.jpg",
  "./fotos/b1-7.jpg",
  "./fotos/b1-8.jpg",
  "./fotos/b1-9.jpg",
  "./fotos/b1-10.jpg",
  "./fotos/b1-11.jpg",
  "./fotos/b1-12.jpg",
  "./fotos/b1-13.jpg",
  "./fotos/b1-14.jpg",
  "./fotos/b1-15.jpg",
  "./fotos/b1-16.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(FILES.map((f) =>
        cache.match(f).then((hit) => hit ? null :
          fetch(new Request(f, { cache: "reload" }))
            .then((res) => res && res.ok ? cache.put(f, res) : null)
            .catch(() => null)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      /* Only this app's own old caches. The expense tracker and the barcode
         scanner are on the same site (priyasureshgermany.github.io) and share
         this cache storage; deleting every other name took their offline
         copies with it. */
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("deutsch-lernen-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  /* The update check asks for the live page on purpose. */
  if (url.searchParams.has("check")) return;

  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((hit) => hit ||
        /* Not cached (just after an update): ask the server, never the
           browser's own HTTP cache, or an old file could slip back in. */
        fetch(req.mode === "navigate" ? req : new Request(req.url, { cache: "no-cache", credentials: "same-origin" })).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => req.mode === "navigate" ? cache.match("./index.html") : undefined)))
  );
});
