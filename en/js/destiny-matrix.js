/* destiny-matrix.js — Astro Yuvam (English): Destiny Matrix calculator. 22 arcana, Ladini method; nothing leaves the device. Texts are read from the page. */
(function () {
  "use strict";
  var K = document.querySelector("[data-km]"); if (!K) return;
  var AD = ["The Magician", "The High Priestess", "The Empress", "The Emperor", "The Hierophant", "The Lovers", "The Chariot", "Justice", "The Hermit", "Wheel of Fortune", "Strength", "The Hanged Man", "Death", "Temperance", "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World", "The Fool"];
  var RATE = { 3: 4.9, 4: 6.6, 5: 10.7, 6: 11.1, 7: 10.9, 8: 11.1, 9: 10.8, 10: 11.1, 11: 10.6, 12: 6.2, 13: 3.8, 14: 0.4, 16: 0.2, 18: 0.3, 20: 0.5, 22: 0.7 };
  function $(s) { return K.querySelector(s); }
  function rak(n) { return String(n).split("").reduce(function (s, d) { return s + +d; }, 0); }
  function r22(n) { while (n > 22) n = rak(n); return n || 22; }
  function matris(g, a, y) {
    var A = r22(g), B = r22(a), C = r22(rak(y)), D = r22(A + B + C), E = r22(A + B + C + D), AB = r22(A + B), BC = r22(B + C), CD = r22(C + D), DA = r22(D + A);
    function kol(k) { var o = r22(k + E); return [r22(k + o), o]; } // outer, inner
    var kl = { A: kol(A), B: kol(B), C: kol(C), D: kol(D) }, M = kl.D[1], L = kl.C[1], X = r22(M + L);
    return { A: A, B: B, C: C, D: D, E: E, AB: AB, BC: BC, CD: CD, DA: DA, kol: kl, tail: [M, kl.D[0], D], love: [M, r22(M + X), X], money: [L, r22(L + X), X], yas: [A, AB, B, BC, C, CD, D, DA] };
  }
  function yil(g, a, y) { return r22(r22(g) + r22(a) + r22(rak(y))); }
  function ciz(m, yas) {
    var c = 350, R = 232, q = Math.SQRT1_2, Y = { A: [-1, 0], AB: [-q, -q], B: [0, -1], BC: [q, -q], C: [1, 0], CD: [q, q], D: [0, 1], DA: [-q, q] }, P = function (k, f) { f = f == null ? 1 : f; return [c + Y[k][0] * R * f, c + Y[k][1] * R * f]; };
    var f1 = function (x) { return x.toFixed(1); }, cok = function (l, s, o) { return '<polygon points="' + l.map(function (k) { var p = P(k); return f1(p[0]) + "," + f1(p[1]); }).join(" ") + '" fill="none" stroke="' + s + '" stroke-opacity="' + o + '" stroke-width="1.6"/>'; };
    var dug = function (p, r, n, dolgu, yazi, kenar, fs) { return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + r + '" style="fill:' + dolgu + '!important" stroke="' + kenar + '" stroke-width="1.8"/><text x="' + f1(p[0]) + '" y="' + f1(p[1] + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="600" style="fill:' + yazi + '!important">' + n + "</text>"; };
    var s = '<svg class="km-svg" viewBox="34 14 632 678" role="img" aria-label="Destiny Matrix chart: personality ' + m.A + ", talent " + m.B + ", from your family " + m.C + ", life lesson " + m.D + ", center " + m.E + '"><defs><radialGradient id="kmg"><stop offset="0" stop-color="#2a2552" stop-opacity=".9"/><stop offset="1" stop-color="#0b1020" stop-opacity="0"/></radialGradient></defs><circle cx="350" cy="350" r="330" fill="url(#kmg)"/>';
    s += cok(["A", "AB", "B", "BC", "C", "CD", "D", "DA"], "#8f86b8", 0.55) + cok(["A", "B", "C", "D"], "#e7cf95", 0.75) + cok(["AB", "BC", "CD", "DA"], "#a99be0", 0.6);
    [["A", "C"], ["B", "D"], ["AB", "CD"], ["BC", "DA"]].forEach(function (x) { var a = P(x[0]), b = P(x[1]); s += '<path d="M' + f1(a[0]) + "," + f1(a[1]) + "L" + f1(b[0]) + "," + f1(b[1]) + '" stroke="#8f86b8" stroke-opacity=".4" stroke-width="1.2"/>'; });
    s += '<path d="M350,466L466,350" stroke="#ff9fb6" stroke-opacity=".7" stroke-width="1.6"/>';
    ["A", "B", "C", "D"].forEach(function (k) { [0.72, 0.5].forEach(function (f, i) { s += dug(P(k, f), 19, m.kol[k][i], "#151c38", "#e6e0f5", "#5d5a86", 19.5); }); });
    [[379, 437, m.love[1]], [408, 408, m.love[2]], [437, 379, m.money[1]]].forEach(function (x) { s += dug([x[0], x[1]], 16, x[2], "#2b1a35", "#ffe3ea", "#ff9fb6", 17); });
    ["AB", "BC", "CD", "DA"].forEach(function (k) { s += dug(P(k), 25, m[k], "#3a3370", "#f3ecff", "#a99be0", 23); });
    ["A", "B", "C", "D"].forEach(function (k) { s += dug(P(k), 33, m[k], "#1c2650", "#ffe9ae", "#e7cf95", 31); });
    s += '<circle cx="350" cy="350" r="50" fill="#e7cf95" fill-opacity=".16"/>' + dug([350, 350], 38, m.E, "#e7cf95", "#2a1e08", "#fff3cf", 37);
    var D = Math.min(7, Math.floor(yas / 10)), sira = ["A", "AB", "B", "BC", "C", "CD", "D", "DA"];
    if (yas >= 0 && yas < 80) { var p = P(sira[D]); s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (D % 2 ? 33 : 41) + '" fill="none" stroke="#ff9fb6" stroke-width="2.4" stroke-dasharray="5 5"/>'; }
    sira.forEach(function (k, i) { var x = Y[k][0], y = Y[k][1]; s += '<text x="' + f1(c + x * (R + (y ? 62 : 54))) + '" y="' + f1(c + y * (R + 62) + (y ? 5 : 58)) + '" text-anchor="middle" font-size="16" fill="#b9aecb">' + "age " + i * 10 + "</text>"; });
    s += '<g font-size="19" font-weight="600" fill="#e7cf95" text-anchor="middle"><text x="350" y="36">Talent</text><text x="350" y="684">Life lesson</text><text x="94" y="288">Personality</text><text x="600" y="294">Family</text></g>';
    return s + "</svg>";
  }
  function yazi(n, i) { var e = document.querySelectorAll("#arcana-" + n + " p")[i || 0]; return e ? e.textContent.trim() : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bag(n) { return '<a href="#arcana-' + n + '">' + n + " " + AD[n - 1] + "</a>"; }
  function kutu(b, p) { return '<div class="yy-kutu"><b>' + b + "</b><p>" + p + "</p></div>"; }
  function hat(b, l, ad) { return '<div class="yy-kutu"><b>' + b + ": " + l.join("-") + '</b><ul class="km-uc">' + l.map(function (n, i) { return "<li><small>" + ad[i] + "</small>" + bag(n) + "</li>"; }).join("") + "</ul></div>"; }
  function yasBul(p) { var b = new Date(), y = b.getFullYear() - p[0]; if (b.getMonth() + 1 < p[1] || (b.getMonth() + 1 === p[1] && b.getDate() < p[2])) y--; return y; }
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  function kartGoster(m) {
    kartEN().then(function (E) { var C = window.AYKART, n = m.E, q = C.SR[n] ? n : n % 9 || 9, k = AD[n - 1].replace(/^The /, "").split(" "), D = [m.A, m.AB, m.B, m.BC, m.C, m.CD, m.D, m.DA];
      E.kart($(".ay-kart"), { gorsel: C.hane(n), renk: C.SR[q], kuc: "The center of my destiny matrix", buyuk: k[0], buyuk2: k.slice(1).join(" "), soz: E.ARK[n - 1], sayi: [["personality", m.A], ["talent", m.B], ["family", m.C], ["lesson", m.D]], soru: "what’s yours?", der: D.map(function (_, i) { return i * 45; }), boy: D.map(function (x, i) { return i % 2 ? 11 + x * .3 : 18 + x * .6; }) }, "The center of my destiny matrix: " + n + " " + AD[n - 1], "my-destiny-matrix.jpg", "en_matris_kart"); }).catch(function () {});
  }
  var son = "";
  function goster(p, q) {
    var m = matris(p[2], p[1], p[0]), yas = yasBul(p), by = new Date().getFullYear(), bu = yil(p[2], p[1], by), ge = yil(p[2], p[1], by + 1), or = RATE[m.E], kod = m.tail.join("-"), o;
    var say = {}; [m.A, m.B, m.C, m.D, m.E, m.AB, m.BC, m.CD, m.DA].forEach(function (x) { say[x] = (say[x] || 0) + 1; });
    var tek = Object.keys(say).filter(function (k) { return say[k] > 1; }).sort(function (a, b) { return say[b] - say[a]; });
    o = '<div class="yk-et" style="text-align:center">Your center</div><div class="yk-ad" style="text-align:center">' + m.E + " · " + AD[m.E - 1] + "</div>" + ciz(m, yas) +
      '<p class="yk-kisa"><b>Center, where you feel like yourself.</b> ' + esc(yazi(m.E)) + "</p>" + (or ? '<p class="yk-saat">' + or + "% of people born between 1950 and 2010 have " + m.E + " in the center" + (or < 1 ? ". That’s very rare." : ".") + "</p>" : "") + '<div class="ay-kart" hidden></div>';
    [["Personality", m.A, "How people see you at first."], ["Talent", m.B, "What grows the more you use it."], ["From your family", m.C, "A subject you carry from your parents and their generation."]].forEach(function (x) { o += kutu(x[0] + ": " + x[1] + " " + AD[x[1] - 1], "<small>" + x[2] + "</small> " + esc(yazi(x[1]))); });
    o += kutu("Life lesson: " + m.D + " " + AD[m.D - 1], "<small>What life keeps asking you.</small> " + esc(yazi(m.D, 1)));
    var t = document.getElementById("tail-" + kod), tp = t && t.querySelector("p"), to = t && t.querySelector("small");
    o += kutu("Karmic tail: " + kod, (tp ? tp.innerHTML : m.tail.map(bag).join(", ")) + (to ? ' <small>' + to.textContent + " of people have this tail.</small>" : ""));
    o += hat("Love line", m.love, ["How you start liking someone", "What goes on in your heart", "Where love takes you"]) + hat("Money line", m.money, ["How money finds you", "The work that suits you", "What keeps it flowing"]);
    if (tek.length) o += kutu("Your repeating number", tek.slice(0, 2).map(function (k) { return bag(+k) + " appears at " + say[k] + " main points"; }).join(", ") + ". You’ll hear this one louder than the others.");
    if (yas >= 0 && yas < 80) { var d = Math.floor(yas / 10); o += kutu("Your current decade (" + d * 10 + " to " + (d * 10 + 10) + "): " + m.yas[d] + " " + AD[m.yas[d] - 1], esc(yazi(m.yas[d])) + (d < 7 ? " Next comes " + bag(m.yas[d + 1]) + "." : "")); }
    o += kutu("Your " + by + " number: " + bu + " " + AD[bu - 1] + ". Your " + (by + 1) + " number: " + ge + " " + AD[ge - 1], "For " + (by + 1) + ": " + esc(yazi(ge)));
    if (q) { var n = matris(q[2], q[1], q[0]), oe = r22(m.E + n.E), od = r22(m.D + n.D);
      o += kutu("The two of you, at home: " + oe + " " + AD[oe - 1], esc(yazi(oe))) + kutu("The two of you, your shared lesson: " + od + " " + AD[od - 1], esc(yazi(od, 1)) + (m.tail.join() === n.tail.join() ? " You also have the same karmic tail, so you’ll recognize each other’s bad days." : "")); }
    o += '<div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Send as text</button><a class="yk-btn3" href="/en/birth-chart-calculator">See my birth chart</a></div>' +
      '<div class="yy-kutu es-zam"><b>Your birth date has a sky, too</b><p>The matrix reads the calendar. The Birth Chart Report reads the planets: more than 30 pages on love, work, money and your next twelve months with dates.</p><p class="yk-dug"><a class="yk-btn2" href="/en/birth-chart-report">See what’s inside</a></p><p class="yk-saat">$9.99, paid once.</p></div>';
    $(".yk-sonuc").innerHTML = o; kartGoster(m);
    son = "my destiny matrix ✨\ncenter: " + m.E + " " + AD[m.E - 1] + "\nkarmic tail: " + kod + (to ? " (" + to.textContent + " of people)" : "") + "\n\nwhat’s yours? 👉 https://astroyuvam.com/en/destiny-matrix";
  }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  var e0 = null; try { e0 = JSON.parse(sessionStorage.getItem("ay_dogum_en") || "null"); if (e0 && e0.tarih) $(".yk-tarih").value = e0.tarih; } catch (x) { e0 = null; }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, T2 = $(".yk-tarih2").value, R = /^\d{4}-\d\d-\d\d$/; if (!R.test(T)) return msg("Please enter your full birth date.");
    goster(T.split("-").map(Number), R.test(T2) ? T2.split("-").map(Number) : null);
    try { var k = e0 || {}; sessionStorage.setItem("ay_dogum_en", JSON.stringify({ ad: k.ad || "", cins: k.cins || "", tarih: T, saat: k.tarih === T ? k.saat || "" : "", yer: k.tarih === T ? k.yer || "" : "" })); } catch (x) {}
    var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "en_matris_hesap");
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return; if (window.gtag) window.gtag("event", "en_matris_paylas");
    if (navigator.share) navigator.share({ text: son }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(son).then(function () { b.textContent = "Copied"; });
  });
  window.__kmTest = matris;
})();
