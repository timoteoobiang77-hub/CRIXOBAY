/* Dirección de tu API de CRIXO (el Worker de Cloudflare). Sin ella, la tienda funciona en modo demostración. */
/* Dirección del archivo .apk de Android (opcional). Déjala vacía hasta tener el APK subido, por ejemplo "crixobay.apk". */
window.CRIXO_CONFIG = { apiBase: "https://crixo-api.timoteoobiang77.workers.dev", apkUrl: "" };

/* iPhone ocultos hasta que tengan precio (19 dic 2026). Solo se muestran los modelos que tienen precio en iphoneCfg.
   Para activar uno más adelante: borra su nombre de esta lista (y pon su precio en iphoneCfg dentro de index.html). */
(function () {
  var OCULTOS = ["iphone-xr","iphone-11","iphone-11-pro","iphone-11-pro-max","iphone-se-2020","iphone-12-mini","iphone-12","iphone-12-pro","iphone-12-pro-max","iphone-13-mini","iphone-13","iphone-13-pro","iphone-13-pro-max","iphone-se-2022","iphone-14-pro-max","iphone-15-pro-max","iphone-16-pro-max","iphone-16e","iphone-17","iphone-air","iphone-17-pro","iphone-17-pro-max","iphone-17e","iphone-18-pro","iphone-18-pro-max","iphone-duo"], v;
  Object.defineProperty(window, "CRIXO2", { configurable: true, enumerable: true,
    get: function () { return v; },
    set: function (x) {
      try { var c = x.iphoneCfg = x.iphoneCfg || {}; OCULTOS.forEach(function (id) { c[id] = Object.assign({}, c[id], { h: 1 }); }); } catch (e) { /* nada */ }
      try { /* fotos de las categorias (20 dic 2026) */
        var svg = function (s) { return "data:image/svg+xml," + encodeURIComponent(s); };
        var IMG = {
          "moda": "img/jordan4-military-black-1.webp",
          "equipaciones": svg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#eaf1ff'/><path d='M34 18l-20 10 6 16 10-4v42h40V40l10 4 6-16-20-10c-2 6-8 9-16 9s-14-3-16-9z' fill='#1257e0'/><path d='M40 52h20M50 52v16' stroke='#fff' stroke-width='4' stroke-linecap='round' fill='none'/></svg>"),
          "belleza": "img/g/nivea-body-lotion-400-ml-100-ml-gratis-1.webp",
          "electronica": "img/g/airpods-pro-1.webp",
          "juegos": "img/g/marvel-s-spider-man-miles-morales-ps5-1.webp",
          "segunda-mano": svg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#e9f8f1'/><path d='M18 52 50 20h30v30L48 82z' fill='#12a36e'/><circle cx='66' cy='34' r='6' fill='#fff'/><path d='M30 56l14 14' stroke='#fff' stroke-width='4' stroke-linecap='round'/></svg>")
        };
        (x.categories || []).forEach(function (k) { if (IMG[k.id] && !k.img) k.img = IMG[k.id]; });
      } catch (e) { /* nada */ }
      v = x;
    } });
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

/* Mejoras de pantalla (20 dic 2026): categorias en cuadricula con foto, fotos que no se salen del cuadro,
   entrada con correo o telefono, miniaturas en las subcategorias y "Seguir viendo". */
(function () {
  var css = [
    /* categorias en cuadricula de 4 columnas, con foto */
    ".quick{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;overflow:visible!important;justify-content:normal!important}",
    ".quick .qc{flex:none!important;min-width:0;font-size:11px;line-height:1.2}",
    ".quick .qc-bub{width:100%!important;height:auto!important;aspect-ratio:1/1;border-radius:16px!important}",
    ".quick .qc-bub img{object-fit:contain;padding:9%;background:#fff}",
    ".cat-img img{object-fit:contain!important;padding:6%;background:#fff}",
    /* fotos dentro del cuadro: nunca se salen ni se estiran */
    ".pdp-img{overflow:hidden;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}",
    ".pdp-img img{max-height:86%;max-width:86%;min-width:0;min-height:0;object-fit:contain}",
    ".pdp-img.car-wrap img{max-height:none;max-width:none}",
    ".card-img{overflow:hidden}",
    ".card-img img{max-width:100%;max-height:100%;object-fit:contain}",
    ".thumbs .th{overflow:hidden}.thumbs .th img{width:100%;height:100%;object-fit:contain}",
    /* miniaturas en subcategorias */
    ".sub-th{width:22px;height:22px;border-radius:50%;object-fit:contain;background:#fff;margin-right:6px;vertical-align:middle}",
    /* seguir viendo */
    "#crixo-visto{margin:22px 0 0}#crixo-visto h3{margin:0 0 10px;font-size:18px}",
    "#crixo-visto .cv-row{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:2px}#crixo-visto .cv-row::-webkit-scrollbar{display:none}",
    "#crixo-visto a{flex:0 0 112px;display:grid;gap:6px;text-decoration:none;color:inherit;font-size:12px;font-weight:700;line-height:1.2}",
    "#crixo-visto a span{aspect-ratio:1/1;border-radius:14px;background:#fff;border:1px solid rgba(120,130,160,.25);display:grid;place-items:center;overflow:hidden}",
    "#crixo-visto a img{max-width:88%;max-height:88%;object-fit:contain}",
    "#crixo-visto a b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}"
  ].join("\n");
  function estilo() {
    try { var s = document.createElement("style"); s.id = "crixo-extra"; s.textContent = css; (document.head || document.documentElement).appendChild(s); } catch (e) { /* nada */ }
  }
  var SUBIMG = {
    iphone: "img/iphone/iphone-16/negro-1.webp", consolas: "img/g/playstation-5-slim-1.webp", audio: "img/g/airpods-pro-1.webp",
    zapatillas: "img/nike-af1-blanco-1.webp", cremas: "img/g/nivea-body-lotion-400-ml-100-ml-gratis-1.webp",
    playstation: "img/g/god-of-war-ps5-1.webp"
  };
  var CLAVE = "crixo-visto";
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE) || "[]"); } catch (e) { return []; } }
  function guardar(l) { try { localStorage.setItem(CLAVE, JSON.stringify(l.slice(0, 12))); } catch (e) { /* nada */ } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function arreglos() {
    try {
      /* 1) entrada con correo o telefono */
      var ae = document.getElementById("ae"), reg = document.getElementById("aph");
      if (ae && !reg && ae.type !== "text") {
        ae.type = "text"; ae.setAttribute("inputmode", "email"); ae.setAttribute("autocapitalize", "none");
        ae.placeholder = "correo o +240 222 000 000";
        var lb = ae.closest("label");
        if (lb && lb.firstChild && lb.firstChild.nodeType === 3) lb.firstChild.nodeValue = "Correo o tel\u00e9fono";
      }
      /* 2) miniaturas en subcategorias */
      document.querySelectorAll(".subs button[data-v]").forEach(function (b) {
        var u = SUBIMG[b.getAttribute("data-v")];
        if (u && !b.querySelector(".sub-th")) { var i = document.createElement("img"); i.className = "sub-th"; i.alt = ""; i.src = u; i.onerror = function () { i.remove(); }; b.insertBefore(i, b.firstChild); }
      });
      /* 3) guardar el producto que se esta mirando */
      var m = /^#\/producto\/([^/?#]+)/.exec(location.hash), h1 = document.querySelector(".pdp-info h1");
      if (m && h1) {
        var im = document.querySelector(".pdp-img img"), nm = h1.firstChild ? h1.firstChild.nodeValue : h1.textContent;
        if (im && nm) {
          var id = decodeURIComponent(m[1]), l = leer().filter(function (x) { return x.id !== id; });
          l.unshift({ id: id, n: nm.trim(), i: im.getAttribute("src") });
          if (!window.__crixoUlt || window.__crixoUlt !== id) { window.__crixoUlt = id; guardar(l); }
        }
      }
      /* 4) "Seguir viendo" en el inicio */
      var q = document.querySelector("section.quick");
      if (q && !document.getElementById("crixo-visto")) {
        var vis = leer();
        if (vis.length) {
          var s = document.createElement("section"); s.id = "crixo-visto";
          s.innerHTML = "<h3>Seguir viendo</h3><div class=\"cv-row\">" + vis.slice(0, 8).map(function (x) {
            return "<a href=\"#/producto/" + encodeURIComponent(x.id) + "\"><span><img src=\"" + esc(x.i) + "\" alt=\"\" loading=\"lazy\"></span><b>" + esc(x.n) + "</b></a>";
          }).join("") + "</div>";
          q.parentNode.insertBefore(s, q.nextSibling);
        }
      }
    } catch (e) { /* nada */ }
  }
  /* telefono: la web lo convierte a un "correo interno" solo al enviar, y el servidor lo reconoce */
  function telefono() {
    var ae = document.getElementById("ae");
    if (!ae || document.getElementById("aph")) return;
    var v = ae.value.trim();
    if (v.indexOf("@") < 0) {
      var d = v.replace(/\D/g, "");
      if (d.length >= 7) { ae.value = d + "@tel.crixobay.local"; setTimeout(function () { ae.value = v; }, 0); }
    }
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest("[data-api=login]"); if (b) telefono();
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && (ev.target.id === "ae" || ev.target.id === "ap")) telefono();
  }, true);
  /* si falla una foto de categoria, se pone un dibujo en su lugar */
  document.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && t.closest && t.closest(".qc-bub,.cat-img") && !t.__fb) {
      t.__fb = 1; t.src = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#eaf1ff'/><rect x='28' y='30' width='44' height='40' rx='6' fill='none' stroke='#1257e0' stroke-width='5'/></svg>");
    }
  }, true);
  var tm = null;
  function programar() { if (tm) return; tm = setTimeout(function () { tm = null; arreglos(); }, 80); }
  function iniciar() { estilo(); try { new MutationObserver(programar).observe(document.body, { childList: true, subtree: true }); } catch (e) { /* nada */ } window.addEventListener("hashchange", programar); arreglos(); }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
})();
