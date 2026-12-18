// App installabile: tiene in memoria i file dell'app per aprirla subito e anche senza rete.
// I dati dei clienti NON passano da qui: arrivano da Microsoft 365 (OneDrive) a ogni aggiornamento.
const CACHE = 'crm-rf-v2'
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icona-192.png'])).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  // file con nome a hash: prima la memoria; pagina e configurazione: prima la rete (così gli aggiornamenti arrivano subito)
  if (/-[A-Za-z0-9_-]{8}\.(js|mjs|css)$/.test(u.pathname)) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return res })))
  } else {
    e.respondWith(fetch(e.request).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)) } return res }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))))
  }
})
