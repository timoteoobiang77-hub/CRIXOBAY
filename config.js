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
      nuevos.forEach(function (c) { if (c._qp && c.isConnected) { c.setAttribute("data-qx", "1"); qpintar(c, c._qp); } });
      qfiltrar();
    }).catch(function () { /* se reintenta al siguiente cambio */ }).then(function () { QX.busy = false; });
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
