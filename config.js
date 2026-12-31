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
      try { var c = x.iphoneCfg = x.iphoneCfg || {}; OCULTOS.forEach(function (id) { c[id] = Object.assign({}, c[id], { h: 1 }); }); if (window.__crixoIphMezclar) window.__crixoIphMezclar(c); } catch (e) { /* nada */ } try { if (window.__crixoShAplicar) window.__crixoShAplicar(x); } catch (e) { /* nada */ }
      try { if (x.contact) Object.defineProperty(x.contact, "whatsapp", { configurable: true, enumerable: true, get: function () { return window.__crixoWa ? window.__crixoWa() : "+240555690956"; }, set: function () { } }); } catch (e) { /* nada */ }
      try { /* fotos de las categorias (20 dic 2026) */
        var svg = function (s) { return "data:image/svg+xml," + encodeURIComponent(s); };
        var IMG = {
          "moda": "img/g/cat-moda.webp",
          "equipaciones": "img/g/cat-equipaciones.webp",
          "belleza": "img/g/cat-belleza.webp",
          "electronica": "img/g/cat-electronica.webp",
          "juegos": "img/g/cat-juegos.webp",
          "encargos": "img/g/cat-encargos.webp",
          "segunda-mano": "img/g/cat-segunda-mano.webp"
        };
        (x.categories || []).forEach(function (k) { if (IMG[k.id]) k.img = IMG[k.id]; });
      } catch (e) { /* nada */ }
      try { /* Juegos: PlayStation, Xbox y Nintendo con sus tipos de consola */
        var jg = (x.categories || []).filter(function (k) { return k.id === "juegos"; })[0];
        if (jg) jg.subs = [["ps5", "PlayStation 5"], ["ps4", "PlayStation 4"], ["ps3", "PlayStation 3"], ["ps2", "PlayStation 2"], ["vita", "PlayStation Vita"], ["xbox-series", "Xbox Series X|S"], ["xbox-one", "Xbox One"], ["xbox-360", "Xbox 360"], ["xbox", "Xbox"], ["xbox-acc", "Accesorios Xbox"], ["switch2", "Nintendo Switch 2"], ["switch-oled", "Switch OLED"], ["switch", "Nintendo Switch"], ["switch-lite", "Switch Lite"], ["wiiu", "Wii U"], ["wii", "Wii"], ["3ds", "Nintendo 3DS"]];
      } catch (e) { /* nada */ }
      try { /* subcategoria «iPhone» -> «Moviles» (solo el nombre; el codigo interno sigue igual) y categoria nueva «Accesorios» (21 dic 2026) */
        var cats = x.categories || [], el = cats.filter(function (k) { return k.id === "electronica"; })[0];
        if (el && el.subs) el.subs.forEach(function (sb) { if (sb[0] === "iphone") sb[1] = "M\u00f3viles"; });
        if (!cats.some(function (k) { return k.id === "accesorios"; })) {
          var base = cats.filter(function (k) { return k.id === "electronica"; })[0] || cats[0] || {};
          var ac = { id: "accesorios", name: "Accesorios", icon: base.icon || "bolt", blurb: "Pelucas, extensiones, fundas, cargadores y m\u00e1s.", subs: [["pelucas", "Pelucas para mujeres"]],
            img: "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#fff4e5'/><rect x='34' y='14' width='32' height='60' rx='8' fill='#f59e0b'/><rect x='40' y='22' width='20' height='36' rx='3' fill='#fff'/><path d='M50 74v10M42 88h16' stroke='#b45309' stroke-width='5' stroke-linecap='round'/></svg>") };
          ac.img = "img/g/cat-accesorios.webp";
          var pos = cats.map(function (k) { return k.id; }).indexOf("electronica");
          cats.splice(pos >= 0 ? pos + 1 : cats.length, 0, ac);
        }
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
    "#crixo-visto a b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    "@media(max-width:899px){",
    "body .cat-layout{display:grid;grid-template-columns:84px minmax(0,1fr);gap:10px;align-items:start}",
    "body .cat-layout .side{display:flex;flex-direction:column;gap:0;overflow:visible;margin:0;position:sticky;top:8px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:4px 0}",
    "body .cat-layout .side a{flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;white-space:normal;text-align:center;padding:10px 4px;border:0;border-radius:0;background:none;font-size:11px;line-height:1.15;color:var(--ink2);position:relative}",
    "body .cat-layout .side a.on{background:var(--soft);color:var(--blue)}",
    "body .cat-layout .side a.on::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:0 3px 3px 0;background:var(--blue)}",
    "body .cat-layout .side a>.ic{display:none}",
    "body .cat-layout .side a .cs-th{width:44px;height:44px;border-radius:12px;object-fit:contain;background:#fff;border:1px solid rgba(120,130,160,.22);padding:3px}",
    "body .cat-layout .side a .cs-ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--soft);color:var(--blue)}",
    "body .cat-layout .side a span{display:block;max-width:100%;overflow-wrap:anywhere}",
    "body .cat-layout .subs:not(.facet){display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible;margin-bottom:12px}",
    "body .cat-layout .subs:not(.facet) .chipo{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 4px;font-size:11.5px;line-height:1.15;white-space:normal;text-align:center;border-radius:14px}",
    "body .cat-layout .subs:not(.facet) .chipo .sub-th{width:100%;height:auto;aspect-ratio:1/1;border-radius:10px;object-fit:contain;background:#fff;margin:0}",
    "body .cat-layout .subs:not(.facet) .chipo[data-v=todo]{display:none}",
    "body .cat-vertodo{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;border:0;border-radius:16px;background:var(--blue);color:#fff;font-weight:800;font-size:14px;padding:14px 16px;margin:0 0 12px;text-align:left}",
    "body .cat-vertodo.on{box-shadow:0 0 0 3px rgba(18,87,224,.25)}",
    "body .cat-shop{font-weight:800;font-size:16px;margin:0 0 10px}",
    "}"
  ].join("\n");
  function estilo() {
    try { var s = document.createElement("style"); s.id = "crixo-extra"; s.textContent = css; (document.head || document.documentElement).appendChild(s); } catch (e) { /* nada */ }
  }
  var SUBIMG = {
    iphone: "img/iphone/iphone-16/negro-1.webp", consolas: "img/g/playstation-5-slim-1.webp", audio: "img/g/airpods-pro-1.webp",
    zapatillas: "img/nike-af1-blanco-1.webp", cremas: "img/g/nivea-body-lotion-400-ml-100-ml-gratis-1.webp",
    playstation: "img/g/god-of-war-ps5-1.webp", ropa: "img/jordan4-bred-reimagined-1.webp",
    moviles: "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#eaf1ff'/><rect x='30' y='12' width='40' height='76' rx='9' fill='#1257e0'/><rect x='35' y='21' width='30' height='52' rx='3' fill='#fff'/><circle cx='50' cy='80' r='3.5' fill='#fff'/></svg>"),
    televisores: "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#eaf1ff'/><rect x='10' y='24' width='80' height='46' rx='5' fill='#1257e0'/><rect x='15' y='29' width='70' height='36' rx='2' fill='#fff'/><path d='M38 82h24M50 70v12' stroke='#1257e0' stroke-width='5' stroke-linecap='round'/></svg>"), xbox: "img/g/call-of-duty-black-ops-iii-xbox-one-1.webp"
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
      if (ae && reg && !ae.__op) {
        ae.__op = 1; ae.type = "text"; ae.setAttribute("inputmode", "email"); ae.setAttribute("autocapitalize", "none"); ae.placeholder = "tucorreo@gmail.com (opcional)";
        var l1 = ae.closest("label"); if (l1 && l1.firstChild && l1.firstChild.nodeType === 3) l1.firstChild.nodeValue = "Correo electr\u00f3nico (opcional)";
        var l2 = reg.closest("label"); if (l2 && l2.firstChild && l2.firstChild.nodeType === 3) l2.firstChild.nodeValue = "Tel\u00e9fono (con \u00e9l podr\u00e1s entrar)";
      }
      if (document.body.textContent.indexOf("@tel.crixobay.local") >= 0) {
        var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nd, ls = [];
        while ((nd = tw.nextNode())) { if (nd.nodeValue.indexOf("@tel.crixobay.local") >= 0) ls.push(nd); }
        ls.forEach(function (x) { x.nodeValue = x.nodeValue.replace(/\d+@tel\.crixobay\.local/g, "(sin correo)"); });
      }
      avChip();
      /* 2) miniaturas en subcategorias */
      document.querySelectorAll(".subs button[data-v]").forEach(function (b) {
        var u = SUBIMG[b.getAttribute("data-v")];
        if (u && !b.querySelector(".sub-th")) { var i = document.createElement("img"); i.className = "sub-th"; i.alt = ""; i.src = u; i.onerror = function () { i.remove(); }; b.insertBefore(i, b.firstChild); }
      });
      /* 2b) panel izquierdo de categorias (movil): foto de cada categoria + boton "Ver todo" + cuadricula de subcategorias */
      var side = document.querySelector(".cat-layout .side");
      if (side && !side.__lista) {
        var C = (window.CRIXO2 && window.CRIXO2.categories) || [];
        side.querySelectorAll("a").forEach(function (a) {
          var id = (/\/categoria\/([^/?#]+)/.exec(a.getAttribute("href") || "") || [])[1], k = C.filter(function (c) { return c.id === id; })[0];
          if (k && k.img && !a.querySelector(".cs-th")) { var im = document.createElement("img"); im.className = "cs-th"; im.alt = ""; im.src = k.img; im.onerror = function () { im.remove(); }; a.insertBefore(im, a.firstChild); }
          else if (!a.querySelector(".cs-th,.cs-ic")) { var ic = a.querySelector(".ic"); if (ic) { var w = document.createElement("div"); w.className = "cs-ic"; w.appendChild(ic.cloneNode(true)); w.firstChild.style.display = "block"; a.insertBefore(w, a.firstChild); } }
        });
        side.__lista = 1;
      }
      var cl = document.querySelector(".cat-layout"), sb = cl && cl.querySelector(".subs:not(.facet)");
      if (sb) {
        var todo = sb.querySelector("button[data-v=todo]"), on = sb.querySelector("button.on"), bv = cl.querySelector(".cat-vertodo");
        var cur = (/\/categoria\/([^/?#]+)/.exec(location.hash) || [])[1], ck = ((window.CRIXO2 && window.CRIXO2.categories) || []).filter(function (c) { return c.id === cur; })[0];
        if (!bv && todo) {
          bv = document.createElement("button"); bv.type = "button"; bv.className = "cat-vertodo";
          bv.addEventListener("click", function () { var t = cl.querySelector(".subs:not(.facet) button[data-v=todo]"); if (t) t.click(); });
          var h = document.createElement("div"); h.className = "cat-shop"; h.textContent = "Comprar por subcategor\u00eda";
          sb.parentNode.insertBefore(bv, sb); sb.parentNode.insertBefore(h, sb);
        }
        if (bv) { bv.className = "cat-vertodo" + (on && on.getAttribute("data-v") === "todo" ? " on" : ""); bv.innerHTML = "<span>Ver todo en " + esc(ck ? ck.name : "esta categor\u00eda") + "</span><span aria-hidden=\"true\">\u2192</span>"; }
        sb.querySelectorAll("button[data-v]").forEach(function (b) {
          if (b.getAttribute("data-v") !== "todo" && !b.querySelector(".sub-th") && ck && ck.img) { var i = document.createElement("img"); i.className = "sub-th"; i.alt = ""; i.src = ck.img; i.onerror = function () { i.remove(); }; b.insertBefore(i, b.firstChild); }
        });
      }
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
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest("[data-api=register]"); if (!b) return;
    var ae = document.getElementById("ae"), ph = document.getElementById("aph"); if (!ae || !ph || ae.value.trim()) return;
    var d = ph.value.replace(/\D/g, "");
    if (d.length < 7 || d.length > 15) { var er = document.getElementById("aErr"); if (er) er.textContent = "Escribe tu tel\u00e9fono o un correo."; ev.preventDefault(); ev.stopImmediatePropagation(); return; }
    ae.value = d + "@tel.crixobay.local"; setTimeout(function () { ae.value = ""; }, 0);
  }, true);
  /* ===== AVISOS: al salir de la tienda, un recordatorio con lo ultimo que miro ===== */
  var AV = "crixo-av", AVT = "crixo-av-t";
  function avGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function avSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* nada */ } }
  function avOk() { return "Notification" in window && "serviceWorker" in navigator; }
  function avChip() {
    if (!avOk() || Notification.permission !== "default" || avGet(AV) === "no" || document.getElementById("crixo-avchip") || !leer().length) return;
    var d = document.createElement("div"); d.id = "crixo-avchip"; d.setAttribute("role", "dialog");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:84px;z-index:9998;background:#fff;color:#14213d;border:1px solid #cdd8f3;border-radius:16px;padding:12px 14px;box-shadow:0 8px 28px rgba(18,87,224,.22);font-size:15px";
    d.innerHTML = '<div style="font-weight:700;margin-bottom:6px">🔔 ¿Quieres avisos?</div><div style="margin-bottom:10px">Te recordamos tu pedido y te enseñamos lo que te puede gustar.</div><div style="display:flex;gap:8px"><button type="button" data-av="si" style="flex:1;padding:10px;border-radius:10px;border:0;background:#1257e0;color:#fff;font-weight:600">Activar avisos</button><button type="button" data-av="no" style="padding:10px 14px;border-radius:10px;border:1px solid #cdd8f3;background:#fff;color:#14213d">Ahora no</button></div>';
    d.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-av]"); if (!t) return;
      if (t.getAttribute("data-av") === "no") { avSet(AV, "no"); d.remove(); return; }
      try { Promise.resolve(Notification.requestPermission()).then(function (p) { avSet(AV, p === "granted" ? "si" : "no"); d.remove(); }, function () { d.remove(); }); } catch (e) { d.remove(); }
    });
    document.body.appendChild(d);
  }
  function avSalir() {
    if (!avOk() || Notification.permission !== "granted") return;
    if (Date.now() - Number(avGet(AVT) || 0) < 6 * 3600 * 1000) return;
    var l = leer(), x = l[0], body, url = "./";
    if (x) { body = "¿Sigues buscando «" + x.n + "»? Termina tu compra en CRIXOBAY." + (l[1] ? " También te puede gustar «" + l[1].n + "»." : ""); url = "./#/producto/" + encodeURIComponent(x.id); }
    else body = "Tu pedido te espera. ¿Seguimos comprando en CRIXOBAY?";
    avSet(AVT, String(Date.now()));
    navigator.serviceWorker.ready.then(function (r) { return r.showNotification("CRIXOBAY", { body: body, icon: "icon-192.png", badge: "icon-192.png", tag: "crixo-vuelve", data: { url: url } }); }).catch(function () { /* nada */ });
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") avSalir(); });
  window.addEventListener("pagehide", avSalir);
  /* si falla una foto de categoria, se pone un dibujo en su lugar */
  document.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && t.closest && t.closest(".qc-bub,.cat-img") && !t.__fb) {
      t.__fb = 1; t.src = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#eaf1ff'/><rect x='28' y='30' width='44' height='40' rx='6' fill='none' stroke='#1257e0' stroke-width='5'/></svg>");
    }
  }, true);
  /* ===== ADMIN · CATALOGO: editar precio y subir fotos de cada producto ===== */
  var QX = { busy: false };
  function qe(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function qestilo() {
    if (document.getElementById("crixo-admin")) return;
    var s = document.createElement("style"); s.id = "crixo-admin";
    s.textContent = ".qx-box{margin:10px 0;padding:12px;border:1px dashed #b9c8ee;border-radius:14px;background:#f7faff}.qx-box label{display:block;font-weight:600}.qx-row{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap}.qx-row label{flex:1;min-width:140px}.qx-t{margin:12px 0 6px;font-weight:700}.qx-fotos{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.qx-th{border:1px solid #d5def5;border-radius:12px;padding:6px;background:#fff;text-align:center}.qx-th .qx-im{height:110px;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:8px;background:#eef2fb}.qx-th img{max-width:100%;max-height:100%;object-fit:contain}.qx-th .qx-b{display:flex;gap:4px;justify-content:center;margin-top:6px;flex-wrap:wrap}.qx-th button,.qx-add{border:1px solid #1257e0;background:#fff;color:#1257e0;border-radius:10px;padding:6px 9px;font-size:14px}.qx-th .qx-pr{display:block;font-size:13px;font-weight:700;color:#0b7a35}.qx-th .qx-x{border-color:#b3261e;color:#b3261e}.qx-add{margin-top:8px;width:100%;padding:10px;font-weight:600}.qx-msg{margin-top:8px;font-size:14px;min-height:18px}.qx-hint{font-size:14px;color:#52607a;margin:10px 0 0}.qx-st{border:1px solid #d5def5;border-radius:12px;padding:8px;background:#fff;margin-bottom:8px}.qx-sl{font-weight:600;margin-bottom:6px}.qx-sr{display:flex;gap:6px;align-items:center}.qx-sr button{border:1px solid #1257e0;background:#fff;color:#1257e0;border-radius:10px;padding:8px 12px;font-size:15px}.qx-sr .qx-pm{width:46px;height:46px;font-size:24px;line-height:1;padding:0}.qx-sin{flex:1;min-width:0;width:80px}";
    (document.head || document.documentElement).appendChild(s);
  }
  function qmsg(card, t, mala) { var m = card.querySelector(".qx-msg"); if (m) { m.textContent = t; m.style.color = mala ? "#b3261e" : "#0b7a35"; } }
  function qvar(v) { var o = v.options; if (typeof o === "string") { try { o = JSON.parse(o); } catch (e) { /* nada */ } } var t = o && typeof o === "object" ? Object.keys(o).map(function (k) { return o[k]; }).join(" · ") : String(o || ""); return t || "Única"; }
  function qstock(p) {
    var vs = p.variants || []; if (!vs.length) return "";
    return '<div class="qx-t">Stock</div>' + vs.map(function (v) {
      var s = v.stock | 0, r = v.reserved | 0;
      return '<div class="qx-st" data-v="' + qe(v.id) + '" data-s="' + s + '" data-r="' + r + '"><div class="qx-sl">' + qe(qvar(v)) + ' · <span class="qx-n">' + s + '</span> en almacén' + (r ? " (" + r + " reservadas)" : "") + '</div><div class="qx-sr"><button class="qx-pm" data-q="vminus" aria-label="Bajar 1">−</button><button class="qx-pm" data-q="vplus" aria-label="Subir 1">+</button><input class="qx-sin" inputmode="numeric" placeholder="Nº fijo"><button data-q="vfix">Fijar</button></div></div>';
    }).join("");
  }
  function qmover(card, row, a) {
    if (row.getAttribute("data-busy")) return;
    var api = window.CRIXO_API, vid = row.getAttribute("data-v"), cur = parseInt(row.getAttribute("data-s"), 10) || 0, res = parseInt(row.getAttribute("data-r"), 10) || 0, delta;
    if (a === "vplus") delta = 1;
    else if (a === "vminus") { if (cur - 1 < res) return qmsg(card, cur <= 0 ? "Ya está en 0." : "Hay " + res + " reservadas: no se puede bajar más.", true); delta = -1; }
    else {
      var raw = (row.querySelector(".qx-sin").value || "").replace(/[\s.,]/g, "");
      if (!/^\d+$/.test(raw)) return qmsg(card, "Escribe el número de unidades, por ejemplo 25.", true);
      var n = parseInt(raw, 10);
      if (n > 1000000) return qmsg(card, "Ese número es demasiado grande.", true);
      if (n < res) return qmsg(card, "No puede quedar por debajo de las " + res + " reservadas.", true);
      delta = n - cur; if (delta === 0) return qmsg(card, "Ya tiene " + n + " unidades.");
    }
    var body = delta > 0 ? { variant_id: vid, kind: "entrada", qty: delta, reason: "Stock subido desde el panel" } : { variant_id: vid, kind: "ajuste", qty: delta, reason: "Stock bajado desde el panel" };
    row.setAttribute("data-busy", "1"); qmsg(card, "Guardando stock…");
    api.req("POST", "/inventory/movements", body).then(function (r) {
      var s = r && r.stock != null ? r.stock : cur + delta, rs = r && r.reserved != null ? r.reserved : res;
      row.setAttribute("data-s", s); row.setAttribute("data-r", rs); row.querySelector(".qx-n").textContent = s;
      var inp = document.getElementById("st-" + vid), fila = inp && inp.closest(".ap-row");
      if (fila) { var bb = fila.querySelector("b"); if (bb) bb.textContent = r && r.available != null ? r.available : s - rs; var mu = fila.querySelector(".ap-muted"); if (mu) mu.textContent = "(" + s + " en almacén, " + rs + " reservadas)"; }
      var fi = row.querySelector(".qx-sin"); if (fi) fi.value = "";
      qmsg(card, "Stock guardado: " + s + " unidades.");
    }).catch(function (e) { qmsg(card, e.message, true); }).then(function () { row.removeAttribute("data-busy"); });
  }
  function edsubs(cat, sel) {
    var c = nqcats().filter(function (x) { return x.id === cat; })[0], lst = ((c && c.subs) || []).filter(function (z) { return z && z[0] && String(z[0]).charAt(0) !== "_"; }), esta = !sel || lst.some(function (z) { return z[0] === sel; });
    return '<option value="">Sin subsección</option>' + (esta ? "" : '<option value="' + qe(sel) + '" selected>' + qe(sel) + "</option>") + lst.map(function (z) { return '<option value="' + qe(z[0]) + '"' + (z[0] === sel ? " selected" : "") + ">" + qe(z[1]) + "</option>"; }).join("");
  }
  function qedit(p, abierto) {
    var cs = nqcats(), cat = p.category || "", ops = cs.map(function (c) { return '<option value="' + qe(c.id) + '"' + (c.id === cat ? " selected" : "") + ">" + qe(c.name) + "</option>"; }).join("");
    if (cat && !cs.some(function (c) { return c.id === cat; })) ops = '<option value="' + qe(cat) + '" selected>' + qe(cat) + "</option>" + ops;
    return '<details class="qx-ed"' + (abierto ? " open" : "") + '><summary>✏️ Editar: datos, descripción, 📺 vídeo y ⭐ valoraciones</summary>' +
      '<label>Nombre<input class="ed-name" maxlength="120" value="' + qe(p.name) + '"></label>' +
      '<label>Marca (opcional)<input class="ed-brand" maxlength="60" value="' + qe(p.brand || "") + '"></label>' +
      '<label>Descripción pública (la ve el cliente)<textarea class="ed-desc" maxlength="3000" placeholder="Qué es, qué incluye, garantía, ventajas…">' + qe(p.description || "") + "</textarea></label>" +
      '<label>Nota interna (solo la ve el equipo, el cliente no)<textarea class="ed-nota" maxlength="1500" placeholder="Proveedor, dónde está, detalles para el equipo…">' + qe((p.extra && p.extra.nota_interna) || "") + "</textarea></label>" +
      '<label>Vídeo del producto (enlace de YouTube o de un vídeo)<input class="ed-video" maxlength="400" inputmode="url" placeholder="https://…" value="' + qe((p.extra && p.extra.video) || "") + '"></label>' +
      '<label>Sección<select class="ed-cat">' + ops + "</select></label>" +
      '<label>Subsección<select class="ed-sub">' + edsubs(cat, p.sub || "") + "</select></label>" +
      '<button class="ap-b" data-q="datos">Guardar datos</button>' +
      '<div class="qx-val"><button type="button" class="ap-b" data-q="valoraciones" style="background:#555">⭐ Ver valoraciones de este producto</button><div class="qx-vl"></div></div></details>';
  }
  function qpintar(card, p) {
    var imgs = (p.images || []).slice().sort(function (a, b) { return (a.position || 0) - (b.position || 0); }), box = card.querySelector(".qx-box"), api = window.CRIXO_API;
    card.setAttribute("data-qid", p.id);
    var abierto = !!(card.querySelector(".qx-box .qx-ed[open]")), esAdmin = !api || !api.role || api.role() === "administrador", bloq = !esAdmin && p.status === "publicado" && p.price > 0;
    var h = (bloq ? '<p class="qx-hint">🔒 Precio publicado: <b>' + p.price + ' XAF</b>. Ya solo el administrador puede cambiar el precio y las existencias.</p>' : '<div class="qx-row"><label>Precio (XAF)<input class="qx-pin" inputmode="numeric" placeholder="Sin precio" value="' + (p.price > 0 ? p.price : "") + '"></label><button class="ap-b" data-q="price">Guardar precio</button></div>' + (esAdmin ? "" : '<p class="qx-hint">Al guardar el precio, el administrador recibe un aviso. Después ya no podrás cambiarlo.</p>')) + qedit(p, abierto) +
      '<div class="qx-t">Fotos (' + imgs.length + "/5) · la primera es la principal</div><div class=\"qx-fotos\">" +
      imgs.map(function (im, i) {
        return '<div class="qx-th" data-img="' + qe(im.id) + '"><div class="qx-im"><img src="' + qe(im.url) + '" alt=""></div>' + (i === 0 ? '<span class="qx-pr">★ Principal</span>' : '<div class="qx-b"><button data-q="main">★ Principal</button></div>') +
          '<div class="qx-b">' + (i > 0 ? '<button data-q="left" aria-label="Mover antes">◀</button>' : "") + (i < imgs.length - 1 ? '<button data-q="right" aria-label="Mover después">▶</button>' : "") + '<button class="qx-x" data-q="del">Quitar</button></div></div>';
      }).join("") + "</div>" +
      (imgs.length < 5 ? '<button class="qx-add" data-q="pick">+ Añadir foto (' + (5 - imgs.length) + " libres)</button>" : '<p class="qx-hint">Ya tiene 5 fotos. Quita una para añadir otra.</p>') +
      (bloq ? "" : qstock(p)) + '<input class="qx-file" type="file" accept="image/*" multiple hidden>' + (bloq ? "" : '<button class="qx-borrar" data-q="borrar">Eliminar este producto</button>') + '<div class="qx-msg" role="status"></div>';
    if (!box) { box = document.createElement("div"); box.className = "qx-box"; var ref = card.querySelector(".ap-muted"); if (ref && ref.nextSibling) card.insertBefore(box, ref.nextSibling); else card.appendChild(box); }
    box.innerHTML = h;
  }
  function qrecargar(card) {
    var api = window.CRIXO_API, id = card.getAttribute("data-qid");
    return qpedir().then(function (r) { var p = (r.products || []).filter(function (x) { return x.id === id; })[0]; if (p) { card._qp = p; qpintar(card, p); } });
  }
  function qcards(panel) {
    return Array.prototype.filter.call(panel.querySelectorAll(".ap-card"), function (c) { return !c.classList.contains("qx-new") && !c.querySelector("#np-name"); });
  }
  function qpedir() { return window.CRIXO_API.req("GET", "/admin/products?limit=200"); }
  function qstyle3() {
    if (document.getElementById("crixo-admin3")) return;
    var s = document.createElement("style"); s.id = "crixo-admin3";
    s.textContent = ".qx-borrar{display:block;width:100%;margin:12px 0 4px;padding:11px;border:1px solid #e3b4b0;border-radius:12px;background:#fff5f4;color:#b3261e;font-weight:800;font-size:14px}.qx-borrar:disabled{opacity:.5}.qx-sb{position:sticky;top:0;z-index:5;margin:10px 0;padding:10px;border:1px solid #c9d3ec;border-radius:14px;background:#fff;box-shadow:0 4px 14px rgba(20,40,90,.08)}.qx-sb input,.qx-sb select{width:100%;box-sizing:border-box;font:inherit;padding:11px;border:1px solid #c9d3ec;border-radius:10px;background:#fff}.qx-sb select{margin-top:8px}.qx-cnt{margin-top:6px;font-size:13px;color:#5a6b8c}.qx-ed{margin:10px 0;border:1px solid #d5def5;border-radius:12px;padding:6px 10px;background:#fff}.qx-ed summary{font-weight:700;cursor:pointer;padding:6px 0}.qx-ed label{display:block;font-weight:600;margin-top:10px}.qx-ed input,.qx-ed select,.qx-ed textarea{width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #c9d3ec;border-radius:10px;background:#fff}.qx-ed textarea{min-height:110px;resize:vertical}.qx-ed .ap-b{margin-top:12px;width:100%}.ap-card.qx-off{display:none!important}";
    (document.head || document.documentElement).appendChild(s);
  }
  function qbuscador(panel, primera) {
    if (panel.querySelector(".qx-sb")) return;
    qstyle3();
    var b = document.createElement("div"); b.className = "qx-sb";
    b.innerHTML = '<input id="qx-q" type="search" placeholder="Buscar producto (ej. cod, gta, airpods, peluca)…" autocomplete="off" aria-label="Buscar producto" value="' + qe(QX.q || "") + '"><select id="qx-f" aria-label="Filtrar"><option value="">Todos los productos</option><option value="sinprecio">Solo sin precio</option><option value="sinfoto">Solo sin foto</option><option value="oculto">Solo ocultos o borradores</option></select><div class="qx-cnt" role="status"></div>';
    primera.parentNode.insertBefore(b, primera);
    b.querySelector("#qx-f").value = QX.f || "";
  }
  function qfiltrar() {
    var panel = document.getElementById("apiPanel"), box = panel && panel.querySelector(".qx-sb"); if (!box) return;
    var q = box.querySelector("#qx-q").value, f = box.querySelector("#qx-f").value, cards = qcards(panel), QS = window.__crixoQS, n = 0, vivos = [], ok = null;
    QX.q = q; QX.f = f;
    cards.forEach(function (c) { if (c._qp) vivos.push(c._qp); });
    if (q.trim() && QS) { var hit = QS.buscar(vivos, q); ok = typeof Set === "function" ? new Set(hit) : hit; }
    cards.forEach(function (c) {
      var p = c._qp, ver = true;
      if (q.trim()) { if (p && ok) ver = ok.has ? ok.has(p) : ok.indexOf(p) >= 0; else { var t = (c.textContent || "").toLowerCase(); ver = t.indexOf(q.trim().toLowerCase()) >= 0; } }
      if (ver && f && p) {
        if (f === "sinprecio") ver = !(p.price > 0);
        else if (f === "sinfoto") ver = !(p.images && p.images.length);
        else if (f === "oculto") ver = p.status !== "publicado";
      }
      c.classList.toggle("qx-off", !ver); if (ver) n++;
    });
    var cn = box.querySelector(".qx-cnt"); if (cn) cn.textContent = (q.trim() || f) ? "Mostrando " + n + " de " + cards.length + " productos" : cards.length + " productos";
  }
  function adminCat() {
    var api = window.CRIXO_API, panel = document.getElementById("apiPanel");
    if (!api || !api.req || !panel || QX.busy) return;
    if (!panel.querySelector("#np-name")) return;
    try { if (window.__crixoIphPanel) window.__crixoIphPanel(panel); } catch (e) { /* nada */ }
    try { if (window.__crixoShPanel) window.__crixoShPanel(panel); } catch (e) { /* nada */ }
    if (QX.fallo && Date.now() - QX.fallo < 20000) return;
    var cards = qcards(panel); if (!cards.length) return;
    qestilo(); qbuscador(panel, cards[0]);
    var nuevos = cards.filter(function (c) { return !c.getAttribute("data-qx"); });
    if (!nuevos.length) { qfiltrar(); return; }
    QX.busy = true;
    qpedir().then(function (r) {
      var libres = (r.products || []).slice();
      cards.forEach(function (c) {
        if (c._qp) { var h = libres.indexOf(c._qp); if (h >= 0) libres.splice(h, 1); return; }
        var nm = ((c.querySelector(".ap-row b") || {}).textContent || "").trim(), k = -1, z;
        for (z = 0; z < libres.length; z++) if (libres[z].name === nm) { k = z; break; }
        if (k >= 0) { c._qp = libres.splice(k, 1)[0]; c.setAttribute("data-qid", c._qp.id); }
      });
      var malo = "";
      nuevos.forEach(function (c) { if (c._qp && c.isConnected) { c.setAttribute("data-qx", "1"); try { qpintar(c, c._qp); } catch (e) { malo = malo || (e && e.message) || "error"; } } });
      qfiltrar();
      if (malo) { QX.fallo = Date.now(); var k1 = panel.querySelector(".qx-cnt"); if (k1) k1.textContent = "⚠️ Algún producto no se pudo preparar para editar (" + malo + "). Avísame y lo arreglo."; }
    }).catch(function (e) { QX.fallo = Date.now(); var k2 = panel.querySelector(".qx-cnt"); if (k2) k2.textContent = "⚠️ No se pudo cargar el editor de precios y fotos: " + ((e && e.message) || "sin conexión") + ". Vuelve a abrir el panel."; }).then(function () { QX.busy = false; });
  }
  function qreducir(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, 1100 / Math.max(w, h)), c = document.createElement("canvas"), x;
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        var q = 0.86, intentar = function () { c.toBlob(function (b) { if (!b) return no(new Error("No se pudo preparar la foto.")); if (b.size > 560 * 1024 && q > 0.4) { q -= 0.12; return intentar(); } if (b.size > 590 * 1024) return no(new Error("La foto es demasiado grande.")); ok(b); }, "image/jpeg", q); };
        intentar();
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error("No se pudo leer esa foto. Prueba con otra.")); };
      im.src = url;
    });
  }
  function qsubir(card, files) {
    var api = window.CRIXO_API, id = card.getAttribute("data-qid"), n = card.querySelectorAll(".qx-th").length, lista = Array.prototype.slice.call(files).slice(0, Math.max(0, 5 - n)), i = 0;
    if (!lista.length) return qmsg(card, "Ya tiene 5 fotos. Quita una primero.", true);
    var sig = function () {
      if (i >= lista.length) return qrecargar(card).then(function () { qmsg(card, "Listo: foto guardada. Ya se ve en la tienda."); });
      qmsg(card, "Subiendo foto " + (i + 1) + " de " + lista.length + "…");
      return qreducir(lista[i]).then(function (b) {
        return fetch(api.base + "/products/" + encodeURIComponent(id) + "/photos", { method: "POST", headers: { authorization: "Bearer " + api.token(), "content-type": "image/jpeg" }, body: b }).then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { /* nada */ } if (!r.ok) throw new Error((j && j.mensaje) || "No se pudo subir la foto."); }); }, function () { throw new Error("No hay conexión con el servidor."); });
      }).then(function () { i++; return sig(); });
    };
    sig().catch(function (e) { qrecargar(card).then(function () { qmsg(card, e.message, true); }, function () { qmsg(card, e.message, true); }); });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest("[data-q]"); if (!b) return;
    var card = b.closest(".ap-card"), api = window.CRIXO_API; if (!card || !api) return;
    var a = b.getAttribute("data-q"), id = card.getAttribute("data-qid"), th = b.closest(".qx-th"), ids = Array.prototype.map.call(card.querySelectorAll(".qx-th"), function (t) { return t.getAttribute("data-img"); });
    var ordenar = function (nuevo) { qmsg(card, "Guardando orden…"); return api.req("PUT", "/products/" + id + "/images/order", { ids: nuevo }).then(function () { return qrecargar(card); }).then(function () { qmsg(card, "Orden guardado."); }).catch(function (e) { qmsg(card, e.message, true); }); };
    if (a === "vminus" || a === "vplus" || a === "vfix") { var fila = b.closest(".qx-st"); if (fila) qmover(card, fila, a); return; }
    if (a === "borrar") {
      var nombre = (card._qp && card._qp.name) || "este producto";
      if (!window.confirm("¿Eliminar «" + nombre + "»?\n\nSe borrará con sus fotos y no se puede deshacer. Si ya se ha vendido alguna vez, solo se ocultará de la tienda.")) return;
      b.disabled = true; qmsg(card, "Eliminando…");
      return api.req("DELETE", "/products/" + id).then(function (r) {
        if (r && r.hidden) { b.disabled = false; qmsg(card, r.message || "Se ha ocultado de la tienda."); return; }
        if (card.parentNode) card.parentNode.removeChild(card);
        try { qfiltrar(); } catch (e) { /* nada */ }
      }).catch(function (e) { b.disabled = false; qmsg(card, e.message || "No se pudo eliminar.", true); });
    }
    if (a === "valoraciones") {
      var vl = b.parentNode.querySelector(".qx-vl"); vl.textContent = "Cargando…";
      api.req("GET", "/products/" + encodeURIComponent(card.getAttribute("data-qid")) + "/reviews").then(function (d) {
        var rs = (d && d.reviews) || [], n = rs.length, avg = n ? rs.reduce(function (t, r) { return t + (+r.stars || 0); }, 0) / n : 0;
        vl.innerHTML = n ? '<p><b>' + avg.toFixed(1) + ' ★</b> · ' + n + ' valoración' + (n === 1 ? "" : "es") + '</p>' + rs.map(function (r) { return '<div style="border-top:1px solid #ddd;padding:6px 0"><b>' + "★".repeat(+r.stars || 0) + "☆".repeat(5 - (+r.stars || 0)) + "</b> " + qe(r.name || "Cliente") + (r.body ? "<br>" + qe(r.body) : "") + "</div>"; }).join("") : "<p>Todavía no hay valoraciones. Solo pueden valorar los clientes que recibieron el producto.</p>";
      }).catch(function (e) { vl.textContent = e.message || "No se pudo cargar."; });
      return;
    }
    if (a === "pick") { var fi = card.querySelector(".qx-file"); if (fi) fi.click(); return; }
    if (a === "datos") {
      var ed = b.closest(".qx-ed"), nom = ed.querySelector(".ed-name").value.trim(), br = ed.querySelector(".ed-brand").value.trim(), ds = ed.querySelector(".ed-desc").value.trim(), ct = ed.querySelector(".ed-cat").value, sb = ed.querySelector(".ed-sub").value, nt = (ed.querySelector(".ed-nota") || { value: "" }).value.trim(), vd = (ed.querySelector(".ed-video") || { value: "" }).value.trim();
      if (vd && !/^https:\/\/[^\s]+$/i.test(vd)) return qmsg(card, "El enlace del vídeo debe empezar por https://", true);
      var ex = Object.assign({}, (card._qp && card._qp.extra) || {}); if (nt) ex.nota_interna = nt; else delete ex.nota_interna; if (vd) ex.video = vd; else delete ex.video;
      if (nom.length < 2) return qmsg(card, "El nombre no puede estar vacío.", true);
      qmsg(card, "Guardando datos…");
      return api.req("PATCH", "/products/" + id, { name: nom, brand: br || null, description: ds || null, category: ct, sub: sb || null, extra: ex }).then(function () {
        var tt = card.querySelector(".ap-row b"); if (tt) tt.textContent = nom;
        if (card._qp) { card._qp.name = nom; card._qp.brand = br || null; card._qp.description = ds || null; card._qp.category = ct; card._qp.sub = sb || null; card._qp.extra = ex; }
        qmsg(card, "Datos guardados. Ya se ven en la tienda."); qfiltrar();
      }).catch(function (e) { qmsg(card, e.message, true); });
    }
    if (a === "price") {
      var v = (card.querySelector(".qx-pin").value || "").replace(/[\s.,]/g, ""), n = parseInt(v, 10);
      if (!/^\d+$/.test(v) || !(n >= 0) || n > 100000000) return qmsg(card, "Escribe el precio con números, por ejemplo 27000.", true);
      qmsg(card, "Guardando precio…");
      return api.req("PATCH", "/products/" + id, { price: n, reason: "Precio cambiado desde el panel de administración" }).then(function (r) {
        if (r && r.requiere_autorizacion) return qmsg(card, "Enviado al administrador para que lo autorice.");
        var m = card.querySelector(".ap-muted"); if (m) m.textContent = api.fmt(n); qmsg(card, n > 0 ? "Precio guardado: " + api.fmt(n) : "Quedó sin precio (la tienda mostrará «precio por confirmar»).");
      }).catch(function (e) { qmsg(card, e.message, true); });
    }
    if (!th) return;
    var im = th.getAttribute("data-img"), pos = ids.indexOf(im);
    if (a === "main") { ids.splice(pos, 1); ids.unshift(im); return ordenar(ids); }
    if (a === "left" && pos > 0) { ids.splice(pos - 1, 0, ids.splice(pos, 1)[0]); return ordenar(ids); }
    if (a === "right" && pos < ids.length - 1) { ids.splice(pos + 1, 0, ids.splice(pos, 1)[0]); return ordenar(ids); }
    if (a === "del") {
      if (!window.confirm("¿Quitar esta foto del producto?")) return;
      qmsg(card, "Quitando foto…");
      return api.req("DELETE", "/products/" + id + "/images/" + encodeURIComponent(im)).then(function () { var resto = ids.filter(function (x) { return x !== im; }); return resto.length ? api.req("PUT", "/products/" + id + "/images/order", { ids: resto }) : null; }).then(function () { return qrecargar(card); }).then(function () { qmsg(card, "Foto quitada."); }).catch(function (e) { qmsg(card, e.message, true); });
    }
  }, true);
  document.addEventListener("change", function (ev) {
    var t = ev.target; if (!t || !t.classList) return;
    if (t.classList.contains("ed-cat")) { var sb = t.closest(".qx-ed").querySelector(".ed-sub"); sb.innerHTML = edsubs(t.value, ""); return; }
    if (t.id === "qx-f") { qfiltrar(); return; }
    if (!t.classList.contains("qx-file")) return;
    var card = t.closest(".ap-card"); if (!card || !t.files || !t.files.length) return;
    var fs = t.files; qsubir(card, fs); setTimeout(function () { try { t.value = ""; } catch (e) { /* nada */ } }, 0);
  }, true);
  var qtm = null;
  document.addEventListener("input", function (ev) { var t = ev.target; if (!t || t.id !== "qx-q") return; clearTimeout(qtm); qtm = setTimeout(qfiltrar, 120); }, true);
  /* la lista del panel pide hasta 200 productos (antes solo los 100 primeros) */
  try { var qf0 = window.fetch; if (typeof qf0 === "function") window.fetch = function (u, o) { try { if (typeof u === "string" && /\/admin\/products$/.test(u) && (!o || !o.method || o.method === "GET")) u += "?limit=200"; } catch (e) { /* nada */ } return qf0.call(this, u, o); }; } catch (e) { /* nada */ }
  /* ===== ADMIN · CATALOGO: formulario completo de «Nuevo producto» (22 dic 2026) ===== */
  function nqestilo() {
    if (document.getElementById("crixo-admin2")) return;
    var s = document.createElement("style"); s.id = "crixo-admin2";
    s.textContent = ".qx-new label{display:block;font-weight:600;margin-top:10px}.qx-new input:not([type=checkbox]):not([type=file]),.qx-new select,.qx-new textarea{width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #c9d3ec;border-radius:10px;background:#fff}.qx-new textarea{min-height:84px;resize:vertical}.qx-new .nq-chk{display:flex;gap:8px;align-items:center;font-weight:600;margin-top:10px}.qx-new .nq-chk input{width:20px;height:20px}.qx-new .nq-go{margin-top:14px;width:100%}.qx-new .qx-th .qx-im{height:90px}";
    (document.head || document.documentElement).appendChild(s);
  }
  function nqcats() { return ((window.CRIXO2 && window.CRIXO2.categories) || []).filter(function (c) { return c && c.id && !c.link; }); }
  function nqsubs(card) {
    var id = card.querySelector(".nq-cat").value, c = nqcats().filter(function (x) { return x.id === id; })[0], sel = card.querySelector(".nq-sub");
    sel.innerHTML = '<option value="">Sin subcategoría</option>' + ((c && c.subs) || []).filter(function (s) { return s && s[0] && String(s[0]).charAt(0) !== "_"; }).map(function (s) { return '<option value="' + qe(s[0]) + '">' + qe(s[1]) + "</option>"; }).join("");
  }
  function nqfotos(card) {
    var box = card.querySelector(".nq-fotos"), fs = card._files || [], pick = card.querySelector(".nq-pick");
    (card._urls || []).forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) { /* nada */ } }); card._urls = [];
    box.innerHTML = fs.map(function (f, i) {
      var u = URL.createObjectURL(f); card._urls.push(u);
      return '<div class="qx-th"><div class="qx-im"><img src="' + u + '" alt=""></div>' + (i === 0 ? '<span class="qx-pr">★ Principal</span>' : "") +
        '<div class="qx-b">' + (i > 0 ? '<button type="button" data-n="left" data-i="' + i + '" aria-label="Mover antes">◀</button>' : "") + (i < fs.length - 1 ? '<button type="button" data-n="right" data-i="' + i + '" aria-label="Mover después">▶</button>' : "") + '<button type="button" class="qx-x" data-n="del" data-i="' + i + '" aria-label="Quitar">✕</button></div></div>';
    }).join("");
    pick.textContent = fs.length < 5 ? "+ Añadir foto (" + (5 - fs.length) + " libres)" : "Ya hay 5 fotos";
    pick.disabled = fs.length >= 5;
  }
  function nqmsg(card, t, mala) { var m = card.querySelector(".qx-msg"); if (m) { m.textContent = t; m.style.color = mala ? "#b3261e" : "#0b7a35"; } }
  function nqsubirFoto(id, blob) {
    var api = window.CRIXO_API;
    return fetch(api.base + "/products/" + encodeURIComponent(id) + "/photos", { method: "POST", headers: { authorization: "Bearer " + api.token(), "content-type": "image/jpeg" }, body: blob }).then(function (r) {
      return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { /* nada */ } if (!r.ok) throw new Error((j && j.mensaje) || "No se pudo subir la foto."); });
    }, function () { throw new Error("No hay conexión con el servidor."); });
  }
  function nqenviar(card) {
    if (card._busy) return;
    var api = window.CRIXO_API, g = function (c) { var e = card.querySelector(c); return e ? e.value : ""; },
      num = function (v) { var n = parseInt(String(v || "").replace(/[\s.,]/g, ""), 10); return isNaN(n) ? 0 : n; };
    var name = g(".nq-name").trim(), category = g(".nq-cat"), price = num(g(".nq-price")), old = num(g(".nq-old"));
    if (name.length < 2) return nqmsg(card, "Escribe el nombre del producto.", true);
    if (!category) return nqmsg(card, "Elige la categoría.", true);
    if (old && price && old <= price) return nqmsg(card, "El precio anterior debe ser mayor que el precio actual (o déjalo vacío).", true);
    var inf = card.querySelector(".nq-inf").checked, stock = inf ? 999999 : num(g(".nq-stock"));
    if (!inf && String(g(".nq-stock")).trim() === "") return nqmsg(card, "Escribe las unidades que hay (o marca «Stock ilimitado»).", true);
    var sizes = []; g(".nq-sizes").split(",").forEach(function (z) { z = z.trim(); if (z && sizes.indexOf(z) < 0) sizes.push(z); });
    if (sizes.length > 60) return nqmsg(card, "Máximo 60 tallas.", true);
    var variants = sizes.length ? sizes.map(function (z) { return { options: { Talla: z }, stock: stock }; }) : [{ options: {}, stock: stock }];
    var quiere = g(".nq-status") !== "borrador", canPub = card.getAttribute("data-pub") === "1";
    var body = { name: name, category: category, kind: g(".nq-kind") || "normal", price: price, status: canPub ? (quiere ? "publicado" : "borrador") : (quiere ? "pendiente" : "borrador"), variants: variants };
    var br = g(".nq-brand").trim(), sub = g(".nq-sub"), ds = g(".nq-desc").trim();
    if (br) body.brand = br; if (sub) body.sub = sub; if (ds) body.description = ds; if (old) body.old_price = old;
    if (card.getAttribute("data-cost") === "1" && g(".nq-cost").trim() !== "") body.cost = num(g(".nq-cost"));
    var go = card.querySelector(".nq-go"), files = (card._files || []).slice();
    card._busy = true; go.disabled = true; nqmsg(card, "Creando el producto…");
    api.req("POST", "/products", body).then(function (r) {
      var id = r && r.product && r.product.id, i = 0, fallos = "";
      if (!id) throw new Error("El producto se creó, pero no pude leer su código. Mira el catálogo.");
      var vid = g(".nq-video").trim();
      if (vid) { if (/^https:\/\//.test(vid)) api.req("PATCH", "/products/" + encodeURIComponent(id), { extra: { video: vid } }).catch(function () { /* se puede poner luego en Editar */ }); }
      var sig = function () {
        if (i >= files.length) return;
        nqmsg(card, "Producto creado. Subiendo foto " + (i + 1) + " de " + files.length + "…");
        return qreducir(files[i]).then(function (b) { return nqsubirFoto(id, b); }).then(function () { i++; return sig(); });
      };
      return Promise.resolve(sig()).then(function () { return ""; }, function (e) { return "Producto creado, pero la foto " + (i + 1) + " falló: " + e.message + " Súbela desde su tarjeta más abajo."; }).then(function (aviso) {
        nqmsg(card, aviso || (canPub && quiere ? "Listo: producto publicado en la tienda." : quiere ? "Listo: queda pendiente de que el administrador lo apruebe." : "Listo: producto guardado oculto (borrador)."), !!aviso);
        setTimeout(function () { var t = document.querySelector('#apiPanel [data-p="tab"][data-t="catalog"]'); if (t) t.click(); }, aviso ? 4500 : 1400);
      });
    }).catch(function (e) { card._busy = false; go.disabled = false; nqmsg(card, (e && e.message) || "No se pudo crear el producto.", true); });
  }
  function qnuevo() {
    var panel = document.getElementById("apiPanel"), api = window.CRIXO_API;
    if (!panel || !api || !api.req) return;
    var np = panel.querySelector("#np-name"); if (!np) return;
    var orig = np.closest(".ap-card"); if (!orig || orig.getAttribute("data-qnew")) return;
    var C = nqcats(); if (!C.length) return;
    orig.setAttribute("data-qnew", "1"); orig.style.display = "none"; qestilo(); nqestilo();
    var b = orig.querySelector('[data-p="newprod"]'), canPub = true, canCost = !!orig.querySelector("#np-cost");
    var card = document.createElement("div"); card.className = "ap-card qx-new"; card.setAttribute("data-pub", canPub ? "1" : "0"); card.setAttribute("data-cost", canCost ? "1" : "0"); card._files = [];
    card.innerHTML = '<h3>Nuevo producto</h3>' +
      '<label>Nombre<input class="nq-name" maxlength="120" placeholder="Ej. Nike Air Force 1 blancas"></label>' +
      '<label>Marca (opcional)<input class="nq-brand" maxlength="60" placeholder="Ej. Nike, Samsung, Nivea"></label>' +
      '<label>Categoría<select class="nq-cat">' + C.map(function (c) { return '<option value="' + qe(c.id) + '">' + qe(c.name) + "</option>"; }).join("") + "</select></label>" +
      '<label>Subcategoría<select class="nq-sub"></select></label>' +
      '<label>Tipo de producto<select class="nq-kind"><option value="normal">Normal (físico nuevo)</option><option value="digital">Digital (código o tarjeta)</option><option value="segunda-mano">Segunda mano</option><option value="iphone">iPhone</option></select></label>' +
      '<label>Descripción (opcional)<textarea class="nq-desc" maxlength="3000" placeholder="Qué es, medidas, qué incluye, garantía…"></textarea></label>' +
      '<label>📺 Vídeo del producto (enlace de YouTube, opcional)<input class="nq-video" maxlength="400" inputmode="url" placeholder="https://www.youtube.com/watch?v=…"></label>' +
      '<div class="qx-row"><label>Precio (XAF)<input class="nq-price" inputmode="numeric" placeholder="Vacío = por confirmar"></label><label>Precio anterior (oferta)<input class="nq-old" inputmode="numeric" placeholder="Opcional"></label></div>' +
      (canCost ? '<label>Coste (XAF) · solo lo ves tú<input class="nq-cost" inputmode="numeric" placeholder="Opcional"></label>' : "") +
      '<label>Tallas separadas por coma (vacío si no tiene)<input class="nq-sizes" placeholder="S,M,L  ·  40,41,42"></label>' +
      '<div class="qx-row"><label>Unidades (por talla, o en total)<input class="nq-stock" inputmode="numeric" value="1"></label></div>' +
      '<label class="nq-chk"><input type="checkbox" class="nq-inf"> Stock ilimitado (no se agota)</label>' +
      '<div class="qx-t">Fotos (hasta 5) · la primera es la principal</div><div class="qx-fotos nq-fotos"></div>' +
      '<button type="button" class="qx-add nq-pick">+ Añadir foto (5 libres)</button><input class="nq-file" type="file" accept="image/*" multiple hidden>' +
      '<label>Qué hacer al crearlo<select class="nq-status">' + (canPub ? '<option value="publicado">Publicarlo ya en la tienda</option><option value="borrador">Guardarlo oculto (borrador)</option>' : '<option value="publicado">Publicarlo ya en la tienda</option><option value="borrador">Guardarlo oculto (borrador)</option>') + "</select></label>" +
      '<button type="button" class="ap-b nq-go">Crear producto</button><div class="qx-msg" role="status"></div>' +
      '<p class="qx-hint">Sin precio queda «por confirmar» y nadie puede comprarlo. Después puedes cambiar precio, fotos y stock en su tarjeta.</p>';
    orig.parentNode.insertBefore(card, orig);
    nqsubs(card); nqfotos(card);
    card.querySelector(".nq-cat").addEventListener("change", function () { nqsubs(card); });
    card.querySelector(".nq-inf").addEventListener("change", function (ev) { var s = card.querySelector(".nq-stock"); s.disabled = ev.target.checked; });
    card.querySelector(".nq-file").addEventListener("change", function (ev) {
      var fs = Array.prototype.slice.call(ev.target.files || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name || ""); });
      card._files = (card._files || []).concat(fs).slice(0, 5); nqfotos(card); setTimeout(function () { try { ev.target.value = ""; } catch (e) { /* nada */ } }, 0);
    });
    card.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("button"); if (!t || !card.contains(t)) return;
      if (t.classList.contains("nq-pick")) { card.querySelector(".nq-file").click(); return; }
      if (t.classList.contains("nq-go")) { nqenviar(card); return; }
      var n = t.getAttribute("data-n"), i = parseInt(t.getAttribute("data-i"), 10), fs = card._files;
      if (n === "del") fs.splice(i, 1); else if (n === "left" && i > 0) { var a = fs[i]; fs[i] = fs[i - 1]; fs[i - 1] = a; } else if (n === "right" && i < fs.length - 1) { var c = fs[i]; fs[i] = fs[i + 1]; fs[i + 1] = c; } else return;
      nqfotos(card);
    });
  }
  /* ---- Recepción del pedido (cliente y secretario) y WhatsApp por ciudad (23 dic 2026) ---- */
  var WA = { "Malabo": "+240555690956", "Bata": "+240555554168" };
  var RC = { orders: null, at: 0, busy: false, meDone: false };
  function rcBase() { return String(((window.CRIXO_CONFIG || {}).apiBase) || "").replace(/\/+$/, ""); }
  function rcTok() { try { return localStorage.getItem("crixo.api.token") || ""; } catch (e) { return ""; } }
  function rcApi(m, p, b) {
    var h = { "content-type": "application/json" }, t = rcTok(); if (t) h.authorization = "Bearer " + t;
    return fetch(rcBase() + p, { method: m, headers: h, body: b === undefined ? undefined : JSON.stringify(b) }).then(function (r) {
      return r.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (e) { /* nada */ } if (!r.ok) throw new Error((j && j.mensaje) || "No se pudo completar la operación."); return j; });
    }, function () { throw new Error("No hay conexión con el servidor. Revisa tu internet."); });
  }
  function rcToast(m) { try { window.CRIXO_HOOK().j(m); } catch (e) { try { alert(m); } catch (x) { /* nada */ } } }
  function rcCiudad() { try { return localStorage.getItem("crixo.city") || ""; } catch (e) { return ""; } }
  // Pedidos solo digitales (juegos, tarjetas, suscripciones): el WhatsApp es el del administrador
  var WA_ADMIN = "+23490961116954";
  function esDig(id) { try { var ps = (window.CRIXO2 && window.CRIXO2.products) || []; for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i].cat === "juegos" || ps[i].cat === "digital" || ps[i].kind === "digital"; } catch (e) { /* nada */ } return false; }
  function todoDig(items) { return !!(items && items.length) && items.every(function (x) { return esDig(x.id); }); }
  window.__crixoWa = function () {
    try {
      var H = window.CRIXO_HOOK && window.CRIXO_HOOK(), h = (location.hash || "").replace(/^#\/?/, "").split("/"), r = h[0];
      if (H && H.t) {
        if ((r === "carrito" || r === "pago") && todoDig(H.t.cart)) return WA_ADMIN;
        if (r === "confirmacion") { var no = decodeURIComponent(h.slice(1).join("/")), o = (H.t.orders || []).filter(function (x) { return x.no === no || x.no === "#" + no; })[0]; if (o && todoDig(o.items)) return WA_ADMIN; }
      }
      if (r === "producto" && esDig(decodeURIComponent(h[1] || ""))) return WA_ADMIN;
    } catch (e) { /* nada */ }
    return WA[rcCiudad()] || WA.Malabo;
  };
  function rcMe() {
    if (RC.meDone || !rcTok() || !rcBase()) return; RC.meDone = true;
    rcApi("GET", "/me").then(function (r) { var c = r && r.user && r.user.city; if (c) { try { localStorage.setItem("crixo.city", c); } catch (e) { /* nada */ } } }).catch(function () { RC.meDone = false; });
  }
  function rcLista(cb) {
    if (!rcTok() || !rcBase()) return; var n = Date.now();
    if (RC.orders && n - RC.at < 5000) return cb(RC.orders); if (RC.busy) return; RC.busy = true;
    rcApi("GET", "/orders").then(function (r) { RC.orders = (r && r.orders) || []; RC.at = Date.now(); RC.busy = false; cb(RC.orders); }).catch(function () { RC.busy = false; });
  }
  function rcEntregado(o) { return o && (o.status === "entregado" || o.status === "finalizado"); }
  function qrecibo() {
    rcMe();
    if (!/^#\/pedidos/.test(location.hash)) return;
    if (!document.querySelector("#view article.ord:not([data-qrc])")) return;
    rcLista(function (lista) {
      document.querySelectorAll("#view article.ord:not([data-qrc])").forEach(function (a) {
        a.setAttribute("data-qrc", "1");
        var m = /CRX-\d+/.exec(a.textContent || ""); if (!m) return;
        var o = lista.filter(function (x) { return x.code === m[0]; })[0]; if (!o) return;
        if (!o.received_at && !rcEntregado(o)) return;
        var box = document.createElement("div"); box.className = "retb qrc";
        box.innerHTML = o.received_at ? '<span class="pill ok">Recepción confirmada</span>' : '<button type="button" class="mini qrc-b" data-id="' + String(o.id).replace(/[^\w-]/g, "") + '">He recibido mi pedido</button>';
        a.insertBefore(box, a.querySelector(".ord-f") || null);
      });
    });
  }
  function qrecPanel() {
    var P = document.getElementById("apiPanel"); if (!P) return;
    var back = P.querySelector('[data-p="orders-back"]'); if (!back) { var v = P.querySelector(".qrc-p"); if (v) v.remove(); return; }
    var m = /CRX-\d+/.exec(P.textContent || ""); if (!m) return;
    var ya = P.querySelector(".qrc-p"); if (ya && ya.getAttribute("data-code") === m[0]) return; if (ya) ya.remove();
    var cod = m[0], marca = document.createElement("div"); marca.className = "ap-card qrc-p"; marca.setAttribute("data-code", cod); marca.style.display = "none";
    var card = P.querySelector(".ap-card"); if (!card) return; card.parentNode.insertBefore(marca, card.nextSibling);
    rcApi("GET", "/orders/" + encodeURIComponent(cod)).then(function (r) {
      var o = r && r.order; if (!o || !marca.parentNode) return;
      if (o.received_at) { var f = new Date(o.received_at).toLocaleString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); marca.innerHTML = '<h3>Recepción del pedido</h3><p>Confirmada el ' + f + ' por ' + (o.received_by === o.customer_id ? "el cliente" : "el equipo") + '.</p>'; marca.style.display = ""; }
      else if (rcEntregado(o)) { marca.innerHTML = '<h3>Recepción del pedido</h3><p>El cliente aún no ha confirmado que lo recibió. Confírmalo tú solo si has comprobado que lo tiene.</p><button type="button" class="ap-b qrc-pb" data-id="' + String(o.id).replace(/[^\w-]/g, "") + '">Confirmar recepción</button>'; marca.style.display = ""; }
    }).catch(function () { /* nada */ });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest(".qrc-b, .qrc-pb"); if (!b || b.disabled) return;
    ev.preventDefault(); ev.stopPropagation();
    var staff = b.classList.contains("qrc-pb");
    if (!window.confirm(staff ? "¿Confirmas que el cliente ya tiene su pedido? Quedará anotado con tu nombre." : "¿Confirmas que ya tienes tu pedido en las manos?")) return;
    b.disabled = true;
    rcApi("POST", "/orders/" + encodeURIComponent(b.getAttribute("data-id")) + "/received", {}).then(function () {
      RC.orders = null; rcToast("Recepción confirmada. Gracias.");
      var box = b.parentNode; if (staff) { box.innerHTML = '<h3>Recepción del pedido</h3><p>Confirmada ahora por el equipo.</p>'; } else { box.innerHTML = '<span class="pill ok">Recepción confirmada</span>'; }
    }).catch(function (e) { b.disabled = false; rcToast(e.message || "No se pudo confirmar."); });
  }, true);
  (function () { var st = document.createElement("style"); st.textContent = '[data-act="ord-got"]{display:none!important}.qrc{margin-top:8px}.qrc-p h3{margin:0 0 6px}'; (document.head || document.documentElement).appendChild(st); })();

  var tm = null;
  function programar() { if (tm) return; tm = setTimeout(function () { tm = null; arreglos(); try { qrecibo(); } catch (e) { try { console.error("qrecibo Error", e && e.message); } catch (x) { /* nada */ } } try { qrecPanel(); } catch (e) { try { console.error("qrecPanel Error", e && e.message); } catch (x) { /* nada */ } } try { qnuevo(); } catch (e) { try { console.error("qnuevo Error", e && e.message); } catch (x) { /* nada */ } } try { adminCat(); } catch (e) { try { console.error("adminCat Error", e && e.message); } catch (x) { /* nada */ } } }, 80); }
  function iniciar() { estilo(); try { new MutationObserver(programar).observe(document.body, { childList: true, subtree: true }); } catch (e) { /* nada */ } window.addEventListener("hashchange", programar); arreglos(); }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
})();

