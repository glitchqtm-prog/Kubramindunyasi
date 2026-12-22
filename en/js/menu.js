/* /glitchqtm-prog/Kubramindunyasi/onizleme-en/menu.js — Astro Yuvam ortak üst menüsü.
   Tek kaynak: yeni bir ücretsiz araç eklemek için yalnızca aşağıdaki GRUPLAR
   dizisinde ilgili grubun items dizisine tek satır ekle; menü tüm sayfalarda
   otomatik güncellenir.
   Her sayfada iki şey bulunur: bir "astro-menu" kimlikli boş div, ve /glitchqtm-prog/Kubramindunyasi/onizleme-en/menu.js
   dosyasını defer ile yükleyen bir script etiketi.

   KEŞFET MENÜSÜ = AKORDİYON: menü açıldığında yalnızca kategori başlıkları
   görünür; bir başlığa tıklayınca o kategorinin araçları açılır, tekrar
   tıklayınca kapanır. Menü kapanınca kategoriler sıfırlanır.

   BURÇ YORUMLARI MENÜSÜ = BASİT AÇILIR: tıklayınca doğrudan iki seçenek
   görünür — Günlük ve Haftalık. Kategori/akordiyon yoktur. */
(function(){
  // ——— Uygulama olarak ekleme (PWA): Android'in kurulum sinyalini erkenden yakala; davet /glitchqtm-prog/Kubramindunyasi/onizleme-en/en/js/pwa.js'te ———
  window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); window.__ayKurulum = e; try{ document.dispatchEvent(new Event("ay-kurulum")); }catch(x){} });

  // ——— Google Analytics 4 — tüm ziyaretçilerde çalışır (bilgilendirme modu) ———
  function gaBaslat(){
    var GA_ID = "G-QQ0SREFL4L";
    if(window.__gaYuklendi) return;   // aynı sayfada iki kez yüklenmesin
    window.__gaYuklendi = true;
    // Sayfa GA'yı kendi <head>'inde zaten yüklüyorsa ikinci kez yükleme (aksi hâlde görüntüleme çift sayılır)
    if(typeof window.gtag === "function" || document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    // Olaylar hemen sıraya alınır (hiçbir ziyaret kaybolmaz); 170 KB'lık GA dosyası ise
    // sayfa tamamen çizildikten sonra ya da ilk dokunuşta iner — sayfa hızını etkilemez.
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID);
    sonraYukle(function(){
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
      document.head.appendChild(s);
    }, 5500, true);   // ilk dokunuş/kaydırmada hemen; hiç etkileşim yoksa yüklemeden ~5,5 sn sonra (hız ölçümünü etkilemesin)
  }

  // Sayfa yüklendikten (load) belirli süre sonra — ya da ilk kullanıcı etkileşiminde — bir kez çalıştırır.
  function sonraYukle(fn, gecikme, etkilesimle){
    var oldu = false, olaylar = ["pointerdown","keydown","touchstart","scroll"];
    function calis(){
      if(oldu) return; oldu = true;
      if(etkilesimle) olaylar.forEach(function(o){ window.removeEventListener(o, calis, true); });
      try{ fn(); }catch(e){}
    }
    if(etkilesimle) olaylar.forEach(function(o){ window.addEventListener(o, calis, {capture:true, passive:true}); });
    function zamanla(){ setTimeout(calis, gecikme); }
    if(document.readyState === "complete") zamanla(); else window.addEventListener("load", zamanla);
  }

  // ——— Çerez bilgilendirme bandı: bir kez gösterilir, "Tamam"a basınca hatırlanır ———
  var CEREZ_KEY = "ay_cerez_bilgi_v1";
  function cerezGorulduMu(){ try{ return localStorage.getItem(CEREZ_KEY) === "1"; }catch(e){ return false; } }
  function cerezKapat(){ try{ localStorage.setItem(CEREZ_KEY, "1"); }catch(e){} }

  function cerezBandiGoster(){
    var hazir = document.getElementById("ay-cerez");
    if(cerezGorulduMu()){ if(hazir && hazir.parentNode) hazir.parentNode.removeChild(hazir); return; }
    if(hazir){ // sayfa bandı ilk görüntüyle birlikte hazır getirdi (ana sayfa) — yalnızca düğmeyi bağla
      if(hazir.getAttribute("data-bagli")) return;
      hazir.setAttribute("data-bagli","1");
      var hb = hazir.querySelector(".ay-cerez-kabul");
      if(hb) hb.addEventListener("click", function(){
        cerezKapat();
        hazir.classList.remove("ac-in");
        setTimeout(function(){ if(hazir.parentNode) hazir.parentNode.removeChild(hazir); }, 320);
      });
      return;
    }
    var bar = document.createElement("div");
    bar.id = "ay-cerez";
    bar.setAttribute("role","note");
    bar.setAttribute("aria-label","Cookie notice");
    bar.innerHTML =
        '<div class="ay-cerez-in">'
      +   '<p class="ay-cerez-tx">We use cookies to improve your experience and to measure site visits. For details, see our <a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/privacy-policy.html">Privacy Policy</a>.</p>'
      +   '<div class="ay-cerez-bt">'
      +     '<button type="button" class="ay-cerez-kabul">Got it</button>'
      +   '</div>'
      + '</div>';
    document.body.appendChild(bar);
    requestAnimationFrame(function(){ bar.classList.add("ac-in"); });
    bar.querySelector(".ay-cerez-kabul").addEventListener("click", function(){
      cerezKapat();
      bar.classList.remove("ac-in");
      setTimeout(function(){ if(bar.parentNode) bar.parentNode.removeChild(bar); }, 320);
    });
  }

  // GA herkese açık yüklenir; bant yalnızca bilgi amaçlı gösterilir.
  function cerezBaslat(){
    gaBaslat();
    cerezBandiGoster();
  }

  // ——— Giriş durumu: Supabase oturumu localStorage'da var mı? (kütüphane yüklemeden, hafif) ———
  function oturumAcikMi(){
    try{
      for(var i=0;i<localStorage.length;i++){
        var k = localStorage.key(i);
        if(k && /^sb-.*-auth-token$/.test(k)){
          var v = localStorage.getItem(k);
          if(!v) continue;
          var o = JSON.parse(v);
          var token = o && (o.access_token || (o.currentSession && o.currentSession.access_token));
          var exp   = o && (o.expires_at   || (o.currentSession && o.currentSession.expires_at));
          if(token){ return exp ? (exp * 1000 > Date.now()) : true; }
        }
      }
    }catch(e){}
    return false;
  }

  // ——— YENİ ARAÇ EKLEMEK İÇİN TEK YER ———
  // Kategorili menü: her yeni araç ilgili grubun items dizisine tek satır.
  var GRUPLAR = [
    { baslik:"Sky & Moon", items:[
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/birth-chart-calculator.html", ad:"✦ Birth Chart", alt:"Calculate your chart for free" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/sky.html",        ad:"✦ The Sky Now",                alt:"Live sky & today’s whisper" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/sky-today.html",  ad:"✦ Today’s Sky",          alt:"Planet degrees, retrogrades, full moon calendar" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/moon-calendar.html",     ad:"✦ Moon Calendar",             alt:"Today’s moon phase and ritual" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/sky-time-machine.html", ad:"✦ Sky Time Machine", alt:"What did the sky look like that day?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/wedding-date-calculator.html", ad:"✦ Wedding Date Calculator", alt:"The best day to marry or get engaged" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/marriage-indicators-in-the-birth-chart.html", ad:"✦ My Marriage Indicators", alt:"7th house, Juno and Vertex calculator" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/black-moon-lilith-calculator.html", ad:"✦ Lilith Sign Calculator", alt:"Which sign and house is your Black Moon Lilith in?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/sect-day-and-night-charts.html", ad:"✦ Is My Chart Day or Night?", alt:"Sect: which planet challenges you most?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/hijri-birthday-calculator.html", ad:"✦ My Lunar Calendar Birthday", alt:"Your birth date on the Hijri calendar" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/daylight-saving-time-and-birth-time.html", ad:"✦ DST on My Birth Date", alt:"Your birth time in UTC"  }
    ]},
    { baslik:"Ask & Interpret", items:[
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/asterna.html",        ad:"✦ Asterna",        alt:"Your AI astrology guide — ask anything" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/dream-symbol.html",   ad:"✦ Dream Symbols",   alt:"What is the symbol in your dream telling you?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/tarot-card-of-the-day.html",   ad:"✦ Your Card of the Day",   alt:"Your arcana card for today" },
       { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/cosmic-pulse.html",   ad:"✦ Your Cosmic Pulse",      alt:"Your word, color and reflection for today" }
    ]},
    { baslik:"Quizzes & Numbers", items:[
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/what-is-my-zodiac-sign.html",  ad:"✦ Which Sign Are You?",    alt:"A fun 10-question quiz" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/zodiac-compatibility-test.html",     ad:"✦ Compatibility Test",        alt:"How compatible are you two?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/who-is-coming-into-my-life.html", ad:"✦ Who’s Entering Your Life?", alt:"Which of your houses do their planets fall in?" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/where-will-i-meet-my-future-spouse.html", ad:"✦ Where Will You Meet?", alt:"Where you’ll meet the person you marry" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/will-my-ex-come-back.html", ad:"✦ Will My Ex Come Back?", alt:"How they might return, and when" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/life-path-number-calculator.html",     ad:"✦ Your Life Path Number",  alt:"Instantly, from your birth date" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/name-vibration.html", ad:"✦ Your Name’s Vibration", alt:"The numerical vibration of a name" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/astro-twin.html",   ad:"✦ Your Astro Twin",      alt:"The mythological twin of your birthday" }
    ]},
    { baslik:"Guides", items:[
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/zodiac-signs.html",   ad:"✦ Zodiac Sign Profiles",   alt:"Personality and traits of all 12 signs" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/major-arcana-tarot-cards.html", ad:"✦ Arcana Profiles", alt:"The 22 Major Arcana and their meanings" }
    ]},
    { baslik:"About", items:[
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/about.html", ad:"✦ What Is Astro Yuvam?", alt:"How we calculate, how we write" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/pricing.html", ad:"✦ Report Prices", alt:"24 reports, prices and page counts" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/free-astrology-tools.html", ad:"✦ All Free Tools", alt:"34 tools, no sign-up needed" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/astrology-app.html", ad:"✦ The Astro Yuvam App", alt:"Add it to your phone, use it in ChatGPT" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/how-to-choose-an-astrology-website.html", ad:"✦ How to Choose an Astrology Site", alt:"9 criteria and a site scorecard" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/#nasil-calisir", ad:"✦ How It Works", alt:"Your personal report in 4 steps" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/#sss",           ad:"✦ FAQ", alt:"Answers to common questions" }
    ]}
  ];

  // ——— BURÇ YORUMLARI açılır menüsü (basit — doğrudan seçenekler; günlük yorumlar Ekim 2026'da kaldırıldı) ———
  var BURC = [
    { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/weekly-horoscope.html", ad:"✦ Weekly Horoscopes", alt:"This week’s overall outlook" },
    { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/2027-horoscope.html",     ad:"✦ 2027 Horoscopes",     alt:"A year-long guide for all 12 signs" }
  ];

  var LINKLER = [
    { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/blog.html", ad:"Star Journal" }
  ];

  var CSS = ''
  + '.am-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:820px;margin:0 auto;padding:18px 20px;font-family:"Segoe UI",system-ui,sans-serif}'
  + '.am-brand{font-family:Georgia,"Times New Roman",serif;font-size:18px;letter-spacing:2px;color:#d9b96a;font-weight:bold;white-space:nowrap;text-decoration:none}'
  + '.am-links{display:flex;gap:18px;font-size:14px;align-items:center;white-space:nowrap}'
  + '.am-links>a{color:#f0e6d2;opacity:.82;text-decoration:none;transition:color .2s,opacity .2s}'
  + '.am-links>a:hover{opacity:1;color:#e7cf95}'
  + '.am-dropdown{position:relative;display:inline-block}'
  + '.am-drop-btn{background:none;border:none;color:#f0e6d2;opacity:.82;font:inherit;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:0;transition:color .2s,opacity .2s}'
  + '.am-drop-btn:hover,.am-drop-btn[aria-expanded="true"]{opacity:1;color:#e7cf95}'
  + '.am-caret{font-size:11px;transition:transform .2s}'
  + '.am-drop-btn[aria-expanded="true"] .am-caret{transform:rotate(180deg)}'
  + '.am-drop-menu{position:absolute;top:calc(100% + 12px);right:0;min-width:262px;background:#0e1630;border:1px solid #1f2942;border-radius:12px;padding:8px;box-shadow:0 16px 40px rgba(0,0,0,.5);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .18s,transform .18s,visibility .18s;z-index:60;text-align:left}'
  + '.am-dropdown.open .am-drop-menu{opacity:1;visibility:visible;transform:translateY(0)}'
  // ——— AKORDİYON KATEGORİ ———
  + '.am-cat + .am-cat{border-top:1px solid #19213a;margin-top:2px}'
  + '.am-cat-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;background:none;border:none;cursor:pointer;font:inherit;color:#d9b96a;font-size:11.5px;letter-spacing:2px;text-transform:uppercase;opacity:.9;padding:12px 12px;text-align:left;border-radius:8px;transition:background .15s,color .15s,opacity .15s}'
  + '.am-cat-btn:hover{opacity:1;color:#e7cf95;background:rgba(217,185,106,.06)}'
  + '.am-cat-caret{font-size:10px;opacity:.75;transition:transform .22s}'
  + '.am-cat.open>.am-cat-btn{color:#e7cf95;opacity:1}'
  + '.am-cat.open>.am-cat-btn .am-cat-caret{transform:rotate(180deg)}'
  + '.am-cat-items{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s ease}'
  + '.am-cat.open>.am-cat-items{grid-template-rows:1fr}'
  + '.am-cat-inner{overflow:hidden;min-height:0}'
  // ——— ARAÇ LİNKLERİ ———
  + '.am-drop-menu a{display:block;padding:10px 12px;border-radius:8px;color:#f0e6d2;font-size:14.5px;text-decoration:none;transition:background .15s}'
  + '.am-drop-menu a:hover{background:rgba(217,185,106,.10);color:#e7cf95}'
  + '.am-drop-menu a[aria-current="page"]{color:#e7cf95;background:rgba(217,185,106,.08)}'
  + '.am-sub{display:block;font-size:12px;color:#a39db6;margin-top:2px}'
  + '.am-cta{color:#d9b96a !important;opacity:1 !important;font-weight:bold;border:1px solid #1f2942;padding:7px 16px;border-radius:20px;transition:background .2s,border-color .2s}'
  + '.am-cta:hover{background:rgba(217,185,106,.12);border-color:#d9b96a}'
  + '@media (max-width:600px){.am-nav{flex-wrap:wrap;justify-content:center}.am-links{flex-wrap:wrap;justify-content:center;position:relative}'
  // Mobilde menü sayfanın ÜSTÜNE yüzer (düzeni itmez) ve menü çubuğunun altında TAM ORTADA açılır.
  // .am-dropdown static → menü .am-links'e göre konumlanır (ekran ortası), kenara taşmaz.
  + '.am-dropdown{position:static}'
  + '.am-drop-menu{left:50%;right:auto;transform:translate(-50%,-6px);width:min(88vw,320px);min-width:0}'
  + '.am-dropdown.open .am-drop-menu{transform:translate(-50%,0)}}'
  + '.am-nav{padding:20px}.am-links{gap:24px;font-size:14.5px}.am-links>a,.am-drop-btn{color:#f0e6d2;opacity:.8;font-size:14.5px;min-height:40px;display:inline-flex;align-items:center}.am-links>a:hover,.am-drop-btn:hover,.am-drop-btn[aria-expanded="true"]{opacity:1;color:#e7cf95}.am-cta{border:1px solid rgba(217,185,106,.55);padding:0 22px;border-radius:999px;font-weight:650;letter-spacing:.02em;transition:background .25s,color .25s,border-color .25s}.am-cta:hover{background:#e7cf95;border-color:#e7cf95;color:#17120a !important}.am-drop-menu{background:rgba(7,10,20,.97);border:1px solid rgba(217,185,106,.24);border-radius:18px;padding:10px;min-width:290px;box-shadow:0 30px 80px rgba(0,0,0,.65);top:calc(100% + 10px)}.am-cat + .am-cat{border-top:1px solid rgba(240,230,210,.1)}.am-cat-btn{font-size:11.5px;letter-spacing:.22em;padding:14px 12px;border-radius:10px}.am-drop-menu a{border-radius:10px;padding:10px 12px;font-size:15px;color:#f0e6d2}.am-drop-menu a:hover{background:rgba(217,185,106,.09);color:#e7cf95}.am-sub{color:#aaa5ba;font-size:12.5px;margin-top:3px}@media (max-width:600px){.am-nav{position:relative;display:block;padding:12px 20px 0}.am-brand{display:block;line-height:42px}.am-links{position:static;flex-wrap:nowrap;justify-content:space-between;gap:8px;margin-top:8px;border-top:1px solid rgba(240,230,210,.1);padding:4px 0}.am-links>a,.am-drop-btn{font-size:13.5px;min-height:44px}.am-cta{position:absolute;top:12px;right:20px;min-height:42px;padding:0 20px}.am-drop-menu{top:calc(100% + 6px);width:min(92vw,340px)}}@media (max-width:370px){.am-links>a,.am-drop-btn{font-size:12.5px}}/*ay-menu-2*/'
  + '#ay-cerez{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0a0e1c;border-top:1px solid #1f2942;box-shadow:0 -12px 34px rgba(0,0,0,.45);transform:translateY(100%);transition:transform .32s ease;font-family:"Segoe UI",system-ui,sans-serif}'
  + '#ay-cerez.ac-in{transform:translateY(0)}'
  + '.ay-cerez-in{max-width:980px;margin:0 auto;padding:14px 22px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}'
  + '.ay-cerez-tx{margin:0;color:#f0e6d2;opacity:.9;font-size:13.5px;line-height:1.55;flex:1;min-width:230px}'
  + '.ay-cerez-tx a{color:#e7cf95;text-decoration:underline}'
  + '.ay-cerez-bt{display:flex;gap:10px;flex-shrink:0}'
  + '.ay-cerez-kabul{background:linear-gradient(180deg,#e7cf95,#d9b96a);border:none;color:#090d1a;font:inherit;font-weight:bold;font-size:13.5px;padding:9px 26px;border-radius:20px;cursor:pointer;transition:filter .2s}'
  + '.ay-cerez-kabul:hover{filter:brightness(1.06)}'
  + '@media (max-width:600px){.ay-cerez-in{padding:12px 16px}.ay-cerez-bt{width:100%}.ay-cerez-kabul{flex:1}}'
  + '#ay-cerez{background:rgba(6,9,18,.97);border-top:1px solid rgba(217,185,106,.24);box-shadow:0 -18px 50px rgba(0,0,0,.5)}#ay-cerez .ay-cerez-tx{color:#d5cfde}#ay-cerez .ay-cerez-kabul{border-radius:999px;min-height:44px}@media (max-width:700px){#ay-cerez .ay-cerez-in{padding:10px 14px;gap:12px;flex-wrap:nowrap;align-items:center}#ay-cerez .ay-cerez-tx{font-size:12px;line-height:1.45;min-width:0}#ay-cerez .ay-cerez-bt{width:auto}#ay-cerez .ay-cerez-kabul{flex:none;padding:0 18px}}/*ay-cerez-2*/'
  + '@media (prefers-reduced-motion:reduce){#ay-cerez{transition:none}}'
  + '@media (prefers-reduced-motion:reduce){.am-drop-menu,.am-caret,.am-cat-caret,.am-cat-items,.am-links>a,.am-cta{transition:none !important}}'
  + '.am-tema{flex:none;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid rgba(217,185,106,.35);background:none;color:#e7cf95;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background .2s,border-color .2s}.am-tema:hover{background:rgba(217,185,106,.1);border-color:#d9b96a}.am-tema:focus-visible{outline:2px solid #e7cf95;outline-offset:2px}.am-tema-a{display:none}html[data-tema="acik"] .am-tema-g{display:none}html[data-tema="acik"] .am-tema-a{display:inline}@media (max-width:600px){.am-tema{position:absolute;top:16px;right:120px;width:36px;height:36px}.am-cta{width:92px;padding:0 !important;justify-content:center}}@media (max-width:374px){.am-brand{font-size:16px;letter-spacing:1.5px}.am-tema{right:114px}.am-cta{width:88px}}/*ay-tema-1*/';

  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  // Düz bir link listesini (BURÇ gibi) menü <a> etiketlerine çevirir
  function linkItemsHTML(list, simdi){
    return list.map(function(t){
      var dosya = t.href.split("/").pop().toLowerCase();
      var current = (dosya === simdi) ? ' aria-current="page"' : '';
      var altHTML = t.alt ? '<span class="am-sub">'+esc(t.alt)+'</span>' : '';
      return '<a href="'+t.href+'" role="menuitem"'+current+'>'+esc(t.ad)+altHTML+'</a>';
    }).join("");
  }

  function init(){
    // Stil (sayfa menü stilini hazır getirdiyse tekrar eklenmez)
    if(!document.getElementById("am-kritik")){
      var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    } else if(!document.getElementById("ay-cerez-kritik")){
      // Hazır stil yalnızca menüyü içeriyorsa çerez bandı stilini ekle
      var st2 = document.createElement("style"); st2.textContent = CSS.slice(CSS.indexOf("#ay-cerez")); document.head.appendChild(st2);
    }

    // Çerez onayı bandı + onaya bağlı GA
    cerezBaslat();

    // Asterna sağ-alt yardımcı balonu — tüm sayfalara buradan tek satırla yüklenir.
    // Sayfa çizildikten hemen sonra yüklenir (ilk görüntüyü geciktirmesin).
    sonraYukle(function(){
      if(document.getElementById("asterna-widget-js")) return;
      var aw = document.createElement("script");
      aw.id = "asterna-widget-js"; aw.src = "/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/js/asterna-widget.js"; aw.async = true;
      document.body.appendChild(aw);
    }, 0, true);

    // Uygulama (PWA) desteği: sayfa tamamen yüklendikten 3 sn sonra — ilk görüntüyü ve hız puanını etkilemez.
    sonraYukle(function(){
      if(document.getElementById("ay-pwa-js")) return;
      var pw = document.createElement("script");
      pw.id = "ay-pwa-js"; pw.src = "/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/js/pwa.js"; pw.async = true;
      document.body.appendChild(pw);
    }, 3000, false);

    // Şu anki sayfa (aria-current için)
    var simdi = (location.pathname.split("/").pop() || "/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/").toLowerCase();

    // Keşfet: her kategori = tıklanınca açılıp kapanan bir blok
    var araclarHTML = GRUPLAR.map(function(g){
      var linkler = g.items.map(function(t){
        var dosya = t.href.split("/").pop().toLowerCase();
        var current = (dosya === simdi) ? ' aria-current="page"' : '';
        return '<a href="'+t.href+'" role="menuitem"'+current+'>'+esc(t.ad)+'<span class="am-sub">'+esc(t.alt)+'</span></a>';
      }).join("");
      return '<div class="am-cat">'
           +   '<button type="button" class="am-cat-btn" aria-expanded="false">'+esc(g.baslik)+'<span class="am-cat-caret">▾</span></button>'
           +   '<div class="am-cat-items"><div class="am-cat-inner">'+linkler+'</div></div>'
           + '</div>';
    }).join("");

    // Burç Yorumları: iki doğrudan seçenek
    var burcHTML = linkItemsHTML(BURC, simdi);

    var linklerHTML = LINKLER.map(function(l){ return '<a href="'+l.href+'">'+esc(l.ad)+'</a>'; }).join("");

    // Giriş yapılmışsa "Günlük Yorumum" + "Profilim", yapılmamışsa "Giriş"
    var HESAP = [
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/my-cosmic-panel.html",        ad:"✦ My Cosmic Panel",  alt:"Today’s sky, for you" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/my-daily-horoscope.html", ad:"✦ My Daily Horoscope",  alt:"A daily reading just for you" },
      { href:"/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/profile.html",         ad:"✦ My Profile",        alt:"My details and saved people" }
    ];
    var hesapHTML = oturumAcikMi()
      ? '<div class="am-dropdown">'
        + '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">My Account <span class="am-caret">▾</span></button>'
        + '<div class="am-drop-menu" role="menu">'+linkItemsHTML(HESAP, simdi)+'</div>'
        + '</div>'
      : '<a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/login.html">Log in</a>';

    var html = ''
    + '<nav class="am-nav">'
    +   '<a class="am-brand" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/">✦ ASTRO YUVAM</a>'
    +   '<div class="am-links">'
    +     '<div class="am-dropdown">'
    +       '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">Explore <span class="am-caret">▾</span></button>'
    +       '<div class="am-drop-menu" role="menu">'+araclarHTML+'</div>'
    +     '</div>'
    +     '<div class="am-dropdown">'
    +       '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">Horoscopes <span class="am-caret">▾</span></button>'
    +       '<div class="am-drop-menu" role="menu">'+burcHTML+'</div>'
    +     '</div>'
    +     linklerHTML
    +     hesapHTML
    +     '<a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/#cards" class="am-cta">Reports</a>'
    +     '<button type="button" class="am-tema" aria-label="Switch between light and dark theme" title="Light / dark theme"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><g class="am-tema-g" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/></g><path class="am-tema-a" d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z" fill="currentColor"/></svg></button>'
    +   '</div>'
    + '</nav>';

    var mount = document.getElementById("astro-menu");
    // Sayfa menüyü hazır getirdiyse (ör. ana sayfa) ve içerik aynıysa yeniden kurma — ilk çizimi hızlandırır.
    if(mount){ if(mount.innerHTML !== html) mount.innerHTML = html; }
    else { document.body.insertAdjacentHTML("afterbegin", '<div id="astro-menu">'+html+'</div>'); mount = document.getElementById("astro-menu"); }

    // Sayfada birden fazla açılır menü olabilir (Keşfet + Burç Yorumları)
    var dropdowns = mount.querySelectorAll(".am-dropdown");
    if(!dropdowns.length) return;

    // Bir menünün içindeki akordiyon kategorileri kapat (varsa — Keşfet'te var)
    function kategorileriKapat(dd){
      var acik = dd.querySelectorAll(".am-cat.open");
      Array.prototype.forEach.call(acik, function(c){
        c.classList.remove("open");
        var cb = c.querySelector(".am-cat-btn"); if(cb) cb.setAttribute("aria-expanded","false");
      });
    }
    function dropKapat(dd){
      dd.classList.remove("open");
      var b = dd.querySelector(".am-drop-btn"); if(b) b.setAttribute("aria-expanded","false");
      kategorileriKapat(dd);
    }
    function hepsiniKapat(haric){
      Array.prototype.forEach.call(dropdowns, function(dd){ if(dd !== haric) dropKapat(dd); });
    }

    Array.prototype.forEach.call(dropdowns, function(dd){
      var btn = dd.querySelector(".am-drop-btn");
      if(!btn) return;

      // Menü başlığı aç/kapa — açarken diğer menüleri kapat
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        if(dd.classList.contains("open")){
          dropKapat(dd);
        } else {
          hepsiniKapat(dd);
          dd.classList.add("open");
          btn.setAttribute("aria-expanded","true");
        }
      });

      // Akordiyon kategori başlıkları (yalnızca Keşfet'te var; Burç Yorumları'nda yok)
      var catBtns = dd.querySelectorAll(".am-cat-btn");
      Array.prototype.forEach.call(catBtns, function(cb){
        cb.addEventListener("click", function(e){
          e.stopPropagation();
          var cat = cb.parentNode;
          var acildi = cat.classList.toggle("open");
          cb.setAttribute("aria-expanded", acildi ? "true" : "false");
        });
      });
    });

    // Dışarı tıkla → açık olan menüleri kapat
    document.addEventListener("click", function(e){
      Array.prototype.forEach.call(dropdowns, function(dd){
        if(dd.classList.contains("open") && !dd.contains(e.target)) dropKapat(dd);
      });
    });
    // Esc → hepsini kapat
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") hepsiniKapat(null); });
  }

  // Menü sayfaya hazır gömülüyse (ana sayfa) kurulum ilk çizimden sonraya bırakılır; değilse hemen kurulur.
  function basla(){
    var m = document.getElementById("astro-menu");
    if(m && m.querySelector(".am-nav")){ requestAnimationFrame(function(){ setTimeout(init, 0); }); }
    else init();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla);
  else basla();
})();
