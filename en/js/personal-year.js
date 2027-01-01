/* en/js/personal-year.js: 2027 personal year number. Texts are read from the page (#year-<n>, [data-ay-n], [data-fark]). Nothing is stored. */
(function () {
  "use strict";
  var D = document, K = D.querySelector("[data-kisiselyil]"); if (!K || window.__ky) return; window.__ky = 1;
  var Y = 2027, AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], SG = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function kok(n) { return (n - 1) % 9 + 1; }
  function yil(g, a, y) { return kok(kok(g) + kok(a) + kok(y)); }
  function kisa(n) { var x = ad(n).replace(/^The /, "").replace(/ year$/, ""); return x.charAt(0).toUpperCase() + x.slice(1); }
  /* 11/2: only when the total is exactly 11 */
  function yaz(n, g, a) { return kok(g) + kok(a) + kok(Y) === 11 ? "11/2" : String(n); }
  function $(s, r) { return (r || K).querySelector(s); }
  function yz(s) { var e = D.querySelector(s); return e ? e.textContent.trim() : ""; }
  function ad(n) { return yz("#year-" + n + " .ky-ad"); }
  function renk(n) { return D.getElementById("year-" + n).dataset.renk; }
  function esle(g, a) { function f() { var m = SG[a.value - 1] || 31, i; for (i = 29; i < 32; i++) g.options[i].disabled = i > m; if (+g.value > m) g.value = m; } a.addEventListener("change", f); f(); }
  var son = null, G = $(".ky-g"), A = $(".ky-a"); esle(G, A);
  function serit(n) {
    var b = Y - n + 1, h = "", i;
    for (i = 1; i <= 9; i++) h += '<li class="' + (i === n ? "simdi" : i < n ? "gecti" : "") + '" style="--r:' + renk(i) + '"><b>' + (b + i - 1) + "</b><i>" + i + "</i><span>" + ad(i).replace(/^The /, "").replace(/ year$/, "") + "</span></li>";
    return '<ol class="ky-serit">' + h + "</ol>";
  }
  function goster(g, a) {
    var n = yil(g, a, Y), s = $(".yk-sonuc"), m = "", i, p, bas = Y - n + 1;
    for (i = 1; i <= 12; i++) { p = kok(n + i); m += '<li class="' + (p === 1 || p === 8 ? "one" : "") + '"><b>' + AY[i - 1] + "</b><i>" + p + "</i><span>" + yz('[data-ay-n="' + p + '"]') + "</span></li>"; }
    son = { n: n, g: g, a: a };
    s.style.setProperty("--r", renk(n));
    s.innerHTML = '<div class="yk-bas"><span class="yk-gl ky-buyuk" aria-hidden="true">' + n + '</span><div><div class="yk-et">' + AY[a - 1] + " " + g + ' · your 2027 personal year</div><div class="yk-ad">Year ' + yaz(n, g, a) + ": " + kisa(n) + '</div><div class="yk-dr">Color of the year: ' + D.getElementById("year-" + n).dataset.ad + "</div></div></div>" +
      '<p class="yk-kisa">' + yz("#year-" + n + " p") + (yaz(n, g, a) === "11/2" ? " Your month and day add up to 9, so your total passes through the master number 11. That’s why it’s written 11/2: the same year, felt a bit more strongly." : "") + ' <a href="#year-' + n + '">Love, work and what to watch out for</a></p>' +
      '<div class="ay-kart" hidden></div>' +
      '<div class="yy-kutu"><b>Your nine-year cycle: ' + bas + " – " + (bas + 8) + "</b>" + serit(n) + "</div>" +
      '<div class="yy-kutu"><b>2018 was a year ' + n + " for you too</b><p>" + yz("#year-" + n + " .ky-18") + "</p></div>" +
      '<details class="yy-kutu ky-ayd" open><summary>2027 month by month</summary><ol class="ky-ay">' + m + "</ol></details>" +
      '<div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Ask a friend</button></div>' +
      '<p class="yk-rap">Curious about someone? <a href="#together">Look at both of your years</a>. For the number that never changes, there’s the <a href="/en/life-path-number-calculator">life path calculator</a>.</p>';
    s.hidden = false; kartGoster(n);
    var g1 = D.querySelector(".ky-g1"), a1 = D.querySelector(".ky-a1"); if (g1) { a1.value = a; a1.dispatchEvent(new Event("change")); g1.value = g; }
    s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "en_personal_year_hesap");
  }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); var M = $(".yk-msg");
    if (!+G.value || !+A.value) { M.textContent = "Please pick your birth month and day."; M.hidden = false; return; }
    M.hidden = true; goster(+G.value, +A.value);
  });
  // share card: nine beads for the nine-year cycle, the big one is this year
  var BUY = [["fresh", "start year"], ["patience", "year"], ["fun", "year"], ["organized", "year"], ["change", "year"], ["home", "year"], ["slow-down", "year"], ["payoff", "year"], ["letting-go", "year"]];
  var SOZ = ["I’m finally starting the thing I’ve called “someday” for years", "I’m not rushing and I’m not carrying it alone", "I’ll laugh a lot, talk a lot and sleep very little", "first the junk drawer, then my whole life", "ask me again in December where I live", "this year my phone mostly rings from home", "if I don’t call, I’m fine, I’m just resting my brain", "it’s my turn to get paid for all those years", "what’s over is over, I’m not running after it"];
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  function kartGoster(n) {
    kartEN().then(function () {
      var C = window.AYKART, k = BUY[n - 1], der = [], boy = [], i; for (i = 1; i <= 9; i++) { der.push((60 + (i - n) * 40 + 360) % 360); boy.push(i === n ? 38 : 17); }
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: C.hane(n), renk: C.SR[n], kuc: "For me, 2027 is the", buyuk: k[0], buyuk2: k[1], soz: SOZ[n - 1], not: ["2018 was a year " + n + " for me too"], soru: "what’s yours?", der: der, boy: boy }, "/nadir-kart/"), "My 2027: " + ad(n), "my-2027-personal-year.jpg", "en_personal_year_kart");
    }).catch(function () {});
  }
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !son) return;
    var u = "https://astroyuvam.com/en/personal-year-number-calculator", t = "2027 is a personal year " + son.n + " for me: " + ad(son.n).replace(/^The /, "the ") + ". What’s yours?";
    if (!b.hasAttribute("data-paylas")) return;
    if (navigator.share) navigator.share({ title: "Personal Year Number Calculator 2027", text: t, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t + " " + u).then(function () { b.textContent = "Copied"; });
  });
  var C = D.querySelector("[data-ky-cift]");
  if (C) {
    esle($(".ky-g1", C), $(".ky-a1", C)); esle($(".ky-g2", C), $(".ky-a2", C));
    $("form", C).addEventListener("submit", function (e) {
      e.preventDefault(); var v = [".ky-g1", ".ky-a1", ".ky-g2", ".ky-a2"].map(function (s) { return +$(s, C).value; }), R = $(".ky-cs", C); R.hidden = false;
      if (v.indexOf(0) > -1) { R.innerHTML = "<p>Please pick the month and day for both of you.</p>"; return; }
      var p = yil(v[0], v[1], Y), q = yil(v[2], v[3], Y), f = Math.abs(p - q); f = Math.min(f, 9 - f);
      function kt(n, w) { return '<a href="#year-' + n + '" style="--r:' + renk(n) + '"><small>' + w + "</small><b>" + n + "</b><span>" + ad(n) + "</span></a>"; }
      R.innerHTML = '<div class="ky-iki">' + kt(p, "You") + kt(q, "Them") + "</div><p>" + yz('[data-fark="' + f + '"]') + "</p>";
      if (window.gtag) window.gtag("event", "en_personal_year_cift");
    });
  }
  window.__kyTest = [yil, kok];
})();
