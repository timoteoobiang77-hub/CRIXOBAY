const REPO = "https://raw.githubusercontent.com/timoteoobiang77-hub/CRIXOBAY/main/";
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
    if (request.method === "GET" && (u.pathname === "/" || u.pathname === "/index.html")) {
      const r = await env.ASSETS.fetch(request);
      if (r.ok && /text\/html/.test(r.headers.get("content-type") || "")) {
        const html = await r.text();
        const OLD = 'if(Ha(),document.body.classList.toggle("gated",!t.user),!t.user){Ae.innerHTML=ao(),window.scrollTo(0,0);return}';
        const NEW = 'if(Ha(),document.body.classList.toggle("gated",!1),!t.user&&!["","categorias","categoria","producto","buscar","carrito","favoritos","ayuda","encargos","privacidad"].includes((()=>{try{return decodeURIComponent($).split("/")[0]||""}catch(N){return""}})())){Ae.innerHTML=ao(),window.scrollTo(0,0);return}';
        const h = new Headers(r.headers); h.set("x-tienda", "abierta");
        return new Response(html.includes(OLD) ? html.replace(OLD, () => NEW) : html, { status: r.status, headers: h });
      }
      return r;
    }
    return env.ASSETS.fetch(request);
  }
};
