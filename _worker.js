export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    const f = u.pathname.slice(7);
    if (u.pathname.startsWith("/img/g/") && /^[a-z0-9-]+\.webp$/.test(f)) {
      const r = await fetch("https://raw.githubusercontent.com/timoteoobiang77-hub/CRIXOBAY/main/img/g/" + f, { cf: { cacheEverything: true, cacheTtl: 86400 } });
      if (!r.ok) return new Response("No encontrada", { status: 404 });
      return new Response(r.body, { headers: { "content-type": "image/webp", "cache-control": "public, max-age=86400" } });
    }
    return env.ASSETS.fetch(request);
  }
};
