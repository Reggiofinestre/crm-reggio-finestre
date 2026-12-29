// Avvio delle app a sé (cristian/ e tecnici/): legge la pagina del CRM e ne carica stile e programma,
// così usano sempre la versione pubblicata senza dover aggiornare i nomi dei file nelle loro pagine.
(function () {
  function carica(ultimo) {
    fetch('./', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('pagina ' + r.status); return r.text() }).then(function (t) {
      var pagina = new DOMParser().parseFromString(t, 'text/html')
      var programma = pagina.querySelector('script[type="module"][src]')
      if (!programma) throw new Error('programma non trovato')
      pagina.querySelectorAll('link[rel="stylesheet"]').forEach(function (l) {
        var n = document.createElement('link')
        n.rel = 'stylesheet'
        if (l.hasAttribute('crossorigin')) n.crossOrigin = ''
        n.href = l.getAttribute('href')
        document.head.appendChild(n)
      })
      var s = document.createElement('script')
      s.type = 'module'
      s.crossOrigin = ''
      s.setAttribute('src', programma.getAttribute('src'))
      document.head.appendChild(s)
    }).catch(function (e) {
      if (!ultimo) return setTimeout(function () { carica(true) }, 1500)
      if (window.__crmMostraRipara) window.__crmMostraRipara(String(e && e.message || e))
    })
  }
  var inIframe = true
  try { inIframe = window.self !== window.top } catch (e) { /* resta true */ }
  if (inIframe) return // rinnovo nascosto dell'accesso Microsoft: la pagina resta ferma
  if (document.body) carica(); else document.addEventListener('DOMContentLoaded', function () { carica() })
})()
