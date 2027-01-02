// Sitedeki ücretsiz araçları gerçek bir tarayıcıda doldurup çalıştırır. Bir araç sonuç vermezse, hata yazısı çıkarırsa ya da betiği çökerse iş "başarısız" olur ve GitHub e-posta atar.
// Neden: tek satırlık bir düzeltme 2027 tutulma aracını bozmuştu; sayfa açılıyor ama düğmeye basınca "Bağlantı kurulamadı" diyordu.
import { chromium } from "playwright";
const SITE = process.env.SITE || "https://astroyuvam.com", BEKLE = +(process.env.BEKLE || 45000);
// [sayfa, düğmenin yazısı, sonuçta görünmesi gereken söz]
const ARAC = [
  ["/2027-tutulmalari", /Tutulmalar bana/, /yakın temas|doğrudan dokunmuyor/],
  ["/dogum-haritasi-hesaplama", /Haritamı Çıkar/, /Yükselen/],
  ["/lilith-burcu-hesaplama", /Lilith burcumu/, /Lilith/],
  ["/haritada-evlilik-gostergeleri", /göstergelerimi hesapla/, /7\. ev/],
  ["/evlenecegim-kisi-nereli", /göster/, /./],
  ["/evlenecegin-kisiyle-nerede-tanisirsin", /Nerede Tanışacağız/, /./],
  ["/groom-briede-hesaplama", /göster/, /./],
  ["/eski-sevgili-geri-doner-mi", /Haritamda Bak/, /./],
  ["/hayatina-kim-giriyor", /Hayatıma Kim/, /./],
  ["/sekt-gunduz-gece-haritasi", /gündüz mü/, /gündüz|gece/i],
  ["/hicri-dogum-gunu-hesaplama", /doğum günümü bul/, /Kars'ta güneş/],
  ["/139-gun-ruh-esi-hesaplama", /göster/, /./],
  ["/arkanalar", /Hesapla/, /./], ["/yasam-yolu", /Sayımı göster/, /./], ["/uyum-testi", /Uyumu/, /./], ["/isim-titresimi", /Titreşimi/, /./],
  ["/burc-tarihleri", /Burcumu bul/, /Yengeç/], ["/kozmik-nabiz", /Nabzımı/, /./], ["/zaman-makinesi", /Gökyüzünü Getir/, /./], ["/gunun-kartin", /Kartımı/, /./],
  ["/ay-burcu-hesaplama", /Ay burcumu göster/, /./], ["/venus-burcu-hesaplama", /Venüs burcumu göster/, /./], ["/mars-burcu-hesaplama", /Mars burcumu göster/, /./], ["/juno-burcu-hesaplama", /Juno burcumu göster/, /./],
  ["/chiron-burcu-hesaplama", /Chiron burcumu göster/, /./], ["/yukselen-burc-hesaplama", /Yükselenimi göster/, /./], ["/yukselen-yoneticisi-hesaplama", /Yöneticimi bul/, /./], ["/stelyum-hesaplama", /Stelyumumu göster/, /./],
  ["/kuzey-ay-dugumu-hesaplama", /Düğümlerimi göster/, /./], ["/kader-matrisi-hesaplama", /Matrisimi çiz/, /./],
  ["/en/birth-chart-calculator", /chart|calculate/i, /Rising|Ascendant/i], ["/en/black-moon-lilith-calculator", /Lilith/i, /Lilith/], ["/en/where-is-my-future-spouse-from", /Show me/, /./],
  ["/en/rising-sign", /Show my rising/, /Ascendant at/], ["/en/moon-sign", /Show my Moon/, /Your Moon sign/], ["/en/venus-and-mars-sign-calculator", /Show my Venus/, /Your Mars sign/],
  ["/en/juno-in-astrology", /Show my Juno/, /Your Juno sign/], ["/en/chiron-sign-calculator", /Show my Chiron/, /Your Chiron return/]
];
const HATA = /Bağlantı kurulamadı|hesaplanamadı|ters gitti|yüklenemedi|bulunamadı|\bundefined\b|\bNaN\b|\[object |couldn't|went wrong|try again in/i;
const doldur = () => {
  const set = (e, v) => { const P = e.tagName === "SELECT" ? HTMLSelectElement : e.tagName === "TEXTAREA" ? HTMLTextAreaElement : HTMLInputElement; Object.getOwnPropertyDescriptor(P.prototype, "value").set.call(e, v); ["input", "change", "blur"].forEach(t => e.dispatchEvent(new Event(t, { bubbles: true }))); };
  let k = 0; const en = document.documentElement.lang === "en";
  for (const e of document.querySelectorAll("input,select,textarea")) {
    if (e.closest("#asterna-panel,#astro-menu,#ay-cerez,.asterna,header,nav") || /checkbox|radio|hidden|search|range/.test(e.type)) continue;
    const s = [e.id, e.name, e.className, e.placeholder, e.type].join(" ").toLowerCase();
    if (e.tagName === "SELECT") { if (e.options.length > 2) set(e, e.options[Math.min(6 + k++, e.options.length - 1)].value); }
    else if (e.type === "date") set(e, k++ ? "1998-11-14" : "2000-07-06");
    else if (/gg|mm.dd|tarih|date/.test(s) && e.type !== "number") set(e, en ? "07/06/2000" : k++ ? "14.11.1998" : "06.07.2000");
    else if (/şehir|sehir|yer|city|place|town/.test(s)) set(e, "Kars, Türkiye");
    else if (e.type === "time" || /ss:dd|hh:mm|saat|time/.test(s)) set(e, "20:27");
    else if (e.type === "number") set(e, /yıl|yil|year/.test(s) ? "1998" : /ay|month/.test(s) ? "7" : "5");
    else set(e, k ? "Ayşe" : "Ümit");
  }
};
const b = await chromium.launch(process.env.YENI_IP ? { args: [`--host-resolver-rules=MAP astroyuvam.com:443 127.0.0.1:8443`] } : {}); let kotu = 0;
async function dene([yol, dugme, beklenen]) {
  const c = await b.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 }, locale: yol.startsWith("/en/") ? "en-US" : "tr-TR", timezoneId: "Europe/Istanbul" });
  if (process.env.KOPYA) await c.route("https://astroyuvam.com/**", async r => { const q = r.request(); try { await r.fulfill({ response: await r.fetch({ url: q.url().replace("https://astroyuvam.com", process.env.KOPYA), maxRedirects: 5 }) }); } catch (e) { await r.abort(); } });
  const p = await c.newPage(), cokme = []; if (process.env.API) await p.route("https://astro-rapor.onrender.com/**", async r => { const q = r.request(), y = await fetch(process.env.API + new URL(q.url()).pathname, { method: q.method(), headers: { "content-type": "application/json" }, body: q.postData() || undefined }); r.fulfill({ status: y.status, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, contentType: "application/json", body: await y.text() }); }); p.on("pageerror", e => cokme.push(String(e).slice(0, 160)));
  try {
    const y = await p.goto(SITE + yol, { waitUntil: "load", timeout: 40000 }); if (y.status() !== 200) return "sayfa " + y.status();
    await p.waitForTimeout(1500);
    const once = new Set((await p.evaluate(() => document.body.innerText)).split("\n"));
    await p.evaluate(doldur); await p.waitForTimeout(700);
    const ad = await p.evaluate(re => {
      const g = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }, x = re && new RegExp(re.s, re.f);
      const bt = [...document.querySelectorAll("button,input[type=submit]")].filter(e => g(e) && !e.disabled && !e.closest("#asterna-panel,#astro-menu,#ay-cerez,header,nav,.asterna"));
      const d = x ? bt.find(e => x.test(e.textContent)) : bt.find(e => e.type === "submit" && e.closest("form"));
      // kutular dolunca düğmeye basmadan başlayan araçlar da var
      if (!d) return [...document.querySelectorAll("main button:disabled, form button:disabled")].some(g) ? "(kendiliğinden hesaplıyor)" : null;
      d.click(); return d.textContent.trim().slice(0, 40);
    }, dugme && { s: dugme.source, f: dugme.flags });
    if (!ad) return "düğme bulunamadı";
    const son = Date.now() + BEKLE; let yeni = [];
    while (Date.now() < son) {
      await p.waitForTimeout(1500);
      yeni = (await p.evaluate(() => document.body.innerText)).split("\n").filter(l => l.trim() && !once.has(l));
      const h = yeni.find(l => HATA.test(l)); if (h) return "hata yazısı: " + h.slice(0, 140);
      if (cokme.length) return "betik çöktü: " + cokme[0];
      if (yeni.length >= 3 && beklenen.test(yeni.join("\n"))) return null;
    }
    return `sonuç gelmedi (${yeni.length} yeni satır, düğme: ${ad})`;
  } catch (e) { return String(e).split("\n")[0].slice(0, 160); } finally { await c.close(); }
}
for (const a of ARAC) {
  let h = await dene(a); if (h) { console.log("  tekrar:", a[0], h); await new Promise(r => setTimeout(r, 5000)); h = await dene(a); }
  console.log((h ? "✗ " : "✓ ") + a[0] + (h ? " → " + h : "")); if (h) kotu++;
}
await b.close();
console.log(kotu ? `\n${kotu} araç çalışmıyor.` : `\n${ARAC.length} aracın hepsi çalışıyor.`);
process.exit(kotu ? 1 : 0);