/* ===== BUSCADOR INTELIGENTE (23 dic 2026): abreviaturas, sinonimos, faltas de ortografia ===== */
(function () {
  "use strict";
  var STOP = { of: 1, the: 1, de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, y: 1, and: 1, for: 1, para: 1, en: 1, con: 1, a: 1, s: 1 };
  /* cada grupo = palabras que significan lo mismo. Escribe en minusculas y sin tildes. */
  var GRUPOS = [
    ["cod", "call of duty"], ["mw", "modern warfare"], ["bo", "black ops"], ["gta", "grand theft auto"], ["rdr", "red dead redemption"],
    ["fifa", "fc", "ea sports fc", "ea fc"], ["re", "resident evil"], ["mk", "mortal kombat"], ["sf", "street fighter"], ["gow", "god of war"],
    ["tlou", "the last of us"], ["ac", "assassins creed", "assassin s creed"], ["fh", "forza horizon"], ["hzd", "horizon zero dawn"],
    ["ff", "final fantasy"], ["dbz", "dragon ball"], ["nfs", "need for speed"], ["sm", "spider man"], ["lol", "league of legends"],
    ["ps", "playstation"], ["ps5", "playstation 5"], ["ps4", "playstation 4"], ["ps3", "playstation 3"], ["xb", "xbox"], ["swt", "switch", "nintendo switch"], ["nin", "nintendo"],
    ["af1", "air force 1", "air force one"], ["aj", "air jordan", "jordan"], ["airpod", "airpods", "air pods"], ["iph", "iphone"], ["sams", "samsung"],
    ["cel", "celular", "movil", "telefono", "smartphone", "phone"],
    ["zapatillas", "zapatos", "tenis", "sneakers", "deportivas", "calzado"],
    ["cascos", "auriculares", "audifonos", "headphones", "earbuds"],
    ["peluca", "pelucas", "wig", "wigs", "extensiones", "cabello", "pelo"],
    ["crema", "locion", "body lotion"], ["juego", "juegos", "videojuego", "videojuegos", "game", "games"],
    ["consola", "consolas", "console"], ["mando", "control", "controller", "gamepad"], ["cargador", "charger"], ["funda", "case", "carcasa"], ["reloj", "watch"]
  ];
  var ALIAS = {};
  GRUPOS.forEach(function (g) { g.forEach(function (w) { ALIAS[w] = (ALIAS[w] || []).concat(g.filter(function (z) { return z !== w; })); }); });

  function nrm(s) { return String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/^ +| +$/g, ""); }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, p = [], c, t;
    for (j = 0; j <= n; j++) p[j] = j;
    for (i = 1; i <= m; i++) { c = [i]; for (j = 1; j <= n; j++) { t = p[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1); c[j] = Math.min(t, p[j] + 1, c[j - 1] + 1); } p = c; }
    return p[n];
  }
  function catName(id) { var C = (window.CRIXO2 && window.CRIXO2.categories) || [], i; for (i = 0; i < C.length; i++) if (C[i] && C[i].id === id) return C[i].name || ""; return ""; }
  function subName(cat, sub) {
    var S = (window.CRIXO2 && window.CRIXO2.subcats && window.CRIXO2.subcats[cat]) || [], i;
    for (i = 0; i < S.length; i++) if (S[i] && S[i][0] === sub) return S[i][1] || "";
    return "";
  }
  var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;
  function indice(p) {
    var cat = p.cat || p.category, st = p.status ? (p.status === "publicado" ? "publicado" : "oculto " + p.status) : "";
    var firma = [p.name, p.brand, p.short, p.desc, p.description, cat, p.sub, st].join("|"), c = CACHE && CACHE.get(p);
    if (c && c.f === firma) return c;
    var nombre = nrm([p.name, p.brand].join(" ")), ws = nrm([p.name, p.brand, catName(cat), subName(cat, p.sub)].join(" ")).split(" ").filter(function (w) { return w.length > 1 || /\d/.test(w); }), acr = {}, ini;
    var hay = nrm([p.name, p.brand, p.short, p.desc, p.description, catName(cat), subName(cat, p.sub), st].join(" "));
    ini = function (list) { var s = "", k; for (k = 0; k < list.length && k < 8; k++) { s += list[k].charAt(0); if (s.length >= 3) acr[s] = 1; } };
    var todas = nombre.split(" ").filter(Boolean); ini(todas); ini(todas.filter(function (w) { return !STOP[w]; }));
    c = { f: firma, hay: hay, sp: " " + hay, cond: hay.replace(/ /g, ""), words: ws, acr: acr };
    if (CACHE) CACHE.set(p, c);
    return c;
  }
  function tokOk(t, P) {
    if (t.length >= 3 ? P.hay.indexOf(t) >= 0 : P.sp.indexOf(" " + t) >= 0) return 3;
    var g = ALIAS[t], i, w, m;
    if (g) for (i = 0; i < g.length; i++) if (P.sp.indexOf(" " + g[i]) >= 0 || (g[i].length >= 4 && P.cond.indexOf(g[i].replace(/ /g, "")) >= 0)) return 2;
    if (t.length >= 3 && P.acr[t]) return 2;
    if (t.length >= 4) { m = t.length >= 8 ? 2 : 1; for (i = 0; i < P.words.length; i++) { w = P.words[i]; if (Math.abs(w.length - t.length) <= m && lev(t, w) <= m) return 1; } }
    return 0;
  }
  function puntuar(P, toks, nq, qc) {
    var best = 0, tot = 0, i, v, n = 0;
    if (nq.length >= 3 ? P.hay.indexOf(nq) >= 0 : P.sp.indexOf(" " + nq) >= 0) best = 100; else if (qc.length >= 4 && P.cond.indexOf(qc) >= 0) best = 90;
    for (i = 0; i < toks.length; i++) { if (STOP[toks[i]] && toks.length > 1) continue; v = tokOk(toks[i], P); if (!v) return best; tot += v; n++; }
    return n ? Math.max(best, 10 + tot) : best;
  }
  function buscar(lista, q) {
    var nq = nrm(q), toks, qc, out = [];
    if (!nq) return lista.slice();
    toks = nq.split(" "); qc = nq.replace(/ /g, "");
    lista.forEach(function (p, i) { if (!p) return; var s = puntuar(indice(p), toks, nq, qc); if (s > 0) out.push({ p: p, s: s, i: i }); });
    out.sort(function (a, b) { return b.s - a.s || a.i - b.i; });
    return out.map(function (x) { return x.p; });
  }
  window.__crixoQS = { buscar: buscar, nrm: nrm };

  /* ---- tienda: el buscador de arriba usa esto ---- */
  function consulta() { var m = /^#\/?buscar\/(.*)$/.exec(location.hash || ""); if (!m) return ""; try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; } }
  function filtro(arr, cb, th) {
    var orig = arr.filter(cb, th), src = "";
    try { src = Function.prototype.toString.call(cb); } catch (e) { return orig; }
    if (!/includes\(/.test(src) || !/\.name/.test(src)) return orig;
    var q = consulta(); if (!q) return orig;
    var res = buscar(arr, q), vistos = typeof Set === "function" ? new Set(res) : null;
    orig.forEach(function (p) { if (vistos ? !vistos.has(p) : res.indexOf(p) < 0) res.push(p); });
    return res;
  }
  function instalar(x) {
    if (!x || typeof x !== "object" || typeof Proxy !== "function") return;
    var ds = Object.getOwnPropertyDescriptor(x, "products");
    if (ds && ds.get && ds.get.__crixo) return;
    if (ds && !ds.configurable) return;
    var raw = x.products, prox = null, de = null;
    var get = function () {
      var arr = raw;
      if (!Array.isArray(arr) || !/^#\/?buscar\//.test(location.hash || "")) return arr;
      if (de !== arr) { prox = new Proxy(arr, { get: function (t, k) { if (k === "filter") return function (cb, th) { return filtro(t, cb, th); }; var v = t[k]; return typeof v === "function" ? v.bind(t) : v; } }); de = arr; }
      return prox;
    };
    get.__crixo = true;
    Object.defineProperty(x, "products", { configurable: true, enumerable: true, get: get, set: function (v) { raw = v; } });
  }
  try {
    var d = Object.getOwnPropertyDescriptor(window, "CRIXO2");
    if (d && d.set && d.get) {
      Object.defineProperty(window, "CRIXO2", { configurable: true, enumerable: true, get: d.get, set: function (x) { d.set.call(window, x); try { instalar(window.CRIXO2); } catch (e) { /* nada */ } } });
      try { instalar(window.CRIXO2); } catch (e) { /* nada */ }
    }
  } catch (e) { /* nada */ }
})();

/* === Sugerencias de búsqueda con foto bajo la barra de la tienda === */
(function () {
  "use strict";
  var tm = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function css() {
    if (document.getElementById("qs-css")) return;
    var s = document.createElement("style"); s.id = "qs-css";
    s.textContent = ".qs-sug{position:fixed;left:12px;right:12px;top:72px;max-width:640px;margin:0 auto;background:#fff;color:#0b1b3f;border:1px solid #d7deef;border-radius:16px;box-shadow:0 14px 34px rgba(10,30,90,.2);z-index:70;overflow:hidden;max-height:70vh;overflow-y:auto}.qs-sug[hidden]{display:none}.qs-it{display:flex;align-items:center;gap:12px;padding:9px 12px;text-decoration:none;color:inherit;border-bottom:1px solid #eef1f8}.qs-it:active,.qs-it:hover{background:#f2f6ff}.qs-im{flex:0 0 46px;width:46px;height:46px;border-radius:10px;background:#eef1f8;overflow:hidden}.qs-im img{width:100%;height:100%;object-fit:cover;display:block}.qs-tx{min-width:0;flex:1}.qs-nm{font-size:14px;font-weight:700;line-height:1.25;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.qs-sb{font-size:12px;color:#5b6785;margin-top:2px}.qs-all{display:block;padding:12px;text-align:center;font-weight:800;font-size:13px;color:#0a3fa0;text-decoration:none;background:#f7faff}";
    document.head.appendChild(s);
  }
  function caja() {
    var f = document.getElementById("sform"); if (!f) return null;
    var c = document.getElementById("qs-sug");
    if (!c || c.parentNode !== f) { if (c && c.parentNode) c.parentNode.removeChild(c); c = document.createElement("div"); c.id = "qs-sug"; c.className = "qs-sug"; c.hidden = true; c.setAttribute("role", "listbox"); f.appendChild(c); }
    return c;
  }
  function colocar(c) { var f = document.getElementById("sform"); if (!f) return; var r = f.getBoundingClientRect(); c.style.top = Math.round(r.bottom + 6) + "px"; }
  function ocultar() { var c = document.getElementById("qs-sug"); if (c) c.hidden = true; }
  function precio(p) { var n = Number(p.price) || 0; return n > 0 ? n.toLocaleString("es-ES").replace(/,/g, ".") + " XAF" : "Precio por confirmar"; }
  function pintar(q) {
    var c = caja(); if (!c) return;
    q = (q || "").trim();
    if (q.length < 2) { c.hidden = true; c.innerHTML = ""; return; }
    var QS = window.__crixoQS, ps, res = [];
    try { ps = window.CRIXO2 && window.CRIXO2.products; res = QS && ps ? QS.buscar(Array.prototype.slice.call(ps), q) : []; } catch (e) { res = []; }
    if (!res.length) { c.innerHTML = '<div class="qs-it" style="cursor:default"><div class="qs-tx"><div class="qs-nm">Sin resultados para «' + esc(q) + '»</div><div class="qs-sb">Prueba con otra palabra o pídenoslo por WhatsApp.</div></div></div>'; colocar(c); c.hidden = false; return; }
    c.innerHTML = res.slice(0, 6).map(function (p) {
      return '<a class="qs-it" role="option" href="#/producto/' + esc(p.id) + '"><span class="qs-im">' + (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy">' : "") + '</span><span class="qs-tx"><span class="qs-nm">' + esc(p.name) + '</span><span class="qs-sb">' + esc(precio(p)) + '</span></span></a>';
    }).join("") + '<a class="qs-all" href="#/buscar/' + encodeURIComponent(q) + '">' + (res.length > 6 ? "Ver los " + res.length + " resultados" : "Ver todos los resultados") + '</a>';
    colocar(c); c.hidden = false;
  }
  document.addEventListener("input", function (ev) {
    var t = ev.target; if (!t || t.id !== "q") return;
    css(); clearTimeout(tm); tm = setTimeout(function () { try { pintar(t.value); } catch (e) { /* nada */ } }, 90);
  });
  document.addEventListener("focusin", function (ev) { var t = ev.target; if (t && t.id === "q" && t.value && t.value.trim().length >= 2) { css(); try { pintar(t.value); } catch (e) { /* nada */ } } });
  document.addEventListener("click", function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest("#qs-sug a")) { ocultar(); var q = document.getElementById("q"); if (q) q.blur(); return; }
    if (!t.closest("#sform")) ocultar();
  });
  document.addEventListener("submit", function (ev) { if (ev.target && ev.target.id === "sform") ocultar(); }, true);
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") ocultar(); });
  window.addEventListener("hashchange", ocultar);
})();

