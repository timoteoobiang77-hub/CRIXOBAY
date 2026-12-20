/* Dirección de tu API de CRIXO (el Worker de Cloudflare). Sin ella, la tienda funciona en modo demostración. */
/* Dirección del archivo .apk de Android (opcional). Déjala vacía hasta tener el APK subido, por ejemplo "crixobay.apk". */
window.CRIXO_CONFIG = { apiBase: "https://crixo-api.timoteoobiang77.workers.dev", apkUrl: "" };

/* iPhone ocultos hasta que tengan precio (19 dic 2026). Solo se muestran los modelos que tienen precio en iphoneCfg.
   Para activar uno más adelante: borra su nombre de esta lista (y pon su precio en iphoneCfg dentro de index.html). */
(function () {
  var OCULTOS = ["iphone-xr","iphone-11","iphone-11-pro","iphone-11-pro-max","iphone-se-2020","iphone-12-mini","iphone-12","iphone-12-pro","iphone-12-pro-max","iphone-13-mini","iphone-13","iphone-13-pro","iphone-13-pro-max","iphone-se-2022","iphone-14-pro-max","iphone-15-pro-max","iphone-16-pro-max","iphone-16e","iphone-17","iphone-air","iphone-17-pro","iphone-17-pro-max","iphone-17e","iphone-18-pro","iphone-18-pro-max","iphone-duo"], v;
  Object.defineProperty(window, "CRIXO2", { configurable: true, enumerable: true,
    get: function () { return v; },
    set: function (x) { try { var c = x.iphoneCfg = x.iphoneCfg || {}; OCULTOS.forEach(function (id) { c[id] = Object.assign({}, c[id], { h: 1 }); }); } catch (e) { /* nada */ } v = x; } });
})();

/* Enlace «¿Olvidaste tu contraseña?» en la pantalla de entrada (19 dic 2026). Lleva a recuperar.html. */
(function () {
  function poner() {
    try {
      var f = document.getElementById("aform");
      if (!f || document.getElementById("crixo-olvido")) return;
      var h = document.querySelector("section.login h1");
      if (!h || !/Inicia sesi|Connexion|Log in|Sign in/i.test(h.textContent)) return;
      var p = document.createElement("p");
      p.id = "crixo-olvido"; p.style.cssText = "text-align:center;margin:12px 0 0";
      p.innerHTML = '<a href="recuperar.html" style="color:inherit;text-decoration:underline">\u00bfOlvidaste tu contrase\u00f1a?</a>';
      f.parentNode.insertBefore(p, f.nextSibling);
    } catch (e) { /* nada */ }
  }
  var t = null;
  function programar() { if (t) return; t = setTimeout(function () { t = null; poner(); }, 60); }
  function iniciar() { try { new MutationObserver(programar).observe(document.body, { childList: true, subtree: true }); poner(); } catch (e) { /* nada */ } }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
})();

/* Nombre de la tienda: CRIXO STORE -> CRIXOBAY (20 dic 2026). Cambia lo que se ve en pantalla, el titulo,
   los enlaces de WhatsApp y las notificaciones, sin tocar el resto del diseno. */
(function () {
  var VIEJO = /CRIXO(?:%20|\+| )STORE/g, NUEVO = "CRIXOBAY";
  function arreglar(s) { return typeof s === "string" && s.indexOf("STORE") > -1 ? s.replace(VIEJO, NUEVO) : s; }
  var ATTRS = ["aria-label", "title", "alt", "placeholder", "href", "content", "value"];
  function nodo(n) {
    try {
      if (n.nodeType === 3) { var v = arreglar(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
      if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
      if (n.classList && n.classList.contains("logo-text")) {
        var lb = n.querySelector("b"), ls = n.querySelector("small");
        if (lb && ls && lb.textContent === "CRIXO" && ls.textContent === "STORE") { lb.textContent = "CRIXOBAY"; ls.parentNode.removeChild(ls); }
      }
      for (var i = 0; i < ATTRS.length; i++) { var a = n.getAttribute(ATTRS[i]); if (a) { var b = arreglar(a); if (b !== a) n.setAttribute(ATTRS[i], b); } }
      for (var c = n.firstChild; c; c = c.nextSibling) nodo(c);
    } catch (e) { /* nada */ }
  }
  function iniciar() {
    try {
      nodo(document.documentElement);
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === "childList") { for (var j = 0; j < m.addedNodes.length; j++) nodo(m.addedNodes[j]); }
          else if (m.type === "characterData") nodo(m.target);
          else if (m.type === "attributes") { var a = m.target.getAttribute(m.attributeName); var b = arreglar(a); if (b !== a) m.target.setAttribute(m.attributeName, b); }
        }
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    } catch (e) { /* nada */ }
  }
  try {
    var abrir = window.open;
    window.open = function (u) { var r = Array.prototype.slice.call(arguments); r[0] = arreglar(u); return abrir.apply(window, r); };
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest("a[href]");
      if (a) { var h = a.getAttribute("href"), n = arreglar(h); if (n !== h) a.setAttribute("href", n); }
    }, true);
  } catch (e) { /* nada */ }
  if (document.documentElement) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
  document.addEventListener("DOMContentLoaded", function () { nodo(document.documentElement); });
})();
