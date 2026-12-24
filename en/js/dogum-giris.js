/* Astro Yuvam — kolay doğum bilgisi girişi (ortak, hafif bileşen)
   • input[type=date][data-dg]  → "DD.MM.YYYY" yazılan tek alan (rakam klavyesi, noktalar kendiliğinden)
   • input[type=time][data-dg]  → "HH:MM" yazılan tek alan
   • input[data-yer]            → dünya genelinde şehir önerisi ("Şehir, İl, Ülke")
   Asıl alan gizli olarak yerinde kalır ve her zaman ISO değeri taşır (YYYY-AA-GG / SS:DD);
   sayfaların mevcut kodu hiçbir değişiklik olmadan çalışmaya devam eder. */
(function () {
  "use strict";
  if (window.AYDG) return;
  var D = document, LANG = (D.documentElement.lang || "tr").slice(0, 2);
  var US = /-US$/i.test(navigator.language || ""), SEP = US ? "/" : "."; // US visitors type month/day/year
  var AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var GUN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var P = HTMLInputElement.prototype;
  var dV = Object.getOwnPropertyDescriptor(P, "value"), dD = Object.getOwnPropertyDescriptor(P, "disabled");
  var sayac = 0;

  function css() {
    if (D.getElementById("dg-css")) return;
    var s = D.createElement("style"); s.id = "dg-css";
    s.textContent =
      ".dg-k{position:relative;display:block}" +
      ".dg-k>input{width:100%;font-variant-numeric:tabular-nums;letter-spacing:.04em}" +
      ".dg-s{display:block;min-height:1.35em;margin-top:5px;font-size:12.5px;line-height:1.35;color:#b9aecb;font-family:'Segoe UI',system-ui,sans-serif;letter-spacing:0;text-transform:none;font-weight:400}" +
      ".dg-s.ok{color:#d9b96a}.dg-s.hata{color:#ff9a8a}" +
      ".dg-k.pasif{opacity:.5}" +
      ".dg-l{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:60;margin:0;padding:5px;list-style:none;background:#0a0e1c;border:1px solid #36436e;border-radius:12px;box-shadow:0 14px 34px rgba(0,0,0,.5);max-height:300px;overflow-y:auto;text-align:left}" +
      ".dg-l[hidden]{display:none}" +
      ".dg-l li{display:block;padding:9px 11px;border-radius:8px;cursor:pointer;color:#f0e6d2;font:15px/1.3 'Segoe UI',system-ui,sans-serif}" +
      ".dg-l li small{display:block;margin-top:1px;font-size:12.5px;color:#b9aecb}" +
      ".dg-l li.sec,.dg-l li:hover{background:rgba(217,185,106,.13)}" +
      ".dg-l li.bos{cursor:default;color:#b9aecb;font-size:13.5px}.dg-l li.bos:hover{background:none}";
    (D.head || D.documentElement).appendChild(s);
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function yaz(el, v) { dV.set.call(el, v); }
  function oku(el) { return dV.get.call(el); }
  function tetikle(el) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  // Biçimlendirirken imleci aynı rakamın arkasında tut (ortadan düzeltme yapılabilsin).
  function bicimle(vis, yeni) {
    var pos = vis.selectionStart == null ? vis.value.length : vis.selectionStart;
    var once = vis.value.slice(0, pos).replace(/\D/g, "").length, sonda = pos >= vis.value.length;
    vis.value = yeni;
    if (sonda || D.activeElement !== vis) return;
    var i = 0, say = 0; while (i < yeni.length && say < once) { if (/\d/.test(yeni[i])) say++; i++; }
    try { vis.setSelectionRange(i, i); } catch (e) {}
  }
  function durum(s, metin, tur) { s.textContent = metin || ""; s.className = "dg-s" + (tur ? " " + tur : ""); }

  // Asıl alanı gizle, yerine yazılabilir alan koy; value/disabled atamalarını yeni alana yansıt.
  function sar(el, vis, sOlustur) {
    var id = el.id || ("dg" + (++sayac));
    var k = D.createElement("span"); k.className = "dg-k";
    el.parentNode.insertBefore(k, el);
    k.appendChild(vis);
    var s = null;
    if (sOlustur) { s = D.createElement("span"); s.className = "dg-s"; s.setAttribute("aria-live", "polite"); k.appendChild(s); }
    k.appendChild(el);
    vis.id = id + "_g";
    if (el.id) { var lb = D.querySelector('label[for="' + el.id + '"]'); if (lb) lb.htmlFor = vis.id; }
    var al = el.getAttribute("aria-label"); if (al) vis.setAttribute("aria-label", al);
    if (el.required) vis.required = true;
    vis.disabled = el.disabled;
    return { k: k, s: s };
  }
  function kanca(el, vis, k, goster, normal) {
    Object.defineProperty(el, "value", { configurable: true,
      get: function () { return oku(el); },
      set: function (v) { yaz(el, normal(v)); goster(); } });
    Object.defineProperty(el, "disabled", { configurable: true,
      get: function () { return dD.get.call(el); },
      set: function (v) { dD.set.call(el, v); vis.disabled = !!v; k.classList.toggle("pasif", !!v); } });
  }
  // Doluyken odaklanınca hepsini seç: yazılan yeni değer eskisinin yerine geçsin (ör. hazır "12:00").
  function tumSec(vis) {
    var tik = false;
    vis.addEventListener("focus", function () { if (vis.value) { vis.select(); tik = true; } });
    vis.addEventListener("mouseup", function (e) { if (tik) { e.preventDefault(); tik = false; } });
    vis.addEventListener("keydown", function () { tik = false; });
  }
  function sonraki(vis) {
    var hep = D.querySelectorAll("input.dg-in"), i = Array.prototype.indexOf.call(hep, vis), n = hep[i + 1];
    if (n && n.getAttribute("data-dg-tur") === "saat" && !n.disabled && n.offsetParent !== null && vis.form === n.form) n.focus();
  }

  /* ---------- TARİH ---------- */
  function tarihIso(v) {
    v = String(v || "").trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v);
    return m ? m[1] + "-" + m[2] + "-" + m[3] : "";
  }
  function tarihMaske(r) { // yalnızca rakamlar → GG.AA.YYYY
    r = r.replace(/\D/g, "").slice(0, 8);
    if (r.length > 4) return r.slice(0, 2) + SEP + r.slice(2, 4) + SEP + r.slice(4);
    if (r.length > 2) return r.slice(0, 2) + SEP + r.slice(2);
    return r;
  }
  function sira(a, b, y) { return US ? [b, a, y] : [a, b, y]; }
  function tarihCoz(metin) { // serbest yazım/yapıştırma: 14.03.1992, 14/3/1992, 1992-03-14, 14 3 1992
    var t = String(metin || "").trim(), m;
    if ((m = /^(\d{4})\D(\d{1,2})\D(\d{1,2})$/.exec(t))) return [+m[3], +m[2], +m[1]];
    if ((m = /^(\d{1,2})\D+(\d{1,2})\D+(\d{4})$/.exec(t))) return sira(+m[1], +m[2], +m[3]);
    if ((m = /^(\d{2})(\d{2})(\d{4})$/.exec(t.replace(/\D/g, ""))) && t.replace(/\D/g, "").length === 8) return sira(+m[1], +m[2], +m[3]);
    return null;
  }
  function tarihKur(el) {
    var vis = D.createElement("input");
    vis.type = "text"; vis.inputMode = "numeric"; vis.autocomplete = "off"; vis.className = "dg-in";
    vis.setAttribute("data-dg-tur", "tarih"); vis.placeholder = US ? "MM/DD/YYYY" : "DD.MM.YYYY"; vis.maxLength = 10;
    vis.setAttribute("enterkeyhint", "next");
    var min = el.min || "1900-01-01", max = el.max || "2100-12-31";
    var ilk = oku(el);
    el.type = "hidden";
    var z = sar(el, vis, true), s = z.s;
    function goster() {
      var iso = oku(el);
      if (iso) { var p = iso.split("-"); vis.value = (US ? p[1] + SEP + p[2] : p[2] + SEP + p[1]) + SEP + p[0]; bilgi(+p[0], +p[1], +p[2]); }
      else { if (!vis.matches(":focus")) vis.value = ""; durum(s, ""); }
    }
    function bilgi(y, a, g) {
      var gn = new Date(Date.UTC(y, a - 1, g)).getUTCDay();
      durum(s, "✓ " + (US ? GUN[gn] + ", " + AY[a - 1] + " " + g + ", " + y : g + " " + AY[a - 1] + " " + y + ", " + GUN[gn]), "ok");
    }
    function degerlendir(bitti) {
      var once = oku(el), sonra = "", c = tarihCoz(vis.value);
      if (c) {
        var g = c[0], a = c[1], y = c[2], d = new Date(Date.UTC(y, a - 1, g));
        var gecerli = a >= 1 && a <= 12 && g >= 1 && d.getUTCMonth() === a - 1 && d.getUTCDate() === g;
        var iso = y + "-" + pad(a) + "-" + pad(g);
        if (!gecerli) durum(s, "That date doesn’t exist on the calendar. Could you check the day and month?", "hata");
        else if (iso < min || iso > max) durum(s, "Please enter a date between " + min.slice(0, 4) + " and " + max.slice(0, 4) + ".", "hata");
        else { sonra = iso; bilgi(y, a, g); }
      } else if (vis.value.replace(/\D/g, "").length === 0) durum(s, "");
      else if (bitti) durum(s, US ? "Enter the date as month/day/year (e.g. 03/14/1992)." : "Enter the date as day.month.year (e.g. 14.03.1992).", "hata");
      else durum(s, "");
      if (sonra !== once) { yaz(el, sonra); tetikle(el); }
      return !!sonra;
    }
    vis.addEventListener("input", function (e) {
      var ham = vis.value;
      if (/^\d{4}-/.test(ham) || (US ? /[.\s-]/ : /[\/\s-]/).test(ham) && tarihCoz(ham)) { // yapıştırılan farklı biçim
        var c = tarihCoz(ham); if (c) vis.value = (US ? pad(c[1]) + SEP + pad(c[0]) : pad(c[0]) + SEP + pad(c[1])) + SEP + c[2];
      } else if (!(e.inputType || "").startsWith("delete")) {
        var r = ham.replace(/\D/g, "");
        // 4 → 04 : ilk hane 4-9 ise gün tek hanelidir; ay için 2-9 aynı şekilde
        if ((US ? /^[2-9]$/ : /^[4-9]$/).test(r)) r = "0" + r;
        if (r.length === 3 && (US ? /[4-9]/ : /[2-9]/).test(r[2])) r = r.slice(0, 2) + "0" + r[2];
        bicimle(vis, tarihMaske(r));
      }
      var tamam = degerlendir(false);
      if (tamam && vis.value.length === 10 && !(e.inputType || "").startsWith("delete")) sonraki(vis);
    });
    vis.addEventListener("blur", function () { degerlendir(true); });
    tumSec(vis);
    kanca(el, vis, z.k, goster, tarihIso);
    if (ilk) { yaz(el, tarihIso(ilk)); goster(); }
  }

  /* ---------- SAAT ---------- */
  function saatNorm(v) {
    var m = /^(\d{1,2}):(\d{2})/.exec(String(v || "").trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return "";
    return pad(+m[1]) + ":" + m[2];
  }
  function saatKur(el) {
    var vis = D.createElement("input");
    vis.type = "text"; vis.inputMode = "numeric"; vis.autocomplete = "off"; vis.className = "dg-in";
    vis.setAttribute("data-dg-tur", "saat"); vis.placeholder = "HH:MM"; vis.maxLength = 5;
    vis.setAttribute("enterkeyhint", "next");
    var ilk = oku(el);
    el.type = "hidden";
    var z = sar(el, vis, true), s = z.s;
    function bilgi(h, m) {
      function on2(h, m) { return (h % 12 || 12) + ":" + pad(m) + (h < 12 ? " AM" : " PM"); }
      durum(s, "✓ " + on2(h, m), "ok");
      var cv = D.createElement("button"), h2 = (h + 12) % 24; cv.type = "button"; cv.textContent = "change to " + on2(h2, m);
      cv.style.cssText = "background:none;border:0;padding:0 0 0 10px;font:inherit;color:inherit;text-decoration:underline;cursor:pointer;opacity:.8";
      ["mousedown","pointerdown"].forEach(function (o) { cv.addEventListener(o, function (e) { e.preventDefault(); }); }); // keep focus so the button is not redrawn mid-click
      cv.addEventListener("click", function () { yaz(el, pad(h2) + ":" + pad(m)); vis.value = pad(h2) + ":" + pad(m); bilgi(h2, m); tetikle(el); });
      s.appendChild(cv);
    }
    function goster() {
      var v = oku(el);
      if (v) { vis.value = v; bilgi(+v.slice(0, 2), +v.slice(3, 5)); }
      else { if (!vis.matches(":focus")) vis.value = ""; durum(s, ""); }
    }
    function degerlendir(bitti) {
      var once = oku(el), sonra = "", r = vis.value.replace(/\D/g, "");
      if (r.length === 4) {
        var h = +r.slice(0, 2), m = +r.slice(2);
        if (h > 23 || m > 59) durum(s, "The time must be between 00:00 and 23:59.", "hata");
        else { sonra = pad(h) + ":" + pad(m); bilgi(h, m); }
      } else if (!r.length) durum(s, "");
      else if (bitti) durum(s, "Enter the time on the 24-hour clock (2:30 PM is 14:30).", "hata");
      else durum(s, "");
      if (sonra !== once) { yaz(el, sonra); tetikle(el); }
    }
    vis.addEventListener("input", function (e) {
      if (!(e.inputType || "").startsWith("delete")) {
        var r = vis.value.replace(/\D/g, "").slice(0, 4);
        if (/^[3-9]$/.test(r)) r = "0" + r; // 7 → 07
        bicimle(vis, r.length > 2 ? r.slice(0, 2) + ":" + r.slice(2) : r);
      }
      degerlendir(false);
    });
    tumSec(vis);
    vis.addEventListener("blur", function () {
      var r = vis.value.replace(/\D/g, "");
      if (r.length === 1 || r.length === 2) { vis.value = pad(+r) + ":00"; } // "9" → 09:00
      else if (r.length === 3) { vis.value = "0" + r[0] + ":" + r.slice(1); }  // "930" → 09:30
      degerlendir(true);
    });
    kanca(el, vis, z.k, goster, saatNorm);
    if (ilk) { yaz(el, saatNorm(ilk)); goster(); }
  }

  /* ---------- ŞEHİR + ÜLKE ÖNERİSİ ---------- */
  var onbellek = {};
  function temizUlke(u) { return String(u || "").replace("Türkiye Cumhuriyeti", "Türkiye"); }
  function ulkeAdi(r) {
    if (r.country) return temizUlke(r.country);
    try { return new Intl.DisplayNames([LANG], { type: "region" }).of(r.country_code) || ""; } catch (e) { return ""; }
  }
  // Aynı bölgede aynı adlı başka yer varsa ilçesi de yazılır ki sunucu doğru olanı bulsun (ör. iki "San Pedro")
  function etiket(r, liste) {
    var p = [r.name];
    if (r.admin2 && r.admin2 !== r.name && r.admin2 !== r.admin1 && (liste || []).some(function (x) { return x !== r && x.admin1 === r.admin1 && x.country_code === r.country_code && (x.name === r.name || String(x.name).indexOf(r.name + " ") === 0); })) p.push(r.admin2);
    if (r.admin1 && r.admin1 !== r.name) p.push(r.admin1);
    var u = ulkeAdi(r); if (u) p.push(u);
    return p.join(", ");
  }
  // Türkiye il/ilçe listesi: konum servisinin tanımadığı ilçeler (ör. Çukurova, Sarıçam) için. İlk aramada bir kez yüklenir.
  var ilcePromise = null;
  function sadeYaz(x) { return String(x || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").trim(); }
  function ilceler() {
    if (!ilcePromise) ilcePromise = fetch("/ilceler.json").then(function (r) { return r.json(); }).then(function (j) {
      var l = [], TK = { urfa: "Şanlıurfa", antep: "Gaziantep", maras: "Kahramanmaraş", "k.maras": "Kahramanmaraş", icel: "Mersin" };
      Object.keys(j).forEach(function (il) { l.push({ n: il, s: sadeYaz(il), il: il, ilMi: true }); j[il].forEach(function (ilce) { if (ilce !== "Merkez") l.push({ n: ilce, s: sadeYaz(ilce), il: il }); }); });
      Object.keys(TK).forEach(function (k) { l.push({ n: TK[k], s: k, il: TK[k], ilMi: true }); }); return l;
    }).catch(function () { ilcePromise = null; return []; });
    return ilcePromise;
  }
  function ilceBul(q, liste) {
    var sq = sadeYaz(q); if (sq.length < 3) return [];
    // İl adı her zaman ilçelerden önce gelir: "Kars" yazınca ilk sırada Karşıyaka değil Kars çıkar
    var ilTam = [], tam = [], ilBas = [], bas = [], gor = {};
    liste.forEach(function (x) { if (x.s === sq) (x.ilMi ? ilTam : tam).push(x); else if (x.s.indexOf(sq) === 0) (x.ilMi ? ilBas : bas).push(x); });
    return ilTam.concat(tam, ilBas, bas).filter(function (x) { var k = x.n + "|" + x.il + (x.ilMi ? "*" : ""); if (gor[k]) return false; gor[k] = 1; return true; }).slice(0, Math.max(5, ilTam.length + tam.length)).map(function (x) {
      return { name: x.n, admin1: x.il, country: "Türkiye", country_code: "TR", ilce: !x.ilMi, il: !!x.ilMi, tam: x.s === sq };
    });
  }
  function servis(q) {
    var key = LANG + "|" + q.toLocaleLowerCase("tr");
    if (onbellek[key]) return onbellek[key];
    var u = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=10&language=" + LANG + "&format=json";
    onbellek[key] = fetch(u).then(function (r) { return r.json(); }).then(function (j) {
      var l = (j && j.results || []).filter(function (r) { return r.latitude != null && r.feature_code !== "PCLI"; });
      // Havalimanı, manastır gibi yerleşim olmayan yerleri çıkar (yerleşim kodları PPL ile başlar)
      var yer = l.filter(function (r) { return !r.feature_code || /^PPL/.test(r.feature_code); });
      return yer.length ? yer : l;
    }).catch(function () { delete onbellek[key]; return null; });
    return onbellek[key];
  }
  function ara(q) {
    return Promise.all([servis(q), ilceler()]).then(function (v) {
      var l = v[0], ilc = ilceBul(q, v[1]);
      if (l === null && !ilc.length) return null;
      l = l || [];
      // Servis ilçeyi doğru ilde zaten bulduysa tekrar ekleme; onu ilçe olarak işaretleyip öne al
      var ekle = ilc.filter(function (d) {
        var var_ = l.filter(function (r) { return r.country_code === "TR" && sadeYaz(r.name) === sadeYaz(d.name) && (sadeYaz(r.admin1) === sadeYaz(d.admin1) || sadeYaz(r.admin2) === sadeYaz(d.admin1)); })[0];
        if (var_) l.splice(l.indexOf(var_), 1);      // Türkiye'deki yer listemizdeki hâliyle, tek satır olarak gösterilir
        return true;
      });
      var kesin = ekle.filter(function (d) { return d.tam; }), benzer = ekle.filter(function (d) { return !d.tam; }), sq = sadeYaz(q);
      // Tam bu adı taşıyan yerler önce, yalnızca başı benzeyenler sonra
      var ayni = l.filter(function (r) { return sadeYaz(r.name) === sq; }), diger = l.filter(function (r) { return sadeYaz(r.name) !== sq; });
      return kesin.concat(ayni, benzer, diger).slice(0, 9);
    });
  }
  function yerKur(el) {
    el.setAttribute("autocomplete", "off");
    el.setAttribute("role", "combobox"); el.setAttribute("aria-autocomplete", "list"); el.setAttribute("aria-expanded", "false");
    if (!el.placeholder || /^Örn/.test(el.placeholder)) el.placeholder = "City, Country — e.g. London, United Kingdom";
    var k = D.createElement("span"); k.className = "dg-k";
    el.parentNode.insertBefore(k, el); k.appendChild(el);
    var lid = "dgl" + (++sayac);
    var ul = D.createElement("ul"); ul.className = "dg-l"; ul.id = lid; ul.setAttribute("role", "listbox"); ul.hidden = true;
    el.setAttribute("aria-controls", lid);
    var s = D.createElement("span"); s.className = "dg-s"; s.setAttribute("aria-live", "polite");
    k.appendChild(ul); k.appendChild(s);
    var sonuc = [], sec = -1, zam = 0, secilen = "", sonSorgu = "";
    function kapat() { ul.hidden = true; el.setAttribute("aria-expanded", "false"); sec = -1; }
    function isaretle(i) {
      sec = i;
      Array.prototype.forEach.call(ul.children, function (li, j) { li.classList.toggle("sec", j === i); if (j === i) { li.scrollIntoView({ block: "nearest" }); el.setAttribute("aria-activedescendant", li.id); } });
    }
    function ciz(liste, q) {
      ul.innerHTML = "";
      if (!liste || !liste.length) {
        var b = D.createElement("li"); b.className = "bos";
        b.textContent = liste ? "“" + q + "” — no results. Check the spelling, or try the city or province you were born in." : "Suggestions couldn’t load right now; just type your city and country.";
        ul.appendChild(b);
      } else liste.forEach(function (r, i) {
        var li = D.createElement("li"); li.id = lid + "-" + i; li.setAttribute("role", "option");
        var ust = r.il ? "province · Turkey" : r.ilce ? (r.admin1 + " district · Turkey")
          : [r.admin1 !== r.name ? r.admin1 : "", r.admin2 && r.admin2 !== r.name && r.admin2 !== r.admin1 ? r.admin2 : "", ulkeAdi(r)].filter(Boolean).join(" · ");
        li.appendChild(D.createTextNode(r.name));
        var sm = D.createElement("small"); sm.textContent = ust; li.appendChild(sm);
        li.addEventListener("mousedown", function (e) { e.preventDefault(); sec_(i); });
        ul.appendChild(li);
      });
      sonuc = liste || []; sec = -1;
      ul.style.top = (el.offsetTop + el.offsetHeight + 4) + "px";
      ul.hidden = false; el.setAttribute("aria-expanded", "true");
    }
    function sec_(i) {
      var r = sonuc[i]; if (!r) return;
      var t = etiket(r, sonuc);
      el.value = t; secilen = t;
      durum(s, "✓ Location: " + t, "ok");
      kapat(); tetikle(el);
    }
    el.addEventListener("input", function () {
      var q = el.value.split(",")[0].trim();
      clearTimeout(zam);
      if (el.value !== secilen) durum(s, "");
      if (q.length < 2) { kapat(); return; }
      zam = setTimeout(function () {
        sonSorgu = q;
        ara(q).then(function (l) { if (sonSorgu === q && D.activeElement === el) ciz(l, q); });
      }, 250);
    });
    el.addEventListener("keydown", function (e) {
      if (ul.hidden || !sonuc.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); isaretle(Math.min(sec + 1, sonuc.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); isaretle(Math.max(sec - 1, 0)); }
      else if (e.key === "Enter" && sec >= 0) { e.preventDefault(); sec_(sec); }
      else if (e.key === "Escape") kapat();
    });
    el.addEventListener("blur", function () {
      setTimeout(kapat, 120);
      var v = el.value.trim();
      if (!v || v === secilen) return;
      // Listeden seçilmediyse: haritanın hangi konuma göre çıkacağını önceden göster.
      var parca = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
      ara(parca[0]).then(function (l) {
        if (el.value.trim() !== v || l === null) return;
        if (!l.length) { durum(s, "We couldn’t find that place. Check the spelling or choose one from the list.", "hata"); return; }
        var ULK = { uk: "united kingdom", "u.k.": "united kingdom", england: "united kingdom", usa: "united states", us: "united states", "u.s.": "united states", "u.s.a.": "united states", tr: "turkiye", turkey: "turkiye", abd: "amerika birlesik devletleri", ingiltere: "birlesik krallik" };
        var ek = parca.slice(1).map(function (x) { x = sadeYaz(x); return ULK[x] || x; }), ilk = sadeYaz(parca[0]);
        var ayni = l.filter(function (x) { return x.tam || sadeYaz(x.name) === ilk; });
        if (!ayni.length) ayni = l.filter(function (x) { return sadeYaz(x.name).indexOf(ilk + " ") === 0 || (!x.ilce && !x.il && x.population >= 50000); }).slice(0, 1);
        if (!ayni.length) { durum(s, "We couldn’t find a place with exactly that name. Could you pick one from the list?", "hata"); return; }
        if (ek.length) {
          ayni = ayni.filter(function (x) { var c = [ulkeAdi(x), x.admin1, x.admin2].map(sadeYaz).map(function (u) { return ULK[u] || u; }); return ek.every(function (e) { return c.indexOf(e) >= 0; }); });
          if (!ayni.length) { durum(s, "Please pick your place from the list, so we use exactly the right one."); return; }
        }
        // İl önce gelir; aynı adlı ilçeler birden fazlaysa sorulur; yoksa en kalabalık olanı alınır (sunucu da böyle seçer)
        var r = ayni.filter(function (x) { return x.il; })[0], ilceler_ = ayni.filter(function (x) { return x.ilce; });
        if (!r && ilceler_.length > 1) { durum(s, "“" + parca[0] + "” exists in more than one province. Please pick yours from the list.", "hata"); return; }
        r = r || ilceler_[0] || ayni.slice().sort(function (a, b) { return (b.population || 0) - (a.population || 0); })[0];
        var t = etiket(r, l);
        el.value = t; secilen = t;                    // hangi yerin kullanılacağı kutuda açıkça görünür
        durum(s, "Location found: " + t + (l.length > 1 ? " — if that’s not it, choose from the list." : ""), "ok");
      });
    });
    if (el.value) secilen = el.value;
  }

  function bagla(kok) {
    kok = kok || D;
    var hepsi = kok.querySelectorAll ? kok.querySelectorAll("input[data-dg],input[data-yer]") : [];
    if (!hepsi.length) return;
    css();
    Array.prototype.forEach.call(hepsi, function (el) {
      if (el.__dg) return; el.__dg = 1;
      try {
        if (el.hasAttribute("data-yer")) yerKur(el);
        else if (el.type === "date") tarihKur(el);
        else if (el.type === "time") saatKur(el);
      } catch (e) { /* bileşen çalışmazsa tarayıcının kendi alanı kalır */ }
    });
  }
  window.AYDG = { bagla: bagla };
  bagla(D);
  if (window.MutationObserver) new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) {
      var n = ms[i].addedNodes[j]; if (n.nodeType === 1 && !n.classList.contains("dg-k")) bagla(n.parentNode || n);
    }
  }).observe(D.documentElement, { childList: true, subtree: true });
})();
