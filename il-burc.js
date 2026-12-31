/* il-burc.js — Astro Yuvam: 81 ilin burç haritası. Veri sayfadaki haritadan ve /veri/dogum-burc-81-il.json dosyasından (TÜİK 2001-2025) okunur. */
(function () {
  "use strict";
  var K = document.querySelector("[data-ilburc]"); if (!K) return;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"], GL = "♈♉♊♋♌♍♎♏♐♑♒♓", VS = "\uFE0E";
  var RK = { 0: "#e0604c", 1: "#7fb069", 2: "#f2c14e", 3: "#6fa8dc", 4: "#f08a3c", 5: "#a97f55", 6: "#e79ac0", 7: "#9b6be0", 11: "#3fb8af" };
  var N9 = [0, 1, 2, 3, 4, 5, 6, 7, 11], AD = "https://astroyuvam.com/81-ilin-burc-haritasi", V = null, sec = null;
  function $(s) { return K.querySelector(s); }
  function ek(ad) { // Türkçe ekler: 'ın, 'da
    var h = ad.toLocaleLowerCase("tr"), u = h.match(/[aıoueiöüâ](?=[^aıoueiöüâ]*$)/)[0], s = h.slice(-1), un = /[aıoueiöüâ]/.test(s), i = { a: "ı", "ı": "ı", "â": "i", o: "u", u: "u", e: "i", i: "i", "ö": "ü", "ü": "ü" }[u], k = /[aıouâ]/.test(u) && u !== "â" ? "a" : "e";
    if (u === "â") k = "a";
    return { in: ad + "'" + (un ? "n" : "") + i + "n", de: ad + "'" + (ad === "Kırklareli" ? "nd" : /[fstkçşhp]$/.test(h) ? "t" : "d") + k };
  }
  function bin(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "."); }
  function yz(x) { return x.toFixed(1).replace(".", ","); }
  function hesap(il) {
    var y = V[il][0], z = V[il][1], T = V._t, n = 0, S = 0, t = 0, i; N9.forEach(function (i) { n += y[i]; S += T[i]; }); for (i = 0; i < 12; i++) t += y[i];
    var o = N9.map(function (i) { return { b: i, f: ((y[i] / n) / (T[i] / S) - 1) * 100 }; }).sort(function (a, b) { return b.f - a.f; }), s = y.map(function (x, i) { return { b: i, n: x, p: x / t * 100 }; }).sort(function (a, b) { return b.n - a.n; });
    var s5 = z.map(function (x, i) { return { b: i, n: x }; }).sort(function (a, b) { return b.n - a.n; });
    return { il: il, o: o, s: s, t: t, s5: s5 };
  }
  function yukle() {
    if (V) return Promise.resolve(V);
    return fetch("/veri/dogum-burc-81-il.json").then(function (r) { return r.json(); }).then(function (j) { var T = Array(12).fill(0); Object.keys(j).forEach(function (k) { j[k][0].forEach(function (x, i) { T[i] += x; }); }); j._t = T; V = j; return j; });
  }
  function haber(h) {
    var e = ek(h.il), a = h.o[0], m = h.s[0], z = h.s[11];
    return e.in + " burcu " + BN[a.b] + " çıktı\n\nAstro Yuvam, TÜİK'in 2001-2025 doğum istatistiklerinden 81 ilin burç haritasını çıkardı. " + e.de + " " + BN[a.b] + " burcu bebeklerin payı Türkiye ortalamasının yüzde " + yz(a.f) + " üzerinde. Şehirde bu 25 yılda yaklaşık " + bin(Math.round(h.t / 1000) * 1000) + " bebek doğdu. Sayı olarak en çok doğan burç " + BN[m.b] + " (yüzde " + yz(m.p) + "), en az doğan burç " + BN[z.b] + " (yüzde " + yz(z.p) + ").\n\nHesapta her ayın doğumları günlerine eşit bölündü, bu yüzden burç sayıları yaklaşık. Kış kayıtlarında düzensizlik olduğu için şehrin burcu seçilirken Yay, Oğlak ve Kova dışarıda tutuldu.\n\nKaynak: Astro Yuvam, 81 İlin Burç Haritası, " + AD;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function goster(il, kay) {
    return yukle().then(function () {
      var h = hesap(il), e = ek(il), a = h.o[0], b = h.o[1], R = $(".ib-son"), mx = h.s[0].p; sec = h;
      K.querySelectorAll("path[data-il]").forEach(function (p) { var o = p.getAttribute("data-il") === il; p.classList.toggle("on", o); if (o) p.parentNode.appendChild(p); });
      $(".ib-sec").value = il;
      R.innerHTML = '<div class="yk-bas"><span class="yk-gl" style="color:' + RK[a.b] + ";border-color:" + RK[a.b] + '" aria-hidden="true">' + GL[a.b] + VS + '</span><div><div class="yk-et">' + esc(e.in) + ' burcu</div><div class="yk-ad">' + BN[a.b] + '</div><div class="yk-dr">' + "Türkiye ortalamasından %" + yz(a.f) + " fazla</div></div></div>" +
        '<p class="yk-kisa">' + esc(e.de) + " 25 yılda yaklaşık " + bin(Math.round(h.t / 1000) * 1000) + " bebek doğdu. " + (a.f < 1.5 ? "Dağılım Türkiye geneline çok benziyor, yine de en öne çıkan burç " + BN[a.b] + "." : BN[a.b] + " burada öteki illere göre daha kalabalık.") + " İkinci sırada " + BN[b.b] + " var.</p>" +
        '<div class="yk-ucler"><div class="yk-uc"><i>En çok doğan</i><b>' + BN[h.s[0].b] + "</b><small>%" + yz(h.s[0].p) + '</small></div><div class="yk-uc"><i>En az doğan</i><b>' + BN[h.s[11].b] + "</b><small>%" + yz(h.s[11].p) + '</small></div><div class="yk-uc"><i>2025\'te en çok</i><b>' + BN[h.s5[0].b] + "</b><small>" + bin(h.s5[0].n) + " bebek</small></div></div>" +
        '<div class="yk-cubuk ib-cub">' + h.s.map(function (x) { return '<div class="yk-c"><span class="yk-ci">' + BN[x.b] + '</span><span class="yk-cy"><i style="width:' + Math.round(100 * x.p / mx) + '%"></i></span><span class="yk-cs">%' + yz(x.p) + "</span></div>"; }).join("") + "</div>" +
        '<div class="ay-kart" hidden></div><div class="yk-dug"><button type="button" class="yk-btn3" data-resim>Haber görselini indir</button><button type="button" class="yk-btn3" data-haber>Haber metnini kopyala</button></div><p class="yk-saat" style="text-align:center">Haberinde, sayfanda ve hesabında kullanabilirsin. Kaynak göstermen yeterli.</p>';
      R.hidden = false; kartGoster(h); try { history.replaceState(null, "", "#" + il.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "")); } catch (x) {}
      if (kay) R.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "il_burc", { il: il });
    });
  }
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=9"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  // harita: bütün iller yarı saydam, aynı burçtakiler daha belirgin, seçilen il dolu beyaz
  function haritaCiz(x, il, b) {
    K.querySelectorAll("path[data-il]").forEach(function (p) { if (p.getAttribute("data-il") === il) return; var q = new Path2D(p.getAttribute("d")); x.fillStyle = "rgba(255,255,255," + (+p.getAttribute("data-b") === b ? .5 : .2) + ")"; x.fill(q); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 1.2; x.stroke(q); });
    var S = K.querySelector('path[data-il="' + il + '"]'), Q = new Path2D(S.getAttribute("d")); x.save(); x.shadowColor = "rgba(255,255,255,.9)"; x.shadowBlur = 40; x.fillStyle = "#fff"; x.fill(Q); x.restore(); x.strokeStyle = "#fff"; x.lineWidth = 3; x.stroke(Q); var k = S.getBBox(); return [k.x + k.width / 2, k.y + k.height / 2];
  }
  function kartGoster(h) {
    var a = h.o[0], e = ek(h.il);
    kartBetik().then(function () {
      var C = window.AYKART, r = C.R[a.b], y = C.R[(a.b + 5) % 12];
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: ["konum"], halka: false, renk: [r[0], r[1], y[2], y[3], y[2]], kuc: e.in.replace("'", "’") + " burcu", buyuk: BN[a.b],
        cizim: function (x, R, k) { var o = .985, tx = 24, ty = k.y - 200; x.save(); x.translate(tx - 16 * o, ty - 138 * o); x.scale(o, o); var m = haritaCiz(x, h.il, a.b); x.restore(); var X = tx + (m[0] - 16) * o, Y = ty + (m[1] - 138) * o, g = 230, w = g * R[0].width / R[0].height; x.shadowColor = "rgba(20,0,40,.45)"; x.shadowBlur = 34; x.shadowOffsetY = 18; x.drawImage(R[0], X - w * .47, Y - g + 6, w, g); },
        soz: "burada en çok " + BN[a.b] + " öne çıkıyor, tanıdıklarını bir düşün", sayi: [["en çok doğan", BN[h.s[0].b]], ["en az doğan", BN[h.s[11].b]]], not: ["Türkiye ortalamasından %" + yz(a.f) + " fazla " + BN[a.b], "TÜİK doğum verileri, 2001-2025"], soru: "seninki hangi burç?" }, "/nadir-kart/"), e.in + " burcu " + BN[a.b], "il-burcu.jpg", "il_burc_resim");
    }).catch(function () {});
  }
  function resim(b) {
    kartBetik().then(function () { return window.AYKART.yazi("/nadir-kart/"); }).then(function () {
    var h = sec, a = h.o[0], e = ek(h.il), W = 1200, H = 1350, c = document.createElement("canvas"), x = c.getContext("2d"), r = window.AYKART.R[a.b], y = window.AYKART.R[(a.b + 5) % 12], BK = "AYK9", OR = "AYK7"; c.width = W; c.height = H;
    var g = x.createLinearGradient(0, 0, W * .15, H); g.addColorStop(0, r[0]); g.addColorStop(.55, r[1]); g.addColorStop(1, y[2]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.fillStyle = "rgba(255,255,255,.2)"; x.font = "38px " + BK; x.textAlign = "center"; [[170, 60], [640, 80], [1080, 60], [150, 420], [1060, 430], [620, 930], [120, 960], [1100, 960], [600, 1180], [1120, 1200]].forEach(function (p) { x.save(); x.translate(p[0], p[1]); x.rotate(-.42); x.fillText("astroyuvam.com", 0, 0); x.restore(); }); x.restore();
    var koyu = [2, 11].indexOf(a.b) > -1 ? "#1c0b2e" : "#fff";
    function yaz(t, X, Y, n, f, en, renk) { x.fillStyle = renk || koyu; do { x.font = n + "px " + f; if ("letterSpacing" in x) x.letterSpacing = -n * .04 + "px"; n -= 2; } while (x.measureText(t).width > en); x.fillText(t, X, Y); }
    yaz(e.in.replace("'", "’") + " burcu", 76, 150, 62, BK, W - 150); yaz(BN[a.b], 70, 330, 220, BK, W - 150);
    x.save(); x.translate(60 - 16 * 1.06, 420 - 138 * 1.06); x.scale(1.06, 1.06); haritaCiz(x, h.il, a.b); x.restore();
    yaz("Türkiye ortalamasından %" + yz(a.f) + " fazla " + BN[a.b] + " bebek", 76, 1010, 46, BK, W - 150, "#fff");
    [["en çok doğan", h.s[0]], ["en az doğan", h.s[11]]].forEach(function (z, j) { yaz(BN[z[1].b] + " %" + yz(z[1].p), 76 + j * 540, 1120, 66, BK, 500, "#fff"); yaz(z[0], 76 + j * 540, 1162, 32, OR, 500, "#fff"); });
    yaz("Veri: TÜİK doğum istatistikleri, 2001-2025", 76, 1282, 30, OR, 700, "#fff"); x.textAlign = "right"; yaz("astroyuvam.com", W - 76, 1282, 34, BK, 400, "#fff");
    c.toBlob(function (B) { if (!B) return; var d = new File([B], h.il.toLocaleLowerCase("en").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i") + "-burcu.jpg", { type: "image/jpeg" }); if (window.gtag) window.gtag("event", "il_burc_haber", { il: h.il }); var l = document.createElement("a"); l.href = URL.createObjectURL(B); l.download = d.name; document.body.appendChild(l); l.click(); l.remove(); b.textContent = "Kaydedildi"; }, "image/jpeg", .94);
    K._resim = c; }).catch(function () {});
  }
  K.addEventListener("click", function (e) {
    var p = e.target.closest("[data-il]"); if (p) return goster(p.getAttribute("data-il"), true);
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-resim")) resim(b);
    if (b.hasAttribute("data-haber")) navigator.clipboard && navigator.clipboard.writeText(haber(sec)).then(function () { b.textContent = "Kopyalandı"; });
  });
  document.addEventListener("click", function (e) { var a = e.target.closest("a[data-git]"); if (a) { e.preventDefault(); goster(a.getAttribute("data-git"), true); } });
  $(".ib-sec").addEventListener("change", function () { if (this.value) goster(this.value, true); });
  var h0 = location.hash.slice(1); if (h0) { var bul = [].filter.call($(".ib-sec").options, function (o) { return o.value.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "") === h0; })[0]; if (bul) goster(bul.value, true); }
  window.AyIl = { ek: ek, haber: haber, hesap: hesap, yukle: yukle };
})();
