// Canlı site ile deneme kopyasını yan yana dener. Hiçbir sipariş, form ya da e-posta gönderilmez: istekler tarayıcıda yakalanır.
import { chromium } from "playwright";
const CANLI = "https://astroyuvam.com", KOPYA = process.env.KOPYA, b = await chromium.launch(); let kotu = 0;
const yaz = (ok, s) => { console.log((ok ? "✓ " : "✗ ") + s); if (!ok) kotu++; };
async function ac(taban, yol, gonderim) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "tr-TR", timezoneId: "Europe/Istanbul" }), p = await c.newPage(), L = { kotu: [], hata: [] };
  await p.route(/googletagmanager|google-analytics/, r => r.abort());
  if (gonderim) await p.route(/\/api\/order$/, r => { if (r.request().method() === "POST") { gonderim.push(r.request().postData()); return r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"id":"deneme","message":"yakalandı"}' }); } return r.continue(); });
  p.on("response", r => { if (r.url().startsWith(taban) && r.status() >= 400) L.kotu.push(r.status() + " " + r.url().slice(taban.length)); });
  p.on("pageerror", e => L.hata.push(String(e.message).slice(0, 120)));
  await p.goto(taban + yol, { waitUntil: "load", timeout: 45000 }); await p.waitForTimeout(1200);
  return { p, c, L };
}
// 1) Bütün sayfalar: kırık dosya ve betik hatası canlıyla aynı mı
const harita = await (await fetch(CANLI + "/sitemap.xml")).text(), yollar = [...new Set([...harita.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname).concat(["/giris.html", "/giris", "/profil", "/order.html", "/tamamla.html", "/en/start-your-report"]))];
let sayfaHata = 0, n = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (n < yollar.length) { const y = yollar[n++]; try { const s = []; for (const t of [KOPYA, CANLI]) { const { c, L } = await ac(t, y); s.push(JSON.stringify([L.kotu.sort(), [...new Set(L.hata)].sort()])); await c.close(); if (s[0] === "[[],[]]") break; } if (s.length > 1 && s[0] !== s[1]) { sayfaHata++; console.log("  fark", y, "kopya", s[0].slice(0, 300), "canlı", s[1].slice(0, 300)); } } catch (e) { sayfaHata++; console.log("  açılmadı", y, String(e).slice(0, 120)); } } }));
yaz(!sayfaHata, `${yollar.length} sayfa açıldı, farklı olan: ${sayfaHata}`);
// 2) Sipariş formu: her rapor türünde giden bilgi aynı mı
for (const tip of (process.env.TIPLER || "natal").split(",")) {
  const giden = [], durum = [];
  for (const t of [CANLI, KOPYA]) {
    const g = []; const { p, c } = await ac(t, "/order.html?type=" + tip, g);
    await p.evaluate(() => {
      const gor = e => !!e.offsetParent, koy = (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); };
      const S = { name: "Deneme Kişi", email: "deneme@example.com", birthDate: "1994-03-12", birthTime: "14:20", birthPlace: "İzmir, Türkiye", dogumAdi: "Deneme Kişi", pName: "Deneme Eş", pDate: "1992-07-03", pTime: "09:15", pPlace: "Ankara, Türkiye", hSoru: "Bu bir form denemesidir, gönderilmez.", sBas: "2027-02-01", sBit: "2027-02-20", sYer: "İzmir, Türkiye", yasadigi: "İzmir, Türkiye", aYasadigi: "İzmir, Türkiye", aSehirler: "Berlin, Lizbon" };
      for (const k in S) { const e = document.getElementById(k); if (e) koy(e, S[k]); }
      document.querySelectorAll("[id^=gf_]").forEach(e => koy(e, e.tagName === "SELECT" ? e.options[Math.min(1, e.options.length - 1)].value : "deneme cevabı"));
      document.querySelectorAll("button").forEach(x => { const k = x.parentElement; if (k && /rel/i.test(k.id) && k.firstElementChild === x) x.click(); });
      document.getElementById("consent").checked = true;
    });
    await p.click("#btn"); await p.waitForTimeout(1200);
    giden.push(g.join("|")); durum.push((await p.textContent("#status")).trim().slice(0, 90)); await c.close();
  }
  yaz(giden[0] && giden[0] === giden[1], `sipariş ${tip}: ${giden[0] ? (giden[0] === giden[1] ? "iki sitede aynı bilgi (" + giden[0].length + " karakter)" : "FARKLI") : "gitmedi → " + durum.join(" / ")}`);
}
// 3) Giriş: kayıtlı olmayan bir adresle denenince iki sitede de aynı cevap gelmeli
{ const C = []; for (const t of [CANLI, KOPYA]) { const { p, c, L } = await ac(t, "/giris.html"); const cevap = []; p.on("response", r => { if (/supabase\.co/.test(r.url())) cevap.push(r.request().method() + " " + r.status()); });
  await p.evaluate(() => { const k = document.getElementById("ay-cerez"); if (k) k.remove(); document.getElementById("tabLogin").click(); });
  await p.fill("#email", "deneme-kopyasi@example.com"); await p.fill("#password", "deneme-degil-1"); await p.evaluate(() => document.getElementById("submitBtn").click()); await p.waitForTimeout(7000);
  C.push(JSON.stringify([cevap, (await p.textContent("#msg")).trim().slice(0, 90), L.hata])); await c.close(); }
  yaz(C[0] === C[1] && / 4\d\d/.test(C[0]), "giriş cevabı canlı " + C[0] + " kopya " + C[1]); }
// 4) Video parçası, yönlendirme, önbellek
for (const [y, h] of [["/eklenti-sayfa/tanitim.mp4", { Range: "bytes=0-99" }], ["/iletisim.html"], ["/iletisim"], ["/en"], ["/giris.html?yenile=1"], ["/google58017e5d2dc8e588.html"], ["/olmayan-sayfa"], ["/robots.txt"], ["/llms.txt"], ["/sitemap.xml"], ["/.well-known/mcp-registry-auth"]]) {
  const s = []; for (const t of [CANLI, KOPYA]) { const r = await fetch(t + y, { headers: h || {}, redirect: "manual" }); s.push([r.status, (r.headers.get("location") || "").replace(t, ""), r.status !== 200 && r.status !== 206 ? "" : r.headers.get("cache-control"), (r.status === 301 ? "" : r.headers.get("content-type") || "").replace(/ /g, "").toLowerCase().replace("text/html;charset=utf-8", "text/html"), r.headers.get("content-range") || ""].join(" ")); await r.arrayBuffer(); }
  yaz(s[0] === s[1], `${y} canlı[${s[0]}] kopya[${s[1]}]`);
}
await b.close(); console.log(kotu ? `\n${kotu} fark var.` : "\nHiç fark yok."); process.exit(kotu ? 1 : 0);
