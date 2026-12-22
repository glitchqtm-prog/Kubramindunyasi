/* /glitchqtm-prog/Kubramindunyasi/onizleme-en/arkana-albumu.js — Kozmik Panel: "Arkana Albümü" (yalnızca üyeler).
 * Üye Günün Kartın sayfasında her gün kart çektiğinde (/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/tarot-card-of-the-day.html) kart "arkana_albumu" tablosuna yazılır.
 * Burada 22 Majör Arkana'dan hangilerinin toplandığı, kaç kez çekildiği ve en son ne zaman geldiği görünür.
 * /glitchqtm-prog/Kubramindunyasi/onizleme-en/en/my-cosmic-panel.html, panel açılınca window.AYAlbum.baslat(ctx) çağırır. */
(function () {
  "use strict";
  var K = [["0","The Fool","arkana-22-aptal"],["I","The Magician","arkana-1-buyucu"],["II","The High Priestess","arkana-2-bas-rahibe"],["III","The Empress","arkana-3-imparatorice"],
    ["IV","The Emperor","arkana-4-imparator"],["V","The Hierophant","arkana-5-aziz"],["VI","The Lovers","arkana-6-asiklar"],["VII","The Chariot","arkana-7-savas-arabasi"],
    ["VIII","Strength","arkana-11-guc"],["IX","The Hermit","arkana-9-ermis"],["X","Wheel of Fortune","arkana-10-kader-carki"],["XI","Justice","arkana-8-adalet"],
    ["XII","The Hanged Man","arkana-12-asilan-adam"],["XIII","Death","arkana-13-olum"],["XIV","Temperance","arkana-14-denge"],["XV","The Devil","arkana-15-seytan"],
    ["XVI","The Tower","arkana-16-kule"],["XVII","The Star","arkana-17-yildiz"],["XVIII","The Moon","arkana-18-ay"],["XIX","The Sun","arkana-19-gunes"],
    ["XX","Judgement","arkana-20-mahkeme"],["XXI","The World","arkana-21-dunya"]];
  var AYL = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var C = null;
  function $(id) { return document.getElementById(id); }
  function stil() {
    if ($("aa-stil")) return;
    var s = document.createElement("style"); s.id = "aa-stil";
    s.textContent =
      ".aa-ust{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}" +
      ".aa-sayac{font-family:Georgia,serif;font-size:30px;color:var(--gold-soft);line-height:1}.aa-sayac small{font-size:15px;color:var(--muted)}" +
      ".aa-bar{flex:1;min-width:160px;height:8px;border-radius:6px;background:#1a2131;overflow:hidden}.aa-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--mor),var(--gold))}" +
      ".aa-g{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:8px}" +
      "@media(max-width:900px){.aa-g{grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.aa-k{font-size:9.5px}.aa-k b{font-size:13px}}" +
      ".aa-k{position:relative;aspect-ratio:2/3.1;border-radius:10px;border:1px dashed rgba(143,155,184,.35);background:rgba(4,6,13,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4px;color:var(--muted);font-size:10.5px;line-height:1.2;text-decoration:none}" +
      ".aa-k b{font-family:Georgia,serif;font-size:15px;font-weight:600;margin-bottom:3px}" +
      ".aa-k.var{border:1px solid rgba(217,185,106,.7);background:linear-gradient(170deg,#273554,#0e1420 70%);color:var(--cream);box-shadow:0 0 14px rgba(217,185,106,.18)}" +
      ".aa-k.var b{color:var(--gold-soft)}" +
      ".aa-k .x{position:absolute;top:3px;right:5px;font-size:10px;color:var(--gold-soft)}" +
      ".aa-k.son{outline:2px solid var(--gold);outline-offset:2px}";
    document.head.appendChild(s);
  }
  function ciz(L) {
    var k = $("aaBolum"); if (!k) return;
    var say = {}, son = {}, enSon = null;
    L.forEach(function (x) { say[x.kart] = (say[x.kart] || 0) + 1; son[x.kart] = x.gun; if (!enSon || x.gun > enSon.gun) enSon = x; });
    var n = Object.keys(say).length, tam = n >= 22;
    var izgara = K.map(function (c, i) {
      var v = say[i]; if (!v) return '<div class="aa-k" title="Not drawn yet"><b>' + c[0] + '</b>?</div>';
      var g = son[i].split("-");
      return '<a class="aa-k var' + (enSon && enSon.kart === i ? " son" : "") + '" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/' + c[2] + '.html" title="' + c[1] + ' · ' + v + '× · last ' + (+g[2]) + " " + AYL[+g[1] - 1] + '">' + (v > 1 ? '<span class="x">×' + v + '</span>' : "") + '<b>' + c[0] + '</b>' + c[1] + '</a>';
    }).join("");
    var ust = '<div class="aa-ust"><div class="aa-sayac">' + n + '<small> / 22</small></div><div class="aa-bar"><i style="width:' + Math.round(n / 22 * 100) + '%"></i></div>' +
      '<a class="btn ghost" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/tarot-card-of-the-day.html">Draw today’s card →</a></div>' +
      '<p class="not" style="margin:0 0 12px">' + (tam ? "Congratulations, you’ve collected all 22 Major Arcana cards ✦ Tap any card to read its meaning." : !L.length ? "Every card you draw on the Card of the Day page is added here. How many days will it take you to collect all 22?" : "The card that comes up most often may be the energy speaking loudest in your life right now. Tap a card to read its meaning.") + '</p>';
    k.innerHTML = '<div class="bolum-b"><h2>My Arcana Album</h2><span>The cards you draw on Card of the Day collect here</span></div>' + ust + '<div class="aa-g">' + izgara + '</div>';
    k.classList.remove("gizli");
    if (location.hash === "#aaBolum") setTimeout(function () { k.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300);
  }
  window.AYAlbum = { baslat: function (ctx) {
    C = ctx; if (!C || !C.sb || !C.kullanici) return; stil();
    C.sb.from("arkana_albumu").select("gun,kart").order("gun", { ascending: true }).limit(2000).then(function (r) {
      if (r.error) { if (window.console) console.warn("arkana-albumu", r.error.message); return; } ciz(r.data || []);
    });
  }, _ic: { ciz: ciz } };
})();
