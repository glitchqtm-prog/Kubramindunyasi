/* sign-calculator.js — Astro Yuvam: Rising, Moon, Venus, Mars, Juno and Chiron sign calculators (English).
   Hesap tarayıcıda yapılır: ortak gökyüzü hesabı /yukselen.js (window.AyHesap), Juno ve Chiron gömülü tablodan.
   Saat dilimi doğum yerinden gelir; yer yazılmadıysa tarayıcının dilimi kullanılır ve bu söylenir. Metinler sayfadan okunur. */
(function () {
  "use strict";
  var H = window.AyHesap; if (!H) return;
  var VS = "\uFE0E", GUN = 864e5, YIL = 365.2425 * GUN;
  var BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var AYL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var AD = { rising: "Rising", moon: "Moon", venus: "Venus", mars: "Mars", juno: "Juno", chiron: "Chiron" };
  var IS = { moon: "☽", venus: "♀", mars: "♂", juno: "⚵", chiron: "⚷" };
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var US = /-US$/i.test(navigator.language || "");
  function sl(i) { return BN[i].toLowerCase(); }
  function sira(n) { return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"); }
  function saat(t, tz) { var x = new Date(t + H.ofset(tz, t) * 6e4), h = x.getUTCHours(), m = H.pad(x.getUTCMinutes()); return US ? (h % 12 || 12) + ":" + m + (h < 12 ? " am" : " pm") : H.pad(h) + ":" + m; }
  function gun(t, tz, yilsiz) { var x = new Date(t + H.ofset(tz, t) * 6e4); return AYL[x.getUTCMonth()] + " " + x.getUTCDate() + (yilsiz ? "" : ", " + x.getUTCFullYear()); }
  function yil(t) { return new Date(t).getUTCFullYear(); }
  function sure(ms) { var d = Math.max(1, Math.round(ms / 6e4)), s = Math.floor(d / 60), k = d % 60; return (s ? s + (s > 1 ? " hours" : " hour") : "") + (s && k ? " " : "") + (k || !s ? k + (k === 1 ? " minute" : " minutes") : ""); }
  function fark(a, c) { return ((a - c + 540) % 360) - 180; }
  function oku(id) { var e = document.getElementById(id); e = e && e.querySelector("p"); return e ? e.textContent.trim() : ""; }
  function bizimTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } }

  /* ---------- konum ---------- */
  function sade(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, " ").trim(); }
  var KIS = { usa: "united states", us: "united states", "u s a": "united states", america: "united states", uk: "united kingdom", england: "united kingdom", scotland: "united kingdom", wales: "united kingdom", "great britain": "united kingdom", uae: "united arab emirates", holland: "netherlands" }, onb = {};
  function yerBul(txt) {
    var p = String(txt || "").split(/[,;\/]+/).map(function (x) { return x.trim(); }).filter(Boolean), k = p.map(sade); if (!p.length) return Promise.resolve(null);
    var key = k.join("|"); if (onb[key]) return onb[key];
    function servis() {
      return fetch("https://astro-rapor.onrender.com/api/yer?name=" + encodeURIComponent(p[0]) + "&count=50&language=en&format=json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var ek = k.slice(1), en = null, puan = 0;
        (j.results || []).forEach(function (r) {
          if (r.latitude == null || !r.timezone || (r.feature_code && !/^PPL/.test(r.feature_code))) return;
          var c = [r.country, r.admin1, r.admin2, r.country_code].map(sade), e = ek.filter(function (x) { return c.indexOf(x) >= 0 || (KIS[x] && c.indexOf(KIS[x]) >= 0); }).length;
          if (ek.length && !e) return;
          var q = 1 + e * 3 + (sade(r.name) === k[0] ? 1 : 0) + 0.06 * Math.log((r.population || 0) + 1);
          if (q > puan) { puan = q; en = r; }
        });
        return en && { ad: [en.name, en.admin1 !== en.name ? en.admin1 : "", en.country].filter(Boolean).join(", "), lat: en.latitude, lon: en.longitude, tz: en.timezone };
      }, function () { return { hata: 1 }; });
    }
    var tr = k.some(function (x) { return x === "turkey" || x === "turkiye"; });
    onb[key] = (tr ? H.yerBul(txt).then(function (y) { return y && y.tz ? y : servis(); }) : servis()).then(function (y) { if (!y || y.hata) delete onb[key]; return y; });
    return onb[key];
  }

  /* ---------- gökyüzü ---------- */
  var TB = {};
  function tablo(n, t) {
    var J = n === "juno" ? window.AY_JUNO : window.AY_CHIRON, c = n === "juno" ? 1 / 100 : 360 / 65536, B = TB[n] || (TB[n] = atob(J.v));
    function v(i) { return (B.charCodeAt(2 * i) | (B.charCodeAt(2 * i + 1) << 8)) * c; }
    var x = (t / GUN + 2440587.5 - J.j0) / J.adim, i = Math.floor(x), u = x - i, p = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    for (var k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    return H.norm(-u * (u - 1) * (u - 2) / 6 * p[0] + (u + 1) * (u - 1) * (u - 2) / 2 * p[1] - (u + 1) * u * (u - 2) / 2 * p[2] + (u + 1) * u * (u - 1) / 6 * p[3]);
  }
  function L(n, t) { return n === "juno" || n === "chiron" ? tablo(n, t) : H.boylam(AD[n], t); }
  function B(n, t) { return Math.floor(L(n, t) / 30) % 12; }
  function gecis(n, a, z) { var s = B(n, a); while (z - a > 1000) { var m = (a + z) / 2; if (B(n, m) === s) a = m; else z = m; } return z; }
  function sinirAra(n, t, s, adim, en) { var ilk = B(n, t) === s; for (var i = 1, x; i <= en; i++) { x = t + i * adim; if ((B(n, x) === s) !== ilk) return gecis(n, x - adim, x); } return null; }

  function kur(K) {
    var N = K.getAttribute("data-sign"), F = K.querySelector("form"), S = K.querySelector(".sc-sonuc"), M = K.querySelector(".sc-msg"), sira_ = 0, ben = null;
    function $(s) { return K.querySelector(s); }
    function msg(x) { M.textContent = x || ""; M.hidden = !x; }
    function bag(n, i) { return '<a href="#' + n + "-" + sl(i) + '">' + BN[i] + "</a>"; }
    function kutu(b, p) { return '<div class="sc-kutu2"><b>' + b + "</b><p>" + p + "</p></div>"; }
    function kart(ust, gl, ad, alt, href) { return '<a class="sc-uc" href="' + href + '"><i>' + ust + '</i><b><span aria-hidden="true">' + gl + VS + "</span>" + ad + "</b><small>" + alt + "</small></a>"; }
    function bas(et, i, alt) { return '<div class="sc-bas"><span class="sc-gl" aria-hidden="true">' + GL[i] + VS + '</span><div><div class="sc-et">' + et + '</div><div class="sc-ad">' + BN[i] + '</div><div class="sc-dr">' + alt + "</div></div></div>"; }
    function metin(n, i) { var x = oku(n + "-" + sl(i)); return x ? '<p class="sc-metin">' + H.esc(x) + "</p>" : ""; }
    function son(yer, saatli) { return '<p class="sc-dug"><button type="button" class="sc-btn" data-paylas>Share your result</button><a class="sc-btn2" href="/en/birth-chart-calculator">See your full birth chart</a></p><p class="sc-kucuk">' + (yer ? "Calculated for " + H.esc(yer.ad) + (saatli ? " (UTC" + ofs(yer.tz, ben.t) + " on that day)." : ".") : "You didn't add a birthplace, so we used your device's time zone.") + "</p>"; }
    function ofs(tz, t) { var o = H.ofset(tz, t), a = Math.abs(o); return (o < 0 ? "−" : "+") + Math.floor(a / 60) + (a % 60 ? ":" + H.pad(a % 60) : ""); }
    function goster(h) { S.innerHTML = h; S.hidden = false; var t2 = $(".sc-t2"); if (t2) t2.addEventListener("change", function () { esBak(t2.value); }); S.scrollIntoView({ behavior: "smooth", block: "nearest" }); }

    function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
    function kartKoy(L) { // L: [[tür, burç, notlar]]
      kartEN().then(function (E) { var D = S.querySelectorAll(".ay-kart"), t = ben.t, der = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].map(function (g) { return H.boylam(g, t); }), g = Math.floor(der[0] / 30), m = Math.floor(der[1] / 30);
        L.forEach(function (x, k) { if (D[k]) E.sign(D[k], x[0], { i: x[1], g: x[0] === "moon" ? g : m, a: g === x[1] ? m : g, der: der, as: x[3], not: x[2] }); }); }).catch(function () {});
    }

    /* ---------- yükselen ---------- */
    function yukselenYaz(p, T, yer) {
      if (Math.abs(yer.lat) > 66) return msg("Above the polar circle some signs never rise, so this calculator can't give a reliable result for that place.");
      if (!T) {
        var l = H.gunListesi(p[0], p[1], p[2], yer); ben = { t: l[0].a, ad: null };
        return goster('<div class="sc-et">Rising signs on ' + gun(l[0].a + 36e5, yer.tz) + " in " + H.esc(yer.ad) + '</div><p class="sc-metin">Without a birth time all twelve are possible, but each one only rose for a while. Ask your family whether it was morning, lunchtime or night, then read the two or three signs around it.</p><ul class="sc-saatler">' + l.map(function (x) { return "<li><span>" + saat(x.a, yer.tz) + " – " + saat(x.z, yer.tz) + "</span>" + bag("rising", x.b) + "</li>"; }).join("") + "</ul>" + son(yer));
      }
      var t = H.yerelUTC(p[0], p[1], p[2], T[0], T[1], yer.tz), a = H.yukselen(t, yer.lat, yer.lon), i = Math.floor(a / 30), once = H.sinir(t, yer.lat, yer.lon, -1), sonra = H.sinir(t, yer.lat, yer.lon, 1); ben = { t: t, ad: BN[i] };
      var h = bas("Your rising sign", i, "Ascendant at " + H.derece(a) + " " + BN[i]) + metin("rising", i) + '<div class="ay-kart" hidden></div>';
      if (once && sonra) {
        var io = Math.floor(H.yukselen(once - 3e4, yer.lat, yer.lon) / 30), is = Math.floor(H.yukselen(sonra + 3e4, yer.lat, yer.lon) / 30), b0 = t - once, s0 = sonra - t, y = Math.min(b0, s0), k = b0 < s0 ? io : is;
        h += '<div class="sc-kutu2"><b>How sure are you about the time?</b><div class="sc-yol"><span style="left:' + (100 * b0 / (sonra - once)).toFixed(1) + '%"></span></div><div class="sc-uclar"><span>' + saat(once, yer.tz) + "<small>" + BN[io] + " ended</small></span><span>" + saat(sonra, yer.tz) + "<small>" + BN[is] + " began</small></span></div><p>" +
          (y < 18e5 ? "You're close to the line. If you were born " + sure(y) + (b0 < s0 ? " earlier" : " later") + ", your rising sign would be " + bag("rising", k) + ". Times on birth records are often rounded, so read both." : "You have room. Your time could be off by " + sure(y) + " and you'd still have " + BN[i] + " rising.") + "</p></div>";
      }
      var g = Math.floor(H.boylam("Sun", t) / 30), m = Math.floor(H.boylam("Moon", t) / 30), r = YON[i], rb = Math.floor(H.boylam(r, t) / 30);
      h += '<div class="sc-ucler">' + kart("Sun sign", "☉", BN[g], "who you are", "/en/" + sl(g)) + kart("Moon sign", "☽", BN[m], "how you feel", "/en/moon-sign#moon-" + sl(m)) + kart("Chart ruler", "✦", r, "in " + BN[rb], "/en/what-is-a-birth-chart") + "</div>";
      goster(h + son(yer, 1)); kartKoy([["rising", i, ["Sun in " + BN[g] + ", Moon in " + BN[m]], a]]);
    }

    /* ---------- Ay ve öbür noktalar ---------- */
    function noktaYaz(n, p, T, yer) {
      var tz = yer ? yer.tz : bizimTz(), n1 = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)), t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, tz), t1 = H.yerelUTC(n1.getUTCFullYear(), n1.getUTCMonth() + 1, n1.getUTCDate(), 0, 0, tz) - 1000;
      var t = T ? H.yerelUTC(p[0], p[1], p[2], T[0], T[1], tz) : (t0 + t1) / 2, i = B(n, t), l = L(n, t), retro = n !== "moon" && fark(L(n, t + GUN / 2), L(n, t - GUN / 2)) < 0, iki = !T && B(n, t0) !== B(n, t1), h;
      var ev = null; if (T && yer) { var c = H.evUclari(t, yer.lat, yer.lon); if (c) ev = H.evBul(l, c); }
      if (iki) {
        var g = gecis(n, t0, t1), b0 = B(n, t0), b1 = B(n, t1);
        h = '<div class="sc-et">Your ' + AD[n] + ' sign</div><div class="sc-ad">' + BN[b0] + " or " + BN[b1] + "</div>" + kutu(AD[n] + " changed signs that day", "Before " + (n === "moon" || n === "venus" || n === "mars" ? saat(g, tz) : "about " + saat(Math.round(g / 36e5) * 36e5, tz)) + " it was in " + bag(n, b0) + ", after that in " + bag(n, b1) + ". Add your birth time and place for one answer. If you can't find the time, read both and see which one sounds like you.");
      } else h = bas("Your " + AD[n] + " sign", i, IS[n] + VS + " " + (T ? H.derece(l) + " " : "") + BN[i] + (retro ? " · retrograde" : "") + (ev ? " · " + sira(ev) + " house" : T || n === "moon" ? "" : " · your date was enough")) + metin(n, i) + '<div class="ay-kart" hidden></div>';
      if (ev && document.getElementById(n + "-house-" + ev)) h += kutu(AD[n] + " in your " + sira(ev) + " house", H.esc(document.getElementById(n + "-house-" + ev).textContent));
      return { h: h + (iki ? "" : ozel(n, t, i, l, tz)), t: t, i: i, iki: iki };
    }
    function ozel(n, t, i, l, tz) {
      var s = Date.now(), a, z, bz = bizimTz();
      if (n === "moon") { a = B(n, s) === i ? s : sinirAra(n, s, i, 36e5 * 3, 300); z = a && sinirAra(n, a + 1000, i, 36e5 * 3, 40); return a && z ? kutu("When is the Moon in your sign next?", (a === s ? "Right now, until " : "From " + gun(a, bz, 1) + ", " + saat(a, bz) + " to ") + gun(z, bz, 1) + ", " + saat(z, bz) + " in your time zone. It comes back every 27 days or so. In astrology those are your more sensitive days, so go easy on yourself.") : ""; }
      if (n === "mars" || n === "venus") { a = B(n, s) === i ? s : sinirAra(n, s, i, GUN / 2, 1500); z = a && sinirAra(n, a + 1000, i, GUN / 2, 600); return a && z ? kutu("When is " + AD[n] + " in your sign next?", (a === s ? "It's there now, until " : "From " + gun(a, bz) + " to ") + gun(z, bz) + ". " + (n === "mars" ? "Good weeks to start what you've been putting off." : "People tend to find you easier to like in those weeks, so say yes to invitations.")) : ""; }
      if (n === "chiron") {
        var R = [], o = null; for (var x = t + 44 * YIL; x < t + 56 * YIL && x < Date.UTC(2035, 11, 1); x += 4 * GUN) { var f = fark(L(n, x), l); if (o !== null && Math.abs(f) < 5 && o * f <= 0) R.push(x); o = f; }
        if (!R.length) return kutu("Your Chiron return", "Chiron comes back to the place it had when you were born at about 50. For you that's around " + (yil(t) + 50) + ".");
        a = yil(R[0]); z = yil(R[R.length - 1]); var gec = R[R.length - 1] < s; return kutu("Your Chiron return", "Chiron " + (gec ? "came back" : "comes back") + " to its place in your chart " + (a === z ? "in " + a : "between " + a + " and " + z) + ", around age " + Math.floor((R[0] - t) / YIL) + "." + (gec ? " Think of what came up again in those years. You had more experience to meet it with than the first time." : " An old subject opens again, and this time you have more experience to meet it with."));
      }
      if (n === "juno") return '<div class="sc-kutu2"><b>Is it them?</b><p>Add their birth date. We\'ll compare their Sun, Moon and Venus with your Juno.</p><label class="sc-t2l">Their birth date<input type="date" class="sc-t2" data-dg min="1900-01-01" max="2030-12-31"></label><div class="sc-r2" aria-live="polite"></div></div>';
      return "";
    }
    function esBak(T) {
      var p = T.split("-").map(Number); if (!p[0] || p[0] < 1900) return; var t = H.yerelUTC(p[0], p[1], p[2], 12, 0, bizimTz()), n = 0;
      var h = ["Sun", "Moon", "Venus"].map(function (g) { var s = Math.floor(H.boylam(g, t) / 30), u = Math.abs(s - ben.i); u = u > 6 ? 12 - u : u; var y = u === 0 ? [2, "the very thing you look for."] : u === 4 ? [2, "same element, you understand each other without trying."] : u === 2 ? [1, "an easy fit."] : u === 6 ? [1, "opposites that complete each other."] : [0, "this one takes some work."]; n += y[0]; return "<li><b>" + g + " in " + BN[s] + ":</b> " + y[1] + "</li>"; }).join("");
      $(".sc-r2").innerHTML = "<ul>" + h + "</ul><p><b>" + (n >= 4 ? "They look a lot like the person you'd promise yourself to." : n >= 2 ? "Part of what you need is already there." : "You'll have to tell them what you need.") + "</b> " + (n >= 2 ? "The rest you learn by living together." : "That doesn't mean it can't work. It means they won't guess it.") + " The Moon is taken at noon, so it can be one sign off.</p>";
    }

    F.addEventListener("submit", function (e) {
      e.preventDefault(); var no = ++sira_, D = $(".sc-tarih").value, T = $(".sc-saat").value, Y = $(".sc-yer").value.trim(), p = D.split("-").map(Number);
      if (!D || p[0] < 1900 || p[0] > 2030) return msg("Please enter your birth date: day, month and year.");
      if (N === "rising" && !Y) return msg("Please add your birthplace. The rising sign depends on it.");
      T = T ? [+T.slice(0, 2), +T.slice(3, 5)] : null; msg("Calculating…");
      Promise.all([H.astro(), Y ? yerBul(Y) : null]).then(function (v) {
        if (no !== sira_) return; var yer = v[1];
        if (Y && yer && yer.hata) return msg("The place search didn't answer. Check your connection and try again" + (N === "rising" ? "." : ", or leave the birthplace empty."));
        if (Y && !yer) return msg("We couldn't find that place. Pick one from the list, or write the city and the country.");
        msg("");
        if (N === "rising") return yukselenYaz(p, T, yer);
        var l = N.split(" ").map(function (n) { return noktaYaz(n, p, T, yer); }); ben = { t: l[0].t, i: l[0].i, ad: l.some(function (x) { return x.iki; }) ? null : l.map(function (x) { return BN[x.i]; }) };
        goster(l.map(function (x) { return x.h; }).join('<hr class="sc-hr">') + son(yer, T));
        kartKoy(l.map(function (x, k) { var n = N.split(" ")[k]; return x.iki ? null : [n, x.i, n === "moon" ? ["Sun in " + BN[Math.floor(H.boylam("Sun", ben.t) / 30)]] : []]; }).filter(Boolean));
      }).catch(function () { if (no === sira_) msg("The calculator couldn't load. Check your connection and try again."); });
    });
    S.addEventListener("click", function (e) {
      var d = e.target.closest("[data-paylas]"); if (!d) return; var u = location.origin + location.pathname, x = ben && ben.ad ? (N === "rising" ? "My rising sign is " + ben.ad : N.split(" ").map(function (n, i) { return "My " + AD[n] + " is in " + ben.ad[i]; }).join(". ")) + ". What's yours?" : "Find your sign:";
      if (navigator.share) navigator.share({ title: document.title, text: x, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { d.textContent = "Copied"; });
    });
    F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-sign]"), kur);
})();