/* === Fotos de categorias: esquinas redondeadas === */
(function () { try { var s = document.createElement("style"); s.id = "cat-css"; s.textContent = ".cat-img img{border-radius:12px;object-fit:cover}.qc-bub img{width:100%;height:100%;object-fit:cover;border-radius:inherit}.cat-img,.qc-bub{background:#fff!important}"; (document.head || document.documentElement).appendChild(s); } catch (e) { /* nada */ } })();

/* === Portada: las 4 diapositivas usan las imagenes de CRIXOBAY tal cual === */
(function () {
  "use strict";
  var MAPA = { s1: ["categorias", "Todo lo que buscas, en un solo lugar. Ver categorías"], s2: ["equipaciones", "Tu camiseta con tu nombre. Ver equipaciones"], s3: ["juegos", "Funcionan en EG y España. Ver juegos y tarjetas"], s4: ["encargos", "Te lo traemos desde fuera. Hacer un encargo"] };
  function css() {
    if (document.getElementById("hero-css")) return;
    var s = document.createElement("style"); s.id = "hero-css";
    s.textContent = ".slide.slide-img{display:block;padding:0;min-height:0;aspect-ratio:16/9;background:#061540;position:relative}.slide.slide-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.hero:has(.slide-img) .dots{bottom:6px}.hero:has(.slide-img) .dots button{width:6px;height:6px}.hero:has(.slide-img) .dots button.on{width:18px}";
    (document.head || document.documentElement).appendChild(s);
  }
  function poner() {
    try {
      var t = document.getElementById("track"); if (!t) return;
      Array.prototype.forEach.call(t.querySelectorAll("a.slide:not(.slide-img)"), function (a) {
        var k = ["s1", "s2", "s3", "s4"].filter(function (c) { return a.classList.contains(c); })[0], m = k && MAPA[k]; if (!m) return;
        css(); a.classList.add("slide-img"); a.setAttribute("aria-label", m[1]);
        a.innerHTML = '<img src="img/g/hero-' + m[0] + '.webp" alt="' + m[1] + '" decoding="async"' + (k === "s1" ? "" : ' loading="lazy"') + ">";
      });
    } catch (e) { /* nada */ }
  }
  try { new MutationObserver(poner).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { /* nada */ }
  poner();
})();

/* === Producto: aviso de juegos digitales, opiniones, vídeo y fotos que cambian cada 2 s === */
(function () {
  "use strict";
  var memo = {}, rot = {}, nuevo = { stars: 0 };
  function api() { var a = window.CRIXO_API; return a && a.on && a.req ? a : null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lista() { var ps = null; try { ps = window.CRIXO2 && window.CRIXO2.products; } catch (e) { ps = null; } return ps ? Array.prototype.slice.call(ps) : []; }
  function prod(id) { var l = lista(), i; for (i = 0; i < l.length; i++) if (String(l[i].id) === String(id)) return l[i]; return null; }
  function estrellas(n) { var r = Math.max(0, Math.min(5, Math.round(n))); return "★★★★★".slice(0, r) + "☆☆☆☆☆".slice(0, 5 - r); }
  function css() {
    if (document.getElementById("px-css")) return;
    var s = document.createElement("style"); s.id = "px-css";
    s.textContent = ".px-dig{margin:14px 0;padding:14px;border-radius:14px;background:#eef4ff;border:1px solid #c9dafc;color:#0b1b3f;font-size:14px;line-height:1.45}.px-dig b{display:block;margin-bottom:4px;font-size:15px}.px-dig p{margin:6px 0 0}.px-rv{margin-top:18px}.px-rv h3{margin:0 0 8px}.px-sum{display:flex;align-items:center;gap:10px;margin-bottom:10px}.px-big{font-size:30px;font-weight:800}.px-st{color:#f5a623;letter-spacing:1px}.px-item{padding:10px 0;border-top:1px solid #e3e8f4}.px-item small{color:#5b6785}.px-item p{margin:4px 0 0}.px-form{padding:12px;border:1px solid #d7deef;border-radius:14px;background:#f7faff;margin-bottom:10px}.px-pick button{font-size:30px;line-height:1;background:none;border:0;padding:2px 4px;color:#c3cbe0}.px-pick button.on{color:#f5a623}.px-form textarea{width:100%;box-sizing:border-box;margin:8px 0;padding:10px;border:1px solid #cdd6ee;border-radius:10px;min-height:70px;font:inherit}.px-send{width:100%;padding:12px;border:0;border-radius:12px;background:#0a3fa0;color:#fff;font-weight:800;font-size:15px}.px-send:disabled{opacity:.5}.px-msg{font-size:13px;margin-top:6px}.px-vid{margin-top:12px}.px-vid iframe,.px-vid video{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#000}";
    (document.head || document.documentElement).appendChild(s);
  }
  function embed(u) {
    var m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/))([A-Za-z0-9_-]{6,15})/.exec(u);
    if (m) return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" title="Vídeo del producto" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    if (/^https:\/\/[^\s]+\.(mp4|webm|mov)(\?[^\s]*)?$/i.test(u)) return '<video controls playsinline preload="metadata" src="' + esc(u) + '"></video>';
    return '<a href="' + esc(u) + '" target="_blank" rel="noopener">Ver el vídeo del producto</a>';
  }
  function aviso(tarjeta) {
    if (tarjeta) return '<div class="px-dig"><b>💳 Tarjeta digital con código</b>Esto no es una tarjeta física: recibes un código por WhatsApp para canjearlo en tu cuenta. Sin esperar envíos y sin aduanas.<p>Fíjate en la región de la tarjeta (indicada en el nombre) y te confirmamos por WhatsApp que el código es el correcto antes de que pagues.</p><p>Como cada código es único y se activa al canjearlo, no admitimos devoluciones una vez entregado. Por eso, si tienes cualquier duda, escríbenos antes y te ayudamos encantados.</p></div>';
    return '<div class="px-dig"><b>🎮 Juego digital con código de canjeo</b>Esto no es un juego físico: recibes un código para canjear en tu consola y descargarlo al momento. Sin esperar envíos y sin discos que se rayen o se pierdan.<p>Indica la región de tu consola al pedir (por ejemplo EU o USA) y te confirmamos por WhatsApp que el código es el correcto antes de que pagues.</p><p>Como cada código es único y se activa al canjearlo, no admitimos devoluciones una vez entregado. Por eso, si tienes cualquier duda, escríbenos antes y te ayudamos encantados.</p></div>';
  }
  function pintaOpiniones(box, id, d) {
    var rs = d.reviews || [], n = rs.length, avg = n ? rs.reduce(function (t, r) { return t + (+r.stars || 0); }, 0) / n : 0;
    var sum = box.querySelector(".px-sum"), list = box.querySelector(".px-list");
    sum.innerHTML = n ? '<span class="px-big">' + (Math.round(avg * 10) / 10) + '</span><span class="px-st">' + estrellas(avg) + "</span><small>" + n + (n === 1 ? " opinión" : " opiniones") + "</small>" : "<small>Todavía no hay opiniones. ¡Sé el primero en opinar cuando recibas tu pedido!</small>";
    list.innerHTML = rs.map(function (r) {
      var f = r.created_at ? new Date(r.created_at).toLocaleDateString("es-ES") : "";
      return '<article class="px-item"><b>' + esc(r.name || "Cliente") + '</b> <span class="px-st">' + estrellas(r.stars) + "</span> <small>" + esc(f) + "</small>" + (r.body ? "<p>" + esc(r.body) + "</p>" : "") + "</article>";
    }).join("");
  }
  function cargaOpiniones(box, id) {
    var a = api(); if (!a) return;
    a.req("GET", "/products/" + encodeURIComponent(id) + "/reviews").then(function (d) { memo["r" + id] = d; pintaOpiniones(box, id, d || {}); }).catch(function () { /* nada */ });
    var tok = ""; try { tok = localStorage.getItem("crixo.api.token") || ""; } catch (e) { tok = ""; }
    if (!tok) return;
    a.req("GET", "/products/" + encodeURIComponent(id) + "/my-review").then(function (m) {
      var f = box.querySelector(".px-form"); if (!f || !m) return;
      if (!m.can) { f.innerHTML = '<small>Solo pueden opinar los clientes que ya han recibido este producto.</small>'; return; }
      nuevo.stars = (m.mine && m.mine.stars) || 0;
      f.innerHTML = "<b>" + (m.mine ? "Cambia tu opinión" : "Cuéntanos qué tal fue") + '</b><div class="px-pick">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-px="s" data-n="' + i + '" class="' + (i <= nuevo.stars ? "on" : "") + '" aria-label="' + i + ' estrellas">★</button>'; }).join("") + '</div><textarea class="px-txt" maxlength="600" placeholder="Tu opinión (opcional)">' + esc((m.mine && m.mine.body) || "") + '</textarea><button type="button" class="px-send" data-px="send" data-id="' + esc(id) + '">Publicar mi opinión</button><div class="px-msg" role="status"></div>';
    }).catch(function () { /* nada */ });
  }
  function pagina() {
    try {
      var info = document.querySelector(".pdp-info"); if (!info || info.getAttribute("data-px")) return;
      var m = /^#\/producto\/([^/?]+)/.exec(location.hash || ""); if (!m) return;
      var id = decodeURIComponent(m[1]), p = prod(id), a = api(); info.setAttribute("data-px", "1"); css();
      if (p && (p.cat === "juegos" || p.cat === "digital")) { var dl = info.querySelector(".dl"), w = document.createElement("div"); w.innerHTML = aviso(p.cat === "digital"); if (dl) info.insertBefore(w.firstChild, dl); else info.appendChild(w.firstChild); }
      if (!a || !p || !p.api) return;
      var box = document.createElement("section"); box.className = "px-rv sec"; box.innerHTML = '<h3>Opiniones de clientes</h3><div class="px-sum"><small>Cargando…</small></div><div class="px-form"></div><div class="px-list"></div>';
      info.appendChild(box); if (memo["r" + id]) pintaOpiniones(box, id, memo["r" + id]); cargaOpiniones(box, id);
      a.req("GET", "/products/" + encodeURIComponent(id) + "/video").then(function (d) {
        if (!d || !d.video) return; var med = document.querySelector(".pdp-media"); if (!med || med.querySelector(".px-vid")) return;
        var v = document.createElement("div"); v.className = "px-vid"; v.innerHTML = embed(d.video); med.appendChild(v);
      }).catch(function () { /* nada */ });
    } catch (e) { /* nada */ }
  }
  var pend = 0;
  try { new MutationObserver(function () { if (pend) return; pend = 1; (window.requestAnimationFrame || setTimeout)(function () { pend = 0; pagina(); }); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { /* nada */ }
  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("[data-px]") : null; if (!t) return;
    var box = t.closest(".px-form"); if (!box) return;
    if (t.getAttribute("data-px") === "s") { nuevo.stars = +t.getAttribute("data-n") || 0; Array.prototype.forEach.call(box.querySelectorAll(".px-pick button"), function (b) { b.classList.toggle("on", (+b.getAttribute("data-n")) <= nuevo.stars); }); return; }
    if (t.getAttribute("data-px") === "send") {
      var msg = box.querySelector(".px-msg"), id = t.getAttribute("data-id"), a = api();
      if (!nuevo.stars) { msg.textContent = "Elige de 1 a 5 estrellas."; msg.style.color = "#b3261e"; return; }
      t.disabled = true; msg.textContent = "Publicando…"; msg.style.color = "#5b6785";
      a.req("POST", "/products/" + encodeURIComponent(id) + "/reviews", { stars: nuevo.stars, body: (box.querySelector(".px-txt").value || "").trim() || null }).then(function () {
        msg.textContent = "¡Gracias! Tu opinión ya está publicada."; msg.style.color = "#0b7a35"; t.disabled = false;
        var rv = document.querySelector(".px-rv"); if (rv) a.req("GET", "/products/" + encodeURIComponent(id) + "/reviews").then(function (d) { pintaOpiniones(rv, id, d || {}); });
      }).catch(function (e) { t.disabled = false; msg.textContent = (e && e.message) || "No se pudo publicar."; msg.style.color = "#b3261e"; });
    }
  });
  // las fotos pasan deslizándose de forma suave, como en la portada
  (function () { var c = document.createElement("style"); c.textContent = ".card-img.qsl,.pdp-img.qsl{overflow:hidden}.qsl-n{position:absolute;object-fit:contain;transform:translateX(100%);transition:transform .8s cubic-bezier(.4,0,.2,1)}.qsl-o{transition:transform .8s cubic-bezier(.4,0,.2,1)!important;transform:translateX(-100%)!important}"; document.head.appendChild(c); })();
  function suave(cont, im, src, pad) {
    if (!cont || !im || im.getAttribute("data-sl") === "1") return;
    if (im.currentSrc === src || im.src === src) return;
    var pre = new Image();
    pre.onload = function () {
      if (!im.isConnected) return;
      im.setAttribute("data-sl", "1"); cont.classList.add("qsl");
      var n = document.createElement("img"); n.className = "qsl-n"; n.alt = im.alt || ""; n.src = src;
      var pc = pad > 20 ? "7%" : pad + "px"; n.style.cssText = "top:" + pc + ";left:" + pc + ";right:" + pc + ";bottom:" + pc + ";width:calc(100% - 2*" + pc + ");height:calc(100% - 2*" + pc + ");";
      cont.appendChild(n);
      void n.offsetWidth; n.style.transform = "translateX(0)"; im.classList.add("qsl-o");
      setTimeout(function () { im.src = src; im.classList.remove("qsl-o"); im.style.transition = "none"; if (n.parentNode) n.remove(); void im.offsetWidth; im.style.transition = ""; im.removeAttribute("data-sl"); }, 850);
    };
    pre.onerror = function () { /* foto no disponible: se queda la actual */ };
    pre.src = src;
  }
  // fotos de los productos: cambian solas cada 2 segundos (tarjetas y ficha)
  setInterval(function () {
    try {
      return; /* desactivado: las fotos ya no pasan solas; se deslizan con el dedo (ver módulo Jumia) */
      var ps = lista(), mapa = {}; ps.forEach(function (p) { if (p) mapa[p.id] = p; });
      Array.prototype.forEach.call(document.querySelectorAll('article.card a.card-img[href^="#/producto/"]'), function (a) {
        var id = a.getAttribute("href").slice(11), p = mapa[id]; if (!p) return;
        var todas = [p.img].concat(p.imgs || []).filter(Boolean); if (todas.length < 2) return;
        var im = a.querySelector("img"); if (!im) return;
        rot[id] = ((rot[id] || 0) + 1) % todas.length; suave(a, im, todas[rot[id]], 12);
      });
      if (/^#\/producto\//.test(location.hash)) {
        var id2 = decodeURIComponent(location.hash.slice(11)), p2 = mapa[id2];
        if (p2) {
          var t2 = [p2.img].concat(p2.imgs || []).filter(Boolean), mi = document.querySelector(".pdp-img img");
          if (mi && t2.length > 1) {
            var k2 = "pg" + id2; rot[k2] = ((rot[k2] || 0) + 1) % t2.length; suave(mi.parentNode, mi, t2[rot[k2]], 28);
            Array.prototype.forEach.call(document.querySelectorAll("#carH .th"), function (th, n) { th.classList.toggle("on", n === rot[k2]); });
          }
        }
      }
    } catch (e) { /* nada */ }
  }, 2000);
})();

