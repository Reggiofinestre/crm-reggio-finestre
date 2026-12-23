// App installabile: tiene in memoria i file dell'app per aprirla subito e anche senza rete.
// I dati dei clienti NON passano da qui: arrivano da Microsoft 365 (OneDrive) a ogni aggiornamento.
// La pagina e i file senza hash si prendono SEMPRE dalla rete (senza la cache del browser),
// così dopo un aggiornamento l'app installata parte subito con la versione nuova.
const CACHE = 'crm-rf-v3'
self.addEventListener('install', (e) => {
  e.waitUntil(self.skipWaiting())
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
const salva = (req, res) => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)) } return res }
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (/-[A-Za-z0-9_-]{8}\.(js|mjs|css)$/.test(u.pathname)) {
    // file con nome a hash: non cambiano mai, prima la memoria
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => salva(e.request, res))))
    return
  }
  const pagina = e.request.mode === 'navigate'
  e.respondWith(
    fetch(e.request, { cache: 'no-store' })
      .then((res) => salva(pagina ? new Request(u.origin + u.pathname) : e.request, res))
      .catch(() => caches.match(pagina ? u.origin + u.pathname : e.request, { ignoreSearch: true }).then((r) => r || caches.match(new URL('./', self.registration.scope).href)))
  )
})
