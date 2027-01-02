// Gerçek adresle: (1) eski yerden gelmiş, uygulaması kurulu ziyaretçi yeni yere geçince ne oluyor (2) Asterna düğmesi (3) çevrimdışı hâl
import { chromium } from "playwright"; import { rmSync } from "node:fs";
const C = "https://astroyuvam.com", IP = process.env.YENI_IP, D = "/tmp/profil"; let kotu = 0; const yaz = (ok, s) => { console.log((ok ? "✓ " : "✗ ") + s); if (!ok) kotu++; };
const ac = (dir, yeni, ek = {}) => chromium.launchPersistentContext(dir, { args: yeni ? [`--host-resolver-rules=MAP astroyuvam.com:443 127.0.0.1:8443`] : [], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "tr-TR", timezoneId: "Europe/Istanbul", ...ek });
const hazirla = async c => { await c.route(/googletagmanager|google-analytics/, r => r.abort()); const p = c.pages()[0] || await c.newPage(), h = []; p.on("pageerror", e => h.push(String(e.message).slice(0, 120))); p.on("response", r => { if (r.url().startsWith(C) && r.status() >= 400) h.push(r.status() + " " + r.url()); }); return [p, h]; };
const nerede = r => { const h = r.headers(); return h["x-github-request-id"] ? "GITHUB" : h.server === "cloudflare" ? "YENI" : h.server; };
const kuruldu = async p => { for (let i = 0; i < 45; i++) { await p.mouse.move(50 + i, 300); if (await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!(r && r.active); })) return true; await p.waitForTimeout(1000); } return false; };
rmSync(D, { recursive: true, force: true });
let c = await ac(D, false), [p, h] = await hazirla(c);
let r = await p.goto(C + "/"); console.log("  önce:", nerede(r)); await p.evaluate(() => localStorage.setItem("deneme_kaydi", "duruyor")); await p.click(".ay-cerez-kabul").catch(() => {});
console.log("  kurulum:", await kuruldu(p)); await p.waitForTimeout(3000); await p.goto(C + "/iletisim"); await p.waitForTimeout(3000);
yaz(await p.evaluate(() => !!navigator.serviceWorker.controller), "eski yerde uygulama kısmı kuruldu"); await c.close();
// Aynı ziyaretçi, artık yeni yerden
c = await ac(D, true); [p, h] = await hazirla(c);
for (const y of ["/", "/iletisim", "/dogum-haritasi-hesaplama", "/panelim", "/giris.html", "/en/", "/?utm_source=uygulama&utm_medium=pwa", "/haftalik-burc-yorumlari?utm_source=uygulama", "/evlenecegin-kisi-hesaplama"]) { r = await p.goto(C + y, { waitUntil: "load" }); await p.waitForTimeout(1500); const n = (await p.evaluate(() => document.body.innerText.length)); yaz(r.status() === 200 && n > 200 && await p.evaluate(() => !!navigator.serviceWorker.controller), `kurulu ziyaretçi yeni yerde ${y} (${r.status()}, ${n} karakter)`); }
yaz(await p.evaluate(() => localStorage.getItem("deneme_kaydi")) === "duruyor", "telefondaki kayıtları (giriş, tema, panel) duruyor");
const gun = await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); const k = await fetch("/menu.js", { cache: "no-store" }); return [!!r.active, k.status, k.headers.get("server"), !!k.headers.get("x-github-request-id")].join(" "); }); yaz(/true 200 cloudflare false/.test(gun), "güncelleme denetimi yeni yerden çalışıyor: " + gun);
await p.goto(C + "/iletisim"); await p.waitForTimeout(2000); await c.setOffline(true);
await p.goto(C + "/iletisim").catch(() => {}); yaz((await p.evaluate(() => document.body.innerText.length)) > 500, "internet kesilince daha önce açılan sayfa açılıyor"); await p.goto(C + "/yukselen-burc-hesaplama").catch(() => {}); const cev = await p.evaluate(() => document.title + " | " + document.body.innerText.replace(/\s+/g, " ").slice(0, 80)); yaz(/internet|çevrimdışı|bağlantı/i.test(cev), "internet yokken bilgi sayfası: " + cev);
await c.setOffline(false); yaz(!h.length, "hata kaydı: " + (h.join(" ; ") || "yok")); await c.close();
// İlk kez yeni yerden gelen ziyaretçi uygulamayı kurabiliyor mu
rmSync(D, { recursive: true, force: true }); c = await ac(D, true); [p, h] = await hazirla(c); r = await p.goto(C + "/"); yaz(nerede(r) === "YENI", "ilk kez gelen: " + nerede(r));
yaz(await kuruldu(p), "ilk kez gelende uygulama kısmı kuruluyor"); await c.close();
// Asterna düğmesi: iki yerde aynı mı
const S = []; for (const yeni of [false, true]) { rmSync(D, { recursive: true, force: true }); c = await ac(D, yeni); [p, h] = await hazirla(c); const L = [], bak = async a => L.push(a + "=" + await p.evaluate(() => { const f = document.getElementById("asterna-fab"); return !f ? "yok" : f.classList.contains("gizli") ? "gizli" : "görünür"; }));
  await p.goto(C + "/"); await p.waitForSelector("#asterna-fab", { timeout: 30000 }); await bak("ilk an"); await p.waitForTimeout(3000); await bak("çerez bandı açıkken"); await p.click(".ay-cerez-kabul"); await p.waitForTimeout(800); await bak("Tamam deyince");
  await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(1200); await bak("aşağı kaydırınca"); await p.evaluate(() => scrollTo(0, 1100)); await p.waitForTimeout(1200); await bak("yukarı kaydırınca");
  await p.evaluate(() => document.getElementById("asterna-fab").click()); await p.waitForTimeout(800); L.push("panel=" + await p.evaluate(() => document.getElementById("asterna-panel").classList.contains("acik"))); S.push(L.join(", ")); await c.close(); }
console.log("  Asterna bugünkü site:", S[0]); yaz(S[0] === S[1] && /panel=true/.test(S[1]), "Asterna yeni yerde aynı: " + S[1]);
console.log(kotu ? `\n${kotu} sorun.` : "\nHiç sorun yok."); process.exit(kotu ? 1 : 0);