/* === CRIXOBAY · Reparto: código del pedido, confirmaciones del cliente, panel del repartidor, puntos de entrega y pruebas === */
;(function () {
  "use strict";
  function base() { try { return ((window.CRIXO_API && window.CRIXO_API.base) || "").replace(/\/+$/, ""); } catch (e) { return ""; } }
  function tok() { try { return localStorage.getItem("crixo.api.token") || ""; } catch (e) { return ""; } }
  function api(m, p, b) {
    var h = { "content-type": "application/json" }, t = tok(); if (t) h.authorization = "Bearer " + t;
    return fetch(base() + p, { method: m, headers: h, body: b === undefined ? undefined : JSON.stringify(b) }).then(function (r) {
      return r.text().then(function (x) { var j = null; try { j = JSON.parse(x); } catch (e) { /* nada */ } if (!r.ok) { var er = new Error((j && j.mensaje) || "No se pudo completar la operación."); er.status = r.status; throw er; } return j; });
    }, function () { throw new Error("No hay conexión con el servidor. Revisa tu internet."); });
  }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function xaf(v) { return Math.round(Number(v) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " XAF"; }
  function aviso(m) { try { window.CRIXO_HOOK().j(m); } catch (e) { try { alert(m); } catch (x) { /* nada */ } } }
  function rol() { try { return (window.CRIXO_API && window.CRIXO_API.role && window.CRIXO_API.role()) || ""; } catch (e) { return ""; } }
  function mapsLink(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function mapsEmbed(q) { return "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed&z=16"; }

  /* ---------- Estilos ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".qrp-fab{position:fixed;right:14px;bottom:84px;z-index:9000;background:#111;color:#fff;border:0;border-radius:999px;padding:12px 16px;font:700 14px system-ui;box-shadow:0 6px 18px rgba(0,0,0,.35)}" +
    "#qrp{position:fixed;inset:0;z-index:9500;background:#f4f5f7;color:#111;overflow:auto;font:15px/1.4 system-ui;-webkit-overflow-scrolling:touch}" +
    "#qrp *{box-sizing:border-box}" +
    "#qrp .qh{position:sticky;top:0;background:#111;color:#fff;display:flex;align-items:center;gap:8px;padding:12px 14px;z-index:2}" +
    "#qrp .qh b{flex:1;font-size:16px}#qrp .qh button{background:#fff;color:#111;border:0;border-radius:8px;padding:8px 12px;font-weight:700}" +
    "#qrp .qt{display:flex;gap:6px;padding:10px 12px;overflow:auto}#qrp .qt button{flex:0 0 auto;border:1px solid #cfd3da;background:#fff;border-radius:999px;padding:8px 14px;font-weight:700;color:#111}#qrp .qt button.on{background:#111;color:#fff;border-color:#111}" +
    "#qrp .qc{background:#fff;border-radius:14px;margin:10px 12px;padding:14px;box-shadow:0 1px 4px rgba(0,0,0,.08)}" +
    "#qrp h4{margin:0 0 6px;font-size:16px}#qrp .mut{color:#667}#qrp .row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}" +
    "#qrp .b{border:0;border-radius:10px;padding:11px 14px;font-weight:700;background:#111;color:#fff}#qrp .b.g{background:#0a7d3b}#qrp .b.l{background:#e8eaee;color:#111}#qrp .b.r{background:#c62828}" +
    "#qrp input,#qrp select,#qrp textarea{width:100%;padding:11px;border:1px solid #cfd3da;border-radius:10px;font-size:16px;background:#fff;color:#111;margin:4px 0}" +
    "#qrp iframe{width:100%;height:240px;border:0;border-radius:10px;margin-top:8px}#qrp img.ph{max-width:100%;border-radius:10px;margin:6px 0}" +
    "#qrp .pill{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:700;background:#e8eaee}#qrp .pill.ok{background:#d9f3e2;color:#0a6b33}#qrp .pill.no{background:#fde0e0;color:#a31515}" +
    "#qrp .paso{border-left:4px solid #cfd3da;padding:2px 0 2px 10px;margin:10px 0}" +
    "#qrp .qs{background:#0b0e13;color:#eef2f7;padding:12px;min-height:60vh}#qrp .mut2{color:#8a94a6}#qrp .qs-r{display:flex;gap:6px;margin-bottom:10px}#qrp .qs-r button{flex:1;border:1px solid #232a35;background:#131822;color:#cbd3df;border-radius:10px;padding:9px;font-weight:700}#qrp .qs-r button.on{background:#35d07f;color:#04210f;border-color:#35d07f}" +
    "#qrp .qs-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#qrp .qs-t{background:#131822;border:1px solid #1f2733;border-radius:14px;padding:12px}#qrp .qs-t span{display:block;color:#8a94a6;font-size:12px}#qrp .qs-t b{font-size:20px;color:#fff}" +
    "#qrp .qs-c{background:#131822;border:1px solid #1f2733;border-radius:14px;padding:12px;margin-top:10px}#qrp .qs-c h5{margin:0 0 10px;font-size:15px;color:#fff}" +
    "#qrp .qs-bars{display:flex;align-items:flex-end;gap:3px;height:110px}#qrp .qs-bars div{flex:1;height:100%;display:flex;align-items:flex-end}#qrp .qs-bars i{display:block;width:100%;background:#35d07f;border-radius:3px 3px 0 0}" +
    "#qrp .rk{display:flex;gap:10px;align-items:center;margin:8px 0}#qrp .rk .n{width:24px;height:24px;border-radius:50%;background:#232a35;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:0 0 auto}#qrp .rb{flex:1;min-width:0}#qrp .rl{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#eef2f7}#qrp .rl span{color:#8a94a6;white-space:nowrap}#qrp .rt{height:7px;background:#232a35;border-radius:9px;margin-top:4px;overflow:hidden}#qrp .rt i{display:block;height:100%;border-radius:9px}" +
    "@media(prefers-color-scheme:dark){#qrp{background:#0d0f12;color:#eef}#qrp .qc{background:#171a1f}#qrp .qt button{background:#171a1f;color:#eef;border-color:#2a2f37}#qrp .qt button.on{background:#fff;color:#111}#qrp input,#qrp select,#qrp textarea{background:#0d0f12;color:#eef;border-color:#2a2f37}#qrp .b.l{background:#2a2f37;color:#eef}#qrp .pill{background:#2a2f37;color:#eef}}" +
    ".qco{background:#fff8e1;border:1px solid #f0d27a;border-radius:12px;padding:10px 12px;margin:8px 0;color:#111}.qco b.cd{font:800 24px ui-monospace,monospace;letter-spacing:4px}.qco .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.qco button{border:0;border-radius:9px;padding:9px 12px;font-weight:700;background:#111;color:#fff}.qco button:disabled{opacity:.5}";
  document.head.appendChild(css);

  /* ---------- A) Cliente: código y confirmaciones en «Mis pedidos» ---------- */
  var CL = { orders: null, at: 0, busy: false };
  function listaCliente(cb) {
    if (!tok() || !base()) return;
    if (CL.orders && Date.now() - CL.at < 6000) return cb(CL.orders);
    if (CL.busy) return; CL.busy = true;
    api("GET", "/orders").then(function (r) { CL.orders = (r && r.orders) || []; CL.at = Date.now(); CL.busy = false; cb(CL.orders); }).catch(function () { CL.busy = false; });
  }
  function clientePedidos() {
    if (!/^#\/pedidos/.test(location.hash)) return;
    if (/administrador|secretario|repartidor/.test(rol())) return;
    if (!document.querySelector("#view article.ord:not([data-qco])")) return;
    listaCliente(function (lista) {
      document.querySelectorAll("#view article.ord:not([data-qco])").forEach(function (a) {
        var m = /CRX-\d+/.exec(a.textContent || ""); if (!m) return;
        var o = lista.filter(function (x) { return x.code === m[0]; })[0]; if (!o) return;
        a.setAttribute("data-qco", "1");
        if (["cancelado", "nuevo"].indexOf(o.status) >= 0) return;
        var box = document.createElement("div"); box.className = "qco"; box.setAttribute("data-oid", o.id);
        box.innerHTML = '<div>🔐 <b>Código de tu pedido</b></div><div class="qcod"><button type="button" class="qco-ver">Ver mi código</button></div>' +
          '<div class="mut" style="font-size:13px">Dáselo al repartidor cuando recibas el pedido. Así quedan confirmados la entrega y el pago.</div>' +
          '<div class="row"><button type="button" class="qco-rec">Pedido recibido ✔</button><button type="button" class="qco-pago">Pago confirmado ✔</button></div>';
        a.insertBefore(box, a.querySelector(".qrc") || a.querySelector(".ord-f") || null);
      });
    });
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target, box = t && t.closest && t.closest(".qco"); if (!box) return;
    var id = box.getAttribute("data-oid");
    if (t.classList.contains("qco-ver")) {
      t.disabled = true;
      api("GET", "/orders/" + encodeURIComponent(id) + "/code").then(function (r) { box.querySelector(".qcod").innerHTML = '<b class="cd">' + esc(r.code) + "</b>"; }).catch(function (e) { t.disabled = false; aviso(e.message); });
    } else if (t.classList.contains("qco-rec") || t.classList.contains("qco-pago")) {
      var kind = t.classList.contains("qco-pago") ? "pago" : "recibido"; t.disabled = true;
      api("POST", "/orders/" + encodeURIComponent(id) + "/customer-confirm", { kind: kind }).then(function () { t.textContent = (kind === "pago" ? "Pago" : "Pedido") + " confirmado ✔✔"; aviso("¡Gracias! Quedó confirmado."); }).catch(function (e) { t.disabled = false; aviso(e.message); });
    }
  });

  /* ---------- B) Equipo: botón flotante y panel de reparto ---------- */
  var ST = { tab: "entregas", orders: [], points: [], proofs: [], open: false, days: 30, ov: null, pl: null, vr: "today", vd: null };
  function esStaff() { return /^(administrador|secretario|repartidor)$/.test(rol()); }
  function puedeGestionar() { return /^(administrador|secretario)$/.test(rol()); }

  function fab() {
    var f = document.getElementById("qrpFab");
    if (esStaff() && tok()) { if (!f) { f = document.createElement("button"); f.id = "qrpFab"; f.className = "qrp-fab"; f.type = "button"; f.textContent = "🛵 Reparto"; f.onclick = abrir; document.body.appendChild(f); } }
    else if (f) f.remove();
  }
  function abrir() {
    var P = document.getElementById("qrp"); if (P) P.remove();
    P = document.createElement("div"); P.id = "qrp"; document.body.appendChild(P); ST.open = true; pintar(); cargar();
  }
  function cerrar() { var P = document.getElementById("qrp"); if (P) P.remove(); ST.open = false; }

  function cargar() {
    var q = [];
    if (ST.tab === "entregas") q.push(api("GET", "/orders").then(function (r) { ST.orders = (r && r.orders) || []; }));
    if (ST.tab === "puntos") q.push(api("GET", "/delivery-points").then(function (r) { ST.points = (r && r.points) || []; }));
    if (ST.tab === "pruebas") q.push(api("GET", "/delivery-proofs").then(function (r) { ST.proofs = (r && r.orders) || []; }));
    if (ST.tab === "visitas") q.push(api("GET", "/analytics/visits?range=" + ST.vr).then(function (r) { ST.vd = r; }));
    if (ST.tab === "stats") { q.push(api("GET", "/stats/overview?days=" + ST.days).then(function (r) { ST.ov = r; })); q.push(api("GET", "/stats/places?days=" + ST.days).then(function (r) { ST.pl = r; })); }
    Promise.all(q).then(pintar).catch(function (e) { aviso(e.message); pintar(); });
  }

  function pintar() {
    var P = document.getElementById("qrp"); if (!P) return;
    var tabs = [["entregas", "Entregas"], ["puntos", "Puntos de entrega"]]; if (puedeGestionar()) { tabs.push(["pruebas", "Pruebas y pagos"]); tabs.push(["stats", "📊 Estadísticas"]); if (rol() === "administrador") tabs.push(["visitas", "👁 Visitas"]); }
    var h = '<div class="qh"><b>🛵 Reparto</b><button type="button" data-a="x">Cerrar</button></div><div class="qt">' +
      tabs.map(function (t) { return '<button type="button" data-t="' + t[0] + '" class="' + (ST.tab === t[0] ? "on" : "") + '">' + t[1] + "</button>"; }).join("") + "</div>";
    if (ST.tab === "entregas") h += vEntregas(); else if (ST.tab === "puntos") h += vPuntos(); else if (ST.tab === "stats") h += vStats(); else if (ST.tab === "visitas") h += vVisitas(); else h += vPruebas();
    var y = P.scrollTop; P.innerHTML = h; P.scrollTop = y;
  }

  function destino(o) { return [o.address, o.zone, o.city, "Guinea Ecuatorial"].filter(Boolean).join(", "); }
  function vEntregas() {
    var l = ST.orders.filter(function (o) { return ["asignado", "en_camino", "preparado"].indexOf(o.status) >= 0; });
    if (!l.length) return '<div class="qc"><h4>Sin entregas pendientes</h4><p class="mut">Cuando te asignen un pedido a domicilio aparecerá aquí con su mapa y su destino.</p></div>';
    return l.map(function (o) {
      var d = destino(o), id = esc(o.id), cont = o.pay_method === "contra_entrega";
      var pt = ST.points.filter(function (p) { return p.city === o.city && o.zone && p.name.toLowerCase() === String(o.zone).toLowerCase(); })[0];
      var h = '<div class="qc" data-oid="' + id + '"><h4>' + esc(o.code) + ' <span class="pill">' + esc(o.status.replace("_", " ")) + "</span></h4>" +
        "<div><b>" + esc(o.name || "Cliente") + "</b> · " + (o.phone ? '<a href="tel:' + esc(o.phone) + '">📞 ' + esc(o.phone) + "</a>" : "sin teléfono") + "</div>" +
        '<div class="mut">📍 ' + esc(d) + "</div>" + (pt ? '<div class="mut">Punto: ' + esc(pt.name) + (pt.person_name ? " · " + esc(pt.person_name) : "") + "</div>" : "") +
        "<div>Total: <b>" + xaf(o.total) + "</b> · " + (cont ? "Cobrar al entregar" : "Ya pagado / otro método") + "</div>" +
        '<div class="row"><a class="b l" style="text-decoration:none" target="_blank" rel="noopener" href="' + esc(pt && pt.maps_url ? pt.maps_url : mapsLink(d)) + '">🗺 Abrir en Google Maps</a><button type="button" class="b l" data-a="mapa" data-id="' + id + '">Ver mapa aquí</button></div><div class="qmap"></div>';
      if (o.status === "preparado") h += '<p class="mut">Esperando que el secretario te lo asigne.</p>';
      if (o.status === "asignado") h += '<div class="row"><button type="button" class="b" data-a="salir" data-id="' + id + '">🛵 Salir a repartir</button></div>';
      if (o.status === "en_camino") {
        h += '<div class="paso"><b>1.</b> Pídele al cliente su código de 6 cifras y escríbelo:<input inputmode="numeric" maxlength="6" placeholder="Código del cliente" class="f-code"></div>' +
          '<div class="paso"><b>2.</b> El cliente y tú firmáis el papel. Haz una foto del papel firmado:<input type="file" accept="image/*" capture="environment" class="f-foto"><img class="ph f-prev" style="display:none" alt=""></div>' +
          '<div class="paso"><b>3.</b> Datos de la firma:<input placeholder="Nombre de quien firma" class="f-nom" value="' + esc(o.name || "") + '">' +
          '<label><input type="checkbox" class="f-fir" style="width:auto"> El cliente y yo hemos firmado</label>' +
          (cont ? '<label><input type="checkbox" class="f-cob" style="width:auto"> He cobrado ' + xaf(o.total) + " en efectivo</label>" : "") + "</div>" +
          '<div class="row"><button type="button" class="b g" data-a="entregar" data-id="' + id + '">✔ Entregado</button><button type="button" class="b l" data-a="wa" data-id="' + id + '">Compartir foto por WhatsApp</button></div>';
      }
      return h + "</div>";
    }).join("");
  }

  function vPuntos() {
    var h = "";
    if (puedeGestionar()) h += '<div class="qc"><h4>Añadir punto de entrega</h4><input id="pt-n" placeholder="Nombre del punto (ej. Gasolinera Total Ela Nguema)"><input id="pt-p" placeholder="Nombre de la persona (quien recibe)"><input id="pt-t" inputmode="tel" placeholder="Teléfono">' +
      (rol() === "administrador" ? '<select id="pt-c"><option>Malabo</option><option>Bata</option></select>' : "") +
      '<input id="pt-a" placeholder="Dirección o referencia"><input id="pt-m" placeholder="Enlace de Google Maps (opcional, https://…)"><div class="row"><input id="pt-la" inputmode="decimal" placeholder="Latitud (opcional)" style="flex:1"><input id="pt-lo" inputmode="decimal" placeholder="Longitud (opcional)" style="flex:1"></div><button type="button" class="b" data-a="ptadd">Guardar punto</button></div>';
    if (!ST.points.length) return h + '<div class="qc"><p class="mut">Aún no hay puntos de entrega.</p></div>';
    return h + ST.points.map(function (p) {
      var q = p.lat != null && p.lng != null ? p.lat + "," + p.lng : [p.name, p.address, p.city].filter(Boolean).join(", ");
      return '<div class="qc"><h4>' + esc(p.name) + ' <span class="pill">' + esc(p.city) + "</span></h4>" + (p.person_name ? "<div>👤 " + esc(p.person_name) + (p.phone ? ' · <a href="tel:' + esc(p.phone) + '">' + esc(p.phone) + "</a>" : "") + "</div>" : "") +
        (p.address ? '<div class="mut">' + esc(p.address) + "</div>" : "") +
        '<div class="row"><a class="b l" style="text-decoration:none" target="_blank" rel="noopener" href="' + esc(p.maps_url || mapsLink(q)) + '">🗺 Google Maps</a><button type="button" class="b l" data-a="ptmapa" data-q="' + esc(q) + '">Ver mapa aquí</button>' +
        (puedeGestionar() ? '<button type="button" class="b r" data-a="ptdel" data-id="' + esc(p.id) + '">Borrar</button>' : "") + '</div><div class="qmap"></div></div>';
    }).join("");
  }

  function barras(items, val, lab, extra, color) {
    var mx = Math.max.apply(null, items.map(val).concat([1]));
    return items.map(function (x, i) { var v = val(x); return '<div class="rk"><span class="n">' + (i + 1) + '</span><div class="rb"><div class="rl"><b>' + esc(lab(x)) + '</b><span>' + esc(extra(x)) + '</span></div><div class="rt"><i style="width:' + Math.max(4, Math.round(v / mx * 100)) + '%;background:' + color + '"></i></div></div></div>'; }).join("") || '<p class="mut2">Sin datos todavía.</p>';
  }
  function vStats() {
    var ov = ST.ov, pl = ST.pl; if (!ov || !pl) return '<div class="qs"><p class="mut2">Cargando estadísticas…</p></div>';
    var t = ov.totales || {}, din = ov.con_dinero;
    var tiles = [["Pedidos", t.pedidos || 0], ["Entregados", t.entregados || 0], ["Clientes nuevos", t.clientes_nuevos || 0]];
    if (din) { tiles.splice(2, 0, ["Dinero generado", xaf(t.ingresos || 0)]); tiles.push(["Ticket medio", xaf(t.ticket_medio || 0)]); }
    var serie = ov.serie || [], mx = Math.max.apply(null, serie.map(function (x) { return x.pedidos; }).concat([1]));
    var h = '<div class="qs"><div class="qs-r">' + [7, 14, 30, 90].map(function (d) { return '<button type="button" data-days="' + d + '" class="' + (ST.days === d ? "on" : "") + '">' + (d === 7 ? "7 días" : d + " días") + "</button>"; }).join("") + "</div>" +
      '<div class="qs-g">' + tiles.map(function (x) { return '<div class="qs-t"><span>' + x[0] + "</span><b>" + x[1] + "</b></div>"; }).join("") + "</div>" +
      '<div class="qs-c"><h5>Pedidos por ' + (ov.agrupado === "day" ? "día" : ov.agrupado === "week" ? "semana" : "mes") + '</h5><div class="qs-bars">' + (serie.map(function (x) { return '<div title="' + esc(x.periodo) + ": " + x.pedidos + '"><i style="height:' + Math.max(4, Math.round(x.pedidos / mx * 100)) + '%"></i></div>'; }).join("") || '<p class="mut2">Sin pedidos en este periodo.</p>') + "</div></div>" +
      '<div class="qs-c"><h5>🏙 Ranking de ciudades</h5>' + barras(pl.ciudades || [], function (x) { return x.pedidos; }, function (x) { return x.ciudad || "Sin ciudad"; }, function (x) { return x.pedidos + " pedidos" + (din ? " · " + xaf(x.ingresos) : ""); }, "#35d07f") + "</div>" +
      '<div class="qs-c"><h5>📍 Ranking de barrios</h5>' + barras(pl.barrios || [], function (x) { return x.pedidos; }, function (x) { return x.barrio + " (" + x.ciudad + ")"; }, function (x) { return x.pedidos + " pedidos" + (din ? " · " + xaf(x.ingresos) : ""); }, "#4aa3ff") + "</div>" +
      '<div class="qs-c"><h5>🏆 Productos más vendidos</h5>' + barras(ov.productos || [], function (x) { return x.unidades; }, function (x) { return x.nombre; }, function (x) { return x.unidades + " uds"; }, "#ffb340") + "</div>" +
      '<div class="qs-c"><h5>👤 Mejores clientes</h5>' + barras(ov.clientes || [], function (x) { return x.pedidos; }, function (x) { return x.nombre + (x.ciudad ? " (" + x.ciudad + ")" : ""); }, function (x) { return x.pedidos + " pedidos"; }, "#c07bff") + "</div></div>";
    return h;
  }
  function hora(t) { return new Date(t).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" }); }
  function fecha(t) { return new Date(t).toLocaleDateString("es-ES", { day: "2-digit", month: "short" }); }
  function dur(ms) { var s = Math.max(0, Math.round(ms / 1000)), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + " h " + (m % 60) + " min" : m ? m + " min " + (s % 60) + " s" : s + " s"; }
  function vVisitas() {
    var d = ST.vd; if (!d) return '<div class="qs"><p class="mut2">Cargando visitas…</p></div>';
    var rg = [["today", "Hoy"], ["yesterday", "Ayer"], ["7", "7 días"], ["30", "30 días"], ["365", "1 año"]], t = d.totales || {}, r = d.resumen || {}, ahora = Date.now();
    var h = '<div class="qs"><div class="qs-r">' + rg.map(function (x) { return '<button type="button" data-vr="' + x[0] + '" class="' + (ST.vr === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="qs-g"><div class="qs-t"><span>🟢 Ahora en la web</span><b>' + (d.ahora || 0) + '</b></div><div class="qs-t"><span>Visitantes (este periodo)</span><b>' + (t.visitantes || 0) + '</b></div><div class="qs-t"><span>Visitas / sesiones</span><b>' + (t.sesiones || 0) + '</b></div><div class="qs-t"><span>Páginas vistas</span><b>' + (t.vistas || 0) + "</b></div></div>" +
      '<div class="qs-c"><h5>Visitantes únicos</h5><div class="qs-g"><div class="qs-t"><span>Hoy</span><b>' + (r.hoy || 0) + '</b></div><div class="qs-t"><span>Últimos 7 días</span><b>' + (r.siete || 0) + '</b></div><div class="qs-t"><span>Últimos 30 días</span><b>' + (r.treinta || 0) + '</b></div><div class="qs-t"><span>Último año</span><b>' + (r.ano || 0) + "</b></div></div></div>";
    var mx = Math.max.apply(null, (d.dias || []).map(function (x) { return x.visitantes; }).concat([1]));
    if ((d.dias || []).length > 1) h += '<div class="qs-c"><h5>Visitantes por día</h5><div class="qs-bars">' + d.dias.map(function (x) { return '<div title="' + esc(x.d) + ": " + x.visitantes + '"><i style="height:' + Math.max(4, Math.round(x.visitantes / mx * 100)) + '%"></i></div>'; }).join("") + "</div></div>";
    h += '<div class="qs-c"><h5>🔎 Lo que más buscan</h5>' + barras(d.busquedas || [], function (x) { return x.n; }, function (x) { return x.label; }, function (x) { return x.n + "×"; }, "#4aa3ff") + "</div>" +
      '<div class="qs-c"><h5>👀 Productos más vistos</h5>' + barras(d.productos || [], function (x) { return x.n; }, function (x) { return String(x.label).replace(/^Producto: /, ""); }, function (x) { return x.n + " vistas"; }, "#ffb340") + "</div>" +
      '<div class="qs-c"><h5>🕒 Cada visita (' + (d.sesiones || []).length + ')</h5>';
    h += (d.sesiones || []).map(function (s) {
      var vivo = !s.salida && ahora - s.ultima < 120000, fin = s.salida || s.ultima, mismoDia = fecha(s.inicio) === fecha(ahora);
      var salida = vivo ? "🟢 en línea ahora" : (s.salida ? "Salió " : "Última actividad ") + hora(fin);
      var ev = (s.eventos || []).map(function (e) { return '<div class="mut2" style="font-size:12px">' + hora(e.ts) + " · " + (e.kind === "search" ? "🔎 buscó «" + esc(e.label) + "»" : "👁 " + esc(e.label)) + "</div>"; }).join("") || '<div class="mut2" style="font-size:12px">Solo entró (sin más movimientos).</div>';
      return '<div style="border-top:1px solid #232a35;padding:9px 0"><div><b>' + (mismoDia ? "" : fecha(s.inicio) + " · ") + "Entró " + hora(s.inicio) + "</b> · " + salida + '</div><div class="mut2" style="font-size:12px">' + esc(s.dispositivo || "") + " · visitante " + esc(s.visitante) + (s.con_cuenta ? " · con cuenta" : " · sin cuenta") + " · estuvo " + dur(fin - s.inicio) + "</div>" + ev + "</div>";
    }).join("") || '<p class="mut2">Todavía no hay visitas en este periodo.</p>';
    return h + "</div></div>";
  }
  function vPruebas() {
    if (!ST.proofs.length) return '<div class="qc"><p class="mut">Todavía no hay pedidos en camino ni entregados.</p></div>';
    return ST.proofs.map(function (o) {
      var pagado = o.pay_status === "pagado" || o.pay_status === "confirmado" || o.cli_pago > 0;
      return '<div class="qc"><h4>' + esc(o.code) + " · " + esc(o.name || "") + ' <span class="pill">' + esc(o.city) + "</span></h4><div class=\"mut\">" + esc(o.zone || "") + " · " + xaf(o.total) + " · " + esc(String(o.status).replace("_", " ")) + "</div>" +
        '<div class="row"><span class="pill ' + (o.cli_recibido ? "ok" : "no") + '">Cliente: ' + (o.cli_recibido ? "recibido" : "sin confirmar") + '</span><span class="pill ' + (pagado ? "ok" : "no") + '">' + (pagado ? "Pagado" : "Sin pagar") + '</span><span class="pill ' + (o.fotos ? "ok" : "no") + '">Fotos: ' + o.fotos + "</span></div>" +
        '<div class="row"><button type="button" class="b l" data-a="fotos" data-id="' + esc(o.order_id) + '">Ver fotos del papel</button></div><div class="qfot"></div></div>';
    }).join("");
  }

  /* Foto -> JPEG reducido (data URL) */
  function reducir(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        cb(c.toDataURL("image/jpeg", 0.72));
      };
      im.onerror = function () { aviso("No se pudo leer la foto."); };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function dataUrlAFile(u, name) {
    var p = u.split(","), mime = /:(.*?);/.exec(p[0])[1], bin = atob(p[1]), n = bin.length, a = new Uint8Array(n);
    while (n--) a[n] = bin.charCodeAt(n); return new File([a], name, { type: mime });
  }

  document.addEventListener("change", function (ev) {
    var t = ev.target; if (!t || !t.classList || !t.classList.contains("f-foto")) return;
    var card = t.closest(".qc"), f = t.files && t.files[0]; if (!f) return;
    reducir(f, function (u) { card.__foto = u; var im = card.querySelector(".f-prev"); im.src = u; im.style.display = ""; });
  });

  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("#qrp [data-a],#qrp [data-t],#qrp [data-days],#qrp [data-vr]"); if (!t) return;
    var a = t.getAttribute("data-a"), card = t.closest(".qc"), id = t.getAttribute("data-id");
    if (t.hasAttribute("data-t")) { ST.tab = t.getAttribute("data-t"); pintar(); cargar(); return; }
    if (t.hasAttribute("data-vr")) { ST.vr = t.getAttribute("data-vr"); ST.vd = null; pintar(); cargar(); return; }
    if (t.hasAttribute("data-days")) { ST.days = parseInt(t.getAttribute("data-days"), 10); ST.ov = ST.pl = null; pintar(); cargar(); return; }
    if (a === "x") return cerrar();
    if (a === "mapa") { var o = ST.orders.filter(function (x) { return x.id === id; })[0]; var m = card.querySelector(".qmap"); m.innerHTML = m.innerHTML ? "" : '<iframe loading="lazy" src="' + esc(mapsEmbed(destino(o))) + '"></iframe>'; return; }
    if (a === "ptmapa") { var m2 = card.querySelector(".qmap"); m2.innerHTML = m2.innerHTML ? "" : '<iframe loading="lazy" src="' + esc(mapsEmbed(t.getAttribute("data-q"))) + '"></iframe>'; return; }
    if (a === "salir") { t.disabled = true; api("POST", "/orders/" + encodeURIComponent(id) + "/status", { to: "en_camino" }).then(function () { aviso("¡Buen reparto!"); cargar(); }).catch(function (e) { t.disabled = false; aviso(e.message); }); return; }
    if (a === "wa") {
      if (!card.__foto) return aviso("Primero haz la foto del papel firmado.");
      var o2 = ST.orders.filter(function (x) { return x.id === id; })[0], txt = "Entrega " + (o2 ? o2.code : "") + " · papel firmado";
      var file = dataUrlAFile(card.__foto, "entrega-" + (o2 ? o2.code : "pedido") + ".jpg");
      if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], text: txt }).catch(function () { /* cancelado */ });
      else window.open("https://wa.me/?text=" + encodeURIComponent(txt + " (adjunta la foto en el chat)"), "_blank");
      return;
    }
    if (a === "entregar") {
      var code = card.querySelector(".f-code").value.trim(), nom = card.querySelector(".f-nom").value.trim(), fir = card.querySelector(".f-fir").checked, cobEl = card.querySelector(".f-cob");
      var o3 = ST.orders.filter(function (x) { return x.id === id; })[0];
      if (!/^\d{6}$/.test(code)) return aviso("Escribe el código de 6 cifras del cliente.");
      if (!card.__foto) return aviso("Haz la foto del papel firmado.");
      if (nom.length < 3) return aviso("Escribe el nombre de quien firma.");
      if (!fir) return aviso("Marca que el cliente y tú habéis firmado.");
      if (cobEl && !cobEl.checked) return aviso("Si no ha pagado, no se entrega. Avisa al secretario.");
      t.disabled = true;
      api("POST", "/orders/" + encodeURIComponent(id) + "/proof", { code: code, photo: card.__foto, note: "Firma: " + nom }).then(function () {
        var body = { signed: true, signer_name: nom };
        if (cobEl) { body.cash_received = true; body.amount = o3.total; }
        return api("POST", "/orders/" + encodeURIComponent(id) + "/deliver", body);
      }).then(function () { aviso("✔ Pedido entregado. La foto se envió al secretario."); cargar(); }).catch(function (e) { t.disabled = false; aviso(e.message); });
      return;
    }
    if (a === "ptadd") {
      var g = function (i) { var el = document.getElementById(i); return el ? el.value.trim() : ""; };
      var b = { name: g("pt-n"), person_name: g("pt-p"), phone: g("pt-t"), address: g("pt-a"), maps_url: g("pt-m"), lat: g("pt-la"), lng: g("pt-lo") }; if (document.getElementById("pt-c")) b.city = g("pt-c");
      api("POST", "/delivery-points", b).then(function () { aviso("Punto guardado."); cargar(); }).catch(function (e) { aviso(e.message); }); return;
    }
    if (a === "ptdel") { if (!confirm("¿Borrar este punto de entrega?")) return; api("DELETE", "/delivery-points/" + encodeURIComponent(id)).then(function () { cargar(); }).catch(function (e) { aviso(e.message); }); return; }
    if (a === "fotos") {
      var z = card.querySelector(".qfot"); z.textContent = "Cargando…";
      api("GET", "/orders/" + encodeURIComponent(id) + "/proofs").then(function (r) {
        var ps = (r.proofs || []).filter(function (p) { return p.photo; });
        z.innerHTML = ps.length ? ps.map(function (p) { return '<div class="mut">' + new Date(p.created_at).toLocaleString("es-ES") + " · " + esc(p.role) + (p.note ? " · " + esc(p.note) : "") + '</div><img class="ph" alt="Papel firmado" src="' + esc(p.photo) + '">'; }).join("") : '<p class="mut">Aún no hay fotos.</p>';
      }).catch(function (e) { z.textContent = e.message; }); return;
    }
  });

  setInterval(function () { try { fab(); clientePedidos(); } catch (e) { /* nada */ } }, 1500);
})();

/* === CRIXOBAY · Tienda abierta: el invitado navega libre y solo inicia sesión para pedir === */
;(function () {
  "use strict";
  setInterval(function () {
    try {
      var l = document.querySelector("#view .login, .login"); if (!l || l.querySelector(".qinv")) return;
      var h = (location.hash || "").replace(/^#\/?/, "").split("/")[0];
      var txt = h === "pago" ? "Para hacer tu pedido necesitas iniciar sesión o crear tu cuenta. Es rápido, y tu carrito se queda guardado." : "Inicia sesión o crea tu cuenta para ver esta sección.";
      var p = document.createElement("p"); p.className = "qinv"; p.style.cssText = "background:#eef4ff;color:#0b1b3f;border-radius:12px;padding:10px 12px;font-weight:600;margin:0"; p.textContent = txt;
      var h1 = l.querySelector("h1"); if (h1 && h1.nextSibling) h1.parentNode.insertBefore(p, h1.nextSibling); else l.insertBefore(p, l.firstChild);
    } catch (e) { /* nada */ }
  }, 700);
})();

/* === CRIXOBAY · Contador de visitas (solo lo ve el administrador) === */
;(function () {
  "use strict";
  function base() { try { return ((window.CRIXO_API && window.CRIXO_API.base) || "").replace(/\/+$/, ""); } catch (e) { return ""; } }
  function rol() { try { return (window.CRIXO_API && window.CRIXO_API.role && window.CRIXO_API.role()) || ""; } catch (e) { return ""; } }
  function rid() { var a = "abcdefghijklmnopqrstuvwxyz0123456789", s = ""; try { var u = new Uint8Array(16); crypto.getRandomValues(u); for (var i = 0; i < 16; i++) s += a[u[i] % 36]; } catch (e) { for (var j = 0; j < 16; j++) s += a[Math.floor(Math.random() * 36)]; } return s; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* nada */ } return null; }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { /* nada */ } return null; }
  var vid = ls("crixo.vid"); if (!vid) { vid = rid(); ls("crixo.vid", vid); }
  var sid = ss("crixo.sid"), nuevo = false; if (!sid) { sid = rid(); ss("crixo.sid", sid); nuevo = true; }
  var staff = null, started = false, lastView = "", lastSearch = "";
  function esEquipo() { return /^(administrador|secretario|repartidor)$/.test(rol()); }
  function dispositivo() { var u = navigator.userAgent || ""; return /iPhone|iPad/.test(u) ? "iPhone/iPad" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : "Otro"; }
  function send(kind, label) {
    if (!base() || staff) return;
    var b = { sid: sid, vid: vid, kind: kind, label: label || "", device: dispositivo(), logged: !!ls("crixo.api.token") };
    try { fetch(base() + "/track", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify(b), keepalive: true, mode: "cors" }).catch(function () { /* nada */ }); } catch (e) { /* nada */ }
  }
  function nombreProducto(id) { try { var ps = (window.CRIXO2 && window.CRIXO2.products) || []; for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i].name; } catch (e) { /* nada */ } return ""; }
  var NOM = { "": "Inicio", categorias: "Categorías", carrito: "Carrito", pago: "Pago", favoritos: "Favoritos", encargos: "Encargos", ayuda: "Ayuda", pedidos: "Mis pedidos", cuenta: "Mi cuenta" };
  function etiqueta(intento) {
    var h = (location.hash || "").replace(/^#\/?/, ""), p = h.split("/"), r = p[0] || "", x = decodeURIComponent((p.slice(1).join("/") || "").replace(/\+/g, " "));
    if (r === "producto") { var n = nombreProducto(x); if (!n && intento < 3) return null; return "Producto: " + (n || x); }
    if (r === "categoria") return "Categoría: " + x;
    if (r === "buscar") return "Búsqueda";
    return NOM[r] || ("Página: " + r);
  }
  function vista(intento) {
    if (staff || !started) return;
    var h = (location.hash || "").replace(/^#\/?/, "").split("/"), r = h[0] || "";
    if (r === "buscar") { var q = ""; try { q = decodeURIComponent((h.slice(1).join("/") || "").replace(/\+/g, " ")).trim(); } catch (e) { /* nada */ } if (q && q.toLowerCase() !== lastSearch) { lastSearch = q.toLowerCase(); send("search", q); } }
    var l = etiqueta(intento || 0);
    if (l === null) return setTimeout(function () { vista((intento || 0) + 1); }, 900);
    if (l !== lastView) { lastView = l; send("view", l); }
  }
  function arrancar() {
    if (started || staff) return;
    if (esEquipo()) { staff = true; return; }
    started = true; send("start", (location.hash || "#/").slice(0, 100)); lastView = ""; vista(0);
  }
  window.addEventListener("hashchange", function () { vista(0); });
  document.addEventListener("input", function (ev) {
    var t = ev.target; if (!t || !t.closest || !t.closest("#sform") || staff) return;
    clearTimeout(t.__qt); t.__qt = setTimeout(function () { var q = String(t.value || "").trim(); if (q.length >= 3 && q.toLowerCase() !== lastSearch) { lastSearch = q.toLowerCase(); send("search", q); } }, 1800);
  }, true);
  setInterval(function () { if (!started || staff || document.hidden) return; send("ping"); }, 30000);
  document.addEventListener("visibilitychange", function () { if (!started || staff) return; if (document.hidden) send("end"); else send("ping"); });
  window.addEventListener("pagehide", function () { if (started && !staff) send("end"); });
  setTimeout(function () { if (esEquipo()) { staff = true; return; } arrancar(); }, 3500);
  setInterval(function () { if (!staff && esEquipo()) staff = true; }, 4000);
})();

