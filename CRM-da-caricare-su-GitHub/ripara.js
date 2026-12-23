// Paracadute dell'app installata: se dopo un aggiornamento l'app non parte (file vecchi in memoria,
// errore all'avvio, accesso bloccato) mostra un tasto che pulisce la memoria dell'app e la ricarica.
(function () {
  // iframe nascosto del rinnovo dell'accesso Microsoft: nessun controllo, la pagina resta ferma
  try { if (window.self !== window.top) return } catch (e) { return }
  var mostrato = false
  function ripara() {
    var fatto = function () { location.replace(location.pathname + '?r=' + Date.now()) }
    var p = []
    try { if (navigator.serviceWorker) p.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister() })) })) } catch (e) {}
    try { if (window.caches) p.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k) })) })) } catch (e) {}
    try { Object.keys(localStorage).forEach(function (k) { if (/^msal\.|login\.windows|login\.microsoftonline|-login\.windows\.net-/.test(k)) localStorage.removeItem(k) }) } catch (e) {}
    Promise.all(p).then(fatto, fatto)
    setTimeout(fatto, 3000)
  }
  window.__crmRipara = ripara
  function mostra(motivo) {
    if (mostrato || window.__crmAvviato) return
    mostrato = true
    var d = document.createElement('div')
    d.id = 'ripara-app'
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:#f6f4fb;font-family:system-ui,sans-serif'
    d.innerHTML = '<div style="max-width:380px;background:#fff;border-radius:24px;padding:28px;text-align:center;box-shadow:0 20px 50px rgba(76,29,149,.15)">' +
      '<div style="font-size:20px;font-weight:700;color:#0f172a">L\u2019app non si \u00e8 aperta</div>' +
      '<p style="color:#475569;font-size:14px;margin:12px 0 20px">Di solito succede dopo un aggiornamento. Tocca il tasto: l\u2019app si ricarica con l\u2019ultima versione. Dopo potrebbe chiederti di nuovo l\u2019accesso.</p>' +
      '<button id="ripara-ora" style="width:100%;border:0;border-radius:16px;padding:14px;font-size:16px;font-weight:600;color:#fff;background:linear-gradient(135deg,#7c3aed,#c026d3)">Ripara e riapri</button>' +
      '<p style="color:#94a3b8;font-size:11px;margin-top:12px">' + (motivo || '') + '</p></div>'
    document.body.appendChild(d)
    document.getElementById('ripara-ora').onclick = ripara
  }
  window.__crmMostraRipara = function (m) { mostrato = false; window.__crmAvviato = false; mostra(m) }
  // errori di caricamento dei file dell'app (script mancanti dopo un aggiornamento)
  window.addEventListener('error', function (e) {
    var t = e && e.target
    var url = t && (t.src || t.href) || ''
    if (t && (t.tagName === 'SCRIPT' || t.tagName === 'LINK') && url.indexOf(location.origin) === 0 && !window.__crmAvviato) mostra('File dell\u2019app non trovato')
  }, true)
  // se in 25 secondi l'app non ha mostrato niente, offro la riparazione
  setTimeout(function () { mostra('Avvio troppo lento') }, 25000)
})()
