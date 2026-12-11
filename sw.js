// Snoopy Finanças - service worker (funciona offline depois da 1a visita)
const CACHE = "snoopy-financas-516d6ba0c1";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.mode === "navigate") {
    evento.respondWith(
      fetch(evento.request).then((nova) => {
        const copia = nova.clone();
        caches.open(CACHE).then((cache) => cache.put("./index.html", copia));
        return nova;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }
  evento.respondWith(
    caches.match(evento.request).then((resposta) => {
      if (resposta) return resposta;
      return fetch(evento.request).then((nova) => {
        const copia = nova.clone();
        caches.open(CACHE).then((cache) => cache.put(evento.request, copia));
        return nova;
      });
    })
  );
});
