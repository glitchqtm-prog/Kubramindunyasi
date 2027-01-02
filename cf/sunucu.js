// Yalnız wrangler.jsonc > run_worker_first içindeki adreslerde çalışır; geri kalan her şey doğrudan dosyadan gelir.
// Amaç: GitHub Pages'in bugünkü davranışını birebir korumak.
const ONBELLEK = "max-age=600";

function kopya(r, ek = {}) {
  const b = new Headers(r.headers);
  b.set("Cache-Control", ONBELLEK);
  b.set("Access-Control-Allow-Origin", "*");   // ChatGPT eklentisinin kartları yazı tipi ve müzik dosyalarını bu siteden okur
  for (const [k, v] of Object.entries(ek)) b.set(k, v);
  return b;
}

// Parça isteği (iPhone ve Safari video/ses oynatırken bunu şart koşuyor)
async function parca(istek, env) {
  const r = await env.ASSETS.fetch(new Request(istek.url, { method: "GET" }));
  const aralik = istek.headers.get("Range");
  if (r.status !== 200) return r;
  if (!aralik) return new Response(istek.method === "HEAD" ? null : r.body, { status: 200, headers: kopya(r, { "Accept-Ranges": "bytes" }) });
  const govde = await r.arrayBuffer(), n = govde.byteLength, m = /^bytes=(\d*)-(\d*)$/.exec(aralik.trim());
  if (!m || (m[1] === "" && m[2] === "")) return new Response(govde, { status: 200, headers: kopya(r, { "Accept-Ranges": "bytes" }) });
  let a, z;
  if (m[1] === "") { a = Math.max(0, n - Number(m[2])); z = n - 1; }
  else { a = Number(m[1]); z = m[2] === "" ? n - 1 : Math.min(Number(m[2]), n - 1); }
  if (a >= n || a > z) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${n}` } });
  return new Response(istek.method === "HEAD" ? null : govde.slice(a, z + 1), { status: 206, headers: kopya(r, { "Accept-Ranges": "bytes", "Content-Range": `bytes ${a}-${z}/${n}`, "Content-Length": String(z - a + 1) }) });
}

export default {
  async fetch(istek, env) {
    const u = new URL(istek.url);
    if (istek.method !== "GET" && istek.method !== "HEAD") return env.ASSETS.fetch(istek);
    if (u.pathname === "/en") { u.pathname = "/en/"; return Response.redirect(u.toString(), 301); }
    if (/\.(mp4|mp3|m4a|webm|wav|pdf)$/i.test(u.pathname)) return parca(istek, env);
    if (u.pathname.endsWith(".html")) {
      // "/sayfa.html" bugün yönlenmeden açılıyor; aynen öyle kalsın (Google doğrulama dosyası dahil)
      const y = new URL(u); y.pathname = u.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      const b = new Headers(istek.headers), r = await env.ASSETS.fetch(new Request(y.toString(), { method: istek.method, headers: b }));
      return new Response(r.body, { status: r.status, headers: r.status === 200 || r.status === 304 ? kopya(r, { "Content-Type": "text/html; charset=utf-8" }) : r.headers });
    }
    return env.ASSETS.fetch(istek);
  }
};
