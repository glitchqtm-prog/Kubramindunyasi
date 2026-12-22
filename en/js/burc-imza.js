/* Astro Yuvam — Burç İmza Görseli (paylaşımlı, kendi kendine yeten bileşen)
   Kullanım:  <div id="burc-imza" data-sign="0"></div><script src="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/js/burc-imza.js" defer></script>
   data-sign: 0=Koç ... 11=Balık.  CSS'ini kendi içinde enjekte eder; sayfa temasından bağımsız çalışır. */
(function () {
  "use strict";

  var BURCLAR = [
    { ad: "Aries",     glif: "♈︎", el: "fire",  nitelik: "Cardinal",     yon: "Mars",             kutup: "+", tarih: "March 21 – April 19",   slug: "koc" },
    { ad: "Taurus",    glif: "♉︎", el: "earth", nitelik: "Fixed",    yon: "Venus",            kutup: "−", tarih: "April 20 – May 20",  slug: "boga" },
    { ad: "Gemini", glif: "♊︎", el: "air",   nitelik: "Mutable", yon: "Mercury",           kutup: "+", tarih: "May 21 – June 20",slug: "ikizler" },
    { ad: "Cancer",  glif: "♋︎", el: "water", nitelik: "Cardinal",     yon: "Moon",               kutup: "−", tarih: "June 21 – July 22",slug: "yengec" },
    { ad: "Leo",   glif: "♌︎", el: "fire",  nitelik: "Fixed",    yon: "Sun",            kutup: "+", tarih: "July 23 – August 22",slug: "aslan" },
    { ad: "Virgo",   glif: "♍︎", el: "earth", nitelik: "Mutable", yon: "Mercury",           kutup: "−", tarih: "August 23 – September 22",slug: "basak" },
    { ad: "Libra",  glif: "♎︎", el: "air",   nitelik: "Cardinal",     yon: "Venus",            kutup: "+", tarih: "September 23 – October 22",   slug: "terazi" },
    { ad: "Scorpio",   glif: "♏︎", el: "water", nitelik: "Fixed",    yon: "Mars / Pluto",    kutup: "−", tarih: "October 23 – November 21",   slug: "akrep" },
    { ad: "Sagittarius",     glif: "♐︎", el: "fire",  nitelik: "Mutable", yon: "Jupiter",          kutup: "+", tarih: "November 22 – December 21", slug: "yay" },
    { ad: "Capricorn",   glif: "♑︎", el: "earth", nitelik: "Cardinal",     yon: "Saturn",           kutup: "−", tarih: "December 22 – January 19",  slug: "oglak" },
    { ad: "Aquarius",    glif: "♒︎", el: "air",   nitelik: "Fixed",    yon: "Saturn / Uranus",  kutup: "+", tarih: "January 20 – February 18",   slug: "kova" },
    { ad: "Pisces",   glif: "♓︎", el: "water", nitelik: "Mutable", yon: "Jupiter / Neptune", kutup: "−", tarih: "February 19 – March 20",   slug: "balik" }
  ];

  var EL = {
    fire:  { ad: "Fire",   renk: "#e0894e", not: "Spark, drive, willpower" },
    earth: { ad: "Earth", renk: "#8fb98a", not: "Groundedness, patience, productivity" },
    air:   { ad: "Air",   renk: "#b9aefc", not: "Ideas, communication, connection" },
    water: { ad: "Su",     renk: "#6fb3d9", not: "Emotion, intuition, depth" }
  };
  var KUTUP = { "+": "Positive / masculine (active, outward-facing)", "−": "Negative / feminine (receptive, inward-facing)" };

  var CSS = ''
    + '#burc-imza{--bi-gold:#d9b96a;--bi-gold-soft:#e7cf95;--bi-panel:#0b1020;--bi-panel2:#0e1630;'
    + '--bi-line:#1f2942;--bi-cream:#f0e6d2;--bi-muted:#a39db6;margin:26px 0;}'
    + '#burc-imza *{box-sizing:border-box;}'
    + '#burc-imza .bi-kart{background:linear-gradient(160deg,#0b1020,#090b11);border:1px solid var(--bi-line);'
    + 'border-radius:18px;padding:20px 20px 22px;box-shadow:0 10px 34px rgba(0,0,0,.34);}'
    + '#burc-imza .bi-ust{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:4px;}'
    + '#burc-imza .bi-kicker{font:600 12px/1.4 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--bi-gold);}'
    + '#burc-imza .bi-ipucu{font:500 12px/1.4 system-ui,sans-serif;color:var(--bi-muted);margin-left:auto;}'
    + '#burc-imza .bi-grid{display:flex;gap:22px;flex-wrap:wrap;align-items:center;margin-top:10px;}'
    + '#burc-imza .bi-wheel{flex:0 0 300px;max-width:300px;width:100%;margin:0 auto;}'
    + '#burc-imza svg{width:100%;height:auto;display:block;overflow:visible;}'
    + '#burc-imza .bi-glif{cursor:pointer;transition:opacity .25s;}'
    + '#burc-imza .bi-glif:hover{opacity:.75;}'
    + '#burc-imza .bi-glif text{font-family:"Segoe UI Symbol","Noto Sans Symbols2",system-ui,sans-serif;}'
    + '#burc-imza .bi-trig{stroke-linejoin:round;fill:none;}'
    + '#burc-imza .bi-kunye{flex:1 1 260px;min-width:230px;}'
    + '#burc-imza .bi-ad{font:700 26px/1.1 Georgia,serif;color:var(--bi-cream);margin:0 0 2px;}'
    + '#burc-imza .bi-alt{font:500 13px/1.5 system-ui,sans-serif;color:var(--bi-muted);margin:0 0 14px;}'
    + '#burc-imza .bi-sat{display:flex;gap:10px;align-items:baseline;padding:7px 0;border-top:1px solid rgba(255,255,255,.05);}'
    + '#burc-imza .bi-et{flex:0 0 92px;font:600 12.5px/1.4 system-ui,sans-serif;color:var(--bi-muted);text-transform:uppercase;letter-spacing:.04em;}'
    + '#burc-imza .bi-vl{font:600 14.5px/1.45 system-ui,sans-serif;color:var(--bi-cream);}'
    + '#burc-imza .bi-nokta{display:inline-block;width:10px;height:10px;border-radius:50%;vertical-align:middle;margin-right:7px;}'
    + '#burc-imza .bi-kardes{margin-top:15px;}'
    + '#burc-imza .bi-kardes .bi-lbl{font:600 12px/1.4 system-ui,sans-serif;color:var(--bi-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:7px;}'
    + '#burc-imza .bi-cip{display:inline-flex;align-items:center;gap:6px;text-decoration:none;background:#0e1630;'
    + 'border:1px solid var(--bi-line);border-radius:999px;padding:6px 13px;margin:0 7px 7px 0;'
    + 'font:600 13.5px/1 system-ui,sans-serif;color:var(--bi-cream);transition:border-color .2s,transform .2s;}'
    + '#burc-imza .bi-cip:hover{border-color:var(--bi-gold);transform:translateY(-1px);}'
    + '#burc-imza .bi-cip b{font-size:16px;}'
    + '#burc-imza .bi-git{display:inline-block;margin-top:16px;text-decoration:none;background:linear-gradient(135deg,#d9b96a,#e7cf95);'
    + 'color:#0e1630;font:700 14px/1 system-ui,sans-serif;padding:11px 18px;border-radius:11px;transition:transform .2s,box-shadow .2s;}'
    + '#burc-imza .bi-git:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(217,185,106,.32);}'
    + '@media(max-width:560px){#burc-imza .bi-grid{gap:16px;}#burc-imza .bi-ipucu{margin-left:0;flex-basis:100%;}}'
    + '@media(prefers-reduced-motion:reduce){#burc-imza .bi-trig{transition:none!important;}#burc-imza .bi-glif{transition:none;}}';

  function konum(idx, r) {
    var a = (-90 + idx * 30) * Math.PI / 180;
    return { x: 150 + r * Math.cos(a), y: 150 + r * Math.sin(a) };
  }
  function trigonlar(el) {
    var t = [];
    for (var i = 0; i < 12; i++) if (BURCLAR[i].el === el) t.push(i);
    return t; // 3 üye, 120° arayla
  }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  function render(host, aktif) {
    var b = BURCLAR[aktif], e = EL[b.el], NS = "http://www.w3.org/2000/svg";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    // ---- SVG çark ----
    var svg = '<svg viewBox="0 0 300 300" role="img" aria-label="' + esc(b.ad) + ' and the ' + esc(e.ad) + ' element triangle">';
    // dış/iç halka
    svg += '<circle cx="150" cy="150" r="128" fill="none" stroke="#1a202f" stroke-width="1"/>';
    svg += '<circle cx="150" cy="150" r="86" fill="none" stroke="#141926" stroke-width="1"/>';
    // element üçgeni (aktif burcun elementi)
    var tri = trigonlar(b.el), pts = tri.map(function (i) { return konum(i, 110); });
    var d = "M" + pts[0].x.toFixed(1) + "," + pts[0].y.toFixed(1) +
            "L" + pts[1].x.toFixed(1) + "," + pts[1].y.toFixed(1) +
            "L" + pts[2].x.toFixed(1) + "," + pts[2].y.toFixed(1) + "Z";
    svg += '<path class="bi-trig" id="bi-trig" d="' + d + '" stroke="' + e.renk + '" stroke-width="2" opacity=".85"/>';
    // odak halkası (aktif glif altında)
    var pa = konum(aktif, 110);
    svg += '<circle id="bi-odak" cx="' + pa.x.toFixed(1) + '" cy="' + pa.y.toFixed(1) + '" r="20" fill="' + e.renk + '" opacity=".16"/>';
    svg += '<circle id="bi-halka" cx="' + pa.x.toFixed(1) + '" cy="' + pa.y.toFixed(1) + '" r="20" fill="none" stroke="' + e.renk + '" stroke-width="1.6"/>';
    // 12 glif
    for (var i = 0; i < 12; i++) {
      var p = konum(i, 110), c = BURCLAR[i], ec = EL[c.el].renk;
      var on = (i === aktif);
      svg += '<g class="bi-glif" data-i="' + i + '" role="button" tabindex="0" aria-label="' + esc(c.ad) + '">';
      svg += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="17" fill="transparent"/>';
      svg += '<text x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" ' +
             'font-size="' + (on ? 26 : 20) + '" fill="' + (on ? ec : "#807b94") + '" ' +
             (on ? 'font-weight="700"' : '') + '>' + c.glif + '</text>';
      svg += '</g>';
    }
    // merkez: aktif glif + ad
    svg += '<text id="bi-merkez-g" x="150" y="142" text-anchor="middle" dominant-baseline="central" font-size="46" fill="' + e.renk + '">' + b.glif + '</text>';
    svg += '<text id="bi-merkez-a" x="150" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="#f0e6d2" font-family="Georgia,serif">' + esc(b.ad) + '</text>';
    svg += '</svg>';

    // ---- künye ----
    var kardesler = tri.filter(function (i) { return i !== aktif; });
    var kardesHTML = kardesler.map(function (i) {
      var c = BURCLAR[i];
      return '<a class="bi-cip" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/' + c.slug + '-burcu.html"><b style="color:' + EL[c.el].renk + '">' + c.glif + '</b> ' + esc(c.ad) + '</a>';
    }).join("");

    var kunye = ''
      + '<h3 class="bi-ad" id="bi-ad">' + esc(b.ad) + ' Burcu</h3>'
      + '<p class="bi-alt" id="bi-alt">' + esc(b.tarih) + '</p>'
      + '<div class="bi-sat"><span class="bi-et">Element</span><span class="bi-vl" id="bi-el"><span class="bi-nokta" style="background:' + e.renk + '"></span>' + e.ad + '</span></div>'
      + '<div class="bi-sat"><span class="bi-et">Modality</span><span class="bi-vl" id="bi-nit">' + esc(b.nitelik) + '</span></div>'
      + '<div class="bi-sat"><span class="bi-et">Ruler</span><span class="bi-vl" id="bi-yon">' + esc(b.yon) + '</span></div>'
      + '<div class="bi-sat"><span class="bi-et">Polarity</span><span class="bi-vl" id="bi-kut">' + esc(b.kutup === "+" ? "Positive · masculine" : "Negative · feminine") + '</span></div>'
      + '<div class="bi-kardes"><div class="bi-lbl">Element siblings (' + e.ad + ' triangle)</div><div id="bi-kardes-liste">' + kardesHTML + '</div></div>'
      + '<a class="bi-git" id="bi-git" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/' + b.slug + '-burcu.html">' + esc(b.ad) + ' sign page →</a>';

    host.innerHTML =
      '<div class="bi-kart">'
      + '<div class="bi-ust"><span class="bi-kicker">✦ Sign Signature</span>'
      + '<span class="bi-ipucu">Tap a symbol on the wheel → see that sign’s profile and its element triangle</span></div>'
      + '<div class="bi-grid"><div class="bi-wheel">' + svg + '</div><div class="bi-kunye">' + kunye + '</div></div>'
      + '</div>';
    bagla(host);
  }

  // Animasyon + etkileşim (sayfa görseli hazır getirdiyse yalnızca bu çalışır — yeniden kurulmaz)
  function bagla(host) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    // trigon çizim animasyonu
    var trig = host.querySelector("#bi-trig");
    if (trig && reduce) { trig.style.strokeDasharray = ""; trig.style.strokeDashoffset = ""; }
    if (trig && !reduce) {
      try {
        var len = trig.getTotalLength();
        trig.style.strokeDasharray = len;
        trig.style.strokeDashoffset = len;
        trig.style.transition = "stroke-dashoffset .9s ease";
        requestAnimationFrame(function () { requestAnimationFrame(function () { trig.style.strokeDashoffset = 0; }); });
      } catch (err) {}
    }

    // etkileşim
    var glifler = host.querySelectorAll(".bi-glif");
    for (var g = 0; g < glifler.length; g++) {
      (function (node) {
        function sec() { render(host, parseInt(node.getAttribute("data-i"), 10)); }
        node.addEventListener("click", sec);
        node.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); sec(); }
        });
      })(glifler[g]);
    }
  }

  function init() {
    var host = document.getElementById("burc-imza");
    if (!host || host.dataset.hazir) return;
    host.dataset.hazir = "1";
    var st = document.getElementById("burc-imza-css");
    if (!st) { st = document.createElement("style"); st.id = "burc-imza-css"; st.textContent = CSS; document.head.appendChild(st); }
    var idx = parseInt(host.getAttribute("data-sign") || "0", 10);
    if (isNaN(idx) || idx < 0 || idx > 11) idx = 0;
    if (host.querySelector(".bi-kart")) bagla(host); else render(host, idx);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
