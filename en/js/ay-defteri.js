/* /glitchqtm-prog/Kubramindunyasi/onizleme-en/ay-defteri.js — Kozmik Panel'in "Ay Defteri" bölümü (yalnızca üyeler).
 * Üye her gün tek dokunuşla hâlini işaretler (isterse kısa bir not ekler).
 * Kayıtlar Supabase "ay_defteri" tablosunda, yalnızca sahibinin görebileceği şekilde (RLS) saklanır.
 * Her kaydın gününde Ay'ın burcu, üyenin hangi evinde olduğu ve evresi CİHAZDA hesaplanır;
 * yeterli kayıt birikince üyenin KENDİ kayıtlarından çıkan örüntüler gösterilir. Yapay zekâ kullanılmaz.
 * /glitchqtm-prog/Kubramindunyasi/onizleme-en/en/my-cosmic-panel.html, panel açılınca window.AYDefter.baslat(ctx) çağırır. */
(function () {
  "use strict";
  var BN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
  var BDA = ["in Aries","in Taurus","in Gemini","in Cancer","Aslan'dayken","in Virgo","Terazi'deyken","Akrep'teyken","Yay'dayken","in Capricorn","Kova'dayken","in Pisces"];
  var AYL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var GUNK = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var ELEM = ["ateş","toprak","hava","su"], ELEM_AD = { "ateş": "fire signs (Aries, Leo, Sagittarius)", "toprak": "earth signs (Taurus, Virgo, Capricorn)", "hava": "air signs (Gemini, Libra, Aquarius)", "su": "water signs (Cancer, Scorpio, Pisces)" };
  /* hâller: kimlik, ad, simge, renk, ruh hâli puanı (örüntü için) */
  var HAL = [
    { id: "enerjik", ad: "Energetic",   s: "✨", r: "#f3c96b", p: 2 },
    { id: "ask",     ad: "Loving",  s: "💗", r: "#ef9ab4", p: 2 },
    { id: "huzurlu", ad: "Calm",   s: "🌿", r: "#8fd8b0", p: 1 },
    { id: "dalgin",  ad: "Dreamy",    s: "💭", r: "#b7aee0", p: 0 },
    { id: "yorgun",  ad: "Tired",    s: "🌙", r: "#7f93c9", p: -1 },
    { id: "gergin",  ad: "Tense",    s: "⚡", r: "#e98e8e", p: -2 }
  ];
  var HI = {}; HAL.forEach(function (h) { HI[h.id] = h; });
  var FAZ = [ // 4 ana evre (Ay–Güneş açısına göre)
    { ad: "New moon", ek: "Around the new moon" },
    { ad: "Waxing moon", ek: "While the Moon is waxing" },
    { ad: "Full moon", ek: "Around the full moon" },
    { ad: "Waning moon", ek: "While the Moon is waning" }
  ];
  var ILK = 7, TAM = 14;    // örüntü eşikleri (kayıt sayısı)
  var C = null, KAYIT = [], TABLO_YOK = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(x) { return ((x % 360) + 360) % 360; }
  function gunAnahtar(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function anahtarTarih(k) { var p = k.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0); }
  function bugunK() { return gunAnahtar(new Date()); }
  function dunK() { var d = new Date(); d.setDate(d.getDate() - 1); return gunAnahtar(d); }

  /* Bir günün gökyüzü: öğlen 12:00 (yerel) itibarıyla Ay burcu, üyenin evi, evresi */
  var gokOnbellek = {};
  function gok(k) {
    if (gokOnbellek[k]) return gokOnbellek[k];
    var d = anahtarTarih(k), ml = norm(C.lon("Moon", d)), faz = norm(C.A.MoonPhase(d));
    var r = { burc: Math.floor(ml / 30), ev: C.evBul(C.N, ml), faz: Math.floor(norm(faz + 45) / 90), fazAci: faz };
    r.elem = ELEM[r.burc % 4];
    return (gokOnbellek[k] = r);
  }

  /* ---------- stil ---------- */
  function stil() {
    if ($("ad-stil")) return;
    var s = document.createElement("style"); s.id = "ad-stil";
    s.textContent =
      ".ad-kap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:14px}" +
      "@media(max-width:860px){.ad-kap{grid-template-columns:1fr}}" +
      ".ad-kart{background:radial-gradient(ellipse at 0% 0%,rgba(156,181,240,.16),transparent 55%),linear-gradient(180deg,rgba(14,22,48,.78),rgba(11,16,32,.78));border:1px solid var(--line);border-radius:20px;padding:18px}" +
      ".ad-soru{font-family:Georgia,serif;font-size:22px;line-height:1.25;margin:0 0 4px;color:var(--cream)}" +
      ".ad-alt{font-size:13px;color:var(--muted);margin:0 0 14px}" +
      ".ad-hal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}" +
      "@media(max-width:420px){.ad-hal{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      ".ad-hal button{appearance:none;cursor:pointer;display:flex;align-items:center;gap:8px;background:rgba(4,6,13,.55);border:1px solid var(--line);border-radius:14px;padding:11px 12px;color:var(--cream);font:500 14px 'Segoe UI',system-ui,sans-serif;text-align:left;transition:border-color .15s,transform .15s,background .15s}" +
      ".ad-hal button:hover{border-color:rgba(217,185,106,.55);transform:translateY(-1px)}" +
      ".ad-hal button i{width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 10px currentColor}" +
      ".ad-hal button em{font-style:normal;font-size:17px;line-height:1}" +
      ".ad-hal button.on{border-color:var(--gold);background:linear-gradient(180deg,rgba(217,185,106,.2),rgba(11,16,32,.85))}" +
      ".ad-hal button:disabled{opacity:.6;cursor:wait}" +
      ".ad-not{display:flex;gap:8px;margin-top:12px}" +
      ".ad-not input{flex:1;min-width:0;background:#060912;color:var(--cream);border:1px solid rgba(217,185,106,.35);border-radius:12px;padding:10px 12px;font:14px 'Segoe UI',system-ui,sans-serif}" +
      ".ad-durum{font-size:13px;color:var(--gold-soft);margin-top:8px}.ad-durum:empty{display:none}" +
      ".ad-dun{appearance:none;background:none;border:none;color:var(--muted);font:12.5px 'Segoe UI',system-ui,sans-serif;text-decoration:underline;cursor:pointer;padding:0;margin-top:6px}" +
      ".ad-ipucu{margin-top:14px;background:rgba(217,185,106,.08);border:1px solid rgba(217,185,106,.3);border-radius:14px;padding:11px 14px;font-size:14px;color:var(--cream)}" +
      ".ad-ipucu b{color:var(--gold-soft)}" +
      ".ad-serit{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:4px;margin-top:14px}" +
      ".ad-serit span{aspect-ratio:1;border-radius:6px;border:1px dashed rgba(143,155,184,.28);position:relative}" +
      ".ad-serit span.d{border:none}.ad-serit span.b{outline:2px solid var(--gold);outline-offset:1px}" +
      ".ad-serit-b{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px}" +
      ".ad-saat{display:flex;flex-direction:column;align-items:center}" +
      ".ad-saat svg{width:100%;max-width:300px;height:auto;display:block}" +
      ".ad-saat svg text{font-family:'Segoe UI',system-ui,sans-serif;text-anchor:middle;dominant-baseline:central}" +
      ".ad-lej{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;font-size:12px;color:var(--muted);margin-top:6px}" +
      ".ad-lej i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:0}" +
      ".ad-ilerleme{width:100%;margin-top:10px}" +
      ".ad-ilerleme div{height:8px;border-radius:6px;background:#1a2131;overflow:hidden}" +
      ".ad-ilerleme div i{display:block;height:100%;background:linear-gradient(90deg,var(--mor),var(--gold));border-radius:6px}" +
      ".ad-ilerleme span{display:block;font-size:12.5px;color:var(--muted);margin-top:6px;text-align:center}" +
      ".ad-oruntu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}" +
      "@media(max-width:860px){.ad-oruntu{grid-template-columns:1fr}}" +
      ".ad-o{background:rgba(11,16,32,.75);border:1px solid var(--line);border-left:3px solid var(--gold);border-radius:16px;padding:13px 15px}" +
      ".ad-o small{display:block;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold)}" +
      ".ad-o>b{display:block;font-family:Georgia,serif;font-weight:600;font-size:17px;line-height:1.3;margin:5px 0 4px}" +
      ".ad-o p{margin:0;font-size:13.5px;color:#e2d9ee}.ad-o p b{color:var(--gold-soft)}" +
      ".ad-dag{display:flex;height:12px;border-radius:7px;overflow:hidden;margin-top:12px;background:#1a2131}" +
      ".ad-dag i{display:block;height:100%}" +
      ".ty{margin-top:14px;background:radial-gradient(ellipse at 50% 0%,rgba(156,181,240,.14),transparent 60%),linear-gradient(180deg,rgba(14,19,32,.85),rgba(6,9,14,.9));border:1px solid var(--line);border-radius:20px;padding:18px}" +
      ".ty h3{font-family:Georgia,serif;font-weight:600;font-size:20px;margin:0 0 4px;color:var(--gold-soft)}.ty p{margin:0;font-size:13.5px;color:var(--muted)}" +
      ".ty svg{width:100%;height:auto;display:block;margin:10px 0 6px}" +
      ".ty-ilerle{font-size:13.5px;color:var(--muted)}.ty-ilerle b{font-family:Georgia,serif;font-size:22px;color:var(--gold-soft)}.ty-ilerle span{color:#e2d9ee}" +
      ".ty-arac{display:flex;gap:8px;flex-wrap:wrap}.ty-arac input{flex:1;min-width:180px;background:#060912;color:var(--cream);border:1px solid rgba(217,185,106,.4);border-radius:12px;padding:10px 12px;font:14px 'Segoe UI',system-ui,sans-serif}" +
      "@media (prefers-reduced-motion:reduce){.ad-hal button{transition:none}}";
    document.head.appendChild(s);
  }

  /* ---------- veri ---------- */
  function yukle() {
    var bas = new Date(); bas.setDate(bas.getDate() - 400);
    return C.sb.from("ay_defteri").select("gun,hal,notu").gte("gun", gunAnahtar(bas)).order("gun", { ascending: true }).then(function (r) {
      if (r.error) { TABLO_YOK = true; throw r.error; }
      KAYIT = (r.data || []).filter(function (x) { return HI[x.hal]; });
    });
  }
  function kaydet(gun, hal, notu) {
    var satir = { user_id: C.kullanici.id, gun: gun, hal: hal, updated_at: new Date().toISOString() };
    if (notu !== undefined) satir.notu = notu ? String(notu).slice(0, 280) : null;
    return C.sb.from("ay_defteri").upsert(satir, { onConflict: "user_id,gun" }).then(function (r) {
      if (r.error) throw r.error;
      var var_ = KAYIT.filter(function (x) { return x.gun === gun; })[0];
      if (var_) { var_.hal = hal; if (notu !== undefined) var_.notu = satir.notu; }
      else { KAYIT.push({ gun: gun, hal: hal, notu: satir.notu || null }); KAYIT.sort(function (a, b) { return a.gun < b.gun ? -1 : 1; }); }
    });
  }
  function kayitBul(gun) { return KAYIT.filter(function (x) { return x.gun === gun; })[0] || null; }

  /* ---------- örüntü ---------- */
  function grupla(anahtarFn) {
    var g = {};
    KAYIT.forEach(function (x) {
      var k = anahtarFn(gok(x.gun)); if (k == null) return;
      (g[k] = g[k] || { n: 0, top: 0, say: {} });
      g[k].n++; g[k].top += HI[x.hal].p; g[k].say[x.hal] = (g[k].say[x.hal] || 0) + 1;
    });
    Object.keys(g).forEach(function (k) {
      var o = g[k]; o.ort = o.top / o.n;
      o.bas = Object.keys(o.say).sort(function (a, b) { return o.say[b] - o.say[a] || HI[b].p - HI[a].p; })[0];
    });
    return g;
  }
  function genelOrt() { return KAYIT.length ? KAYIT.reduce(function (a, x) { return a + HI[x.hal].p; }, 0) / KAYIT.length : 0; }
  /* en belirgin grup: en az minN kayıt, genel ortalamadan en az esik fark */
  function belirgin(g, minN, yon) {
    var ort = genelOrt(), en = null;
    Object.keys(g).forEach(function (k) { var o = g[k]; if (o.n < minN) return;
      var fark = (o.ort - ort) * yon; if (fark < 0.5) return;
      if (!en || fark > en.fark || (fark === en.fark && o.n > en.o.n)) en = { k: k, o: o, fark: fark }; });
    return en;
  }
  function grupCumle(o) { var h = HI[o.bas], n = o.say[o.bas];
    return (n === o.n ? "On these days you logged " + o.n + " entries, and in every one," : "On these days you logged " + o.n + " entries; in " + n + " tanesinde") + " you marked yourself as <b>" + esc(h.ad.toLocaleLowerCase("tr")) + "</b>."; }

  function evAlt(ev) { var t = C.EVS[+ev]; return t ? '<span style="display:block;font-size:12.5px;color:var(--mor);margin-bottom:4px">' + esc(t.charAt(0).toLocaleUpperCase("tr") + t.slice(1)) + '</span>' : ""; }
  function oruntuler() {
    var n = KAYIT.length, minN = n >= TAM ? 3 : 2, out = [];
    var ev = grupla(function (g) { return g.ev; }), faz = grupla(function (g) { return g.faz; }), el = grupla(function (g) { return g.elem; });
    var iyiEv = belirgin(ev, minN, 1), zorEv = belirgin(ev, minN, -1);
    if (iyiEv) out.push({ t: "uyum", k: "The house where you feel best", b: "Moon in house " + iyiEv.k + ". evindeyken", p: evAlt(iyiEv.k) + grupCumle(iyiEv.o) });
    if (zorEv && (!iyiEv || zorEv.k !== iyiEv.k)) out.push({ t: "zor", k: "The house where you need extra care", b: "Moon in house " + zorEv.k + ". evindeyken", p: evAlt(zorEv.k) + grupCumle(zorEv.o) + " When the Moon comes back to this house, give yourself a little more room." });
    var iyiF = belirgin(faz, minN, 1) || belirgin(faz, minN, -1);
    if (iyiF) { var yonF = iyiF.o.ort >= genelOrt() ? "uyum" : "zor";
      out.push({ t: yonF, k: "Your link to the lunar phases", b: FAZ[+iyiF.k].ek, p: grupCumle(iyiF.o) + (yonF === "uyum" ? " This phase may be your high-energy time." : " Slowing down during this phase may do you good.") }); }
    var iyiE = belirgin(el, minN, 1);
    if (iyiE && out.length < 3) out.push({ t: "uyum", k: "The Moon that suits you", b: "Moon in " + ELEM_AD[iyiE.k], p: grupCumle(iyiE.o) });
    return out.slice(0, 3);
  }

  /* bugüne kişisel ipucu: Ay bugün hangi evinde ve geçmişte bu evdeyken nasıldın */
  function bugunIpucu() {
    var g = gok(bugunK()), ev = grupla(function (x) { return x.ev; })[g.ev];
    var bas = "Today the Moon is in <b>" + BN[g.burc] + "</b>, in your <b>house " + g.ev + "</b>" + (C.EVS[g.ev] ? " (" + esc(C.EVS[g.ev]) + ")" : "") + ". ";
    if (ev && ev.n >= 2) { var h = HI[ev.bas];
      return bas + "Across the " + ev.n + " entries you logged with the Moon in this house, you most often felt <b>" + h.s + " " + esc(h.ad.toLocaleLowerCase("tr")) + "</b>. Let’s see if today feels the same."; }
    return bas + "As your entries for this house add up, I’ll remind you how you tend to feel each time the Moon comes back here.";
  }

  /* ---------- çizim ---------- */
  function seritCiz() {
    var h = "", bug = new Date(); bug.setHours(12, 0, 0, 0);
    for (var i = 29; i >= 0; i--) { var d = new Date(bug); d.setDate(bug.getDate() - i); var k = gunAnahtar(d), x = kayitBul(k);
      h += '<span class="' + (x ? "d" : "") + (i === 0 ? " b" : "") + '" style="' + (x ? "background:" + HI[x.hal].r : "") + '" title="' + d.getDate() + " " + AYL[d.getMonth()] + (x ? ": " + esc(HI[x.hal].ad) : ": no entry") + '"></span>'; }
    var b0 = new Date(bug); b0.setDate(bug.getDate() - 29);
    return '<div class="ad-serit" role="img" aria-label="Your entries from the last 30 days">' + h + '</div><div class="ad-serit-b"><span>' + b0.getDate() + " " + AYL[b0.getMonth()].slice(0, 3) + '</span><span>today</span></div>';
  }
  /* Ay Saati: her kayıt, o günkü Ay evresinin açısına yerleşir (üstte Yeni Ay, altta Dolunay) */
  function saatCiz() {
    var S = 300, M = S / 2, R = 112, h = '<svg viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="Moon Clock: your entries by lunar phase">';
    function P(a, r) { var t = (a - 90) * Math.PI / 180; return [M + r * Math.cos(t), M + r * Math.sin(t)]; }
    h += '<defs><radialGradient id="adG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(156,181,240,.18)"/><stop offset="100%" stop-color="rgba(4,6,13,0)"/></radialGradient></defs>';
    h += '<circle cx="' + M + '" cy="' + M + '" r="' + (R + 26) + '" fill="url(#adG)"/>';
    [R + 18, R - 18, R - 54].forEach(function (r, i) { h += '<circle cx="' + M + '" cy="' + M + '" r="' + r + '" fill="none" stroke="rgba(217,185,106,' + (i === 0 ? .4 : .14) + ')"' + (i ? ' stroke-dasharray="2 5"' : "") + '/>'; });
    // dört evre simgesi
    [[0, "yeni"], [90, "ilk"], [180, "dolu"], [270, "son"]].forEach(function (f) { var p = P(f[0], R + 34), r = 9;
      var g = '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + (f[1] === "dolu" ? "#f4ecd6" : "#1b2335") + '" stroke="rgba(231,207,149,.6)"/>';
      if (f[1] === "ilk") g += '<path d="M' + p[0].toFixed(1) + ' ' + (p[1] - r).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + p[0].toFixed(1) + ' ' + (p[1] + r).toFixed(1) + ' Z" fill="#f4ecd6"/>';
      if (f[1] === "son") g += '<path d="M' + p[0].toFixed(1) + ' ' + (p[1] - r).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 0 ' + p[0].toFixed(1) + ' ' + (p[1] + r).toFixed(1) + ' Z" fill="#f4ecd6"/>';
      h += g; });
    // kayıt noktaları: yeni kayıtlar dış halkada, eskiler içe doğru
    var L = KAYIT.slice(-60), n = L.length;
    L.forEach(function (x, i) { var g = gok(x.gun), yas = n - 1 - i, r = R - 2 - Math.min(yas, 59) * 0.9 - (i % 3) * 6, p = P(g.fazAci, r), d = anahtarTarih(x.gun);
      h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (yas < 1 ? 7 : 5.2) + '" fill="' + HI[x.hal].r + '" fill-opacity="' + (yas < 7 ? 1 : .78) + '"' + (yas < 1 ? ' stroke="#fff" stroke-width="1.5"' : "") + '><title>' + d.getDate() + " " + AYL[d.getMonth()] + " · " + esc(HI[x.hal].ad) + " · " + FAZ[g.faz].ad + '</title></circle>'; });
    // bugünün Ay konumu (ok)
    var gb = gok(bugunK()), pb = P(gb.fazAci, R + 18);
    var pt = P(gb.fazAci, R + 30);
    h += '<circle cx="' + pb[0].toFixed(1) + '" cy="' + pb[1].toFixed(1) + '" r="4.5" fill="#d9b96a" stroke="#04060d" stroke-width="1.5"><title>The Moon is here today</title></circle><text x="' + pt[0].toFixed(1) + '" y="' + pt[1].toFixed(1) + '" fill="#d9b96a" font-size="10" font-weight="600">today</text>';
    h += '<text x="' + M + '" y="' + (M - 9) + '" fill="#e7cf95" font-size="15" font-family="Georgia,serif">Your Moon Clock</text><text x="' + M + '" y="' + (M + 11) + '" fill="#a39db6" font-size="11">' + n + ' entries</text></svg>';
    var lej = HAL.map(function (x) { return '<span><i style="background:' + x.r + '"></i>' + esc(x.ad) + '</span>'; }).join("");
    return '<div class="ad-saat">' + h + '<div class="ad-lej">' + lej + '</div></div>';
  }
  function dagilimCiz() {
    if (!KAYIT.length) return "";
    var say = {}; KAYIT.forEach(function (x) { say[x.hal] = (say[x.hal] || 0) + 1; });
    return '<div class="ad-dag" role="img" aria-label="How your entries break down">' + HAL.filter(function (x) { return say[x.id]; }).map(function (x) {
      return '<i style="width:' + (say[x.id] / KAYIT.length * 100).toFixed(2) + '%;background:' + x.r + '" title="' + esc(x.ad) + ": " + say[x.id] + ' days"></i>'; }).join("") + '</div>';
  }


  /* ---------- Yıldızdan Takımyıldıza: her kayıt kişisel takımyıldızında bir yıldız yakar ---------- */
  var TY_N = 30;
  function rastgele(tohum) { var h = 2166136261; for (var i = 0; i < tohum.length; i++) { h ^= tohum.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  /* Takımyıldız şekli: üyeye (ve kaçıncı takımyıldız olduğuna) özel, haritasındaki Güneş-Ay-Yükselen derecelerinden tohumlanır */
  function sekil(no) {
    var nk = C.N.noktalar || {}, t = (C.kullanici.id || "") + "|" + no + "|" + ["Güneş", "Ay", "Yükselen"].map(function (k) { return nk[k] ? Math.floor(nk[k].lon) : "-"; }).join(",");
    var R = rastgele(t), P = [], W = 560, H = 300, den = 0;
    while (P.length < TY_N && den < 4000) { den++; var x = 30 + R() * (W - 60), y = 26 + R() * (H - 52), ok = true;
      for (var i = 0; i < P.length; i++) { var dx = P[i].x - x, dy = P[i].y - y; if (dx * dx + dy * dy < 46 * 46) { ok = false; break; } }
      if (ok) P.push({ x: x, y: y, r: 1.6 + R() * 2.2 }); }
    // en kısa bağlantı ağacı (çizgiler) + o ağaçta gezinme sırası (yıldızlar bu sırayla yanar)
    var ic = [0], E = [], dis = P.map(function (_, i) { return i; }).slice(1);
    while (dis.length) { var en = null; ic.forEach(function (a) { dis.forEach(function (b) { var d = Math.hypot(P[a].x - P[b].x, P[a].y - P[b].y); if (!en || d < en.d) en = { a: a, b: b, d: d }; }); });
      E.push([en.a, en.b]); ic.push(en.b); dis.splice(dis.indexOf(en.b), 1); }
    return { P: P, E: E, sira: ic };
  }
  function tyAdlar() { var m = (C.kullanici && C.kullanici.user_metadata) || {}; return Array.isArray(m.takimyildiz) ? m.takimyildiz : []; }
  function tySVG(S, yanan, tam) {
    var yanik = {}; S.sira.slice(0, yanan).forEach(function (i) { yanik[i] = 1; });
    var h = '<svg viewBox="0 0 560 300" role="img" aria-label="Your personal constellation: ' + yanan + ' stars lit"><defs><radialGradient id="tyP"><stop offset="0%" stop-color="#fff6d8"/><stop offset="45%" stop-color="#f1d58e" stop-opacity=".9"/><stop offset="100%" stop-color="#d9b96a" stop-opacity="0"/></radialGradient></defs>';
    S.E.forEach(function (e) { var a = S.P[e[0]], b = S.P[e[1]], on = yanik[e[0]] && yanik[e[1]];
      h += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="' + (on ? "rgba(231,207,149,.75)" : "rgba(143,155,184,.14)") + '" stroke-width="' + (on ? 1.3 : 1) + '"' + (on ? "" : ' stroke-dasharray="2 4"') + '/>'; });
    S.P.forEach(function (p, i) { var on = yanik[i], son = on && S.sira[yanan - 1] === i && !tam;
      if (on) h += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (p.r * 4.2).toFixed(1) + '" fill="url(#tyP)" opacity=".55"/>';
      h += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (on ? p.r + .6 : 1.6).toFixed(1) + '" fill="' + (on ? "#fff4cf" : "rgba(143,155,184,.45)") + '"' + (son ? ' stroke="#d9b96a" stroke-width="2"' : "") + '/>'; });
    return h + '</svg>';
  }
  function takimyildiz() {
    var n = KAYIT.length, no = Math.floor(n / TY_N), yanan = n % TY_N, adlar = tyAdlar();
    var gecmisTam = no > 0 && yanan === 0;            // tam 30, 60… kayıtta: az önce tamamlanan takımyıldızı göster
    var gNo = gecmisTam ? no - 1 : no, S = sekil(gNo), gYanan = gecmisTam ? TY_N : yanan, adi = adlar[gNo] || "";
    var baslik = gecmisTam ? (adi ? "“" + esc(adi) + "” is complete ✦" : "Your constellation is complete ✦") : (no ? (no + 1) + " · a new constellation is rising" : "Your constellation is rising");
    var alt = gecmisTam ? (adi ? "Create your shareable card, then start your next constellation." : "You wrote to yourself for 30 days. Now give it a name.") : "Every day you write in your Moon Journal lights a star in this constellation, born from your chart. Skip a day and nothing is lost; it just waits a little longer.";
    var arac = gecmisTam ? '<div class="ty-arac">' + (adi ? "" : '<input id="tyAd" maxlength="32" placeholder="Name your constellation" aria-label="Constellation name"><button class="btn" type="button" id="tyKaydet">Name it</button>') +
      '<button class="btn' + (adi ? "" : " ghost") + '" type="button" id="tyKart">📤 Create your card</button></div>' : '<div class="ty-ilerle"><b>' + gYanan + '</b> / ' + TY_N + ' stars' + (adlar.length ? ' · <span>Previous: ' + adlar.slice(-3).map(esc).join(", ") + '</span>' : "") + '</div>';
    return '<div class="ty"><div class="ty-b"><div><h3>' + baslik + '</h3><p>' + alt + '</p></div></div>' + tySVG(S, gYanan, gecmisTam) + arac + '<div class="ad-durum" id="tyDurum"></div></div>';
  }
  function tyBagla() {
    var n = KAYIT.length, no = Math.floor(n / TY_N);
    if ($("tyKaydet")) $("tyKaydet").onclick = function () {
      var ad = $("tyAd").value.trim(); if (!ad) { $("tyAd").focus(); return; }
      var adlar = tyAdlar().slice(); adlar[no - 1] = ad.slice(0, 32); this.disabled = true; $("tyDurum").textContent = "Saving…";
      C.sb.auth.updateUser({ data: { takimyildiz: adlar } }).then(function (r) {
        if (r && r.error) { $("tyDurum").textContent = "Couldn’t save it. Try again?"; return; }
        C.kullanici.user_metadata = Object.assign({}, C.kullanici.user_metadata, { takimyildiz: adlar }); ciz();
        if (window.gtag) gtag("event", "takimyildiz_ad");
      });
    };
    if ($("tyKart")) $("tyKart").onclick = tyKart;
  }
  function tyKart() {
    var no = Math.floor(KAYIT.length / TY_N) - 1, S = sekil(no), ad = tyAdlar()[no] || "My unnamed constellation", W = 1080, H = 1350;
    var c = document.createElement("canvas"); c.width = W; c.height = H; var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e1630"); g.addColorStop(1, "#03050b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (var i = 0; i < 220; i++) { x.globalAlpha = .12 + (i % 6) * .06; x.fillStyle = "#f0e6d2"; x.beginPath(); x.arc((i * 397) % W, (i * 733) % H, i % 9 ? 1 : 1.8, 0, 7); x.fill(); }
    x.globalAlpha = 1; x.textAlign = "center"; x.fillStyle = "#d9b96a"; x.font = "600 28px 'Segoe UI',sans-serif"; x.fillText("✦  ASTRO YUVAM  ✦", W / 2, 110);
    x.fillStyle = "#f0e6d2"; x.font = "600 78px Georgia,serif"; x.fillText(ad, W / 2, 230);
    x.fillStyle = "#a39db6"; x.font = "34px 'Segoe UI',sans-serif"; x.fillText("The constellation I lit in my own sky over 30 days", W / 2, 295);
    var ox = 60, oy = 400, k = (W - 120) / 560;
    S.E.forEach(function (e) { var a = S.P[e[0]], b = S.P[e[1]]; x.strokeStyle = "rgba(231,207,149,.7)"; x.lineWidth = 3; x.beginPath(); x.moveTo(ox + a.x * k, oy + a.y * k); x.lineTo(ox + b.x * k, oy + b.y * k); x.stroke(); });
    S.P.forEach(function (p) { var px = ox + p.x * k, py = oy + p.y * k, rg = x.createRadialGradient(px, py, 0, px, py, p.r * 14);
      rg.addColorStop(0, "rgba(255,246,216,.9)"); rg.addColorStop(1, "rgba(217,185,106,0)"); x.fillStyle = rg; x.beginPath(); x.arc(px, py, p.r * 14, 0, 7); x.fill();
      x.fillStyle = "#fff4cf"; x.beginPath(); x.arc(px, py, p.r * 2.4, 0, 7); x.fill(); });
    x.fillStyle = "#d9b96a"; x.font = "600 36px 'Segoe UI',sans-serif"; x.fillText("Light your own constellation → astroyuvam.com", W / 2, 1250);
    c.toBlob(function (blob) { if (!blob) return; var f = null; try { f = new File([blob], "takimyildizim.png", { type: "image/png" }); } catch (e) {}
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: ad }).catch(function () {});
      else { var a = document.createElement("a"), u = (window.URL || window.webkitURL).createObjectURL(blob); a.href = u; a.download = "takimyildizim.png"; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1500); }
      if (window.gtag) gtag("event", "takimyildiz_kart"); }, "image/png");
  }
  var secGun = null; // bugün mü dün mü kaydediliyor
  function ciz() {
    var k = $("adBolum"); if (!k) return;
    var gun = secGun || bugunK(), x = kayitBul(gun), dunMu = gun !== bugunK(), n = KAYIT.length;
    var hal = HAL.map(function (h) { return '<button type="button" data-hal="' + h.id + '"' + (x && x.hal === h.id ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '><i style="background:' + h.r + ';color:' + h.r + '"></i><em>' + h.s + '</em>' + esc(h.ad) + '</button>'; }).join("");
    var dunVar = !!kayitBul(dunK());
    var sol = '<div class="ad-kart">' +
      '<p class="ad-soru">' + (dunMu ? "How were you yesterday?" : "How are you today?") + '</p>' +
      '<p class="ad-alt">One tap is enough. As your journal fills up, I’ll show you how the Moon works in your life.</p>' +
      '<div class="ad-hal" id="adHal" role="group" aria-label="Choose your mood">' + hal + '</div>' +
      '<div class="ad-not' + (x ? "" : " gizli") + '" id="adNotK"><input id="adNot" maxlength="140" placeholder="Add a sentence if you like (only you can see it)" value="' + esc(x && x.notu || "") + '" aria-label="Short note"><button class="btn ghost" type="button" id="adNotB">Save</button></div>' +
      '<div class="ad-durum" id="adDurum" aria-live="polite"></div>' +
      (dunMu ? '<button class="ad-dun" type="button" id="adGeri">← Back to today</button>' : (!dunVar ? '<button class="ad-dun" type="button" id="adDun">Forgot to log yesterday?</button>' : "")) +
      '<div class="ad-ipucu">' + bugunIpucu() + '</div>' +
      seritCiz() + dagilimCiz() +
      '</div>';
    var sag = '<div class="ad-kart">' + saatCiz() + '<p class="ad-alt" style="margin:12px 0 0;text-align:center">Each dot is one day. New moon at the top, waxing moon on the right, full moon at the bottom, waning moon on the left. If one color keeps gathering in the same area, that phase tends to bring out that mood in you.</p>';
    if (n < ILK) sag += '<div class="ad-ilerleme"><div><i style="width:' + Math.round(n / ILK * 100) + '%"></i></div><span>Your first pattern unlocks at entry <b style="color:var(--gold-soft)">' + ILK + '</b> · ' + n + '/' + ILK + '</span></div>';
    else if (n < TAM) sag += '<div class="ad-ilerleme"><div><i style="width:' + Math.round(n / TAM * 100) + '%"></i></div><span>Your first clues are in. Your patterns come into focus at <b style="color:var(--gold-soft)">' + TAM + ' entries</b> · ' + n + '/' + TAM + '</span></div>';
    sag += '</div>';
    var oru = "";
    if (n >= ILK) { var O = oruntuler();
      oru = O.length ? '<div class="ad-oruntu">' + O.map(function (o) { return '<div class="ad-o" style="border-left-color:' + (o.t === "zor" ? "var(--pembe)" : "var(--yesil)") + '"><small>' + esc(o.k) + '</small><b>' + esc(o.b) + '</b><p>' + o.p + '</p></div>'; }).join("") + '</div>'
        : '<div class="bos" style="margin-top:14px">No clear pattern yet; your moods look balanced, whatever the Moon is doing. This section updates itself as you add entries.</div>'; }
    k.innerHTML = '<div class="bolum-b"><h2>Moon Journal</h2><span>Mark your mood each day and see the Moon’s effect on you in your own entries</span></div>' +
      '<div class="ad-kap">' + sol + sag + '</div>' + oru + takimyildiz();
    k.classList.remove("gizli");
    bagla();
  }

  /* Bugünün kaydı "Burçların Nabzı"na da (anonim, Güneş burcuyla) eklenir */
  function nabzaEkle(hal) {
    var g = C.N && C.N.noktalar && C.N.noktalar["Güneş"]; if (!g) return;
    var burc = Math.floor(norm(g.lon) / 30);
    function gonder() { if (window.AYNabiz) window.AYNabiz.oyVer(burc, hal).then(function () {
    }).catch(function () {}); }
    if (window.AYNabiz) gonder(); else { var s = document.createElement("script"); s.src = "/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/js/burc-nabzi.js?v=1"; s.onload = gonder; document.head.appendChild(s); }
  }
  function bagla() {
    $("adHal").onclick = function (ev) {
      var b = ev.target.closest("button[data-hal]"); if (!b) return;
      var gun = secGun || bugunK(), hal = b.getAttribute("data-hal"), btn = this.querySelectorAll("button");
      btn.forEach(function (x) { x.disabled = true; }); $("adDurum").textContent = "Saving…";
      var ilk = !kayitBul(gun);
      kaydet(gun, hal).then(function () {
        if (window.gtag) gtag("event", "ay_defteri_kayit", { hal: hal });
        if (gun === bugunK()) nabzaEkle(hal);
        ciz();
        var g = gok(gun);
        $("adDurum").innerHTML = (ilk ? "Added to your journal ✦ " : "Updated ✦ ") + (gun === bugunK() ? "Today" : "Yesterday") + " the Moon was in " + BN[g.burc] + ", in your house " + g.ev + ". Entries so far: " + KAYIT.length + ".";
        $("adNotK").classList.remove("gizli");
      }).catch(function () { btn.forEach(function (x) { x.disabled = false; }); $("adDurum").textContent = "Couldn’t save it. Could you check your internet connection and try again?"; });
    };
    $("adNotB").onclick = function () {
      var gun = secGun || bugunK(), x = kayitBul(gun); if (!x) return;
      var b = this; b.disabled = true; $("adDurum").textContent = "Saving your note…";
      kaydet(gun, x.hal, $("adNot").value.trim()).then(function () { b.disabled = false; $("adDurum").textContent = "Notun kaydedildi ✦"; })
        .catch(function () { b.disabled = false; $("adDurum").textContent = "Couldn’t save your note. Try again?"; });
    };
    $("adNot").onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); $("adNotB").click(); } };
    if ($("adDun")) $("adDun").onclick = function () { secGun = dunK(); ciz(); };
    if ($("adGeri")) $("adGeri").onclick = function () { secGun = null; ciz(); };
    tyBagla();
  }

  window.AYDefter = {
    baslat: function (ctx) {
      C = ctx; if (!C || !C.sb || !C.kullanici || !C.N) return;
      stil();
      yukle().then(ciz).catch(function (e) { if (window.console) console.warn("ay-defteri", e && e.message); });
    },
    // test için iç fonksiyonlara erişim
    _ic: { gok: gok, oruntuler: oruntuler, grupla: grupla, kayit: function (L) { KAYIT = L; }, ciz: ciz, ctx: function (c) { C = c; } }
  };
})();