/* === CRIXOBAY · Estilo tienda (tarjetas, fotos que se deslizan con el dedo, juegos por consola, ordenar y filtrar) === */
;(function () {
  "use strict";
  var css = document.createElement("style");
  css.textContent =
    /* tarjetas */
    "article.card{position:relative;background:#fff!important;border:1px solid #eef0f3!important;border-radius:18px!important;box-shadow:0 1px 3px rgba(0,0,0,.05)!important;overflow:hidden;padding:0!important}" +
    "article.card .card-img{position:relative;display:block;background:#fff;aspect-ratio:1/1.05;overflow:hidden;border-bottom:1px solid #f1f2f5}" +
    "article.card .card-img>img{width:100%;height:100%;object-fit:contain}" +
    "article.card .fav{position:absolute!important;top:10px!important;right:10px!important;left:auto!important;width:38px!important;height:38px!important;border-radius:50%!important;background:rgba(255,255,255,.85)!important;border:0!important;display:flex;align-items:center;justify-content:center;z-index:3;box-shadow:0 1px 4px rgba(0,0,0,.12)}" +
    "article.card .card-body{padding:12px 14px 62px!important;display:block!important;position:static}" +
    "article.card .cbrand,article.card .save,article.card .cash,article.card .low,article.card .cz-tag{display:none!important}" +
    "article.card .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#4b5563!important;font-size:15px!important;font-weight:400!important;line-height:1.45;min-height:44px;text-decoration:none}" +
    "article.card .prices{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-top:6px}" +
    "article.card .prices b{font-size:18px!important;color:#111!important;font-weight:800;white-space:nowrap}" +
    "article.card .prices s{font-size:13px;color:#9aa3b2}" +
    "article.card .tag{display:none!important}" +
    ".qdisc{background:#16a34a;color:#fff;font-weight:800;font-size:13px;border-radius:7px;padding:3px 7px}" +
    "article.card .add{position:absolute!important;right:12px!important;bottom:12px!important;width:48px!important;height:48px!important;min-width:0!important;padding:0!important;border-radius:50%!important;background:#1a1a1a!important;color:#fff!important;font-size:0!important;border:0!important;display:flex!important;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.25)}" +
    "article.card .add svg{display:none!important}article.card .add::before{content:'+';font-size:32px;line-height:1;color:#fff;font-weight:300;margin-top:-3px}" +
    /* fotos que se deslizan con el dedo + puntos */
    ".qsw{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;height:100%;width:100%;scrollbar-width:none}.qsw::-webkit-scrollbar{display:none}" +
    ".qsw img{flex:0 0 100%;width:100%;height:100%;object-fit:contain;scroll-snap-align:center;scroll-snap-stop:always}" +
    ".qdots{position:absolute;left:0;right:0;bottom:8px;display:flex;justify-content:center;gap:5px;pointer-events:none;z-index:2}.qdots i{width:7px;height:7px;border-radius:50%;background:#cfd3da}.qdots i.on{width:22px;border-radius:5px;background:#2b2f36}" +
    /* juegos por consola */
    ".qg{margin:6px 0 14px}.qg-s{background:#fff;border-radius:16px;margin:0 0 14px;padding:0 0 10px;border:1px solid #eef0f3}.qg-h{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;font-weight:800;letter-spacing:.3px;border-bottom:1px solid #f1f2f5;color:#111}" +
    ".qg-g{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 10px;padding:14px 12px 4px}.qg-t{text-align:center;color:#333;font-size:13px;line-height:1.25;cursor:pointer;background:none;border:0;padding:0}.qg-t .im{background:#f6f6f7;border-radius:12px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:6px}.qg-t .im img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}.qg-t small{display:block;color:#8a94a6;font-size:11px}.qg-t.sel .im{outline:3px solid #e07b00}.qg-t.sel{font-weight:800;color:#e07b00}" +
    /* ordenar y filtrar */
    ".qfbar{display:flex;gap:10px;margin:2px 0 12px;overflow-x:auto}.qfbar button{border:1px solid #cfd3da;background:#fff;border-radius:999px;padding:11px 20px;font-size:16px;color:#111;white-space:nowrap}.qfbar button.on{background:#111;color:#fff;border-color:#111}" +
    ".qsf{position:fixed;left:50%;transform:translateX(-50%);bottom:88px;z-index:800;display:flex;background:#2b2b2b;color:#fff;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35);overflow:hidden}.qsf button{background:none;border:0;color:#fff;font-size:16px;font-weight:700;padding:13px 22px;display:flex;gap:8px;align-items:center;white-space:nowrap}.qsf button+button{border-left:1px solid #555}" +
    ".qsheet{position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}.qsheet>div{background:#fff;color:#111;width:100%;max-height:78vh;overflow:auto;border-radius:20px 20px 0 0;padding:18px 16px 26px}.qsheet h3{margin:0 0 12px}.qsheet .o{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #eee;background:none;padding:14px 4px;font-size:16px;color:#111}.qsheet .o.on{font-weight:800;color:#e07b00}.qsheet input{width:48%;padding:12px;border:1px solid #cfd3da;border-radius:10px;font-size:16px}.qsheet .row{display:flex;gap:10px;margin-top:12px}.qsheet .b{flex:1;border:0;border-radius:12px;padding:14px;font-weight:800;font-size:16px;background:#111;color:#fff}.qsheet .b.l{background:#eceef2;color:#111}";
  document.head.appendChild(css);

  function lista() { try { return (window.CRIXO2 && window.CRIXO2.products) || []; } catch (e) { return []; } }
  function mapa() { var m = {}; lista().forEach(function (p) { if (p) m[p.id] = p; }); return m; }
  function ruta() { return (location.hash || "").replace(/^#\/?/, "").split("/"); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---- fotos que se deslizan con el dedo, con puntos ---- */
  function tarjetas() {
    var m = mapa();
    Array.prototype.forEach.call(document.querySelectorAll('article.card a.card-img[href^="#/producto/"]:not([data-sw])'), function (a) {
      a.setAttribute("data-sw", "1");
      var p = m[a.getAttribute("href").slice(11)]; if (!p) return;
      var fotos = [p.img].concat(p.imgs || []).filter(Boolean);
      if (fotos.length < 2) return;
      var viejo = a.querySelector("img"); if (viejo) viejo.remove();
      var t = document.createElement("div"); t.className = "qsw";
      t.innerHTML = fotos.map(function (u, i) { return '<img src="' + esc(u) + '" alt="' + esc(p.name) + '" ' + (i ? 'loading="lazy"' : "") + ">"; }).join("");
      var d = document.createElement("div"); d.className = "qdots"; d.innerHTML = fotos.map(function (u, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("");
      a.insertBefore(t, a.firstChild); a.appendChild(d);
      t.addEventListener("scroll", function () { var i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth)); Array.prototype.forEach.call(d.children, function (c, n) { c.className = n === i ? "on" : ""; }); }, { passive: true });
    });
    // el descuento va junto al precio
    Array.prototype.forEach.call(document.querySelectorAll("article.card:not([data-dc])"), function (c) {
      c.setAttribute("data-dc", "1");
      var tg = c.querySelector(".tag"), pr = c.querySelector(".prices");
      if (tg && pr && !pr.querySelector(".qdisc")) { var s = document.createElement("span"); s.className = "qdisc"; s.textContent = tg.textContent; pr.appendChild(s); }
    });
  }

  /* ---- juegos por consola (PlayStation / Xbox / Nintendo) ---- */
  var GRUPOS = [
    ["PLAYSTATION", [["ps5", "PlayStation 5", "con-ps5"], ["ps4", "PlayStation 4", "con-ps4"], ["ps3", "PlayStation 3", "con-ps3"], ["ps2", "PlayStation 2", "con-ps2"], ["vita", "PlayStation Vita", "con-vita"]]],
    ["XBOX", [["xbox-series", "Xbox Series X|S", "con-xbox-series"], ["xbox-one", "Xbox One", "con-xbox-one"], ["xbox-360", "Xbox 360", "con-xbox-360"], ["xbox", "Xbox", "con-xbox"], ["xbox-acc", "Accesorios", "con-xbox-acc"]]],
    ["NINTENDO", [["switch2", "Switch 2", "con-switch2"], ["switch-oled", "Switch OLED", "con-switch-oled"], ["switch", "Nintendo Switch", "con-switch"], ["switch-lite", "Switch Lite", "con-switch-lite"], ["wiiu", "Wii U", "con-wiiu"], ["wii", "Wii", "con-wii"], ["3ds", "Nintendo 3DS", "con-3ds"]]]
  ];
  function juegos() {
    var r = ruta(); if (r[0] !== "categoria" || r[1] !== "juegos") return;
    var chips = document.querySelector(".cat-layout .subs:not(.facet)"); if (!chips) return;
    var todo = chips.querySelector('[data-act="sub"][data-v="todo"]');
    // chips vacíos fuera: solo se ven las consolas que ya tienen juegos
    var cnt = {}; lista().forEach(function (p) { if (p && p.cat === "juegos") cnt[p.sub] = (cnt[p.sub] || 0) + 1; });
    chips.style.display = "none";
    var on = chips.querySelector('[data-act="sub"].on'), sel = on ? on.getAttribute("data-v") : "todo";
    Array.prototype.forEach.call(document.querySelectorAll(".qg-t"), function (t) { t.classList.toggle("sel", t.getAttribute("data-sub") === sel); });
    if (document.querySelector(".qg")) return;
    var h = '<div class="qg">' + GRUPOS.map(function (g) {
      return '<section class="qg-s"><div class="qg-h"><span>' + g[0] + '</span></div><div class="qg-g">' + g[1].map(function (t) {
        var n = cnt[t[0]] || 0;
        return '<button type="button" class="qg-t" data-sub="' + t[0] + '"><div class="im"><img src="img/g/' + t[2] + '.webp" alt="" loading="lazy"></div>' + esc(t[1]) + "<small>" + (n ? n + " juego" + (n === 1 ? "" : "s") : "Próximamente") + "</small></button>";
      }).join("") + "</div></section>";
    }).join("") + "</div>";
    chips.insertAdjacentHTML("afterend", h);
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest(".qg-t"); if (!t) return;
    var b = document.querySelector('.cat-layout .subs [data-act="sub"][data-v="' + t.getAttribute("data-sub") + '"]'); if (b) { b.click(); var c = document.querySelector("article.card, .cat-layout .muted"); setTimeout(function () { var r = document.querySelector(".cat-layout .prods, .cat-layout .grid, article.card"); if (r) r.scrollIntoView({ behavior: "smooth", block: "start" }); }, 250); }
  });

  /* ---- ordenar y filtrar ---- */
  var FS = { sort: "", brand: "", pmin: 0, pmax: 0, ruta: "" };
  function enLista() { var r = ruta()[0]; return (r === "categoria" || r === "buscar") && document.querySelector("article.card"); }
  function aplicar() {
    var cards = document.querySelectorAll("article.card"), m = mapa(), brands = {};
    Array.prototype.forEach.call(cards, function (c, i) {
      var a = c.querySelector('a.card-img[href^="#/producto/"]'), p = a && m[a.getAttribute("href").slice(11)]; if (!p) return;
      var ok = true;
      if (FS.brand && String(p.brand || "") !== FS.brand) ok = false;
      if (FS.pmin && (+p.price || 0) < FS.pmin) ok = false;
      if (FS.pmax && (+p.price || 0) > FS.pmax) ok = false;
      c.style.display = ok ? "" : "none";
      c.style.order = FS.sort === "asc" ? String(Math.round(+p.price || 0)) : FS.sort === "desc" ? String(1e9 - Math.round(+p.price || 0)) : FS.sort === "rate" ? String(1000 - Math.round((+p.rating || 0) * 100)) : String(i);
    });
  }
  function hoja(html) {
    var o = document.createElement("div"); o.className = "qsheet"; o.innerHTML = "<div>" + html + "</div>";
    o.addEventListener("click", function (e) { if (e.target === o) o.remove(); }); document.body.appendChild(o); return o;
  }
  function abrirOrden() {
    var op = [["", "Relevancia"], ["asc", "Precio: de menor a mayor"], ["desc", "Precio: de mayor a menor"], ["rate", "Mejor valorados"]];
    var o = hoja("<h3>Ordenar por</h3>" + op.map(function (x) { return '<button class="o ' + (FS.sort === x[0] ? "on" : "") + '" data-s="' + x[0] + '">' + x[1] + "</button>"; }).join(""));
    o.addEventListener("click", function (e) { var b = e.target.closest("[data-s]"); if (!b) return; FS.sort = b.getAttribute("data-s"); o.remove(); aplicar(); });
  }
  function abrirFiltros(foco) {
    var m = mapa(), br = {}; Array.prototype.forEach.call(document.querySelectorAll("article.card"), function (c) { var a = c.querySelector('a.card-img[href^="#/producto/"]'), p = a && m[a.getAttribute("href").slice(11)]; if (p && p.brand) br[p.brand] = 1; });
    var marcas = Object.keys(br).sort();
    var o = hoja("<h3>Filtros</h3><b>Marca</b>" + '<button class="o ' + (FS.brand ? "" : "on") + '" data-b="">Todas</button>' + marcas.map(function (x) { return '<button class="o ' + (FS.brand === x ? "on" : "") + '" data-b="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") +
      '<div style="margin-top:14px"><b>Precio (XAF)</b></div><div class="row"><input id="qf-min" inputmode="numeric" placeholder="Mínimo" value="' + (FS.pmin || "") + '"><input id="qf-max" inputmode="numeric" placeholder="Máximo" value="' + (FS.pmax || "") + '"></div>' +
      '<div class="row"><button class="b l" data-x="limpiar">Limpiar</button><button class="b" data-x="ok">Aplicar</button></div>');
    var sel = FS.brand;
    o.addEventListener("click", function (e) {
      var b = e.target.closest("[data-b]"); if (b) { sel = b.getAttribute("data-b"); Array.prototype.forEach.call(o.querySelectorAll("[data-b]"), function (x) { x.classList.toggle("on", x === b); }); return; }
      var x = e.target.closest("[data-x]"); if (!x) return;
      if (x.getAttribute("data-x") === "limpiar") { FS.brand = ""; FS.pmin = 0; FS.pmax = 0; } else { FS.brand = sel; FS.pmin = parseInt(o.querySelector("#qf-min").value, 10) || 0; FS.pmax = parseInt(o.querySelector("#qf-max").value, 10) || 0; }
      o.remove(); aplicar();
    });
    if (foco === "precio") setTimeout(function () { var i = o.querySelector("#qf-min"); if (i) i.focus(); }, 50);
  }
  function barra() {
    var k = ruta().join("/");
    if (FS.ruta !== k) { FS.ruta = k; FS.sort = ""; FS.brand = ""; FS.pmin = 0; FS.pmax = 0; }
    var hay = !!enLista(), f = document.getElementById("qsf");
    if (!hay) { if (f) f.remove(); var ob = document.querySelector(".qfbar"); if (ob) ob.remove(); return; }
    if (!f) { f = document.createElement("div"); f.id = "qsf"; f.className = "qsf"; f.innerHTML = '<button type="button" data-q="orden">Ordenar ⇅</button><button type="button" data-q="filtros">Filtros ☰</button>'; document.body.appendChild(f);
      f.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (!b) return; if (b.getAttribute("data-q") === "orden") abrirOrden(); else abrirFiltros(); }); }
    var g = document.querySelector("article.card"), cont = g && g.parentNode;
    if (cont && !document.querySelector(".qfbar")) {
      var d = document.createElement("div"); d.className = "qfbar"; d.innerHTML = '<button type="button" data-q="marca">Marca ⌄</button><button type="button" data-q="precio">Precio</button>';
      cont.parentNode.insertBefore(d, cont);
      d.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (b) abrirFiltros(b.getAttribute("data-q")); });
    }
    var bb = document.querySelector(".qfbar"); if (bb) { bb.children[0].classList.toggle("on", !!FS.brand); bb.children[1].classList.toggle("on", !!(FS.pmin || FS.pmax)); }
    aplicar();
  }

  setInterval(function () { try { tarjetas(); juegos(); barra(); } catch (e) { /* nada */ } }, 700);
})();


