const REPO = "https://raw.githubusercontent.com/timoteoobiang77-hub/CRIXOBAY/main/";
const SEO = '<title>CRIXOBAY · Tienda online en Malabo y Bata</title>' +
  '<meta name="google-site-verification" content="z2InpKWFCxBNtuYsAQNwmwh5FwlOGVt0b0Zx5pfzclY">' +
  '<meta name="description" content="CRIXOBAY: tienda online de Guinea Ecuatorial. iPhone, consolas y juegos digitales, tarjetas regalo, ropa y accesorios, con entrega en Malabo y Bata.">' +
  '<link rel="canonical" href="https://crixobay.pages.dev/">' +
  '<meta property="og:type" content="website"><meta property="og:site_name" content="CRIXOBAY"><meta property="og:locale" content="es_GQ">' +
  '<meta property="og:title" content="CRIXOBAY · Tienda online en Malabo y Bata">' +
  '<meta property="og:description" content="iPhone, consolas, juegos digitales, tarjetas regalo, ropa y accesorios con entrega en Malabo y Bata.">' +
  '<meta property="og:url" content="https://crixobay.pages.dev/"><meta property="og:image" content="https://crixobay.pages.dev/icon-512.png">' +
  '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Store","name":"CRIXOBAY","url":"https://crixobay.pages.dev/","logo":"https://crixobay.pages.dev/icon-512.png","image":"https://crixobay.pages.dev/icon-512.png","description":"Tienda online de Guinea Ecuatorial con entrega en Malabo y Bata.","areaServed":["Malabo","Bata"],"currenciesAccepted":"XAF"}</script>';
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    const f = u.pathname.slice(7);
    if (u.pathname.startsWith("/img/g/") && /^[a-z0-9-]+\.webp$/.test(f)) {
      const r = await fetch(REPO + "img/g/" + f, { cf: { cacheEverything: true, cacheTtl: 86400 } });
      if (!r.ok) return new Response("No encontrada", { status: 404 });
      return new Response(r.body, { headers: { "content-type": "image/webp", "cache-control": "public, max-age=86400" } });
    }
    if (request.method === "GET" && /^\/icon-(192|512|maskable-512)\.png$/.test(u.pathname)) {
      try {
        const r = await fetch(REPO + u.pathname.slice(1), { cf: { cacheEverything: true, cacheTtl: 3600 } });
        if (r.ok) return new Response(r.body, { headers: { "content-type": "image/png", "cache-control": "public, max-age=3600", "x-origen": "github" } });
      } catch (e) { /* si GitHub falla, se usa la copia guardada */ }
    }
    if (request.method === "GET" && (u.pathname === "/config.js" || u.pathname === "/sw.js")) {
      try {
        const r = await fetch(REPO + u.pathname.slice(1), { cf: { cacheEverything: true, cacheTtl: 120 } });
        const t = r.ok ? await r.text() : "";
        const ok = t.length > 500 && (u.pathname === "/sw.js" ? t.includes("crixo-shell") : t.includes("CRIXO2"));
        if (ok) return new Response(t, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=120", "x-origen": "github" } });
      } catch (e) { /* si GitHub falla, se usa la copia guardada */ }
    }
    if (request.method === "GET" && u.pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\nSitemap: https://crixobay.pages.dev/sitemap.xml\n", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (request.method === "GET" && u.pathname === "/sitemap.xml") {
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://crixobay.pages.dev/</loc></url></urlset>', { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (request.method === "GET" && (u.pathname === "/" || u.pathname === "/index.html")) {
      const r = await env.ASSETS.fetch(request);
      if (r.ok && /text\/html/.test(r.headers.get("content-type") || "")) {
        const html = await r.text();
        const OLD = 'if(Ha(),document.body.classList.toggle("gated",!t.user),!t.user){Ae.innerHTML=ao(),window.scrollTo(0,0);return}';
        const NEW = 'if(Ha(),document.body.classList.toggle("gated",!1),!t.user&&!["","categorias","categoria","producto","buscar","carrito","favoritos","ayuda","encargos","privacidad"].includes((()=>{try{return decodeURIComponent($).split("/")[0]||""}catch(N){return""}})())){Ae.innerHTML=ao(),window.scrollTo(0,0);return}';
        const h = new Headers(r.headers); h.set("x-tienda", "abierta");
        let out = html.includes(OLD) ? html.replace(OLD, () => NEW) : html;
        out = out.replace("<title>CRIXO STORE</title>", () => SEO).replace("<html>", () => '<html lang="es">');
        return new Response(out, { status: r.status, headers: h });
      }
      return r;
    }
    return env.ASSETS.fetch(request);
  }
};
