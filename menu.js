/* menu.js — Astro Yuvam ortak üst menüsü.
   Tek kaynak: yeni bir ücretsiz araç eklemek için yalnızca aşağıdaki GRUPLAR
   dizisinde ilgili grubun items dizisine tek satır ekle; menü tüm sayfalarda
   otomatik güncellenir.
   Her sayfada iki şey bulunur: bir "astro-menu" kimlikli boş div, ve /menu.js
   dosyasını defer ile yükleyen bir script etiketi.

   KEŞFET MENÜSÜ = AKORDİYON: menü açıldığında yalnızca kategori başlıkları
   görünür; bir başlığa tıklayınca o kategorinin araçları açılır, tekrar
   tıklayınca kapanır. Menü kapanınca kategoriler sıfırlanır.

   BURÇ YORUMLARI MENÜSÜ = BASİT AÇILIR: tıklayınca doğrudan iki seçenek
   görünür — Günlük ve Haftalık. Kategori/akordiyon yoktur. */
(function(){
  // ——— Uygulama olarak ekleme (PWA): Android'in kurulum sinyalini erkenden yakala; davet pwa.js'te ———
  window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); window.__ayKurulum = e; try{ document.dispatchEvent(new Event("ay-kurulum")); }catch(x){} });

  // ——— Google Analytics 4 — tüm ziyaretçilerde çalışır (bilgilendirme modu) ———
  function gaBaslat(){
    var GA_ID = "G-QQ0SREFL4L";
    if(window.__gaYuklendi) return;   // aynı sayfada iki kez yüklenmesin
    // Kendi ziyaretlerimiz sayılmasın: cihazda bir kez astroyuvam.com/?benim=1 açılır (geri almak için ?benim=0)
    try{ var bz = /[?&]benim=([01])/.exec(location.search); if(bz) localStorage.setItem("ay_benim", bz[1]); if(localStorage.getItem("ay_benim") === "1"){ window["ga-disable-" + GA_ID] = true; window.__gaYuklendi = true; window.gtag = function(){}; return; } }catch(e){}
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
    bar.setAttribute("aria-label","Çerez bilgilendirmesi");
    bar.innerHTML =
        '<div class="ay-cerez-in">'
      +   '<p class="ay-cerez-tx">Site ve ziyaret istatistikleri için çerez kullanıyoruz. <a href="/gizlilik-kvkk">Ayrıntılar</a></p>'
      +   '<div class="ay-cerez-bt">'
      +     '<button type="button" class="ay-cerez-kabul">Tamam</button>'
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

  // ——— Rapor sayfalarında telefonda alt çubuk: fiyat ve düğme, ilk düğme ekrandan çıkınca görünür ———
  function siparisCubugu(){
    var ilk = document.querySelector(".dh-cta-wrap .dh-btn[href*='order?type=']"), f = ilk && ilk.parentNode.querySelector(".dh-price b");
    if(!ilk || !f || !window.IntersectionObserver || document.getElementById("ay-alt") || !matchMedia("(max-width:760px)").matches) return;
    var st = document.createElement("style");
    st.textContent = "#ay-alt{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#0a0e1c;border-top:1px solid rgba(217,185,106,.4);transform:translateY(110%);visibility:hidden;transition:transform .28s ease,visibility .28s}#ay-alt.on{transform:none;visibility:visible}#ay-alt div{font:14px/1.3 'Segoe UI',system-ui,sans-serif;color:#b9aecb}#ay-alt b{display:block;font-size:20px;color:#f0e6d2}#ay-alt a{flex:none;min-height:48px;display:inline-flex;align-items:center;padding:0 22px;border-radius:999px;background:linear-gradient(180deg,#ecd6a0,#d9b96a);color:#17120a;font:650 16px 'Segoe UI',system-ui,sans-serif;text-decoration:none}html[data-tema=acik] #ay-alt{background:#fffaf0}html[data-tema=acik] #ay-alt b{color:#2b2233}html[data-tema=acik] #ay-alt div{color:#5d5368}body.ay-alt-var #asterna-fab{bottom:88px!important}@media (prefers-reduced-motion:reduce){#ay-alt{transition:none}}";
    document.head.appendChild(st);
    var c = document.createElement("div"); c.id = "ay-alt";
    c.innerHTML = "<div><b></b>tek seferlik, 24 saatte</div><a>Raporu hazırlat</a>";
    c.querySelector("b").textContent = f.textContent; c.querySelector("a").href = ilk.getAttribute("href");
    document.body.appendChild(c);
    var gor = new Set(), io = new IntersectionObserver(function(l){
      l.forEach(function(x){ if(x.isIntersecting) gor.add(x.target); else gor.delete(x.target); });
      var ac = !gor.size && ilk.getBoundingClientRect().bottom < 0; c.classList.toggle("on", ac); document.body.classList.toggle("ay-alt-var", ac);
    });
    document.querySelectorAll(".dh-btn[href*='order?type=']").forEach(function(b){ io.observe(b); });
  }

  // GA herkese açık yüklenir; bant yalnızca bilgi amaçlı gösterilir.
  function cerezBaslat(){
    gaBaslat();
    cerezBandiGoster();
    try{ siparisCubugu(); }catch(e){}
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
    { baslik:"Gökyüzü & Ay", items:[
      { href:"/dogum-haritasi-hesaplama", ad:"✦ Doğum Haritası", alt:"Haritanı ücretsiz çıkar" },
      { href:"/dogdugun-gun-gokyuzu", ad:"✦ Doğduğun Gün Gökyüzü", alt:"O anın gerçek yıldız haritası" },
      { href:"/gokyuzu",        ad:"✦ Gökyüzü",                alt:"Şu an gökyüzü & günün fısıltısı" },
      { href:"/bugun-gokyuzu",  ad:"✦ Bugün Gökyüzü",          alt:"Gezegen dereceleri, retrolar, dolunay takvimi" },
      { href:"/ay-takvimi",     ad:"✦ Ay Takvimi",             alt:"Bugünün ay evresi ve ritüeli" },
      { href:"/dolunay-takvimi", ad:"✦ Dolunay Takvimi 2027", alt:"Dolunaylar senin hangi evinde?" },
      { href:"/zaman-makinesi", ad:"✦ Gökyüzü Zaman Makinesi", alt:"O gün gökyüzü nasıldı?" },
      { href:"/dugun-tarihi-hesaplama", ad:"✦ Düğün Tarihi Hesaplama", alt:"Nikah, nişan ve düğün için en uygun gün" },
      { href:"/haritada-evlilik-gostergeleri", ad:"✦ Evlilik Göstergelerim", alt:"7. ev, Juno ve Vertex hesaplama" },
      { href:"/lilith-burcu-hesaplama", ad:"✦ Lilith Burcu Hesaplama", alt:"Kara Ay Lilith hangi burçta, hangi evde?" },
      { href:"/sekt-gunduz-gece-haritasi", ad:"✦ Haritam Gündüz mü Gece mi?", alt:"Sekt: seni en çok zorlayan gezegen hangisi?" },
      { href:"/hicri-dogum-gunu-hesaplama", ad:"✦ Ay Takvimindeki Doğum Günüm", alt:"Doğduğun gün hicri takvimde kaçıncı gündü?" },
      { href:"/yaz-saati-dogum-saati", ad:"✦ Doğduğum Gün Yaz Saati", alt:"Doğum saatinin UTC karşılığı"  }
    ]},
    { baslik:"Sor & Yorumla", items:[
      { href:"/asterna",        ad:"✦ Asterna",        alt:"Yapay zekâ rehberin — her şeyi sor" },
      { href:"/ruya-sembolu",   ad:"✦ Rüya Sembolü",   alt:"Rüyandaki motif ne anlatıyor?" },
      { href:"/gunun-kartin",   ad:"✦ Günün Kartın",   alt:"Bugüne özel arkana kartın" },
       { href:"/kozmik-nabiz",   ad:"✦ Kozmik Nabzın",      alt:"Bugüne özel kelimen, rengin ve yansıman" }
    ]},
    { baslik:"Testler & Sayılar", items:[
      { href:"/hangi-burcsun",  ad:"✦ Hangi Burçsun?",    alt:"10 soruluk eğlenceli test" },
      { href:"/81-ilin-burc-haritasi", ad:"✦ 81 İlin Burç Haritası", alt:"Şehrinin burcu ne?" },
      { href:"/burc-tarihleri", ad:"✦ Hangi Tarih Hangi Burç?", alt:"Doğum tarihinden burcunu ve geçiş saatini bul" },
      { href:"/uyum-testi",     ad:"✦ Uyum Testi",        alt:"Sen & O ne kadar uyumlusunuz?" },
      { href:"/hayatina-kim-giriyor", ad:"✦ Hayatına Kim Giriyor?", alt:"Onun gezegenleri senin hangi evine düşüyor?" },
      { href:"/evlenecegin-kisi-hesaplama", ad:"✦ Evleneceğin Kişinin Fotoğrafı", alt:"Haritana göre ilk karşılaşmanız" },
      { href:"/evlenecegin-kisinin-burcu", ad:"✦ Evleneceğin Kişinin Burcu", alt:"Haritan kimi gösteriyor?" },
      { href:"/esinin-meslegi-hesaplama", ad:"✦ Eşinin Mesleği", alt:"Hangi alanda çalışıyor?" },
      { href:"/evlenecegin-kisiyle-nerede-tanisirsin", ad:"✦ Nerede Tanışacaksın?", alt:"Evleneceğin kişiyle tanışma sahnen" },
      { href:"/evlenecegim-kisi-nereli", ad:"✦ Evleneceğim Kişi Nereli?", alt:"Mesafesi, yönü ve şehirler haritada" },
      { href:"/139-gun-ruh-esi-hesaplama", ad:"✦ 139 Gün Ruh Eşi", alt:"Doğum gününden 139 gün sonra kim doğdu?" },
      { href:"/groom-briede-hesaplama", ad:"✦ Groom Burcun Ne?", alt:"Evleneceğin kişi nasıl biri, persona haritası" },
      { href:"/eski-sevgili-geri-doner-mi", ad:"✦ Eski Sevgili Geri Döner mi?", alt:"Dönüşün şekli ve eski sevgili dönemi" },
      { href:"/yasam-yolu",     ad:"✦ Yaşam Yolu Sayın",  alt:"Doğum tarihinden anında" },
      { href:"/isim-titresimi", ad:"✦ İsminin Titreşimi", alt:"Bir ismin sayısal titreşimi" },
      { href:"/astro-ikizin",   ad:"✦ Astro İkizin",      alt:"Doğduğun günün mitolojik ikizi" }
    ]},
    { baslik:"Rehberler", items:[
      { href:"/burclar",   ad:"✦ Burç Profilleri",   alt:"12 burcun karakteri ve özellikleri" },
      { href:"/arkanalar", ad:"✦ Arkana Profilleri", alt:"22 Majör Arkana ve anlamları" }
    ]},
    { baslik:"Hakkında", items:[
      { href:"/hakkimizda", ad:"✦ Astro Yuvam Nedir?", alt:"Nasıl hesaplıyoruz, nasıl yazıyoruz" },
      { href:"/iletisim", ad:"✦ Bize Yaz", alt:"Sorunu yaz, e-postana cevap verelim" },
      { href:"/fiyatlar", ad:"✦ Rapor Fiyatları", alt:"24 rapor, fiyat ve sayfa sayısı" },
      { href:"/ucretsiz-astroloji-araclari", ad:"✦ Tüm Ücretsiz Araçlar", alt:"54 araç, üyelik gerekmez" },
      { href:"/astroloji-uygulamasi", ad:"✦ Astro Yuvam Uygulaması", alt:"Telefona ekle, ChatGPT'de kullan" },
      { href:"/astroloji-sitesi-nasil-secilir", ad:"✦ Astroloji Sitesi Nasıl Seçilir?", alt:"9 ölçüt ve site karnesi" },
      { href:"/#nasil-calisir", ad:"✦ Nasıl Çalışır?", alt:"4 adımda kişisel raporun" },
      { href:"/#sss",           ad:"✦ Sıkça Sorulanlar", alt:"Merak edilenlerin cevabı" }
    ]}
  ];

  // ——— BURÇ YORUMLARI açılır menüsü (basit — doğrudan seçenekler; günlük yorumlar Ekim 2026'da kaldırıldı) ———
  var BURC = [
    { href:"/haftalik-burc-yorumlari", ad:"✦ Haftalık Burç Yorumları", alt:"Bu haftanın genel gidişatı" },
    { href:"/ocak-2027-burc-yorumlari", ad:"✦ Ocak 2027 Burç Yorumları", alt:"Bu ayın önemli günleri burcuna göre" },
    { href:"/2027-burc-yorumlari",     ad:"✦ 2027 Burç Yorumları",     alt:"12 burç için yıl boyu rehber" },
    { href:"/dolunay-takvimi",          ad:"✦ 2027 Dolunay Takvimi",    alt:"Sıradaki dolunaya kaç gün kaldı?" },
    { href:"/2027-tutulmalari",        ad:"✦ 2027 Tutulmaları",        alt:"Hangi tutulma hangi gezegenine dokunuyor?" },
    { href:"/mars-retrosu-2027",       ad:"✦ Mars Retrosu 2027",       alt:"10 Ocak – 1 Nisan: sana ne zaman dokunuyor?" },
    { href:"/merkur-retrosu-2027",     ad:"✦ Merkür Retrosu 2027",     alt:"Şu an retro var mı? Tarihini kontrol et" }
  ];

  var LINKLER = [
    { href:"/yildiz-gunlugu", ad:"Yıldız Günlüğü" }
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
  + '@media (prefers-reduced-motion:reduce){.am-drop-menu,.am-caret,.am-cat-caret,.am-cat-items,.am-links>a,.am-cta{transition:none !important}}';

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
      aw.id = "asterna-widget-js"; aw.src = "/asterna-widget.js"; aw.async = true;
      document.body.appendChild(aw);
    }, 0, true);

    // Müşteri yorumları: yalnızca rapor sayfalarında ve ana sayfada; 5 yorum birikene kadar hiçbir şey göstermez.
    if(/^\/(index|[a-z-]+-analizi|pusula-serisi)?(\.html)?$/.test(location.pathname)) sonraYukle(function(){
      if(document.getElementById("ay-yorum-js")) return;
      var yj = document.createElement("script");
      yj.id = "ay-yorum-js"; yj.src = "/yorumlar.js"; yj.async = true;
      document.body.appendChild(yj);
    }, 1200, true);

    // Uygulama (PWA) desteği: sayfa tamamen yüklendikten 3 sn sonra — ilk görüntüyü ve hız puanını etkilemez.
    sonraYukle(function(){
      if(document.getElementById("ay-pwa-js")) return;
      var pw = document.createElement("script");
      pw.id = "ay-pwa-js"; pw.src = "/pwa.js"; pw.async = true;
      document.body.appendChild(pw);
    }, 3000, false);

    // Şu anki sayfa (aria-current için)
    var simdi = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "").toLowerCase();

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

    araclarHTML = '<a href="/yenilikler" role="menuitem"'+(simdi === "yenilikler" ? ' aria-current="page"' : '')+'>✦ Yenilikler<span class="am-sub">Son eklenen araçlar</span></a><a href="/chatgpt-eklentisi" role="menuitem"'+(simdi === "chatgpt-eklentisi" ? ' aria-current="page"' : '')+'>✦ ChatGPT Eklentisi<span class="am-sub">Videosu, listesi ve nasıl eklendiği</span></a>' + araclarHTML;

    // Burç Yorumları: iki doğrudan seçenek
    var burcHTML = linkItemsHTML(BURC, simdi);

    var linklerHTML = LINKLER.map(function(l){ return '<a href="'+l.href+'">'+esc(l.ad)+'</a>'; }).join("");

    // Giriş yapılmışsa "Günlük Yorumum" + "Profilim", yapılmamışsa "Giriş"
    var HESAP = [
      { href:"/panelim",        ad:"✦ Kozmik Panelim",  alt:"Bugün gökyüzü senin için" },
      { href:"/gunluk-yorumum", ad:"✦ Günlük Yorumum",  alt:"Sana özel günlük yorum" },
      { href:"/profil",         ad:"✦ Profilim",        alt:"Bilgilerim ve kayıtlı kişilerim" }
    ];
    var hesapHTML = oturumAcikMi()
      ? '<div class="am-dropdown">'
        + '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">Hesabım <span class="am-caret">▾</span></button>'
        + '<div class="am-drop-menu" role="menu">'+linkItemsHTML(HESAP, simdi)+'</div>'
        + '</div>'
      : '<a href="/giris">Giriş</a>';

    // AYDIL — dil düğmesi (sayfanın İngilizce karşılığına gider, yoksa İngilizce ana sayfaya) ve tema düğmesi: üst çubukta, Raporlar'ın yanında
    // (aynı parça .github/araclar/ust-cubuk.py içinde; biri değişirse öbürü de değişmeli)
    var enl = document.querySelector('link[hreflang="en"]'), enh = enl ? enl.getAttribute("href").replace(/^https?:\/\/[^\/]+/, "") : "/en/";
    var ayarHTML = '<span class="am-ayar"><a class="am-dil" href="@@" hreflang="en" lang="en" title="English" aria-label="Switch to English"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3.2 12h17.6M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>EN</a><button type="button" class="am-tema" aria-label="Aydınlık veya karanlık tema" title="Aydınlık veya karanlık tema"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><g class="am-tema-g" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"></path></g><path class="am-tema-a" d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z" fill="currentColor"></path></svg></button></span>'.replace("@@", enh);
    if(!/^tr/i.test(navigator.language || "tr")) ayarHTML = ayarHTML.replace('"am-dil"', '"am-dil am-dil-one"'); // tarayıcısı Türkçe olmayana belirgin

    var html = ''
    + '<nav class="am-nav">'
    +   '<a class="am-brand" href="/">✦ ASTRO YUVAM</a>'
    +   '<div class="am-links">'
    +     '<div class="am-dropdown">'
    +       '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">Keşfet <span class="am-caret">▾</span></button>'
    +       '<div class="am-drop-menu" role="menu">'+araclarHTML+'</div>'
    +     '</div>'
    +     '<div class="am-dropdown">'
    +       '<button type="button" class="am-drop-btn" aria-haspopup="true" aria-expanded="false">Burç Yorumları <span class="am-caret">▾</span></button>'
    +       '<div class="am-drop-menu" role="menu">'+burcHTML+'</div>'
    +     '</div>'
    +     linklerHTML
    +     hesapHTML
    +     ayarHTML
    +     '<a href="/#cards" class="am-cta">Raporlar</a>'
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