/* === Descripciones: respetar los saltos de línea que escribe el administrador === */
(function () {
  "use strict";
  try {
    var st = document.createElement("style");
    st.textContent = ".sec h3 + p{white-space:pre-line;overflow-wrap:anywhere;line-height:1.55}";
    document.head.appendChild(st);
  } catch (e) { /* nada */ }
})();


/* === Logo nuevo de CRIXOBAY (la "C" azul con el carrito) — sustituye al logo antiguo de la bolsa === */
(function () {
  "use strict";
  var CLARO = "data:image/webp;base64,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";
  var OSCURO = "data:image/webp;base64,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";
  function nuevo(o) {
    o = o || {};
    var h = Math.round((o.size || 38) * 0.95), w = Math.round(h * 380 / 97);
    return '<span class="logo lgx' + (o.dark ? " dk" : "") + '" role="img" aria-label="CRIXOBAY" style="width:' + w + 'px;height:' + h + 'px"></span>';
  }
  try {
    var st = document.createElement("style");
    st.textContent = ":root{--lgx-l:url(" + CLARO + ");--lgx-d:url(" + OSCURO + ")}" +
      ".lgx{display:inline-block;flex:none;background:var(--lgx-l) left center/contain no-repeat}" +
      ":root[data-eff=dark] .lgx,.lgx.dk{background-image:var(--lgx-d)}";
    document.head.appendChild(st);
  } catch (e) { /* nada */ }
  try { Object.defineProperty(window, "logo", { configurable: true, get: function () { return nuevo; }, set: function () { /* el logo antiguo de la app se ignora */ } }); } catch (e) { /* nada */ }
})();


/* === iPhone: precios por capacidad, descripción y visibilidad editables desde el panel (28 dic 2026) ===
   Antes los precios de los iPhone estaban escritos dentro del código de la web y no se podían cambiar. Ahora el administrador
   los cambia en Panel > Catálogo > "iPhones" y se guardan en el servidor (ajuste iphone_prices). */
(function () {
  "use strict";
  var KEY = "crixo.iphp";
  function leer() { try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* nada */ } }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mezclar(cfg, ov) {
    Object.keys(ov || {}).forEach(function (id) {
      var m = ov[id]; if (!m || typeof m !== "object" || !/^iphone-/.test(id)) return;
      var d = {}; if (m.p && typeof m.p === "object") d.p = m.p; if (m.h === 0 || m.h === 1) d.h = m.h;
      cfg[id] = Object.assign({}, cfg[id], d);
    });
  }
  window.__crixoIphMezclar = function (cfg) { mezclar(cfg, leer()); };
  function descs(ov) {
    var l = window.CRIXO2; if (!l || !l.products) return;
    l.products.forEach(function (p) { var m = ov[p.id]; if (m && typeof m.desc === "string" && m.desc.trim()) p.desc = m.desc.trim(); });
  }
  function aplicar(ov) {
    var l = window.CRIXO2, A = window.CRIXO_IPH_ART; if (!l || !A || !A.build || !l.products) return;
    var cfg = l.iphoneCfg = l.iphoneCfg || {}; mezclar(cfg, ov);
    for (var i = l.products.length - 1; i >= 0; i--) if (/^iphone-/.test(l.products[i].id)) l.products.splice(i, 1);
    A.build(cfg).forEach(function (x) { l.products.push(x); });
    descs(ov);
    if (!/^#\/panel/.test(location.hash)) { try { window.dispatchEvent(new Event("hashchange")); } catch (e) { /* nada */ } }
  }
  function traer() {
    var base = (window.CRIXO_CONFIG && window.CRIXO_CONFIG.apiBase) || ""; if (!base || !window.fetch) return;
    fetch(base.replace(/\/$/, "") + "/iphone-prices").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.models || typeof j.models !== "object") return;
      var nuevo = JSON.stringify(j.models), viejo = JSON.stringify(leer());
      guardar(j.models); if (nuevo !== viejo) aplicar(j.models);
    }).catch(function () { /* sin conexión: se queda lo guardado */ });
  }
  /* La tienda reconstruye su lista de productos cuando termina de cargar el catálogo y borraba los iPhone puestos desde el panel:
     por eso se comprueba varias veces al arrancar y en cada cambio de pantalla que los iPhone visibles son los que tocan. */
  function ids(arr) { return arr.filter(function (p) { return /^iphone-/.test(p.id); }).map(function (p) { return p.id; }).sort().join(","); }
  function asegurar() {
    try {
      var l = window.CRIXO2, A = window.CRIXO_IPH_ART, ov = leer(); if (!l || !A || !A.build || !l.products || !Object.keys(ov).length) return;
      var cfg = l.iphoneCfg = l.iphoneCfg || {}; mezclar(cfg, ov);
      if (ids(A.build(cfg)) !== ids(l.products)) aplicar(ov); else descs(ov);
    } catch (e) { /* nada */ }
  }
  window.addEventListener("hashchange", function () { setTimeout(asegurar, 60); });
  function arrancar() { try { descs(leer()); } catch (e) { /* nada */ } traer(); [600, 1500, 3000, 6000, 10000].forEach(function (t) { setTimeout(asegurar, t); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arrancar); else arrancar();

  /* ---- panel del administrador ---- */
  function gb(z) { z = +z; return z >= 1024 ? (z / 1024) + " TB" : z + " GB"; }
  function xaf(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " XAF"; }
  function resumen(c) {
    if (c && c.h) return "Oculto en la tienda";
    var v = c && c.p ? Object.keys(c.p).map(function (k) { return +c.p[k]; }).filter(function (n) { return n > 0; }) : [];
    return v.length ? "Visible · desde " + xaf(Math.min.apply(null, v)) : "Visible · precio por confirmar";
  }
  function estilo() {
    if (document.getElementById("qx-iph-css")) return;
    var st = document.createElement("style"); st.id = "qx-iph-css";
    st.textContent = "#qx-iph details{margin:8px 0;border:1px solid #d5def0;border-radius:12px;padding:8px 10px;background:#fff}#qx-iph summary{cursor:pointer;font-weight:700;list-style:none}#qx-iph summary .s{display:block;font-weight:500;font-size:13px;color:#5a6b8c}" +
      "#qx-iph label{display:block;margin:8px 0;font-size:14px}#qx-iph input[type=text],#qx-iph textarea{width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #c9d3ec;border-radius:10px;background:#fff;color:#0b1633}#qx-iph textarea{min-height:90px}" +
      "#qx-iph .ck{display:flex;gap:8px;align-items:center}#qx-iph .ck input{width:auto}#qx-iph .m{margin:6px 0 0;font-size:13px;color:#1b7a3a}#qx-iph .m.e{color:#b3261e}" +
      ":root[data-eff=dark] #qx-iph details{background:#121c30;border-color:#243249}:root[data-eff=dark] #qx-iph input[type=text],:root[data-eff=dark] #qx-iph textarea{background:#0f1b3a;color:#e8eefc;border-color:#2b3c5e}:root[data-eff=dark] #qx-iph summary .s{color:#9fb0cc}";
    document.head.appendChild(st);
  }
  window.__crixoIphPanel = function (panel) {
    if (panel.querySelector("#qx-iph")) return;
    var api = window.CRIXO_API, A = window.CRIXO_IPH_ART, l = window.CRIXO2, np = panel.querySelector("#np-name");
    if (!api || !api.role || api.role() !== "administrador" || !A || !A.byId || !l || !np) return;
    var host = np.closest(".ap-card"); if (!host) return;
    estilo();
    var cfg = l.iphoneCfg || {}, ov = leer();
    var ids = Object.keys(cfg).filter(function (i) { return A.byId(i); }).sort(function (a, b) { var x = A.byId(a), y = A.byId(b); return (y.yr * 100 + y.mo) - (x.yr * 100 + x.mo); });
    var card = document.createElement("div"); card.id = "qx-iph"; card.className = "ap-card qx-new";
    card.innerHTML = '<h3>📱 iPhones: precios, descripción y visibilidad</h3><p class="ap-muted">Cambia cuando quieras el precio de cada capacidad, si el modelo se ve en la tienda y su descripción. Si dejas un precio vacío, esa capacidad queda «precio por confirmar».</p>' +
      ids.map(function (id) {
        var m = A.byId(id), c = cfg[id] || {}, o = ov[id] || {}, desc = typeof o.desc === "string" ? o.desc : "";
        return '<details data-id="' + esc(id) + '"><summary>' + esc(m.name) + '<span class="s">' + esc(resumen(c)) + "</span></summary>" +
          m.st.map(function (z) { var v = c.p && +c.p[z] > 0 ? c.p[z] : ""; return '<label>Precio ' + gb(z) + ' (XAF)<input type="text" class="ip-p" data-s="' + z + '" inputmode="numeric" placeholder="Sin precio" value="' + esc(v) + '"></label>'; }).join("") +
          '<label class="ck"><input type="checkbox" class="ip-v"' + (c.h ? "" : " checked") + '> Mostrar en la tienda</label>' +
          '<label>Descripción (opcional)<textarea class="ip-d" maxlength="1500" placeholder="Si lo dejas vacío se usa la descripción de siempre">' + esc(desc) + "</textarea></label>" +
          '<button type="button" class="ap-b" data-iph="guardar">Guardar este iPhone</button><p class="m"></p></details>';
      }).join("");
    host.insertAdjacentElement("afterend", card);
    card.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-iph=guardar]"); if (!b) return;
      var det = b.closest("details"), id = det.getAttribute("data-id"), msg = det.querySelector(".m"), pr = {}, malo = false;
      function di(t, e) { msg.textContent = t; msg.className = "m" + (e ? " e" : ""); }
      det.querySelectorAll(".ip-p").forEach(function (i) {
        var v = (i.value || "").replace(/[\s.,]/g, ""), k = i.getAttribute("data-s");
        if (v === "") { pr[k] = 0; return; }
        if (!/^\d{1,9}$/.test(v)) malo = true; else pr[k] = parseInt(v, 10);
      });
      if (malo) return di("Escribe los precios solo con números, por ejemplo 507565.", true);
      var h = det.querySelector(".ip-v").checked ? 0 : 1, desc = (det.querySelector(".ip-d").value || "").trim();
      di("Guardando…", false); b.disabled = true;
      api.req("PUT", "/iphone-prices/" + id, { p: pr, h: h, desc: desc }).then(function () {
        var o = leer(); o[id] = { p: pr, h: h, desc: desc }; guardar(o); aplicar(o);
        det.querySelector("summary .s").textContent = resumen({ p: pr, h: h });
        di("Guardado. Ya se ve así en la tienda.", false);
      }).catch(function (e) { di((e && e.message) || "No se pudo guardar.", true); }).then(function () { b.disabled = false; });
    });
  };
})();

