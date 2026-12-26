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
        '<div class="yk-dug"><button type="button" class="yk-btn2" data-resim>' + esc(e.in) + ' resmini al</button><button type="button" class="yk-btn3" data-haber>Haber metnini kopyala</button></div><p class="yk-saat" style="text-align:center">Haberinde, sayfanda ve hesabında kullanabilirsin. Kaynak göstermen yeterli.</p>';
      R.hidden = false; try { history.replaceState(null, "", "#" + il.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "")); } catch (x) {}
      if (kay) R.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "il_burc", { il: il });
    });
  }
  function resim(b) {
    var h = sec, a = h.o[0], e = ek(h.il), W = 1200, H = 1350, c = document.createElement("canvas"), x = c.getContext("2d"); c.width = W; c.height = H;
    var SE = 'Georgia,"Noto Serif","Times New Roman",serif', SA = '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif', g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#161d45"); g.addColorStop(1, "#070a18"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    var r = 91; function rn() { r = (r * 16807) % 2147483647; return r / 2147483647; } for (var i = 0; i < 260; i++) { x.globalAlpha = .12 + rn() * .4; x.fillStyle = "#e6ecff"; x.beginPath(); x.arc(rn() * W, rn() * H, .6 + rn() * 1.4, 0, 7); x.fill(); } x.globalAlpha = 1;
    function yaz(t, X, Y, f, k, al) { x.font = f; x.fillStyle = k; x.textAlign = al || "center"; x.fillText(t, X, Y); }
    yaz(e.in + " burcu", W / 2, 118, "400 54px " + SE, "#cfc5e0"); yaz(BN[a.b], W / 2, 250, "600 132px " + SE, "#fbf3e0"); yaz("Türkiye ortalamasından %" + yz(a.f) + " fazla " + BN[a.b] + " bebek", W / 2, 318, "400 36px " + SA, "#e7cf95");
    x.save(); x.translate(40, 262); x.scale(1.065, 1.065); K.querySelectorAll("path[data-il]").forEach(function (p) { var q = new Path2D(p.getAttribute("d")), o = p.getAttribute("data-il") === h.il; x.globalAlpha = o ? 1 : .42; x.fillStyle = RK[+p.getAttribute("data-b")]; x.fill(q); x.globalAlpha = o ? 1 : .8; x.lineWidth = o ? 4 : 1.2; x.strokeStyle = o ? "#fff" : "#0b1024"; if (!o) x.stroke(q); });
    var S = K.querySelector('path[data-il="' + h.il + '"]'), Q = new Path2D(S.getAttribute("d")); x.globalAlpha = 1; x.lineWidth = 4; x.strokeStyle = "#fff"; x.stroke(Q); x.restore();
    var L = N9.filter(function (i) { return K.querySelector('path[data-b="' + i + '"]'); }); L.forEach(function (i, j) { var X = 105 + (j % 5) * 215, Y = 960 + Math.floor(j / 5) * 50; x.fillStyle = RK[i]; x.beginPath(); x.arc(X, Y - 10, 13, 0, 7); x.fill(); yaz(BN[i], X + 26, Y, "400 30px " + SA, "#dcd3ea", "left"); });
    [["En çok doğan", h.s[0]], ["En az doğan", h.s[11]]].forEach(function (z, j) { var X = j ? 885 : 315; yaz(z[0], X, 1112, "400 32px " + SA, "#b9aecb"); yaz(BN[z[1].b] + " %" + yz(z[1].p), X, 1172, "600 50px " + SE, "#f7eedb"); });
    yaz("✦ astroyuvam.com", W / 2, 1268, "600 38px " + SA, "#e7cf95"); yaz("Veri: TÜİK doğum istatistikleri, 2001-2025", W / 2, 1312, "400 25px " + SA, "#a39db6");
    c.toBlob(function (B) { if (!B) return; var d = new File([B], h.il.toLocaleLowerCase("en").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i") + "-burcu.png", { type: "image/png" }); if (window.gtag) window.gtag("event", "il_burc_resim", { il: h.il });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [d] })) navigator.share({ files: [d], text: e.in.toLocaleLowerCase("tr") + " burcu " + BN[a.b] + " çıktı 👀 seninki 👉 " + AD }).catch(function () {});
      else { var l = document.createElement("a"); l.href = URL.createObjectURL(B); l.download = d.name; document.body.appendChild(l); l.click(); l.remove(); b.textContent = "Kaydedildi"; } }, "image/png");
    K._resim = c;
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
