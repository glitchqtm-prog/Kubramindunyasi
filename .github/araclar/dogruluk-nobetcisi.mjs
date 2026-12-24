// Doğruluk nöbetçisi: canlı doğum haritası hesabını her gün, sonucu bağımsız bir programla (Swiss Ephemeris, ayrı kurulum)
// önceden hesaplanmış doğumlarla karşılaştırır. Biri bile tutmazsa iş "başarısız" olur ve GitHub hesap sahibine e-posta atar.
const API = process.env.API || "https://astro-rapor.onrender.com/api/harita";
const BURC = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
// yer (insanların yazdığı biçimlerle), tarih, saat, yükselen derecesi, Ay derecesi
const D = [
  ["Kars", "1995-06-10", "05:30", 90.38, 215.69],
  ["Kars, Türkiye", "1990-01-15", "14:20", 94.18, 167.67],
  ["Muş", "1987-02-03", "22:10", 202.14, 23.23],
  ["Sinop", "2000-07-06", "20:27", 288.87, 172.42],
  ["Şanlıurfa", "1998-11-21", "03:05", 200.36, 259.01],
  ["urfa", "1992-04-09", "11:45", 113.35, 96.03],
  ["Kocaeli", "1985-08-17", "18:00", 288.80, 160.48],
  ["Sakarya", "1979-12-30", "09:15", 290.29, 59.84],   // 1978-1983 arası Türkiye kışın da 3 saat ilerideydi
  ["İzmir Türkiye", "1996-05-01", "00:40", 280.63, 188.23],
  ["Van/Merkez", "2003-03-12", "16:55", 169.45, 96.63],
  ["İstanbul Kadıköy", "2018-12-01", "07:30", 240.09, 174.08],
  ["Edremit, Van", "1994-10-05", "13:00", 292.04, 196.08],
  ["London, United Kingdom", "1988-07-20", "15:15", 223.62, 191.33],
  ["New York, United States", "1975-02-28", "06:20", 310.25, 192.91],
  ["Pasadena, California, United States", "1991-09-02", "21:50", 38.57, 89.11],
  ["Sydney, Australia", "1999-01-05", "10:10", 337.14, 140.85],
];
const SORULMALI = ["asdfgh", "Edremit"];       // bulunamayan ya da birden çok olan yer: hesap yapılmamalı, kişiye sorulmalı
const bekle = ms => new Promise(r => setTimeout(r, ms));
async function sor(g) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(g), signal: AbortSignal.timeout(90000) });
      if (r.status < 500) return { s: r.status, j: await r.json() };
      throw new Error("sunucu " + r.status);
    } catch (e) { if (i >= 4) throw e; await bekle(20000); }      // sunucu uyanıyor ya da yenileniyor olabilir
  }
}
const lon = x => BURC.indexOf(x.burc) * 30 + x.derece, fark = (a, b) => Math.abs((a - b + 540) % 360 - 180);
let hata = 0;
for (const [yer, birthDate, birthTime, asc, ay] of D) {
  const { s, j } = await sor({ birthDate, birthTime, birthPlace: yer });
  if (s === 429) { console.log("Günlük deneme sınırı doldu, kalanlar yarın."); break; }
  const a = j.ok ? fark(lon(j.yukselen), asc) : 999, b = j.ok ? fark(lon(j.gezegenler.find(g => g.ad === "Ay")), ay) : 999, tamam = a < 0.6 && b < 0.05;
  if (!tamam) hata++;
  console.log((tamam ? "✓ " : "✗ YANLIŞ ") + yer + " → " + (j.ok ? j.dogumBilgi.yer + ` (yükselen farkı ${a.toFixed(2)}°, Ay farkı ${b.toFixed(2)}°)` : s + " " + j.mesaj));
}
for (const yer of SORULMALI) {
  const { s, j } = await sor({ birthDate: "1995-06-10", birthTime: "05:30", birthPlace: yer });
  const tamam = s === 400 && j.yer === true;
  if (!tamam && s !== 429) hata++;
  console.log((tamam ? "✓ " : "✗ YANLIŞ ") + yer + " → " + (j.ok ? "HESAPLADI: " + j.dogumBilgi.yer : j.mesaj));
}
// Asterna'nın cevabı yarıda kesilmemeli ve yedek cümleye düşmemeli (yapay zekâ modeli değişince bozulabiliyor)
{
  const r = await fetch(API.replace("/harita", "/asterna"), { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(120000),
    body: JSON.stringify({ mesajlar: [{ rol: "user", metin: "satürn dönüşüm yaklaşıyor, işimi bırakmak istiyorum; bunu nasıl okumalıyım, ayrıntılı anlatır mısın?" }] }) }).catch(e => null);
  const j = r && await r.json().catch(() => null), c = String(j?.cevap || ""), tamam = j?.kaynak === "ai" && c.length > 200 && /[.!?…]["”’)»*_\s\p{Extended_Pictographic}\uFE0F✦]*$/u.test(c);
  if (!tamam && r?.status !== 429) hata++;
  console.log((tamam ? "✓ " : "✗ YANLIŞ ") + "Asterna cevabı: " + c.length + " harf, sonu: …" + c.slice(-60));
}
if (hata) { console.error(`\n${hata} kontrol tutmadı: doğum haritası hesabına hemen bakılmalı.`); process.exit(1); }
console.log("\nHepsi doğru.");
