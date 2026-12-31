/* matris.js — Astro Yuvam "Kader matrisi hesaplama"
   22 arkana yöntemi; hesap tarayıcıda yapılır, doğum tarihi hiçbir yere gönderilmez. Metinler sayfadan okunur (#arkana-<1-22>). */
(function () {
  "use strict";
  var K = document.querySelector("[data-matris]"); if (!K || window.__mtr) return; window.__mtr = 1;
  var AD = ["Büyücü", "Baş Rahibe", "İmparatoriçe", "İmparator", "Aziz", "Aşıklar", "Savaş Arabası", "Adalet", "Ermiş", "Kader Çarkı", "Güç", "Asılan Adam", "Ölüm", "Denge", "Şeytan", "Kule", "Yıldız", "Ay", "Güneş", "Mahkeme", "Dünya", "Aptal"];
  var ORAN = {"3": 4.9, "4": 6.6, "5": 10.7, "6": 11.1, "7": 10.9, "8": 11.1, "9": 10.8, "10": 11.1, "11": 10.6, "12": 6.2, "13": 3.8, "14": 0.4, "16": 0.2, "18": 0.3, "20": 0.5, "22": 0.7};
  function $(s) { return K.querySelector(s); }
  function r22(n) { while (n > 22) n = String(n).split("").reduce(function (s, d) { return s + +d; }, 0); return n || 22; }
  function rak(n) { return String(n).split("").reduce(function (s, d) { return s + +d; }, 0); }
  function matris(g, a, y) {
    var A = r22(g), B = r22(a), C = r22(rak(y)), D = r22(A + B + C), E = r22(A + B + C + D), AB = r22(A + B), BC = r22(B + C), CD = r22(C + D), DA = r22(D + A), M = r22(D + E), L = r22(C + E), X = r22(M + L);
    function kol(k) { var o = r22(k + E); return [r22(k + o), o, r22(o + E)]; }
    return { A: A, B: B, C: C, D: D, E: E, AB: AB, BC: BC, CD: CD, DA: DA, kol: { A: kol(A), B: kol(B), C: kol(C), D: kol(D) }, ic: { AB: r22(AB + E), BC: r22(BC + E), CD: r22(CD + E), DA: r22(DA + E) },
      kuyruk: [M, r22(D + M), D], ask: [M, r22(M + X), X], para: [L, r22(L + X), X], yas: [A, AB, B, BC, C, CD, D, DA] };
  }
  function yilSayi(g, a, y) { return r22(r22(g) + r22(a) + r22(rak(y))); }
  function ciz(m, yas) {
    var c = 350, R = 232, q = Math.SQRT1_2, Y = { A: [-1, 0], AB: [-q, -q], B: [0, -1], BC: [q, -q], C: [1, 0], CD: [q, q], D: [0, 1], DA: [-q, q] }, P = function (k, f) { f = f == null ? 1 : f; return [c + Y[k][0] * R * f, c + Y[k][1] * R * f]; };
    var f1 = function (x) { return x.toFixed(1); }, cok = function (l, s, o) { return '<polygon points="' + l.map(function (k) { var p = P(k); return f1(p[0]) + "," + f1(p[1]); }).join(" ") + '" fill="none" stroke="' + s + '" stroke-opacity="' + o + '" stroke-width="1.6"/>'; };
    var dug = function (p, r, n, dolgu, yazi, kenar, fs) { return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + r + '" style="fill:' + dolgu + '!important" stroke="' + kenar + '" stroke-width="1.8"/><text x="' + f1(p[0]) + '" y="' + f1(p[1] + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="600" style="fill:' + yazi + '!important">' + n + "</text>"; };
    var s = '<svg class="km-svg" viewBox="34 14 632 678" role="img" aria-label="Kader matrisi sekizgeni: kişilik ' + m.A + ", yetenek " + m.B + ", soydan gelen " + m.C + ", hayat dersi " + m.D + ", merkez " + m.E + '"><defs><radialGradient id="kmg"><stop offset="0" stop-color="#2a2552" stop-opacity=".9"/><stop offset="1" stop-color="#0b1020" stop-opacity="0"/></radialGradient></defs><circle cx="350" cy="350" r="330" fill="url(#kmg)"/>';
    s += cok(["A", "AB", "B", "BC", "C", "CD", "D", "DA"], "#8f86b8", 0.55) + cok(["A", "B", "C", "D"], "#e7cf95", 0.75) + cok(["AB", "BC", "CD", "DA"], "#a99be0", 0.6);
    [["A", "C"], ["B", "D"], ["AB", "CD"], ["BC", "DA"]].forEach(function (x) { var a = P(x[0]), b = P(x[1]); s += '<path d="M' + f1(a[0]) + "," + f1(a[1]) + "L" + f1(b[0]) + "," + f1(b[1]) + '" stroke="#8f86b8" stroke-opacity=".4" stroke-width="1.2"/>'; });
    ["A", "B", "C", "D"].forEach(function (k) { [0.72, 0.5, 0.29].forEach(function (f, i) { if (i === 2 && (k === "C" || k === "D")) return; s += dug(P(k, f), i === 1 ? 20 : 18, m.kol[k][i], "#151c38", "#e6e0f5", "#5d5a86", i === 1 ? 20 : 18.5); }); });
    s += '<path d="M350,466L466,350" stroke="#ff9fb6" stroke-opacity=".7" stroke-width="1.6"/>';
    [[379, 437, m.ask[1]], [408, 408, m.ask[2]], [437, 379, m.para[1]]].forEach(function (x) { s += dug([x[0], x[1]], 16, x[2], "#2b1a35", "#ffe3ea", "#ff9fb6", 17); });
    ["AB", "BC", "CD", "DA"].forEach(function (k) { s += (k === "CD" ? "" : dug(P(k, 0.5), 18, m.ic[k], "#151c38", "#e6e0f5", "#5d5a86", 18.5)) + dug(P(k), 25, m[k], "#3a3370", "#f3ecff", "#a99be0", 23); });
    ["A", "B", "C", "D"].forEach(function (k) { s += dug(P(k), 33, m[k], "#1c2650", "#ffe9ae", "#e7cf95", 31); });
    s += '<circle cx="350" cy="350" r="50" fill="#e7cf95" fill-opacity=".16"/>' + dug([350, 350], 38, m.E, "#e7cf95", "#2a1e08", "#fff3cf", 37);
    var D = Math.min(7, Math.floor(yas / 10)), sira = ["A", "AB", "B", "BC", "C", "CD", "D", "DA"];
    if (yas >= 0 && yas < 80) { var p = P(sira[D]); s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (D % 2 ? 33 : 41) + '" fill="none" stroke="#ff9fb6" stroke-width="2.4" stroke-dasharray="5 5"/>'; }
    sira.forEach(function (k, i) { var x = Y[k][0], y = Y[k][1]; s += '<text x="' + f1(c + x * (R + (y ? 62 : 54))) + '" y="' + f1(c + y * (R + 62) + (y ? 5 : 58)) + '" text-anchor="middle" font-size="16" fill="#b9aecb">' + i * 10 + " yaş</text>"; });
    s += '<g font-size="19" font-weight="600" fill="#e7cf95" text-anchor="middle"><text x="350" y="36">Yetenek</text><text x="350" y="684">Hayat dersin</text><text x="74" y="296">Kişilik</text><text x="600" y="294">Soydan gelen</text></g>';
    return s + "</svg>";
  }
  function oku(n, i) { var e = document.querySelectorAll("#arkana-" + n + " p")[i || 0]; return e ? e.textContent.trim() : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bag(n) { return '<a href="#arkana-' + n + '">' + n + " " + AD[n - 1] + "</a>"; }
  function yasBul(p) { var b = new Date(), y = b.getFullYear() - p[0]; if (b.getMonth() + 1 < p[1] || (b.getMonth() + 1 === p[1] && b.getDate() < p[2])) y--; return y; }
  var son = null, SOZ = ["söylerim, sonra gidip gerçekten yaparım", "bir şey demem ama çoktan anlamışımdır", "evime gelen ne aç kalkar ne üzgün", "ortada plan yoksa planı ben yaparım", "önce büyüklere sorarım, sonra yine bildiğimi yaparım", "kalbim ikna olmadan imzayı atmam", "yola çıktıysam geri dönmem", "hakkım yenince de başkasınınki yenince de susamam", "kalabalıktan sonra bir gün kimseyle konuşmam", "en olmayacak anda şansım dönüyor", "bağırmadan da dediğimi yaptırırım", "herkes koşarken ben durup tersinden bakarım", "biten şeyin arkasından ağlar, sonra perdeleri değiştiririm", "iki tarafı da dinlemeden söz söylemem", "istediğim şeyi istemiyormuş gibi yapamam", "her şey dağıldığında en sakin ben oluyorum", "en kötü günde bile “hallederiz” diyen benim", "gördüğüm rüyayı sabah anlatmadan güne başlayamam", "ben gelince ev şenleniyor, öyle diyorlar", "ailede herkesin derdi önce bana geliyor", "yarım bıraktığım iş uykumu kaçırır", "valizi son gece toplar, yine de ilk ben çıkarım"];
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=8"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  // halkadaki küreler matrisin sekiz dış noktası
  function kartGoster(m) {
    kartBetik().then(function () {
      var C = window.AYKART, n = m.E, q = C.SR[n] ? n : n % 9 || 9, D = [m.A, m.AB, m.B, m.BC, m.C, m.CD, m.D, m.DA];
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: C.hane(n), renk: C.SR[q], kuc: "Kader matrisimin merkezi", buyuk: AD[n - 1].replace(/ (\S+)$/, function (t, k) { return " " + k.toLocaleLowerCase("tr"); }), soz: SOZ[n - 1], sayi: [["kişilik", m.A], ["yetenek", m.B], ["soydan", m.C], ["ders", m.D]], soru: "seninki kaç?", der: D.map(function (_, i) { return i * 45; }), boy: D.map(function (x, i) { return i % 2 ? 11 + x * .3 : 18 + x * .6; }) }, "/nadir-kart/"), "Kader matrisimin merkezi " + n + " " + AD[n - 1], "kader-matrisim.jpg", "matris_kart");
    }).catch(function () {});
  }
  function goster(p) {
    var m = matris(p[2], p[1], p[0]), yas = yasBul(p), S = $(".yk-sonuc"), by = new Date().getFullYear(), bu = yilSayi(p[2], p[1], by), ge = yilSayi(p[2], p[1], by + 1), o = "", or = ORAN[m.E];
    var say = {}; [m.A, m.B, m.C, m.D, m.E, m.AB, m.BC, m.CD, m.DA].forEach(function (x) { say[x] = (say[x] || 0) + 1; }); var tek = Object.keys(say).filter(function (k) { return say[k] > 1; }).sort(function (a, b) { return say[b] - say[a]; });
    o = '<div class="yk-et" style="text-align:center">Merkezin</div><div class="yk-ad" style="text-align:center">' + m.E + " · " + AD[m.E - 1] + "</div>" + ciz(m, yas) +
      '<p class="yk-kisa"><b>Merkez, rahat ettiğin yer.</b> ' + esc(oku(m.E)) + ' <a href="#arkana-' + m.E + '">Devamı</a></p>' + (or ? '<p class="yk-saat">Merkezinde ' + m.E + " olanların oranı yüzde " + String(or).replace(".", ",") + (or < 1 ? ". Çok nadir bir merkez." : ".") + " (1950–2010 doğumlular)</p>" : "");
    o += '<div class="ay-kart" hidden></div>';
    [["Kişilik", m.A, "İnsanların seni ilk tanıdığı hâl."], ["Yetenek", m.B, "Kullandıkça açılan taraf."], ["Soydan gelen", m.C, "Ailenden ve kuşağından taşıdığın konu."]].forEach(function (x) { o += '<div class="yy-kutu"><b>' + x[0] + ": " + x[1] + " " + AD[x[1] - 1] + "</b><p><small>" + x[2] + "</small> " + esc(oku(x[1])) + "</p></div>"; });
    o += '<div class="yy-kutu"><b>Hayat dersin: ' + m.D + " " + AD[m.D - 1] + "</b><p><small>Hayatın sana tekrar tekrar sorduğu konu.</small> " + esc(oku(m.D, 1)) + "</p></div>";
    if (tek.length) o += '<div class="yy-kutu"><b>Tekrar eden sayın</b><p>' + tek.slice(0, 2).map(function (k) { return bag(+k) + " matrisinde " + say[k] + " ana noktada çıkıyor"; }).join(", ") + ". Bu konu sende iki kat duyulur.</p></div>";
    o += '<div class="km-hat"><div><i>Aşk hattın</i>' + m.ask.map(bag).join(" → ") + "</div><div><i>Para hattın</i>" + m.para.map(bag).join(" → ") + "</div></div>";
    var kod = m.kuyruk.join("-"), kt = document.getElementById("kuyruk-" + kod), kp = kt && kt.querySelector("p"), ko = kt && kt.querySelector("small");
    o += '<div class="yy-kutu"><b>Karmik kuyruğun: ' + kod + "</b><p>" + (kp ? kp.innerHTML : m.kuyruk.map(bag).join(", ")) + (ko ? " <small>" + ko.textContent + " oranında görülüyor.</small>" : "") + "</p></div>";
    if (yas >= 0 && yas < 80) { var d = Math.floor(yas / 10); o += '<div class="yy-kutu"><b>Bulunduğun dönem (' + d * 10 + "–" + (d * 10 + 10) + " yaş): " + m.yas[d] + " " + AD[m.yas[d] - 1] + "</b><p>" + esc(oku(m.yas[d])) + (d < 7 ? " Sıradaki dönemin arkanası " + bag(m.yas[d + 1]) + "." : "") + "</p></div>"; }
    o += '<div class="yy-kutu"><b>' + by + " yılın " + bu + " " + AD[bu - 1] + ", " + (by + 1) + " yılın " + ge + " " + AD[ge - 1] + "</b><p>" + (by + 1) + " için: " + esc(oku(ge)) + "</p></div>" +
      '<div class="yk-dug"><a class="yk-btn2" href="/kader-matrisi-analizi">Matrisimin tamamını okuyayım</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Hatlarının ne anlattığı, tıkandığın yerler ve 80 yaşa kadar her dönemin: <a href="/kader-matrisi-analizi">Kader Matrisi raporu</a>, 24 sayfadan uzun PDF, 300 TL, tek seferlik.</p>';
    S.innerHTML = o; kartGoster(m); son = m.E + " " + AD[m.E - 1];
  }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value; if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    goster(T.split("-").map(Number)); var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "matris_hesap");
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/kader-matrisi-hesaplama", x = "Kader matrisimin merkezi " + son + ". Seninki kaç?";
    if (navigator.share) navigator.share({ title: "Kader matrisi hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  window.__mtrTest = matris;
})();