/* === Segunda mano: comisión del 30 % y planes de promoción (30 dic 2026) ===
   - La comisión (30 %) se descuenta cuando se vende. Los planes TOP y Boost tienen una cuota que paga el vendedor.
   - El administrador cambia el porcentaje y las cuotas en Panel > Catálogo > "Segunda mano" (ajuste secondhand_cfg del servidor).
   - El plan elegido viaja dentro de la descripción como [PLAN:...]; se oculta al público y sirve para destacar el anuncio. */
(function () {
  "use strict";
  var KEY = "crixo.shcfg", DAY = 86400000;
  var DEF = { pct: 0, fees: { top7: 1500, top30: 5000, boost28: 12000 } };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function xaf(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " XAF"; }
  function limpio(c) {
    var o = { pct: DEF.pct, fees: Object.assign({ normal: 0 }, DEF.fees), pay: "" };
    if (c && typeof c === "object") {
      if (+c.pct >= 0 && +c.pct <= 90 && c.pct !== "" && c.pct != null) o.pct = +c.pct;
      if (c.pay_number != null) o.pay = String(c.pay_number).slice(0, 40); else if (c.pay != null) o.pay = String(c.pay).slice(0, 40);
      ["normal", "top7", "top30", "boost28"].forEach(function (k) { if (c.fees && +c.fees[k] >= 0 && c.fees[k] !== "" && c.fees[k] != null) o.fees[k] = +c.fees[k]; });
    }
    return o;
  }
  function leer() { try { return limpio(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) { return limpio(null); } }
  function guardar(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* nada */ } }
  function planes(c) {
    return [
      { id: "normal", nombre: "Sin promoción", dias: 14, fee: 0, txt: "Para probar la tienda. Tu anuncio sale en la lista normal." },
      { id: "top7", nombre: "Plan TOP", dias: 7, fee: c.fees.top7, txt: "Tu anuncio se muestra destacado, arriba de las listas." },
      { id: "top30", nombre: "Plan TOP", dias: 30, fee: c.fees.top30, txt: "Igual que el TOP de 7 días, pero durante un mes." },
      { id: "boost28", nombre: "Plan Boost Premium", dias: 28, fee: c.fees.boost28, txt: "Para vender varios artículos: todos tus anuncios destacados durante 28 días." }
    ];
  }
  function porId(id, c) { var r = null; planes(c).forEach(function (p) { if (p.id === id) r = p; }); return r; }

  function aplicarCfg(l) {
    l = l || window.CRIXO2; if (!l || !l.secondHand) return;
    var c = leer(); l.secondHand.sellerPct = c.pct; l.secondHand.feeMax = 1e9; if (!(c.pct > 0)) { l.secondHand.buyerPct = 0; l.secondHand.feeMin = 0; }
  }
  window.__crixoShAplicar = aplicarCfg;
  function traer() {
    var base = (window.CRIXO_CONFIG && window.CRIXO_CONFIG.apiBase) || ""; if (!base || !window.fetch) return;
    fetch(base.replace(/\/$/, "") + "/secondhand-config").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.config || typeof j.config !== "object") return;
      guardar(limpio(j.config)); aplicarCfg();
    }).catch(function () { /* sin conexión: se queda lo guardado */ });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { aplicarCfg(); traer(); }); else { aplicarCfg(); traer(); }

  /* ---- formulario de venta: elegir plan ---- */
  function estilo() {
    if (document.getElementById("qx-sh-css")) return;
    var st = document.createElement("style"); st.id = "qx-sh-css";
    st.textContent = "#qx-plan{margin:12px 0}#qx-plan h4{margin:0 0 4px;font-size:15px}#qx-plan .pl{display:block;border:1.5px solid #c9d3ec;border-radius:14px;padding:10px 12px;margin:8px 0;cursor:pointer;background:#fff;color:#0b1633}" +
      "#qx-plan .pl.on{border-color:#1b7a3a;background:#e8f6ec}#qx-plan .pl b{display:flex;justify-content:space-between;gap:8px}#qx-plan .pl small{display:block;margin-top:3px;color:#5a6b8c}#qx-plan .pl input{all:revert;width:18px;height:18px;margin:0 8px 0 0;vertical-align:-3px;accent-color:#1b7a3a}#qx-plan .pl b span:first-child{display:block}#qx-plan .rs{font-size:14px;margin:6px 0 0}" +
      ":root[data-eff=dark] #qx-plan .pl{background:#121c30;border-color:#2b3c5e;color:#e8eefc}:root[data-eff=dark] #qx-plan .pl.on{background:#12301f;border-color:#3aa760}:root[data-eff=dark] #qx-plan .pl small{color:#9fb0cc}" +
      ".qx-dest{position:absolute;left:8px;top:8px;z-index:2;background:#f5b301;color:#1b1400;font-weight:800;font-size:12px;padding:3px 8px;border-radius:999px}";
    document.head.appendChild(st);
  }
  function resumen(box) {
    var c = leer(), sel = box.querySelector("input:checked"), p = porId(sel ? sel.value : "normal", c) || porId("normal", c), r = box.querySelector(".rs");
    box.querySelectorAll(".pl").forEach(function (x) { x.classList.toggle("on", x.querySelector("input").checked); });
    r.textContent = (p.fee > 0 ? "Cuota del plan: " + xaf(p.fee) + " (el equipo te dice cómo pagarla antes de destacar tu anuncio). " : "Sin cuota. ") + (c.pct > 0 ? "Además, al vender se descuenta la comisión del " + c.pct + " %." : "Sin comisión al vender: lo que pidas es lo que recibes.");
  }
  function formulario() {
    var fb = document.getElementById("feeBox"); if (!fb || document.getElementById("qx-plan")) return;
    estilo();
    var c = leer(), box = document.createElement("div"); box.id = "qx-plan";
    box.innerHTML = "<h4>Promoción de tu anuncio</h4>" + planes(c).map(function (p, i) {
      return '<label class="pl"><b><span><input type="radio" name="qxplan" value="' + p.id + '"' + (i === 0 ? " checked" : "") + ">" + esc(p.nombre) + " · " + p.dias + " días</span><span>" + (p.fee > 0 ? xaf(p.fee) : "Gratis") + "</span></b><small>" + esc(p.txt) + "</small></label>";
    }).join("") + '<p class="rs"></p>';
    fb.insertAdjacentElement("afterend", box);
    box.addEventListener("change", function () { resumen(box); });
    resumen(box);
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('[data-act="sell-submit"]'); if (!b) return;
    var sd = document.getElementById("sd"), box = document.getElementById("qx-plan"); if (!sd || !box) return;
    var c = leer(), sel = box.querySelector("input:checked"), p = porId(sel ? sel.value : "normal", c) || porId("normal", c);
    sd.value = sd.value.replace(/\s*\[PLAN:[^\]]*\]/g, "").trim() + " [PLAN:" + p.id + " · " + p.nombre + " " + p.dias + " días · cuota " + (p.fee > 0 ? xaf(p.fee) : "gratis") + "]";
  }, true);

  /* ---- textos: ocultar la marca del plan y el tope de comisión que ya no se usa ---- */
  function textos() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, lista = [];
    while ((n = w.nextNode())) { var v = n.nodeValue; if (v && (v.indexOf("[PLAN:") >= 0 || v.indexOf("máximo") >= 0 || v.indexOf("máx.") >= 0)) lista.push(n); }
    lista.forEach(function (t) {
      var v = t.nodeValue, nv = v.replace(/\s*\[PLAN:[^\]]*\]/g, "").replace(/\s+y máximo\s+\d[\d.\s\u00a0]*XAF/g, "").replace(/\s*·\s*máx\.\s*\d[\d.\s\u00a0]*XAF/g, "");
      if (nv !== v) t.nodeValue = nv;
    });
  }

  /* ---- anuncios con plan: insignia y primeros de la lista ---- */
  function destacar() {
    var l = window.CRIXO2; if (!l || !l.products) return;
    var m = {}, srv = window.__crixoShMeta || {}; l.products.forEach(function (p) { if (srv[p.id]) m[p.id] = p; else if (p.used && p.desc && p.desc.indexOf("[PLAN:") >= 0) m[p.id] = p; });
    if (!Object.keys(m).length) return;
    var c = leer();
    document.querySelectorAll("article.card").forEach(function (card) {
      var a = card.querySelector('a.card-img[href^="#/producto/"]'); if (!a) return;
      var pid = a.getAttribute("href").slice(11), p = m[pid]; if (!p) return;
      var pl, fin;
      if (srv[pid]) { pl = porId(srv[pid].plan, c); fin = srv[pid].expira || 0; }
      else { pl = porId((p.desc.match(/\[PLAN:(\w+)/) || [])[1], c); fin = pl ? (+p.added || 0) + pl.dias * DAY : 0; }
      if (!pl || pl.id === "normal" || Date.now() > fin) return;
      if (!card.querySelector(".qx-dest")) {
        var im = card.querySelector(".card-img"); if (im) { if (getComputedStyle(im).position === "static") im.style.position = "relative"; var s = document.createElement("span"); s.className = "qx-dest"; s.textContent = "⭐ Destacado"; im.appendChild(s); }
      }
      var par = card.parentElement; if (par && par.firstElementChild !== card && !card.__qxTop) { card.__qxTop = 1; par.insertBefore(card, par.firstElementChild); }
    });
  }

  var tm = null;
  function pasar() { tm = null; try { formulario(); textos(); destacar(); } catch (e) { /* nada */ } }
  function programar() { if (tm) return; tm = setTimeout(pasar, 120); }
  function iniciar() { new MutationObserver(programar).observe(document.body, { childList: true, subtree: true }); programar(); }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);

  /* ---- panel del administrador: comisión y cuotas ---- */
  window.__crixoShPanel = function (panel) {
    try { if (window.__crixoShPend) window.__crixoShPend(panel); } catch (e) { /* nada */ }
    if (panel.querySelector("#qx-sh")) return;
    var api = window.CRIXO_API, np = panel.querySelector("#np-name");
    if (!api || !api.role || api.role() !== "administrador" || !np) return;
    var host = panel.querySelector("#qx-iph") || np.closest(".ap-card"); if (!host) return;
    var c = leer(), card = document.createElement("div"); card.id = "qx-sh"; card.className = "ap-card qx-new";
    function campo(k, t, v) { return '<label>' + t + '<input type="text" class="sh-i" data-k="' + k + '" inputmode="numeric" value="' + esc(v) + '"></label>'; }
    card.innerHTML = '<h3>🤝 Segunda mano: comisión y planes</h3><p class="ap-muted">Pon 0 para no cobrar comisión (ahora está así y el cliente tampoco paga recargo). Si pones un %, se descuenta al vender. Las cuotas las paga el vendedor para destacar su anuncio. Cámbialas cuando quieras: se ven en la tienda en cuanto guardas.</p>' +
      campo("pct", "Comisión al vender (%)", c.pct) + campo("pay", "Número donde se envía el saldo de llamadas", c.pay || "") + campo("normal", "Cuota plan sin promoción 14 días (XAF, 0 = gratis)", c.fees.normal || 0) + campo("top7", "Cuota plan TOP 7 días (XAF)", c.fees.top7) + campo("top30", "Cuota plan TOP 30 días (XAF)", c.fees.top30) + campo("boost28", "Cuota plan Boost Premium 28 días (XAF)", c.fees.boost28) +
      '<button type="button" class="ap-b" data-sh="guardar">Guardar</button><p class="m" style="margin:6px 0 0;font-size:13px"></p>';
    host.insertAdjacentElement("afterend", card);
    card.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-sh=guardar]"); if (!b) return;
      var msg = card.querySelector(".m"), v = {};
      card.querySelectorAll(".sh-i").forEach(function (i) { v[i.getAttribute("data-k")] = String(i.value).replace(/[^\d]/g, ""); });
      if (v.pct === "" || +v.pct > 90) { msg.style.color = "#b3261e"; msg.textContent = "La comisión debe estar entre 0 y 90."; return; }
      var body = { pct: +v.pct, pay_number: String((card.querySelector("[data-k=pay]") || {}).value || "").replace(/[^0-9+ ]/g, "").trim(), fees: { normal: +v.normal || 0, top7: +v.top7 || 0, top30: +v.top30 || 0, boost28: +v.boost28 || 0 } };
      msg.style.color = ""; msg.textContent = "Guardando…";
      api.req("PUT", "/secondhand-config", body).then(function (r) {
        var n = limpio(r && r.config ? r.config : body); guardar(n); aplicarCfg();
        msg.style.color = "#1b7a3a"; msg.textContent = "Guardado. Ya se ve así en la tienda.";
      }).catch(function (e) { msg.style.color = "#b3261e"; msg.textContent = "No se pudo guardar: " + ((e && (e.message || e.mensaje)) || "inténtalo otra vez"); });
    });
  };
})();

/* === Vender de segunda mano con el servidor: fotos, plan de días, pago con saldo y confirmación del equipo (30 dic 2026) ===
   El vendedor sube su anuncio (hasta 4 fotos), elige los días, paga la cuota del plan con saldo de llamadas y pulsa «Ya envié el saldo».
   El secretario de su ciudad (o el administrador) confirma que llegó el saldo y el anuncio se publica los días elegidos. */
