/* nadirlik kartı — paylaşım resmi ziyaretçinin cihazında çizilir.
   figür = Güneş burcu · zemin = Güneş burcundan Ay burcuna · halka = Yükselen'in rengi · halkadaki küreler = on gezegenin gerçek yeri */
(function () {
  "use strict";
  var B = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"], D = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  // [zemin üstü, zemin ortası, Ay rengi, Yükselen rengi]
  var R = [["#f50a00", "#ff4400", "#ff3c1f", "#ff6a3d"], ["#015e14", "#1ba902", "#35c400", "#9bff3a"], ["#fcd204", "#fe8600", "#ffc800", "#ffe34d"], ["#0047fb", "#05b8f6", "#12d3ea", "#5ff2ff"], ["#fb018d", "#fe5a30", "#ff2f86", "#ff7ac0"], ["#026f6a", "#3f9a80", "#0c9c86", "#4fffd2"],
    ["#eb3685", "#fd6e98", "#ff8fb3", "#ffc2d6"], ["#5e0014", "#c80034", "#d1003f", "#ff2e63"], ["#8a05f0", "#df2793", "#a516ee", "#d98cff"], ["#00135f", "#0078d6", "#0b3fc0", "#7db8ff"], ["#1a2df6", "#6a3afb", "#5a37ff", "#a58cff"], ["#2cf2f3", "#83a7f6", "#b98cff", "#d9c2ff"]];
  var BOY = [30, 27, 17, 18, 18, 25, 23, 17, 17, 15];
  function hx(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }
  function lin(v) { return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
  function gam(v) { v = Math.min(1, Math.max(0, v)); return v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055; }
  function lab(h) { var c = hx(h).map(lin), l = Math.cbrt(.4122214708 * c[0] + .5363325363 * c[1] + .0514459929 * c[2]), m = Math.cbrt(.2119034982 * c[0] + .6806995451 * c[1] + .1073969566 * c[2]), s = Math.cbrt(.0883024619 * c[0] + .2817188376 * c[1] + .6299787005 * c[2]); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; }
  function rgb(o) { var l = Math.pow(o[0] + .3963377774 * o[1] + .2158037573 * o[2], 3), m = Math.pow(o[0] - .1055613458 * o[1] - .0638541728 * o[2], 3), s = Math.pow(o[0] - .0894841775 * o[1] - 1.291485548 * o[2], 3); return "rgb(" + [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(function (v) { return Math.round(gam(v) * 255); }).join() + ")"; }
  // iki rengin arası: grileşmesin diye doygunluk korunur
  function ara(a, b, t) { var p = lab(a), q = lab(b), o = p.map(function (v, i) { return v + (q[i] - v) * t; }), c = Math.hypot(o[1], o[2]), h = (1 - t) * Math.hypot(p[1], p[2]) + t * Math.hypot(q[1], q[2]), k = c < .004 ? 1 : 1 + (h / c - 1) * Math.min(1, c / .05) * .8; var ek = h > c ? (1 - c / h) * .16 * Math.sin(Math.PI * t) : 0; return [Math.min(.93, o[0] + ek), o[1] * k, o[2] * k]; }
  function rgbHex(o) { return "#" + rgb(o).match(/\d+/g).map(function (v) { return ("0" + (+v).toString(16)).slice(-2); }).join(""); }
  function parlak(o) { return Math.pow(o[0], 3); }
  function yukle(u) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = u; }); }
  var hazir = null;
  function yazi(k) { return hazir || (hazir = Promise.all([["AYK9", "archivo-9"], ["AYK7", "archivo-7"]].map(function (f) { var y = new FontFace(f[0], "url(" + k + f[1] + ".woff2)"); return y.load().then(function (z) { document.fonts.add(z); }); })).catch(function (e) { hazir = null; throw e; })); }
  /** s: AYNADIR.hesap sonucu ({yuzde, kisi, us, L, der:[10 derece], as}) · kok: dosyaların yolu */
  function ciz(s, kok) {
    var g = B.indexOf(s.us[0]), a = B.indexOf(s.us[1]), y = s.us[2] ? B.indexOf(s.us[2]) : g;
    return Promise.all([yukle(kok + D[g] + ".webp"), yazi(kok)]).then(function (r) {
      var im = r[0], W = 1080, H = 1920, c = document.createElement("canvas"), x = c.getContext("2d"), i; c.width = W; c.height = H;
      var ust = R[g][0], orta = R[g][1], alt = R[a][2], hal = R[y][3];
      // zemin
      var z = x.createLinearGradient(0, 0, W * .12, H), son = lab(alt); for (i = 0; i <= 24; i++) { var t = i / 24; z.addColorStop(t, rgb(t < .5 ? ara(ust, orta, t / .5) : ara(orta, alt, Math.min(1, (t - .5) / .24)))); } x.fillStyle = z; x.fillRect(0, 0, W, H);
      function isik(X, Y, q, renk, o) { var k = x.createRadialGradient(X, Y, 0, X, Y, q), v = hx(renk).map(function (n) { return Math.round(n * 255); }).join(); k.addColorStop(0, "rgba(" + v + "," + o + ")"); k.addColorStop(.5, "rgba(" + v + "," + o * .35 + ")"); k.addColorStop(1, "rgba(" + v + ",0)"); x.fillStyle = k; x.fillRect(0, 0, W, H); }
      isik(W * .5, 930, 640, rgbHex(ara(orta, "#ffffff", .42)), .5);
      var MU = parlak(lab(ust)) > .5 ? "#1c0b2e" : "#ffffff", MA = parlak(son) > .36 ? "#140a24" : "#ffffff";
      // filigran: nereden kırpılırsa kırpılsın adres kalır; büyük yazıların altına girmez
      x.save(); x.textAlign = "center"; x.textBaseline = "middle"; x.font = "36px AYK9, Archivo, sans-serif"; if ("letterSpacing" in x) x.letterSpacing = "-.5px"; x.fillStyle = "rgba(255,255,255,.25)";
      [[130, 70], [540, 92], [950, 70], [175, 668], [545, 680], [925, 668], [40, 890], [1045, 850], [300, 1060], [780, 1060], [60, 1250], [470, 1312], [905, 1322], [1062, 1462]].forEach(function (p) { x.save(); x.translate(p[0], p[1]); x.rotate(-.42); x.fillText("astroyuvam.com", 0, 0); x.restore(); }); x.restore();
      // figür kutusu
      var nd = s.yuzde >= 75, bw = 1010, bh = nd ? 740 : 690, o = Math.min(bw / im.width, bh / im.height), fw = im.width * o, fh = im.height * o, cx = W / 2, cy = nd ? 965 : 992, fx = cx - fw / 2, fy = cy - fh / 2; if (D[g] === "aslan") { o = (nd ? 1050 : 980) / im.width; fw = im.width * o; fh = im.height * o; fx = 0; fy = nd ? 575 : 600; }   // aslan soldan taşar, altı zemine karışır
      // halka
      var rx = 500, ry = 168, e = -.2, hy = cy + 70, C = Math.cos(e), S = Math.sin(e);
      function nok(d) { var u = Math.PI + (d - (s.as == null ? 0 : s.as)) * Math.PI / 180, X = Math.cos(u) * rx, Y = -Math.sin(u) * ry; return [cx + X * C - Y * S, hy + X * S + Y * C, -Math.sin(u)]; }   // yükselen solda, ufkun altı önde, burçlar gerçek yönünde
      function yay(on) { x.save(); x.lineCap = "round"; x.beginPath(); x.ellipse(cx, hy, rx, ry, e, on ? 0 : Math.PI, on ? Math.PI : 2 * Math.PI); x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = on ? 15 : 8; x.stroke(); x.strokeStyle = "#fff"; x.lineWidth = on ? 4.5 : 2.5; x.shadowColor = hal; x.shadowBlur = 22; x.stroke(); x.restore(); }
      var K = s.der.map(function (d, n) { var p = nok(d); return { x: p[0], y: p[1], z: p[2], r: BOY[n] * (1 + .32 * p[2]) }; });
      function kure(p) {
        var q = p.r; x.save(); x.shadowColor = "rgba(10,0,30,.35)"; x.shadowBlur = q * .9; x.shadowOffsetY = q * .35; x.fillStyle = hal; x.beginPath(); x.arc(p.x, p.y, q, 0, 7); x.fill(); x.restore();
        var k = x.createRadialGradient(p.x - q * .35, p.y - q * .4, q * .05, p.x, p.y, q); k.addColorStop(0, "#fff"); k.addColorStop(.28, "rgba(255,255,255,.85)"); k.addColorStop(.52, hal); k.addColorStop(.78, R[y][2]); k.addColorStop(.92, "#ffb3ec"); k.addColorStop(1, "#fff"); x.fillStyle = k; x.beginPath(); x.arc(p.x, p.y, q, 0, 7); x.fill();
        x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = Math.max(1.5, q * .08); x.stroke(); x.fillStyle = "rgba(255,255,255,.95)"; x.beginPath(); x.ellipse(p.x - q * .33, p.y - q * .42, q * .26, q * .15, -.6, 0, 7); x.fill();
      }
      K.sort(function (p, q) { return p.z - q.z; });
      yay(false); K.forEach(function (p) { if (p.z < 0) kure(p); });
      x.save(); x.shadowColor = "rgba(20,0,40,.28)"; x.shadowBlur = 50; x.shadowOffsetY = 26; x.imageSmoothingQuality = "high"; x.drawImage(im, fx, fy, fw, fh); x.restore();
      x.globalAlpha = .5; K.forEach(function (p) { if (p.z < 0) kure(p); }); x.globalAlpha = 1;   // arkadakiler camın içinden seçilsin
      yay(true); K.forEach(function (p) { if (p.z >= 0) kure(p); });
      // yazı
      function yaz(t, X, Y, b, f, renk, ls, en) { x.fillStyle = renk; x.textBaseline = "alphabetic"; x.textAlign = "left"; var q = function (n) { x.font = n + "px " + f; if ("letterSpacing" in x) x.letterSpacing = (ls * n) + "px"; return x.measureText(t).width; }; var w = q(b); if (en && w > en) { b = b * en / w; w = q(b); } x.fillText(t, X, Y); return { b: b, w: w }; }
      function sig(t, en, enb, f, ls) { x.font = "100px " + f; if ("letterSpacing" in x) x.letterSpacing = ls * 100 + "px"; return Math.min(enb, en / x.measureText(t).width * 100); }
      var L = 72, G = W - 144, BK = "AYK9, Archivo, sans-serif", OR = "AYK7, Archivo, sans-serif", b1, b2;
      if (nd) { var n = "%" + (100 - s.yuzde); yaz("Haritam Türkiye’de en nadir", L, 250, 58, BK, MU, -.035, G); b1 = sig(n, 650, 400, BK, -.045); var m = yaz(n, L - b1 * .03, 268 + b1 * .7, b1, BK, MU, -.045); yaz("içinde", L + m.w + 22, 268 + b1 * .7, 104, BK, MU, -.05, W - 72 - L - m.w - 22); }
      else { yaz("Türkiye’de benden", L, 236, 58, BK, MU, -.035, G); b1 = sig(s.kisi, G, 236, BK, -.045); yaz(s.kisi, L - b1 * .03, 260 + b1 * .7, b1, BK, MU, -.045); b2 = sig("tane var", G, 158, BK, -.045); yaz("tane var", L - b2 * .03, 260 + b1 * .7 + 26 + b2 * .7, b2, BK, MU, -.045); }
      var Y0 = 1452, u = [s.us[0] + " güneş", s.us[1] + " ay"].concat(s.us[2] ? [s.us[2] + " yükselen"] : []); u.forEach(function (t, n) { yaz(t, L, Y0 + n * 84, 88, BK, MA, -.05, G); });
      var Y1 = Y0 + u.length * 84 + 4, o1 = s.L[0]; if (o1 && o1.n >= 8) { yaz(o1.n.toLocaleString("tr-TR") + " kişiden birinde olan şey bende var:", L, Y1, 36, OR, MA, -.015, G); yaz(ben(o1.b), L, Y1 + 47, 36, OR, MA, -.015, G); }
      
      yaz("seninki kaç?", L, 1836, 36, OR, MA, -.015); x.textAlign = "right"; x.fillText("astroyuvam.com", W - 72, 1836);
      return c;
    });
  }
  function ben(t) { return t.replace(/^Haritanda (.*) var$/, "haritamda $1").replace(/^(.*) doğmuşsun$/, "$1 doğdum").replace(/^(.*geri hareket.*(?:ydi|değildi))$/, "ben doğarken $1").replace(/^(Aynı|Yeniayda|Dolunayda|On|Hiçbir|Beş|Altı|Yedi|Üç|Dört|İki)(?= )/, function (k) { return k.charAt(0).toLocaleLowerCase("tr") + k.slice(1); }).replace("ben doğarken Hiçbir", "ben doğarken hiçbir").replace(/^(ben doğarken )(Beş|Altı|Yedi)/, function (_, p, q) { return p + q.charAt(0).toLocaleLowerCase("tr") + q.slice(1); }); }
  window.AYKART = { ciz: ciz, ben: ben };
})();
