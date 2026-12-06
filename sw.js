/* =========================================
   sw.js — Service Worker : permet au site de marcher SANS internet
   👉 Après chaque modification du site, augmente le numéro de VERSION
      (v1 → v2 → v3...) pour que les téléphones téléchargent la nouvelle version.
   ========================================= */
const VERSION = "v3";
const CACHE = "moyenne-navale-" + VERSION;
const FILES = [
  "./", "./index.html", "./style.css", "./data.js", "./messages.js", "./script.js", "./manifest.json",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"
];

/* Installation : on met tous les fichiers en mémoire */
self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});

/* Activation : on supprime les anciennes versions */
self.addEventListener("activate", e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

/* Requêtes : d'abord internet (pour avoir la dernière version), sinon la mémoire (hors ligne) */
self.addEventListener("fetch", e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res=>{
        const copy = res.clone();
        caches.open(CACHE).then(c=>c.put(e.request, copy));
        return res;
      })
      .catch(()=>caches.match(e.request, { ignoreSearch:true }).then(r=> r || caches.match("./index.html")))
  );
});