(function () {
  "use strict";
  var DAY = 86400000, S = { tab: "nuevo", d: { name: "", sub: "", cond: "", price: "", desc: "", plan: "normal" }, fotos: [], cfg: null, mine: null, busy: false, msg: "", err: "", ok: null, meta: {}, metaT: 0 };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function xaf(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " XAF"; }
  function fecha(ms) { try { return new Date(ms).toLocaleDateString("es-ES", { day: "numeric", month: "short" }); } catch (e) { return ""; } }
  function api() { return window.CRIXO_API; }
  function base() { return String((window.CRIXO_CONFIG || {}).apiBase || "").replace(/\/+$/, ""); }
  var DEFCFG = { pct: 0, fees: { normal: 0, top7: 1500, top30: 5000, boost28: 12000 }, pay_number: "" };
  var PLANES = [
    { id: "normal", nombre: "Sin promoción", dias: 14, txt: "Tu anuncio sale en la lista normal. Para empezar." },
    { id: "top7", nombre: "Plan TOP", dias: 7, txt: "Tu anuncio sale destacado, arriba de las listas." },
    { id: "top30", nombre: "Plan TOP", dias: 30, txt: "Destacado arriba durante un mes entero." },
    { id: "boost28", nombre: "Plan Boost Premium", dias: 28, txt: "Destacado durante 28 días. Ideal si vendes varias cosas." }
  ];
  function cfg() { return S.cfg || DEFCFG; }
  function cuota(id) { var f = cfg().fees || {}; return +f[id] || 0; }
  function estilo() {
    if (document.getElementById("qx-sv-css")) return;
    var st = document.createElement("style"); st.id = "qx-sv-css";
    st.textContent = "#qx-sv{margin:6px 0 24px}#qx-sv .tabs{display:flex;gap:8px;margin:12px 0}#qx-sv .tabs button{flex:1;padding:10px;border-radius:12px;border:1.5px solid #c9d3ec;background:#fff;color:#0b1633;font:inherit;font-weight:700}#qx-sv .tabs button.on{background:#14213d;color:#fff;border-color:#14213d}" +
      "#qx-sv .card{background:#fff;border:1px solid #d9e1f2;border-radius:16px;padding:14px;margin:12px 0;color:#0b1633}#qx-sv label.f{display:block;margin:10px 0;font-weight:600;font-size:14px}#qx-sv .fi{width:100%;box-sizing:border-box;font:inherit;padding:11px;border:1px solid #c9d3ec;border-radius:12px;background:#fff;color:#0b1633;margin-top:4px}#qx-sv textarea.fi{min-height:84px}" +
      "#qx-sv .fotos{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#qx-sv .th{position:relative;width:78px;height:78px;border-radius:12px;overflow:hidden;background:#eef2fb}#qx-sv .th img{width:100%;height:100%;object-fit:cover}#qx-sv .th b{position:absolute;left:0;bottom:0;right:0;background:rgba(20,33,61,.8);color:#fff;font-size:10px;text-align:center}#qx-sv .th button{position:absolute;right:2px;top:2px;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:13px;line-height:1;padding:0}" +
      "#qx-sv .add{width:78px;height:78px;border-radius:12px;border:2px dashed #9fb0cc;background:transparent;color:#5a6b8c;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;cursor:pointer}" +
      "#qx-sv .pl{display:block;border:1.5px solid #c9d3ec;border-radius:14px;padding:10px 12px;margin:8px 0;cursor:pointer;background:#fff;color:#0b1633}#qx-sv .pl.on{border-color:#1b7a3a;background:#e8f6ec}#qx-sv .pl b{display:flex;justify-content:space-between;gap:8px}#qx-sv .pl small{display:block;margin-top:3px;color:#5a6b8c}#qx-sv .pl input{all:revert;width:18px;height:18px;margin:0 8px 0 0;vertical-align:-3px;accent-color:#1b7a3a}" +
      "#qx-sv .sum{background:#f2f6ff;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}#qx-sv .sum div{display:flex;justify-content:space-between;gap:8px;padding:2px 0}#qx-sv .sum .t{font-weight:800;border-top:1px solid #c9d3ec;margin-top:4px;padding-top:6px}" +
      "#qx-sv .btn{display:block;width:100%;box-sizing:border-box;padding:13px;border-radius:14px;border:0;background:#1f4fd8;color:#fff;font:inherit;font-weight:800;font-size:16px;margin-top:10px}#qx-sv .btn.sec{background:#e8eefc;color:#14213d}#qx-sv .btn.mini{display:inline-block;width:auto;padding:8px 12px;font-size:14px;margin:6px 6px 0 0}#qx-sv .btn:disabled{opacity:.55}" +
      "#qx-sv .err{color:#b3261e;font-size:14px;margin:8px 0}#qx-sv .okm{color:#1b7a3a;font-size:14px;margin:8px 0}#qx-sv .pill{display:inline-block;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:800;background:#eef2fb;color:#14213d}#qx-sv .pill.g{background:#d9f3e1;color:#0f6b2e}#qx-sv .pill.y{background:#fff0c9;color:#7a5a00}#qx-sv .pill.r{background:#fde1df;color:#9b1c14}" +
      "#qx-sv .it{display:flex;gap:10px}#qx-sv .it img{width:70px;height:70px;border-radius:12px;object-fit:cover;background:#eef2fb}#qx-sv .it .in{flex:1;min-width:0}#qx-sv .it small{display:block;color:#5a6b8c;margin-top:2px}#qx-sv .pay{background:#fff8e1;border:1.5px solid #f0c84b;border-radius:14px;padding:12px;margin:10px 0}#qx-sv .pay .num{font-size:22px;font-weight:900;letter-spacing:.5px;margin:6px 0}" +
      ":root[data-eff=dark] #qx-sv .card,:root[data-eff=dark] #qx-sv .pl{background:#121c30;border-color:#243249;color:#e8eefc}:root[data-eff=dark] #qx-sv .pl.on{background:#12301f;border-color:#3aa760}:root[data-eff=dark] #qx-sv .fi{background:#0f1b3a;color:#e8eefc;border-color:#2b3c5e}:root[data-eff=dark] #qx-sv .sum{background:#0f1b3a}:root[data-eff=dark] #qx-sv .tabs button{background:#121c30;color:#e8eefc;border-color:#2b3c5e}:root[data-eff=dark] #qx-sv .tabs button.on{background:#1f4fd8;border-color:#1f4fd8}:root[data-eff=dark] #qx-sv .pay{background:#2a2410;border-color:#8a6d12}:root[data-eff=dark] #qx-sv .pill{background:#1a2740;color:#dbe7ff}:root[data-eff=dark] #qx-sv .pl small,:root[data-eff=dark] #qx-sv .it small{color:#9fb0cc}:root[data-eff=dark] #qx-sv .btn.sec{background:#1a2740;color:#dbe7ff}" +
      ".qx-shinfo{margin:12px 0;padding:10px 12px;border-radius:12px;background:#f2f6ff;font-size:14px}:root[data-eff=dark] .qx-shinfo{background:#0f1b3a}";
    document.head.appendChild(st);
  }

  /* ---- fotos: reducir en el móvil antes de subir ---- */
  function reducir(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, 1100 / Math.max(w, h)), c = document.createElement("canvas"), x;
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        var q = 0.86, intentar = function () { c.toBlob(function (b) { if (!b) return no(new Error("No se pudo preparar la foto.")); if (b.size > 560 * 1024 && q > 0.4) { q -= 0.12; return intentar(); } if (b.size > 590 * 1024) return no(new Error("La foto es demasiado grande.")); ok(b); }, "image/jpeg", q); };
        intentar();
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error("No se pudo leer esa foto. Prueba con otra.")); };
      im.src = url;
    });
  }
  function subirFoto(blob) {
    var a = api();
    return fetch(base() + "/listings/photo", { method: "POST", headers: { authorization: "Bearer " + a.token(), "content-type": "image/jpeg" }, body: blob }).then(function (r) {
      return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { /* nada */ } if (!r.ok) throw new Error((j && j.mensaje) || "No se pudo subir la foto."); return j; });
    }, function () { throw new Error("No hay conexión con el servidor."); });
  }

  /* ---- cálculos (igual que el servidor) ---- */
  function calculo() {
    var p = Math.round(+String(S.d.price).replace(/[^\d]/g, "")) || 0, sh = (window.CRIXO2 && window.CRIXO2.secondHand) || {}, buyer = sh.buyerPct != null ? +sh.buyerPct : 5;
    if (!(+cfg().pct > 0)) buyer = 0;
    var web = Math.round(p * (1 + buyer / 100)), fee = +cfg().pct > 0 ? Math.max(1000, Math.round(web * cfg().pct / 100)) : 0;
    return { p: p, web: web, fee: fee, recibe: web - fee, buyer: buyer };
  }

  /* ---- pantalla de vender ---- */
  function subsOpts() {
    var c = ((window.CRIXO2 && window.CRIXO2.categories) || []).filter(function (x) { return x && x.id === "segunda-mano"; })[0], subs = ((c && c.subs) || []).filter(function (s) { return s && s[0] && String(s[0]).charAt(0) !== "_"; });
    return '<option value="">Elige el tipo…</option>' + subs.map(function (s) { return '<option value="' + esc(s[0]) + '"' + (S.d.sub === s[0] ? " selected" : "") + ">" + esc(s[1]) + "</option>"; }).join("");
  }
  function condOpts() {
    var cs = (window.CRIXO2 && window.CRIXO2.secondHand && window.CRIXO2.secondHand.conditions) || ["Como nuevo", "Muy bueno", "Bueno", "Con desgaste"];
    return cs.map(function (c) { return "<option" + (S.d.cond === c || (!S.d.cond && c === cs[0]) ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("");
  }
  function htmlNuevo() {
    var c = calculo(), plan = PLANES.filter(function (p) { return p.id === S.d.plan; })[0] || PLANES[0], fee = cuota(plan.id);
    var th = S.fotos.map(function (f, i) { return '<div class="th"><img src="' + f.url + '" alt="">' + (i === 0 ? "<b>Principal</b>" : "") + '<button type="button" data-v="quitar" data-i="' + i + '" aria-label="Quitar foto">×</button></div>'; }).join("");
    var add = S.fotos.length < 4 ? '<label class="add">+ Foto<br>(' + (4 - S.fotos.length) + ' libres)<input id="qv-pf" type="file" accept="image/*" multiple hidden></label>' : "";
    return '<div class="card"><label class="f">¿Qué vendes?<input class="fi" id="qv-n" maxlength="100" placeholder="Ej. Samsung Galaxy A12 64 GB" value="' + esc(S.d.name) + '"></label>' +
      '<label class="f">Tipo de artículo<select class="fi" id="qv-s">' + subsOpts() + "</select></label>" +
      '<label class="f">Estado<select class="fi" id="qv-c">' + condOpts() + "</select></label>" +
      '<label class="f">Tu precio (XAF)<input class="fi" id="qv-p" inputmode="numeric" placeholder="Lo que quieres recibir como base" value="' + esc(S.d.price) + '"></label>' +
      '<label class="f">Descripción<textarea class="fi" id="qv-d" maxlength="1500" placeholder="Estado real, accesorios incluidos, motivo de venta…">' + esc(S.d.desc) + "</textarea></label>" +
      '<div class="f" style="font-weight:600;font-size:14px">Fotos (de 1 a 4)</div><div class="fotos">' + th + add + "</div>" +
      '<p class="ap-muted" style="font-size:13px;margin:0">La primera foto es la principal. Usa buena luz y muestra el artículo de frente.</p></div>' +
      '<div class="card"><b>¿Cuántos días quieres que esté publicado?</b>' + PLANES.map(function (p) {
        var f = cuota(p.id); return '<label class="pl' + (p.id === S.d.plan ? " on" : "") + '"><b><span><input type="radio" name="qvplan" value="' + p.id + '"' + (p.id === S.d.plan ? " checked" : "") + ">" + esc(p.nombre) + " · " + p.dias + ' días</span><span>' + (f > 0 ? xaf(f) : "Gratis") + "</span></b><small>" + esc(p.txt) + "</small></label>";
      }).join("") + "</div>" +
      '<div class="sum"><div><span>Tu precio</span><b>' + (c.p ? xaf(c.p) : "—") + "</b></div>" + (c.buyer > 0 ? "<div><span>Precio en la tienda (+" + c.buyer + " %)</span><b>" + (c.p ? xaf(c.web) : "—") + "</b></div>" : "") + (+cfg().pct > 0 ? "<div><span>Comisión de CRIXOBAY al vender (" + cfg().pct + " %)</span><b>" + (c.p ? "−" + xaf(c.fee) : "—") + "</b></div>" : "") + '<div class="t"><span>' + (+cfg().pct > 0 ? "Recibes si se vende" : "Recibes al vender (sin comisión)") + '</span><b>' + (c.p ? xaf(c.recibe) : "—") + "</b></div>" +
      "<div><span>Cuota del plan (se paga ahora)</span><b>" + (fee > 0 ? xaf(fee) : "Gratis") + "</b></div></div>" +
      (S.err ? '<p class="err" role="alert">' + esc(S.err) + "</p>" : "") + (S.msg ? '<p class="okm">' + esc(S.msg) + "</p>" : "") +
      '<button type="button" class="btn" data-v="enviar"' + (S.busy ? " disabled" : "") + ">" + (S.busy ? "Enviando…" : fee > 0 ? "Crear anuncio y pagar el plan" : "Publicar mi anuncio ahora") + "</button>" +
      '<p class="ap-muted" style="font-size:13px">' + (fee > 0 ? "Después te mostramos a qué número enviar el saldo de llamadas. Tu anuncio se publica cuando el equipo confirme que llegó." : "Con el plan gratis tu anuncio se publica al instante, sin esperar a nadie. No pagas nada.") + " " + (+cfg().pct > 0 ? "La comisión solo se cobra si se vende. " : "No cobramos comisión al vender. ") + "Los artículos de segunda mano no admiten devolución.</p>";
  }
  function htmlPago(r) {
    var num = r.pay_number || cfg().pay_number || "";
    return '<div class="pay"><b>Paso 1 · Envía saldo de llamadas</b><div class="num">' + (num ? esc(num) : "El equipo te dirá el número") + "</div><div>Cantidad: <b>" + xaf(r.plan_fee) + "</b></div>" +
      '<p style="margin:6px 0 0;font-size:13px">Envía exactamente esa cantidad en saldo (crédito para llamar) a ese número. Pon como referencia tu código: <b>' + esc(r.code) + "</b>.</p></div>" +
      '<div class="pay" style="background:#eef7ff;border-color:#9ccbff"><b>Paso 2 · Avísanos</b><p style="margin:6px 0 0;font-size:13px">Cuando lo hayas enviado, pulsa el botón. Puedes escribir la referencia o los últimos números del mensaje de confirmación.</p>' +
      '<input class="fi" data-v="ref" data-id="' + esc(r.id) + '" maxlength="40" placeholder="Referencia (opcional)"><button type="button" class="btn" data-v="pagado" data-id="' + esc(r.id) + '">Ya envié el saldo</button></div>';
  }
  function etiqueta(it) {
    var m = { esperando_pago: ["Esperando tu pago", "y"], pago_reportado: ["Pago en revisión", "y"], en_revision: ["En revisión", "y"], publicado: ["Publicado", "g"], vendido: ["Vendido 🎉", "g"], caducado: ["Caducado", ""], rechazado: ["Rechazado", "r"], retirado: ["Retirado", ""] }[it.state] || [it.state, ""];
    return '<span class="pill ' + m[1] + '">' + m[0] + "</span>";
  }
  function htmlMis() {
    if (S.mine == null) return '<p class="ap-muted">Cargando tus anuncios…</p>';
    if (!S.mine.length) return '<div class="card">Todavía no has publicado nada. Pulsa «Nuevo anuncio» y sube tu primer artículo.</div>';
    return S.mine.map(function (it) {
      var det = "";
      if (it.state === "publicado") { var left = Math.max(0, Math.ceil((it.expires_at - Date.now()) / DAY)); det = "Visible hasta el " + fecha(it.expires_at) + " (" + left + (left === 1 ? " día" : " días") + ")"; }
      else if (it.state === "esperando_pago") det = "Envía " + xaf(it.plan_fee) + " en saldo al " + esc(it.pay_number || cfg().pay_number || "número que te indicará el equipo") + " · ref. " + esc(it.code);
      else if (it.state === "pago_reportado") det = "El equipo está comprobando tu pago. Te avisamos al publicarlo.";
      else if (it.state === "en_revision") det = "El equipo lo está revisando.";
      else if (it.state === "rechazado") det = "Motivo: " + esc(it.note || "sin detalle");
      else if (it.state === "vendido") det = "Recibirás " + xaf((it.web_price || 0) - (it.fee || 0)) + " cuando se entregue el pedido.";
      var acts = "";
      if (it.state === "esperando_pago") acts += '<button type="button" class="btn mini" data-v="verpago" data-id="' + esc(it.id) + '">Ya pagué / ver cómo pagar</button>';
      if (["esperando_pago", "pago_reportado", "en_revision", "publicado"].indexOf(it.state) >= 0) acts += '<button type="button" class="btn mini sec" data-v="retirar" data-id="' + esc(it.id) + '">Retirar</button>';
      return '<div class="card"><div class="it"><img src="' + esc((it.photos || [])[0] || "") + '" alt=""><div class="in"><b>' + esc(it.name) + "</b><div>" + etiqueta(it) + "</div><small>" + esc(it.code) + " · en tienda " + xaf(it.web_price) + " · plan " + it.days + " días" + (it.plan_fee ? " · cuota " + xaf(it.plan_fee) : "") + "</small></div></div>" + (det ? '<p style="margin:8px 0 0;font-size:14px">' + det + "</p>" : "") + '<div id="qv-x-' + esc(it.id) + '"></div>' + acts + "</div>";
    }).join("");
  }
  function pintar() {
    var box = document.getElementById("qx-sv"); if (!box) return;
    var act = document.activeElement, id = act && act.id, ss = act && act.selectionStart;
    var cuerpo;
    if (S.ok) cuerpo = '<div class="card"><b>✅ ¡Anuncio creado!</b><p style="margin:6px 0">Código <b>' + esc(S.ok.code) + "</b> · plan " + S.ok.days + " días.</p>" + (S.ok.plan_fee > 0 ? htmlPago(S.ok) : (S.ok.state === "publicado" ? "<p>🎉 Tu anuncio <b>ya está publicado</b> en la tienda. Lo puedes ver y retirar en «Mis anuncios».</p>" : "<p>El equipo lo revisará y lo publicará pronto. Te avisaremos aquí.</p>")) + '<button type="button" class="btn sec" data-v="otro">Subir otro artículo</button></div>';
    else cuerpo = S.tab === "nuevo" ? htmlNuevo() : htmlMis();
    var n = S.mine ? S.mine.filter(function (i) { return ["esperando_pago", "pago_reportado", "en_revision", "publicado"].indexOf(i.state) >= 0; }).length : 0;
    box.innerHTML = '<p class="muted">Sube tu artículo con fotos, elige cuántos días quieres que esté publicado y paga la cuota con saldo de llamadas. Cuando el equipo confirme tu pago, tu anuncio sale en la tienda.</p><div class="tabs"><button type="button" data-v="tab" data-t="nuevo" class="' + (S.tab === "nuevo" && !S.ok ? "on" : "") + '">Nuevo anuncio</button><button type="button" data-v="tab" data-t="mis" class="' + (S.tab === "mis" || S.ok ? "on" : "") + '">Mis anuncios' + (n ? " (" + n + ")" : "") + "</button></div>" + cuerpo;
    if (id) { var el = document.getElementById(id); if (el) { try { el.focus(); if (ss != null && el.setSelectionRange) el.setSelectionRange(ss, ss); } catch (e) { /* nada */ } } }
  }
  function cargarMis() {
    var a = api(); if (!a || !a.token()) return Promise.resolve();
    return a.req("GET", "/listings/mine").then(function (r) { S.mine = r.items || []; if (r.config) S.cfg = r.config; pintar(); }).catch(function () { S.mine = S.mine || []; pintar(); });
  }
  function cargarCfg() {
    return fetch(base() + "/secondhand-config").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.config) { S.cfg = j.config; pintar(); } }).catch(function () { /* nada */ });
  }
  function montar() {
    var h1 = document.querySelector("h1.page-h"); if (!h1 || !/Vender de segunda mano/i.test(h1.textContent) || !document.getElementById("sn")) return;
    if (document.getElementById("qx-sv")) return;
    estilo();
    var sib = h1.nextElementSibling; while (sib) { sib.setAttribute("data-qx-old", "1"); sib.style.display = "none"; sib = sib.nextElementSibling; }
    var box = document.createElement("div"); box.id = "qx-sv"; h1.insertAdjacentElement("afterend", box);
    pintar(); cargarCfg(); cargarMis();
  }

  /* ---- acciones ---- */
  function leerCampos() {
    var g = function (i) { var e = document.getElementById(i); return e ? e.value : null; };
    if (g("qv-n") != null) { S.d.name = g("qv-n"); S.d.sub = g("qv-s"); S.d.cond = g("qv-c"); S.d.price = g("qv-p"); S.d.desc = g("qv-d"); }
  }
  document.addEventListener("input", function (ev) {
    var t = ev.target; if (!t || !t.closest || !t.closest("#qx-sv")) return;
    if (t.id === "qv-p") { leerCampos(); pintar(); return; }
    if (/^qv-[ncsd]$/.test(t.id)) leerCampos();
  });
  document.addEventListener("change", function (ev) {
    var t = ev.target; if (!t || !t.closest || !t.closest("#qx-sv")) return;
    if (t.name === "qvplan") { leerCampos(); S.d.plan = t.value; pintar(); return; }
    if (t.id === "qv-s" || t.id === "qv-c") { leerCampos(); return; }
    if (t.id === "qv-pf") {
      var files = Array.prototype.slice.call(t.files || []).slice(0, 4 - S.fotos.length); t.value = ""; leerCampos(); S.err = "";
      files.reduce(function (p, f) { return p.then(function () { return reducir(f).then(function (b) { S.fotos.push({ blob: b, url: URL.createObjectURL(b) }); pintar(); }); }); }, Promise.resolve()).catch(function (e) { S.err = e.message; pintar(); });
    }
  });
  function enviar() {
    leerCampos(); S.err = ""; S.msg = "";
    var c = calculo();
    if (S.d.name.trim().length < 3) S.err = "Escribe qué vendes (mínimo 3 letras).";
    else if (!S.d.sub) S.err = "Elige el tipo de artículo.";
    else if (!(c.p >= 500)) S.err = "Pon tu precio (mínimo 500 XAF).";
    else if (!S.fotos.length) S.err = "Sube al menos una foto.";
    if (S.err) { pintar(); return; }
    S.busy = true; S.msg = "Subiendo tus fotos…"; pintar();
    var ids = [];
    S.fotos.reduce(function (p, f, i) { return p.then(function () { S.msg = "Subiendo foto " + (i + 1) + " de " + S.fotos.length + "…"; pintar(); return subirFoto(f.blob).then(function (r) { ids.push(r.id); }); }); }, Promise.resolve()).then(function () {
      S.msg = "Creando tu anuncio…"; pintar();
      return api().req("POST", "/listings", { name: S.d.name.trim(), sub: S.d.sub, cond: S.d.cond || (condOpts().match(/<option[^>]*>([^<]+)/) || [])[1] || "", list_price: c.p, description: S.d.desc.trim(), plan: S.d.plan, photos: ids });
    }).then(function (r) {
      S.ok = r; S.busy = false; S.msg = ""; S.fotos.forEach(function (f) { try { URL.revokeObjectURL(f.url); } catch (e) { /* nada */ } });
      S.fotos = []; S.d = { name: "", sub: "", cond: "", price: "", desc: "", plan: "normal" }; pintar(); cargarMis();
    }).catch(function (e) { S.busy = false; S.msg = ""; S.err = (e && e.message) || "No se pudo crear el anuncio."; pintar(); });
  }
  function accion(btn) {
    var v = btn.getAttribute("data-v"), id = btn.getAttribute("data-id");
    if (v === "tab") { leerCampos(); S.ok = null; S.tab = btn.getAttribute("data-t"); S.err = ""; pintar(); if (S.tab === "mis") cargarMis(); return; }
    if (v === "quitar") { leerCampos(); var f = S.fotos.splice(+btn.getAttribute("data-i"), 1)[0]; if (f) try { URL.revokeObjectURL(f.url); } catch (e) { /* nada */ } pintar(); return; }
    if (v === "enviar") return enviar();
    if (v === "otro") { S.ok = null; S.tab = "nuevo"; pintar(); return; }
    if (v === "verpago") {
      var it = (S.mine || []).filter(function (x) { return x.id === id; })[0], slot = document.getElementById("qv-x-" + id); if (it && slot) slot.innerHTML = htmlPago(Object.assign({ pay_number: cfg().pay_number }, it)); return;
    }
    if (v === "pagado") {
      var inp = document.querySelector('#qx-sv input[data-v="ref"][data-id="' + id + '"]'); btn.disabled = true;
      api().req("POST", "/listings/" + encodeURIComponent(id) + "/paid", { ref: inp ? inp.value.trim() : "" }).then(function () { S.ok = null; S.tab = "mis"; S.err = ""; return cargarMis(); }).then(function () { S.msg = ""; }).catch(function (e) { btn.disabled = false; alert((e && e.message) || "No se pudo avisar. Inténtalo otra vez."); });
      return;
    }
    if (v === "retirar") {
      if (!confirm("¿Retirar este anuncio? Si ya pagaste el plan, no se devuelve.")) return;
      api().req("POST", "/listings/" + encodeURIComponent(id) + "/withdraw", {}).then(function () { return cargarMis(); }).catch(function (e) { alert((e && e.message) || "No se pudo retirar."); });
    }
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest("#qx-sv [data-v]"); if (!b || b.tagName === "INPUT") return; ev.preventDefault(); accion(b);
  });

  /* ---- información de segunda mano en la ficha y anuncios destacados ---- */
  function traerMeta(fuerza) {
    var b = base(); if (!b || !window.fetch) return;
    if (!fuerza && Date.now() - S.metaT < 60000) return; S.metaT = Date.now();
    fetch(b + "/catalog?category=segunda-mano&limit=100").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.products) return; var m = {};
      j.products.forEach(function (p) { if (p.extra && (p.extra.plan || p.extra.segunda_mano_id)) m[p.id] = { plan: p.extra.plan || "normal", expira: +p.extra.expira || 0, cond: p.extra.cond || "", codigo: p.extra.codigo || "" }; });
      S.meta = m; window.__crixoShMeta = m;
    }).catch(function () { /* nada */ });
  }
  function ficha() {
    var m = location.hash.match(/^#\/producto\/([^/?#]+)/); if (!m) return;
    var info = S.meta[decodeURIComponent(m[1])]; if (!info || document.querySelector(".qx-shinfo")) return;
    var sec = Array.prototype.slice.call(document.querySelectorAll(".sec")).filter(function (x) { var h = x.querySelector("h3"); return h && /Descripci/i.test(h.textContent); })[0]; if (!sec) return;
    estilo();
    sec.insertAdjacentHTML("afterend", '<div class="qx-shinfo">♻️ <b>Artículo de segunda mano</b>' + (info.cond ? " · Estado: " + esc(info.cond) : "") + (info.codigo ? " · " + esc(info.codigo) : "") + (info.expira ? " · Anunciado hasta el " + fecha(info.expira) : "") + ". No admite devolución.</div>");
  }
  var tm = null;
  function pasar() { tm = null; try { montar(); ficha(); } catch (e) { /* nada */ } }
  function programar() { if (tm) return; tm = setTimeout(pasar, 150); }
  function iniciar() { new MutationObserver(programar).observe(document.body, { childList: true, subtree: true }); window.addEventListener("hashchange", function () { traerMeta(); programar(); }); traerMeta(true); programar(); }
  if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);

  /* ---- panel del equipo: anuncios por revisar ---- */
  window.__crixoShPend = function (panel) {
    var a = api(), np = panel.querySelector("#np-name"); if (!a || !np || panel.querySelector("#qx-pend")) return;
    var r = a.role && a.role(); if (r !== "administrador" && r !== "secretario") return;
    var host = np.closest(".ap-card"); if (!host) return; estilo();
    var card = document.createElement("div"); card.id = "qx-pend"; card.className = "ap-card qx-new";
    card.innerHTML = '<h3>📥 Anuncios por revisar <span class="qp-n"></span></h3><p class="ap-muted">Vendedores que subieron un artículo. Si el plan tiene cuota, confirma primero que te llegó el saldo de llamadas y entonces publica.</p><div class="qp-l ap-muted">Cargando…</div><button type="button" class="ap-b" data-qp="recargar">Actualizar</button>';
    host.insertAdjacentElement("beforebegin", card);
    function lista(items) {
      var L = card.querySelector(".qp-l"); card.querySelector(".qp-n").textContent = items.length ? "(" + items.length + ")" : "";
      if (!items.length) { L.className = "qp-l ap-muted"; L.textContent = "No hay anuncios pendientes."; return; }
      L.className = "qp-l";
      L.innerHTML = items.map(function (it) {
        var pago = it.plan_fee > 0 ? (it.state === "pago_reportado" ? "💰 Dice que pagó " + xaf(it.plan_fee) + (it.pay_ref ? " · ref. " + esc(it.pay_ref) : "") : "⏳ Aún no ha avisado del pago (" + xaf(it.plan_fee) + ")") : "Plan gratis";
        var wa = String(it.seller_phone || "").replace(/[^\d]/g, "");
        return '<div class="ap-card" style="margin:8px 0" data-id="' + esc(it.id) + '"><b>' + esc(it.name) + "</b> · " + esc(it.code) + '<div class="ap-muted">' + esc(it.seller_name || "") + (it.city ? " · " + esc(it.city) : "") + (it.seller_phone ? " · " + esc(it.seller_phone) : "") + "</div>" +
          '<div style="display:flex;gap:6px;margin:6px 0">' + (it.photos || []).map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px"></a>'; }).join("") + "</div>" +
          "<div>Precio del vendedor " + xaf(it.list_price) + " · en tienda " + xaf(it.web_price) + " · plan " + it.days + ' días</div><div style="margin:4px 0"><b>' + pago + "</b></div>" + (it.description ? '<div class="ap-muted" style="margin:4px 0">' + esc(it.description) + "</div>" : "") +
          '<button type="button" class="ap-b" data-qp="ok" data-id="' + esc(it.id) + '" data-fee="' + (it.plan_fee || 0) + '">✅ ' + (it.plan_fee > 0 ? "Confirmar pago y publicar" : "Publicar") + '</button> <button type="button" class="ap-b" style="background:#b3261e" data-qp="no" data-id="' + esc(it.id) + '">Rechazar</button>' +
          (wa ? ' <a class="ap-b" style="text-decoration:none;display:inline-block" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : "") + '<p class="qp-m" style="margin:6px 0 0;font-size:13px"></p></div>';
      }).join("");
    }
    function cargar() { a.req("GET", "/listings/pending").then(function (r) { lista(r.items || []); }).catch(function (e) { var L = card.querySelector(".qp-l"); L.className = "qp-l"; L.innerHTML = '<span style="color:#b3261e">No se pudo cargar: ' + esc((e && e.message) || "sin conexión") + "</span>"; }); }
    card.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-qp]"); if (!b) return; var k = b.getAttribute("data-qp"), id = b.getAttribute("data-id");
      if (k === "recargar") return cargar();
      var item = b.closest("[data-id]"), msg = item && item.querySelector(".qp-m");
      function di(t, e) { if (msg) { msg.textContent = t; msg.style.color = e ? "#b3261e" : "#1b7a3a"; } }
      if (k === "ok") {
        var fee = +b.getAttribute("data-fee") || 0;
        if (fee > 0 && !confirm("¿Ya te llegaron " + xaf(fee) + " en saldo de llamadas de este vendedor? Si no, no lo publiques.")) return;
        b.disabled = true; di("Publicando…");
        a.req("POST", "/listings/" + encodeURIComponent(id) + "/decision", { decision: "confirmar" }).then(function () { di("Publicado. Ya se ve en la tienda."); setTimeout(cargar, 900); }).catch(function (e) { b.disabled = false; di((e && e.message) || "No se pudo publicar.", true); });
      } else if (k === "no") {
        var nota = prompt("¿Por qué lo rechazas? (el vendedor lo verá)"); if (!nota || nota.trim().length < 3) return;
        a.req("POST", "/listings/" + encodeURIComponent(id) + "/decision", { decision: "rechazar", note: nota.trim() }).then(function () { di("Rechazado."); setTimeout(cargar, 700); }).catch(function (e) { di((e && e.message) || "No se pudo rechazar.", true); });
      }
    });
    cargar();
  };
})();

/* === Promoción de «Vender» (31 dic 2026): la reventa como opción principal === */
(function () {
  "use strict";
  if (window.__crixoPromoVender) return; window.__crixoPromoVender = true;
  var ID_B = "qx-pv-home", ID_C = "qx-pv-cat", ID_F = "qx-pv-fab", ID_X = "qx-pv-benef";
  function css() {
    if (document.getElementById("qx-pv-css")) return;
    var st = document.createElement("style"); st.id = "qx-pv-css";
    st.textContent =
      ".qx-pvb{margin:12px 16px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#0b7a4b,#14a868 55%,#f5b301);color:#fff;box-shadow:0 8px 22px rgba(11,122,75,.28);position:relative;overflow:hidden}" +
      ".qx-pvb h2{margin:0 0 4px;font-size:20px;line-height:1.2;color:#fff}.qx-pvb p{margin:0 0 10px;font-size:14px;line-height:1.35;color:#fff;opacity:.95}" +
      ".qx-pvb ul{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-wrap:wrap;gap:6px}.qx-pvb li{background:rgba(255,255,255,.2);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600}" +
      ".qx-pvb a.go{display:block;text-align:center;background:#fff;color:#0b5a38;font-weight:800;font-size:16px;padding:12px;border-radius:12px;text-decoration:none}" +
      ".qx-pvb .qx-nuevo{display:inline-block;position:static;width:auto;height:auto;background:#f5b301;color:#1b1400;font-weight:800;font-size:11px;padding:3px 9px;border-radius:999px;margin:0 0 6px}" +
      ".qx-pvb.cat{margin:8px 0 14px}" +
      "#qx-pv-fab{position:fixed;right:14px;bottom:86px;z-index:60;background:#0b7a4b;color:#fff;font-weight:800;font-size:15px;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.3);display:flex;align-items:center;gap:6px}" +
      ".qx-new{position:absolute;top:-4px;right:-2px;background:#f5b301;color:#1b1400;font-weight:800;font-size:9.5px;padding:2px 6px;border-radius:999px;z-index:3;line-height:1.2}" +
      "a.qc.qx-hl .qc-bub{box-shadow:0 0 0 3px #f5b301}a.qc{position:relative}" +
      "#" + ID_X + "{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#e8f7ef;border:1px solid #9fd8b9;color:#0b3d27;font-size:14px;line-height:1.45}#" + ID_X + " b{display:block;margin-bottom:4px;font-size:15px}" +
      ":root[data-eff=dark] #" + ID_X + "{background:#10281d;border-color:#2c6a49;color:#d6f2e2}";
    document.head.appendChild(st);
  }
  function banner(cls) {
    var d = document.createElement("section"); d.className = "qx-pvb" + (cls ? " " + cls : "");
    d.innerHTML = '<span class="qx-nuevo">NUEVO</span><h2>♻️ Vende lo que ya no usas</h2><p>Sube tu artículo en 2 minutos y llega a clientes de Malabo y Bata. Sin comisión al vender: lo que pides es lo que recibes.</p>' +
      "<ul><li>📸 Hasta 4 fotos</li><li>⚡ Se publica al instante</li><li>💸 0 % de comisión</li></ul>" +
      '<a class="go" href="#/vender">Vender ahora</a>';
    return d;
  }
  function aplicar() {
    css();
    var h = location.hash || "#/";
    var home = h === "#/" || h === "" || h === "#";
    var hero = document.querySelector("section.hero"), old = document.getElementById(ID_B);
    if (home && hero) { if (!old) { var b = banner(); b.id = ID_B; hero.parentNode.insertBefore(b, hero.nextSibling); } } else if (old) old.remove();
    var cat = /^#\/categoria\/segunda-mano/.test(h), oc = document.getElementById(ID_C);
    if (cat) {
      var ph = document.querySelector("h1.page-h") || document.querySelector("main h1, main h2");
      if (!oc && ph && ph.parentNode) { var c = banner("cat"); c.id = ID_C; ph.parentNode.insertBefore(c, ph.nextSibling); }
    } else if (oc) oc.remove();
    var ocultarF = /^#\/(vender|panel|acceso|login|registro|pago|carrito|confirmacion)/.test(h), f = document.getElementById(ID_F);
    if (ocultarF) { if (f) f.remove(); } else if (!f) { f = document.createElement("a"); f.id = ID_F; f.href = "#/vender"; f.innerHTML = "💰 Vender"; f.setAttribute("aria-label", "Vender un artículo de segunda mano"); document.body.appendChild(f); }
    document.querySelectorAll('a.qc[href*="segunda-mano"]').forEach(function (a) {
      if (a.querySelector(".qx-new")) return; a.classList.add("qx-hl");
      var n = document.createElement("span"); n.className = "qx-new"; n.textContent = "VENDE"; a.appendChild(n);
    });
    var sv = document.getElementById("qx-sv");
    if (sv && !document.getElementById(ID_X)) {
      var x = document.createElement("div"); x.id = ID_X;
      x.innerHTML = "<b>♻️ Convierte lo que no usas en dinero</b>Publica gratis, sin comisión. Eliges cuántos días se ve tu anuncio, con el plan gratis se publica al instante y los clientes de tu ciudad lo ven. Tu móvil, ropa, bici o electrodoméstico pueden ser de alguien más.";
      sv.insertBefore(x, sv.firstChild);
    }
  }
  var t = null; function prog() { if (t) return; t = setTimeout(function () { t = null; try { aplicar(); } catch (e) { /* nada */ } }, 150); }
  function ini() { new MutationObserver(prog).observe(document.body, { childList: true, subtree: true }); window.addEventListener("hashchange", prog); prog(); }
  if (document.body) ini(); else document.addEventListener("DOMContentLoaded", ini);
})();
