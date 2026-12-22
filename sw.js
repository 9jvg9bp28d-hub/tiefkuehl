/* Service Worker der Tiefkühl-App: App-Dateien offline verfügbar machen.
   Seite: zuerst Netz (damit Updates ankommen), sonst Cache. Übrige App-Dateien: Cache, sonst Netz.
   Aufrufe an den Daten-Hub (hub.ruecker-cloud.de) laufen nie über den Cache. */
const CACHE = "tiefkuehl-hub-8b6d834ea5";
const OCR_CACHE = "tk-ocr-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "jsQR.js", "zxing.min.js", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tiefkuehl-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(new URL("./", self.registration.scope).pathname)) return;
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 4000);
        const r = await fetch(req, { signal: ctl.signal }); clearTimeout(t);
        if (r.ok) { const c = await caches.open(CACHE); c.put("index.html", r.clone()); }
        return r;
      } catch (err) { return (await caches.match("index.html", { ignoreSearch: true })) || (await caches.match("./")) || Response.error(); }
    })());
    return;
  }
  /* Texterkennung (ocr/): erst bei Bedarf laden, dann dauerhaft im eigenen Cache halten (bleibt über App-Updates erhalten). */
  if (url.pathname.indexOf("/ocr/") >= 0) {
    e.respondWith(caches.open(OCR_CACHE).then(c => c.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(n => { if (n.ok) c.put(req, n.clone()); return n; }))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
