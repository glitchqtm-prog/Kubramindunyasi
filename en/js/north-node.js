/* north-node.js — Astro Yuvam (English): North Node and South Node calculator.
   Sign changes (minutes since 1970, UTC): Swiss Ephemeris true node; degree: Meeus (0.3° at most). Texts are read from the page. */
(function () {
  "use strict";
  var K = document.querySelector("[data-kd]"), H = window.AyHesap; if (!K || !H) return;
  var GEC = [[-36819360,8],[-36262142,7],[-35475455,6],[-34693162,5],[-33812373,4],[-33008777,3],[-32221197,2],[-31439924,1],[-30540502,0],[-29754447,11],[-28969226,10],[-28184004,9],[-27286917,8],[-26498352,7],[-25717617,6],[-24909172,5],[-24902608,6],[-24897246,5],[-24032127,4],[-23237712,3],[-22464236,2],[-21569109,1],[-20768130,0],[-19992638,11],[-19208635,10],[-18312924,9],[-17512926,8],[-16741523,7],[-15939471,6],[-15046085,5],[-14259945,4],[-13486083,3],[-12664986,2],[-12622441,3],[-12619406,2],[-11790071,1],[-11008805,0],[-10221305,11],[-9342105,10],[-8536075,9],[-7757397,8],[-6964757,7],[-6071802,6],[-5283743,5],[-4501652,4],[-3694756,3],[-2814538,2],[-2032257,1],[-1245981,0],[-369660,11],[439675,10],[1220141,9],[2008875,8],[2903066,7],[3691785,6],[4474719,5],[5265678,4],[5267492,5],[5275872,4],[6169528,3],[6943837,2],[7729534,1],[8552602,0],[8595053,1],[8599471,0],[9423681,11],[10197339,10],[10982569,9],[11878363,8],[12668120,7],[13453184,6],[14235883,5],[15147737,4],[15920734,3],[16715701,2],[17504697,1],[18400787,0],[19182788,11],[19961305,10],[19963019,11],[19965963,10],[20847947,9],[21652560,8],[22438266,7],[23212251,6],[24121503,5],[24905908,4],[25692129,3],[26477629,2],[27375530,1],[28160400,0],[28943942,11],[29751886,10],[30628323,9],[31414308,8],[32196930,7]];
  var API = "https://astro-rapor.onrender.com/api/", VS = "\uFE0E", R = Math.PI / 180, GUN = 864e5, BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"], GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function yazi(n, i) { var e = document.querySelectorAll("#north-" + BN[n].toLowerCase() + " p>span")[i]; return e ? e.textContent.trim() : ""; }
  function sira(n) { return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"); }
  /* ---------- birthplace ---------- */
  function sade2(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, " ").trim(); }
  var KIS = { usa: "united states", us: "united states", america: "united states", uk: "united kingdom", england: "united kingdom", scotland: "united kingdom", wales: "united kingdom", uae: "united arab emirates", holland: "netherlands" }, onb = {};
  function yerBul(txt) {
    var p = String(txt || "").split(/[,;\/]+/).map(function (x) { return x.trim(); }).filter(Boolean), k = p.map(sade2); if (!p.length) return Promise.resolve(null);
    var key = k.join("|"); if (onb[key]) return onb[key];
    function servis() {
      return fetch(API + "yer?name=" + encodeURIComponent(p[0]) + "&count=50&language=en&format=json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var ek = k.slice(1), en = null, puan = 0;
        (j.results || []).forEach(function (r) {
          if (r.latitude == null || !r.timezone || (r.feature_code && !/^PPL/.test(r.feature_code))) return;
          var c = [r.country, r.admin1, r.admin2, r.country_code].map(sade2), e = ek.filter(function (x) { return c.indexOf(x) >= 0 || (KIS[x] && c.indexOf(KIS[x]) >= 0); }).length;
          if (ek.length && !e) return;
          var q = 1 + e * 3 + (sade2(r.name) === k[0] ? 1 : 0) + 0.06 * Math.log((r.population || 0) + 1);
          if (q > puan) { puan = q; en = r; }
        });
        return en && { ad: [en.name, en.admin1 !== en.name ? en.admin1 : "", en.country].filter(Boolean).join(", "), lat: en.latitude, lon: en.longitude, tz: en.timezone };
      }, function () { return { hata: 1 }; });
    }
    var tr = k.some(function (x) { return x === "turkey" || x === "turkiye"; });
    onb[key] = (tr ? H.yerBul(txt).then(function (y) { return y && y.tz ? y : servis(); }) : servis()).then(function (y) { if (!y || y.hata) delete onb[key]; return y; });
    return onb[key];
  }
  function bizimTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } }
  function boylam(t) { // [mean, true]
    var c = (t / GUN + 2440587.5 - 2451545) / 36525, o = 125.0445479 - 1934.1362891 * c + 0.0020754 * c * c, D = 297.8501921 + 445267.1114034 * c, S = 357.5291092 + 35999.0502909 * c, A = 134.9633964 + 477198.8675055 * c, F = 93.272095 + 483202.0175233 * c;
    function s(x) { return Math.sin(x * R); }
    return [H.norm(o), H.norm(o - 1.4979 * s(2 * (D - F)) - 0.15 * s(S) - 0.1226 * s(2 * D) + 0.1176 * s(2 * F) - 0.0801 * s(2 * (A - F)))];
  }
  function burc(t) { var m = t / 6e4, i = GEC.length - 1; while (i > 0 && GEC[i][0] > m) i--; return i; }
  function donusler(t) { var P = 360 / (1934.1362891 / 36525), l = []; for (var k = 1; k <= 4; k++) { var x = new Date(t + k * P * GUN); l.push([x.getTime(), AY[x.getUTCMonth()] + " " + x.getUTCFullYear(), Math.floor(k * P / 365.2425)]); } return l; }
  function kutu(b, p) { return '<div class="yy-kutu"><b>' + b + "</b><p>" + p + "</p></div>"; }
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=8")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=1"); }).then(function () { return window.AYKARTEN; })); }
  var son = "";
  function goster(p, s, yer, q) {
    var tz = yer ? yer.tz : bizimTz(), t = H.yerelUTC(p[0], p[1], p[2], s ? +s.slice(0, 2) : 12, s ? +s.slice(3) : 0, tz), d = burc(t), n = GEC[d][1], g = (n + 6) % 12, b = boylam(t), not = "", o;
    var bas = t - GEC[d][0] * 6e4, sonra = d + 1 < GEC.length ? GEC[d + 1][0] * 6e4 - t : 9e12, ort = Math.floor(b[0] / 30), der = b[1];
    if (Math.floor(der / 30) !== n) der = sonra < bas ? n * 30 + 0.2 : n * 30 + 29.8;
    var dr = Math.floor(der % 30) + "°";
    if (!s && (bas < GUN / 2 || sonra < GUN / 2)) not = "The node changed signs on that very day. Add your birth time and birthplace for a definite answer.";
    else if (ort !== n) not = "You were born close to a sign change. With the true node your North Node is in " + BN[n] + ". Calculators that use the mean node will say " + BN[ort] + ". Read both. The one that feels harder is probably yours.";
    function kart(i, ad, alt) { return '<a href="#north-' + BN[n].toLowerCase() + '"><i>' + ad + '</i><span aria-hidden="true">' + GL[i] + VS + "</span><b>" + BN[i] + "</b><small>" + alt + "<br>" + dr + "</small></a>"; }
    o = '<div class="kd-eks">' + kart(n, "North Node", "where you grow") + '<div class="kd-ok" aria-hidden="true"></div>' + kart(g, "South Node", "what you know") + "</div>" +
      '<p class="yk-kisa"><b>What you know:</b> ' + H.esc(yazi(n, 0)) + '</p><p class="yk-kisa"><b>Where you grow:</b> ' + H.esc(yazi(n, 1)) + "</p>" + kutu("One small step", H.esc(yazi(n, 2))) + (not ? kutu("You’re on the edge", not) : "");
    var c = s && yer ? H.evUclari(t, yer.lat, yer.lon) : null;
    if (c) { var e = H.evBul(der, c), ev = document.querySelector('[data-ev="' + e + '"]'); o += kutu("Your North Node is in the " + sira(e) + " house, your South Node in the " + sira((e + 5) % 12 + 1), ev ? H.esc(ev.textContent) : ""); }
    else o += '<p class="yk-saat">Add your birth time and birthplace to see which house your North Node is in.</p>';
    var simdi = Date.now(), dl = donusler(t), sr = dl.filter(function (x) { return x[0] > simdi; })[0];
    o += '<div class="yy-kutu"><b>Your nodal returns</b><ul class="kd-don">' + dl.map(function (x) { return "<li" + (x === sr ? ' class="sira"' : x[0] < simdi ? ' class="gecti"' : "") + "><span>" + x[1] + "</span><small>age " + x[2] + (x === sr ? " · next" : "") + "</small></li>"; }).join("") + "</ul><p>" + (dl[0][0] < simdi ? "Think back to the last one. What did you leave behind that year, and what did you start? The next one opens a similar door." : "The first one comes around the time of your first big decisions.") + "</p></div>";
    if (q) {
      var t2 = H.yerelUTC(q[0], q[1], q[2], 12, 0, tz), n2 = GEC[burc(t2)][1], f = Math.abs(((boylam(t2)[1] - b[1] + 540) % 360) - 180), m2 = BN[n2] + " North Node, " + BN[(n2 + 6) % 12] + " South Node. ";
      o += kutu("The two of you", m2 + (f <= 12 ? "Your nodes are almost in the same place. You’re learning the same lesson, so you understand each other’s bad days. Neither of you has the answer yet, and that’s fine." :
        f >= 168 ? "Your nodes are opposite. What you find hard, they do in their sleep, and the other way around. You have a lot to teach each other, and it often feels as if you’ve met before." :
        n2 === n ? "You share the same North Node sign, so you’re heading the same way at your own speed." : (n2 + 6) % 12 === n ? "Your signs are opposite. What one of you is learning, the other already knows." :
        f >= 78 && f <= 102 ? "Your nodes pull in different directions. You may push each other to grow in ways neither of you planned, and it won’t always feel comfortable." :
        "You’re growing in different directions, and that’s fine. Read their sign below and you’ll see what they’re working on."));
    }
    o += '<div class="ay-kart" hidden></div><div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Send as text</button><a class="yk-btn3" href="/en/birth-chart-calculator">See my full chart</a></div>' +
      '<div class="yy-kutu es-zam"><b>Your North Node in the rest of your chart</b><p>The Birth Chart Report has a whole chapter on where your life is pointing, read together with your Saturn, your houses and your next twelve months. More than 30 pages.</p><p class="yk-dug"><a class="yk-btn2" href="/en/birth-chart-report">See what’s inside</a></p><p class="yk-saat">$9.99, paid once.</p></div>';
    $(".yk-sonuc").innerHTML = o;
    kartEN().then(function (E) { E.sign($(".ay-kart"), "node", { i: n, g: g, a: g, der: ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].map(function (k) { return H.boylam(k, t); }), as: c ? c[1] : null, not: ["what I already know: " + BN[g]] }); }).catch(function () {});
    son = "my nodes ✨\nnorth node: " + BN[n] + "\nsouth node: " + BN[g] + "\n\nwhat’s yours? 👉 https://astroyuvam.com/en/north-node-calculator";
  }
  var F = $("form"), e0 = null;
  try { e0 = JSON.parse(sessionStorage.getItem("ay_dogum_en") || "null"); if (e0) { if (e0.tarih) $(".yk-tarih").value = e0.tarih; if (e0.saat) $(".yk-saati").value = e0.saat; if (e0.yer) $(".yk-yer").value = e0.yer; } } catch (x) { e0 = null; }
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, T2 = $(".yk-tarih2").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), D = /^\d{4}-\d\d-\d\d$/;
    if (!D.test(T)) return msg("Please enter your full birth date.");
    s = /^\d\d:\d\d$/.test(s) ? s : "";
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Reading the sky…";
    Promise.all([Y ? yerBul(Y) : 0, H.astro()]).then(function (v) {
      var yer = v[0];
      if (Y && !yer) return msg("We couldn’t find that place. Check the spelling, or leave it empty. You’ll still see your nodes.");
      if (yer && yer.hata) return msg("We couldn’t reach the city list. Leave the birthplace empty and try again.");
      if (yer && yer.belirsiz) return msg("There’s more than one place with that name. Please pick yours from the list.");
      goster(T.split("-").map(Number), s, yer || null, D.test(T2) ? T2.split("-").map(Number) : null);
      try { sessionStorage.setItem("ay_dogum_en", JSON.stringify({ ad: (e0 && e0.ad) || "", cins: (e0 && e0.cins) || "", tarih: T, saat: s, yer: Y })); } catch (x) {}
      var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "en_dugum_hesap");
    }).catch(function () { msg("Something went wrong. Please check your connection and try again."); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return; if (window.gtag) window.gtag("event", "en_dugum_paylas");
    if (navigator.share) navigator.share({ text: son }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(son).then(function () { b.textContent = "Copied"; });
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
})();
