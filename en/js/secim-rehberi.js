/* Astro Yuvam — seçim rehberi (ihtiyaç seçici + site karnesi) ve uygulama kurulum kutusu.
   Hiçbir bilgi sunucuya gönderilmez. */
(function () {
  "use strict";
  function olay(ad, p) { if (window.gtag) try { gtag("event", ad, p || {}); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ——— 1) Ne arıyorsun? ——— */
  var IHT = {
    harita: {
      t: "A tool that calculates your birth chart",
      d: "What matters most here is accurate math. A tool that draws a beautiful chart wheel but gets your rising sign wrong puts every reading that follows on the wrong footing.",
      o: [1, 2, 3, 4],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/birth-chart-calculator.html", "Calculate your birth chart for free"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/daylight-saving-time-and-birth-time.html", "Was daylight saving time in effect on the day you were born?"]]
    },
    yorum: {
      t: "A site, report or astrologer offering personal readings",
      d: "Just as important as the math: does the reading look at the chart as a whole, and is it clear who or what wrote it? You also have every right to see a sample before you pay.",
      o: [1, 5, 6, 7, 8],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/birth-chart-reading.html", "Birth Chart Report and its 3-page sample"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/pricing.html", "All report prices"]]
    },
    iliski: {
      t: "A compatibility tool that compares two charts",
      d: "Real relationship compatibility looks at the aspects two birth charts make to each other, not at two people’s Sun signs. Sign-matching quizzes are fun, but they aren’t synastry.",
      o: [1, 3, 5, 9],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/zodiac-compatibility-test.html", "Free compatibility test"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/synastry-compatibility-reading.html", "Synastry (relationship compatibility) report"]]
    },
    burc: {
      t: "A source that publishes regular horoscopes",
      d: "A good horoscope is based on the actual sky for that period and tells you what you can do; it doesn’t hand everyone the same stock phrases every week. Watch out for fear-based language in particular.",
      o: [6, 7],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/weekly-horoscope.html", "Weekly horoscopes"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/2027-horoscope.html", "2027 horoscopes"]]
    },
    ogren: {
      t: "A guide that explains concepts plainly, plus tools to try things out",
      d: "The fastest way to learn astrology is to see what you read in your own chart. A tool that lets you change the settings and compare the results makes this much easier.",
      o: [1, 4],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/what-is-astrology.html", "What is astrology?"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/astrology-houses.html", "Houses in astrology"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/blog.html", "Star Journal: all articles"]]
    },
    telefon: {
      t: "An app that opens easily on your phone",
      d: "An app-store app, or a web app added to your home screen? Either way, check the subscription terms and the permissions it asks for.",
      o: [7, 9],
      l: [["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/astrology-app.html", "Add Astro Yuvam to your phone"], ["/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/free-astrology-tools.html", "34 free tools"]]
    }
  };
  var OLCUT = ["", "Calculation source", "Turkey’s time-zone history", "Warning when birth time is unknown", "Visible settings", "Who writes the readings", "Fear and certainty language", "Price and subscription", "Sample before you buy", "Protection of your birth data"];

  var sec = document.querySelector("[data-secici]");
  if (sec) {
    var kutu = sec.querySelector(".sc-s");
    sec.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".sc-b");
      if (!b) return;
      var k = b.getAttribute("data-k"), v = IHT[k];
      if (!v) return;
      Array.prototype.forEach.call(sec.querySelectorAll(".sc-b"), function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var h = '<div class="sc-t">' + esc(v.t) + '</div><p class="sc-d">' + esc(v.d) + '</p>';
      h += '<div class="sc-o-b">Check these in particular:</div><div class="cipler">';
      v.o.forEach(function (n) { h += '<span class="cip"><i>' + n + '.</i> ' + esc(OLCUT[n]) + '</span>'; });
      h += '</div><div class="sc-l">';
      v.l.forEach(function (l) { h += '<a href="' + l[0] + '">' + esc(l[1]) + ' →</a>'; });
      h += '</div>';
      kutu.innerHTML = h;
      olay("secim_rehberi_ihtiyac", { secim: k });
    });
  }

  /* ——— 2) Karne ——— */
  var karne = document.querySelector("[data-karne]");
  if (karne) {
    var cev = [], liste = karne.querySelectorAll(".kr-l li"), sonuc = karne.querySelector(".kr-s");
    var SEC = [["2", "Yes"], ["1", "Not sure"], ["0", "No"]];
    Array.prototype.forEach.call(liste, function (li) {
      var i = +li.getAttribute("data-i"), g = document.createElement("div");
      g.className = "kr-g"; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", li.textContent);
      SEC.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "kr-b k" + s[0]; b.textContent = s[1]; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
        b.addEventListener("click", function () {
          cev[i] = +s[0];
          Array.prototype.forEach.call(g.children, function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b ? "true" : "false"); });
          hesapla();
        });
        g.appendChild(b);
      });
      li.appendChild(g);
    });
    var gonderildi = false;
    function hesapla() {
      var n = 0, p = 0, zayif = [], belirsiz = [];
      for (var i = 0; i < 9; i++) {
        if (cev[i] == null) continue;
        n++; p += cev[i];
        if (cev[i] === 0) zayif.push(i + 1); else if (cev[i] === 1) belirsiz.push(i + 1);
      }
      if (!n) { sonuc.innerHTML = ""; return; }
      var tam = n === 9, oran = p / (n * 2), sinif, baslik, not;
      if (oran >= 0.85) { sinif = "iyi"; baslik = "Looks trustworthy"; not = "This tool meets almost every criterion. Still, take a look at its privacy policy before you enter your birth details."; }
      else if (oran >= 0.6) { sinif = "orta"; baslik = "Could do the job, but use it with care"; not = "It leaves out information on some important points. Don’t base a big decision on its calculation without checking it against another tool."; }
      else { sinif = "zayif"; baslik = "Be cautious"; not = "It falls short on most of the criteria. Before you pay or hand over your birth details, look at other options too."; }
      var h = '<div class="kr-kart ' + sinif + '"><div class="kr-puan">' + p + '<small> / ' + (n * 2) + '</small></div><div><div class="kr-bas">' + baslik + (tam ? "" : " <small>(" + n + "/9 questions)</small>") + '</div><p>' + not + '</p></div></div>';
      if (zayif.length) h += '<p class="kr-n"><b>What’s missing:</b> ' + zayif.map(function (x) { return '<a href="#olcutler">' + x + '. ' + esc(OLCUT[x]) + '</a>'; }).join(", ") + '</p>';
      if (belirsiz.length) h += '<p class="kr-n"><b>What you should check:</b> ' + belirsiz.map(function (x) { return esc(OLCUT[x]); }).join(", ") + '. See the "How to check" part of each criterion above.</p>';
      if (tam) h += '<p class="kr-n">To test the accuracy of the calculation quickly, try the <a href="#test">3-minute test</a> below.</p>';
      sonuc.innerHTML = h;
      if (tam && !gonderildi) { gonderildi = true; olay("secim_rehberi_karne", { puan: p }); }
    }
  }

  /* ——— 3) Uygulama kurulum kutusu ——— */
  var kur = document.querySelector("[data-kurulum]");
  if (kur) {
    var durum = kur.querySelector(".ap-durum");
    var ua = navigator.userAgent || "";
    var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var android = /Android/i.test(ua);
    var kurulu = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    function ciz() {
      var h;
      if (kurulu) h = '<p class="ap-ok">✓ Astro Yuvam is open as an app right now. You can always get back to it from the icon on your home screen.</p>';
      else if (window.__ayKurulum) h = '<button type="button" class="ev-btn ap-yukle">Install Astro Yuvam</button><p class="y-kucuk">Free. No account needed; the icon is added to your home screen.</p>';
      else if (ios) h = '<p class="ap-adim">In Safari, tap the <b>Share</b> button at the bottom (the square with an arrow pointing up), then choose <b>"Add to Home Screen"</b> and tap <b>"Add"</b>.</p><p class="y-kucuk">If you’re in another browser, open this page in Safari.</p>';
      else if (android) h = '<p class="ap-adim">In Chrome, open the <b>three-dot</b> menu at the top right and choose <b>"Install app"</b> or <b>"Add to Home screen"</b>.</p>';
      else h = '<p class="ap-adim">You’re on a computer. In Chrome or Edge, you can add Astro Yuvam to your computer too, using the <b>install</b> icon on the right of the address bar. For your phone, follow the steps below.</p>';
      durum.innerHTML = h;
      var b = durum.querySelector(".ap-yukle");
      if (b) b.addEventListener("click", function () {
        var e = window.__ayKurulum; if (!e) return;
        olay("pwa_kurulum_tikla", { yer: "uygulama_sayfasi" });
        e.prompt();
        if (e.userChoice) e.userChoice.then(function (r) {
          olay("pwa_kurulum_sonuc", { sonuc: r && r.outcome });
          if (r && r.outcome === "accepted") { window.__ayKurulum = null; kurulu = true; ciz(); }
        });
      });
    }
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); window.__ayKurulum = e; ciz(); });
    ciz();
    document.addEventListener("ay-kurulum", ciz);
    window.addEventListener("appinstalled", function () { kurulu = true; ciz(); olay("pwa_kuruldu", { yer: "uygulama_sayfasi" }); });
  }
})();
