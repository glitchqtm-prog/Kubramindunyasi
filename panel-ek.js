/* panel-ek.js — Kozmik Panel'in üyelere özel ek bölümleri.
 * 1) Haritan seni nasıl anlatıyor: Chiron / Ay / Venüs / Lilith burcundan "ayna cümleleri" + hikâye kartı (1080×1920 PNG)
 * 2) Hayatının dönüm yılları (sunucuda NASA/JPL DE440 ile hesaplanır, cihazda saklanır)
 * 3) Doğum günü sürprizi: Güneş'in doğduğun dereceye döndüğü an + yeni yaşın havası
 * 4) Kayıtlı kişiyle ortak hafta
 * 5) Pazartesi e-postası izni
 * panelim.html, panel açılınca window.AYPanelEk.baslat(ctx) çağırır. Yapay zekâ kullanılmaz. */
(function () {
  "use strict";
  var BN = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
  var BDA = ["Koç'ta","Boğa'da","İkizler'de","Yengeç'te","Aslan'da","Başak'ta","Terazi'de","Akrep'te","Yay'da","Oğlak'ta","Kova'da","Balık'ta"];
  var AYL = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  var GUN = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
  var GUNK = ["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];

  /* ---------- ayna cümleleri (her burç için tek, kısa, "ben buyum" cümlesi) ---------- */
  // Her nokta için bir cümle girişi; her burçta 3 cümle, hangisinin çıkacağı noktanın burçtaki derecesine göre seçilir
  // (0-10°, 10-20°, 20-30°). Böylece aynı burçtaki herkese aynı cümle çıkmaz.
  var AYNA = [
    { id: "chiron", nokta: "Chiron", giris: "Beni en çok yoran şey", m: [
      ["hep güçlü olmak zorunda kalmak.","her savaşa tek başıma girmek.","kimse sormadan her şeyi benim halletmem."],
      ["elimdekinin hiç yetmeyecekmiş gibi gelmesi.","kendimi hep sahip olduklarımla ölçmek.","güvende hissetmek için her şeyi kontrol etmek."],
      ["söylediklerimin hep yanlış anlaşılması.","kafamdaki sesi bir türlü susturamamak.","anlatmaya çalışıp yine de anlaşılmamak."],
      ["herkese annelik yapıp kendime yapamamak.","ailemden göremediğim ilgiyi herkese vermek.","kendi evimde bile tam rahat edememek."],
      ["çok uğraşıp yine de görülmemek.","herkesi alkışlayıp kendim için tek alkış duymamak.","sevilmek için hep bir şey yapmam gerekmesi."],
      ["ne yapsam eksik bulunmak.","kendime hiç 'yeter' diyememek.","herkesin işini düzeltip kendiminkine yetişememek."],
      ["herkes rahat etsin diye kendimden vazgeçmek.","kimse kırılmasın diye hep susan ben olmak.","ilişkide hep veren taraf olmak."],
      ["en güvendiğim yerden yara almak.","kimseye tam açılamamak.","her şeyi içimde yaşamak."],
      ["hep umut eden, hep hayal kırıklığına uğrayan ben olmak.","inandığım insanların beni yarı yolda bırakması.","gülerken bile içimin başka yerde olması."],
      ["erken büyümek zorunda kalmak.","zayıf görünmeye hiç iznimin olmaması.","herkesin yükünü sessizce taşımak."],
      ["kalabalığın içinde bile yabancı kalmak.","herkese yetişip hiçbir yere ait hissetmemek.","farklı olduğum için hep biraz dışarıda kalmak."],
      ["herkesin derdini dinleyip benimkini dinleyecek kimseyi bulamamak.","herkesi affedip kendimi affedememek.","hayır diyememek."]] },
    { id: "ay", nokta: "Ay", giris: "Kötü bir günümde", m: [
      ["beni yalnız bırakma ama üstüme de gelme.","biraz sinirimi atmama izin ver, sonra geçer.","beni kısa bir yürüyüşe çıkar, konuşmaya zorlama."],
      ["sessizce yanımda dur, bir çay koy, yeter.","sevdiğim bir yemek her şeyi düzeltir.","beni acele ettirme, kendime gelmem zaman alır."],
      ["benimle konuş, susup gitme.","aklımı dağıtacak bir şey anlat.","bir mesaj at, 'nasılsın' de, o bile yeter."],
      ["sarıl. açıklama isteme.","evde, battaniyenin altında kalmama izin ver.","annemin yemeği gibi bir şey yap bana."],
      ["benim için ne kadar değerli olduğumu söyle.","beni güldür, kendimi yeniden ben gibi hissettir.","yanımda ol ama bana acıyarak bakma."],
      ["yardım et ama nasihat etme.","ortalığı toplamama izin ver, öyle rahatlarım.","sorunu büyütme, çözümü birlikte bulalım."],
      ["sesini yükseltmeden konuşalım.","bana kızmadığını söyle, gerisini hallederim.","güzel bir yere çıkalım, ortam değişsin."],
      ["bana yalan söyleme, gerisini kaldırırım.","her şeyi sorma, anlatmak istediğimde anlatırım.","yanımda olduğunu göster, söylemek yetmez."],
      ["beni sıkıştırma, biraz nefes almama izin ver.","beni bir yerlere götür, yol iyi gelir.","olayı büyütmeden güldür beni."],
      ["zayıf düştüğüm anı kimseye anlatma.","ne yapmam gerektiğini değil, yapabileceğimi söyle.","beni biraz kendi hâlime bırak, toparlanırım."],
      ["biraz uzaklaşmama izin ver, döneceğim.","beni anlamaya çalışma, sadece yargılama.","kalabalık değil, tek bir arkadaş yeter."],
      ["anlamaya çalışma, sadece yanımda ol.","ağlamama izin ver, sonra hafiflerim.","bir şarkı aç, birlikte susalım."]] },
    { id: "venus", nokta: "Venüs", giris: "Beni kaybetmenin en kısa yolu", m: [
      ["ilk adımı hep bana bıraktırmak.","mesajıma saatler sonra dönmek.","beni sıradan biri gibi hissettirmek."],
      ["sözünü tutmamak.","güvenimi bir kere sarsmak.","her şeyi aceleye getirip beni sıkıştırmak."],
      ["sıkıcı olmak.","mesajlarımı cevapsız bırakmak.","anlattığım şeyi dinlemiyormuş gibi yapmak."],
      ["ailemi küçümsemek.","duygularımı abartı bulmak.","zor günümde ortadan kaybolmak."],
      ["beni başkalarının önünde küçük düşürmek.","başkasına benden fazla ilgi göstermek.","özel günlerimi unutmak."],
      ["emeğimi görmemek.","küçük şeyleri umursamamak.","söz verip hiçbirini yapmamak."],
      ["kabalık. hele başkalarının önünde.","her konuyu kavgaya çevirmek.","beni seçeneklerden biri gibi hissettirmek."],
      ["yalan. küçüğü bile.","bir şeyi benden saklamak.","sırrımı başkasına anlatmak."],
      ["beni kısıtlamak, her şeyin hesabını sormak.","hayallerimle dalga geçmek.","beni olduğum yere hapsetmeye çalışmak."],
      ["verdiği sözü unutmak.","geleceğe dair hiçbir plan yapmamak.","beni ciddiye almamak."],
      ["beni değiştirmeye çalışmak.","arkadaşlarımı kıskanmak.","bana nefes alacak alan bırakmamak."],
      ["duygularımla dalga geçmek.","soğuk ve mesafeli davranmak.","romantizmi gereksiz bulmak."]] },
    { id: "lilith", nokta: "Lilith", giris: "Belli etmem ama", m: [
      ["aslında çok öfkeliyim.","beklemekten nefret ediyorum.","ikinci planda kalmak beni deli ediyor."],
      ["istediğim hayatı hak ettiğime hâlâ tam inanamıyorum.","bazı şeyleri kimseyle paylaşmak istemiyorum.","rahatımın bozulmasına hiç tahammülüm yok."],
      ["söylemediğim cümleler söylediklerimden çok daha fazla.","kafamda herkesle saatlerce tartışıyorum.","dinlenmediğimi hissedince içim içimi yiyor."],
      ["bazen ben de birinin bana bakmasını istiyorum.","çok kolay kırılıyorum.","bazı insanlara hâlâ küsüm."],
      ["görülmek istiyorum ve bunu istediğim için utanıyorum.","unutulmaktan çok korkuyorum.","takdir edilmeyince içten içe bozuluyorum."],
      ["kusursuz görünmekten çok yoruldum.","herkesin hatasını görüyorum, sadece susuyorum.","kendimi her gün bir şey için eleştiriyorum."],
      ["herkesle iyiyim ama kimseyle tam rahat değilim.","hayır demek istediğim çok şeye evet dedim.","kavga çıkmasın diye çok şeyi yuttum."],
      ["kıskanıyorum.","hiçbir şeyi unutmuyorum.","bazen herkesi biraz sınıyorum."],
      ["bazen her şeyi bırakıp gitmek istiyorum.","bağlanmaktan biraz korkuyorum.","sıkıldığımda içimden çoktan gitmiş oluyorum."],
      ["güçlü görünmek zorunda olmaktan bıktım.","başarısız olmaktan çok korkuyorum.","ben de bazen birinin her şeyi benim yerime halletmesini istiyorum."],
      ["kimse beni tam anlamıyor gibi geliyor.","bazen insanlardan tamamen uzaklaşmak istiyorum.","kurallara uymak bana çok zor geliyor."],
      ["gerçekten kaçıp gitmek istediğim günler oluyor.","kafamda bambaşka bir hayat yaşıyorum.","insanlara verdiğim şansları kendime hiç vermiyorum."]] }
  ];

  /* ---------- doğum günü: yeni yaşın duygusal havası (yeni yaşın başladığı andaki Ay burcu) ---------- */
  var DG_AY = [
    "Hızlı kararlar ve yeni başlangıçlarla geçen bir yaş; sabrın biraz azalabilir.",
    "Daha sakin, yerleşik bir yaş; para, ev ve huzur ön planda.",
    "Hareketli bir yaş: yeni insanlar, bol mesaj, kurslar ve kısa yolculuklar.",
    "Aile ve ev ön planda; taşınma, yuva kurma ya da aileyle yakınlaşma.",
    "Görünür olacağın, kalbinin sesini dinleyeceğin bir yaş; aşk ve keyif artar.",
    "Düzen kurma yaşı: iş, sağlık ve günlük alışkanlıkların yenilenir.",
    "İlişkilerin yaşı: biriyle yakınlaşmak, bir ilişkiyi tartmak, uzlaşmak.",
    "Derin bir yaş: bir şeyi bitirip yeniden başlamak, güveni yeniden kurmak.",
    "Ufkunu açacak bir yaş: yolculuk, öğrenme, hayata yeni bir bakış.",
    "Emek ve sonuç yaşı: sorumluluk artar ama ektiğini biçersin.",
    "Sürprizli bir yaş: yeni arkadaşlar, beklenmedik değişiklikler, özgürleşme.",
    "Duygusal ve sezgisel bir yaş: dinlenmek, affetmek, iç sesini dinlemek."];

  var C = null;   // bağlam
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function norm(d){ return ((d % 360) + 360) % 360; }
  function n180(d){ return norm(d + 180) - 180; }
  function iso(d){ return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
  function lsAl(k){ try { return JSON.parse(localStorage.getItem(k) || "null"); } catch(e){ return null; } }
  function lsKoy(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function bulunma(ad){ var k = String(ad).toLocaleLowerCase("tr"), v = (k.match(/[aeıioöuü](?=[^aeıioöuü]*$)/) || ["e"])[0], sert = /[fstkçşhp]$/.test(k);
    return (sert ? "t" : "d") + ("aıou".indexOf(v) >= 0 ? "a" : "e"); }
  function burcI(l){ return Math.floor(norm(l) / 30); }

  var css = document.createElement("style");
  css.textContent =
    ".pe-ayna{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:700px){.pe-ayna{grid-template-columns:1fr}}" +
    ".pe-ayna label{display:flex;gap:12px;align-items:flex-start;cursor:pointer;background:rgba(11,16,32,.75);border:1px solid var(--line);border-radius:16px;padding:14px 15px;margin:0}" +
    ".pe-ayna label:hover{border-color:rgba(217,185,106,.55)}.pe-ayna input{width:18px;height:18px;margin:3px 0 0;flex:none;accent-color:#d9b96a}" +
    ".pe-ayna small{display:block;font-family:Georgia,serif;font-style:italic;font-size:14px;color:var(--gold-soft)}" +
    ".pe-ayna b{display:block;font-family:Georgia,serif;font-weight:600;font-size:18px;line-height:1.35;margin:4px 0 3px;color:var(--cream)}" +
    ".pe-ayna em{font-style:normal;font-size:12px;color:var(--mor)}" +
    ".pe-arac{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}" +
    ".pe-arac label{font-size:13px;color:var(--muted);display:flex;gap:6px;align-items:center}" +
    ".pe-onizle{margin-top:14px;display:none;gap:16px;align-items:flex-start;flex-wrap:wrap}.pe-onizle.acik{display:flex}" +
    ".pe-onizle .pe-kart{flex:1 1 100%;width:100%}" +
    ".pe-onizle p{flex:1 1 220px;margin:0;font-size:13.5px;color:var(--muted)}" +
    ".pe-zaman{list-style:none;margin:0;padding:0;position:relative}.pe-zaman::before{content:'';position:absolute;left:56px;top:8px;bottom:8px;width:1px;background:var(--line)}" +
    ".pe-zaman li{display:grid;grid-template-columns:46px 22px 1fr;gap:10px;padding:10px 0}" +
    ".pe-zaman .yas{text-align:right;font-family:Georgia,serif;font-size:20px;color:var(--gold-soft);line-height:1.1}.pe-zaman .yas small{display:block;font-family:'Segoe UI',sans-serif;font-size:10.5px;color:var(--muted)}" +
    ".pe-zaman .nk{width:12px;height:12px;border-radius:50%;margin:5px auto 0;background:#36436e;box-shadow:0 0 0 3px #04060d}" +
    ".pe-zaman li.gecti .nk{background:#6f6290}.pe-zaman li.simdi .nk{background:var(--gold);box-shadow:0 0 0 3px #04060d,0 0 14px var(--gold)}.pe-zaman li.gelecek .nk{background:var(--mor)}" +
    ".pe-zaman b{display:block;font-size:15px}.pe-zaman .tr{font-size:12.5px;color:var(--mor);margin:1px 0 4px}.pe-zaman p{margin:0;font-size:14px;color:#e2d9ee}" +
    ".pe-zaman li.gecti p{color:#bfb5d2}.pe-zaman .rz{display:inline-block;font-size:11px;font-weight:600;border-radius:10px;padding:1px 8px;margin-left:6px;vertical-align:1px}" +
    ".pe-zaman li.simdi .rz{background:var(--gold);color:#2a1e08}.pe-zaman li.gecti .rz{background:#19213a;color:#bfb5d2}.pe-zaman li.gelecek .rz{background:rgba(156,181,240,.18);color:var(--mor)}" +
    ".pe-dg{background:radial-gradient(ellipse at 85% 0%,rgba(217,185,106,.22),transparent 60%),linear-gradient(180deg,rgba(14,22,48,.9),rgba(11,16,32,.9));border:1px solid rgba(217,185,106,.5);border-radius:20px;padding:20px 20px 18px;margin-top:14px}" +
    ".pe-dg .k{font-size:11.5px;letter-spacing:3px;text-transform:uppercase;color:var(--gold)}.pe-dg h2{font-family:Georgia,serif;font-weight:600;font-size:25px;margin:6px 0 4px;color:var(--gold-soft)}" +
    ".pe-dg p{margin:8px 0 0;font-size:15px;color:#ece4f4}.pe-dg .an{font-size:13px;color:var(--muted)}" +
    ".pe-ortak select{background:#060912;color:var(--cream);border:1px solid rgba(217,185,106,.45);border-radius:10px;padding:9px 12px;font:15px 'Segoe UI',system-ui,sans-serif;color-scheme:dark;max-width:100%}" +
    ".pe-ortak table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13.5px}.pe-ortak td,.pe-ortak th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}" +
    ".pe-ortak th{color:var(--gold-soft);font-weight:600;font-size:12px}.pe-ortak tr.iyi td{background:rgba(143,216,176,.07)}.pe-ortak tr.zor td{background:rgba(233,142,162,.07)}" +
    ".pe-ortak .et{font-size:12px;color:var(--muted)}" +
    ".pe-mail{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:rgba(11,16,32,.7);border:1px dashed rgba(217,185,106,.4);border-radius:16px;padding:14px 16px;margin-top:12px}" +
    ".pe-mail b{display:block;font-size:15px}.pe-mail span{font-size:13px;color:var(--muted)}" +
    ".pe-anahtar{position:relative;width:52px;height:30px;flex:none}.pe-anahtar input{opacity:0;width:0;height:0}" +
    ".pe-anahtar i{position:absolute;inset:0;border-radius:20px;background:#19213a;border:1px solid var(--line);cursor:pointer;transition:background .2s}" +
    ".pe-anahtar i::after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#cfc5e0;transition:transform .2s}" +
    ".pe-anahtar input:checked+i{background:linear-gradient(180deg,var(--gold-soft),var(--gold))}.pe-anahtar input:checked+i::after{transform:translateX(22px);background:#2a1e08}" +
    "@media (prefers-reduced-motion:reduce){.pe-anahtar i,.pe-anahtar i::after{transition:none}}";
  document.head.appendChild(css);

  /* ================= 1) AYNA CÜMLELERİ + HİKÂYE KARTI ================= */
  function aynaListe(){
    return AYNA.map(function(a){ var p = C.N.noktalar[a.nokta]; if (!p) return null; var i = burcI(p.lon), d = Math.min(2, Math.floor((norm(p.lon) % 30) / 10));
      return { id: a.id, giris: a.giris, cumle: a.m[i][d], alt: (a.nokta === "Lilith" ? "Kara Ay Lilith" : a.nokta) + " " + BDA[i] }; }).filter(Boolean);
  }
  function aynaCiz(){
    var L = aynaListe(), k = $("peAynaBolum"); if (!k || !L.length) return;
    var secili = lsAl("ay_ayna_secim") || ["chiron","ay","venus","lilith"];
    k.innerHTML = '<div class="pk-bas"><h2>Haritan seni nasıl anlatıyor</h2><p>Doğum haritandaki dört noktadan, sana ait dört cümle</p></div>' +
      '<div class="pe-ayna" id="peAyna">' + L.map(function(x){ return '<label><input type="checkbox" value="' + x.id + '"' + (secili.indexOf(x.id) >= 0 ? " checked" : "") + '><span><small>' + esc(x.giris) + '…</small><b>' + esc(x.cumle) + '</b><em>' + esc(x.alt) + '</em></span></label>'; }).join("") + '</div>' +
      '<div class="pe-arac"><button class="btn" type="button" id="peKartBtn">Hikâye kartımı oluştur</button><label><input type="checkbox" id="peIsim" checked> Adım kartta yazsın</label><span class="not" style="margin:0">Tek cümle seçersen kart o cümleyi büyük yazar.</span></div>' +
      '<div class="pe-onizle" id="peOnizle"><div class="pe-kart" id="peKart" hidden></div><p id="peNot"></p></div>';
    k.classList.remove("gizli");
    $("peAyna").addEventListener("change", function(){ lsKoy("ay_ayna_secim", [].slice.call(this.querySelectorAll("input:checked")).map(function(i){ return i.value; })); });
    $("peKartBtn").onclick = function(){ kartUret(); };
  }
  function kartUret(){
    var L = aynaListe(), sec = [].slice.call(document.querySelectorAll("#peAyna input:checked")).map(function(i){ return i.value; });
    var S = L.filter(function(x){ return sec.indexOf(x.id) >= 0; });
    if (!S.length){ $("peOnizle").classList.add("acik"); $("peNot").textContent = "Karta koymak için en az bir cümle seç."; return; }
    $("peKartBtn").disabled = true; $("peKartBtn").textContent = "Kartın hazırlanıyor…";
    ciz(S);
  }
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=9"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  function ciz(S){
    var ad = ($("peIsim") && $("peIsim").checked) ? (C.prof.name || "").split(" ")[0] : "", np = C.N.noktalar || {}, kap = $("peKart");
    $("peOnizle").classList.add("acik"); $("peNot").textContent = "";
    function bitti(){ $("peKartBtn").disabled = false; $("peKartBtn").textContent = "Hikâye kartımı oluştur"; }
    kartBetik().then(function(){
      var K = window.AYKART, no = function(a){ return np[a] ? Math.floor(norm(np[a].lon) / 30) : null; }, g = no("Güneş"), a = no("Ay"), y = no("Yükselen"); if (g == null) g = 0; if (a == null) a = g; if (y == null) y = a;
      var der = ["Güneş","Ay","Merkür","Venüs","Mars","Jüpiter","Satürn","Uranüs","Neptün","Plüton"].filter(function(k){ return np[k]; }).map(function(k){ return norm(np[k].lon); }), tek = S.length === 1;
      return K.yerlestir(kap, K.kart({ fig: [g], renk: [K.R[g][0], K.R[g][1], K.R[a][2], K.R[y][3], K.R[y][2]], der: der, as: np["Yükselen"] ? np["Yükselen"].lon : null, kuc: "Haritama göre", buyuk: ad || "Ben", buyuk2: ad ? "böyle biri" : "böyleyim", duzen: tek ? null : { cy: 830, bh: 440, y: 1160 }, soz: tek ? S[0].cumle : "", liste: tek ? null : S.map(function(t){ return { ust: t.giris + "…", metin: t.cumle }; }), not: tek ? [S[0].alt] : [], soru: "seninki ne?" }, "/nadir-kart/"), "Haritama göre ben", "haritam-astroyuvam.jpg", "panel_kart").then(bitti);
    }).catch(bitti);
  }

  /* ================= 2) HAYATININ DÖNÜM YILLARI ================= */
  function donum(){
    var k = $("peDonumBolum"); if (!k) return;
    var p = C.prof, anahtar = [p.birthDate, p.birthTime, p.birthPlace].join("|"), c = lsAl("ay_donum_v2");
    function ciz(j){
      if (!j || !j.ok || !j.olaylar || !j.olaylar.length) return;
      var bugun = iso(new Date()), yil = 365.25 * 864e5;
      var sira = j.olaylar.map(function(o){
        var ilk = new Date(o.ilk), son = new Date(o.son), durum = bugun < iso(new Date(ilk.getTime() - .5 * yil)) ? "gelecek" : bugun > iso(new Date(son.getTime() + .5 * yil)) ? "gecti" : "simdi";
        var fark = (ilk - new Date()) / yil, rz = durum === "simdi" ? "şu an bu dönemdesin" : durum === "gecti" ? "geride kaldı" : (fark < 1 ? Math.max(1, Math.round(fark * 12)) + " ay sonra" : Math.round(fark) + " yıl sonra");
        var tarih = AYL[ilk.getMonth()] + " " + ilk.getFullYear() + (o.son !== o.ilk && son.getFullYear() * 12 + son.getMonth() !== ilk.getFullYear() * 12 + ilk.getMonth() ? " – " + AYL[son.getMonth()] + " " + son.getFullYear() : "");
        return '<li class="' + durum + '"><div class="yas">' + Math.floor(o.yas) + '<small>yaş</small></div><i class="nk"></i><div><b>' + esc(o.baslik) + '<span class="rz">' + rz + '</span></b><div class="tr">' + tarih + '</div><p>' + esc(o.metin) + (durum === "gecti" ? " <em style='color:var(--gold-soft);font-style:normal'>O yıllarda neler olmuştu, bir hatırla.</em>" : "") + '</p></div></li>';
      }).join("");
      k.innerHTML = '<div class="pk-bas"><h2>Hayatının dönüm yılları</h2><p>Yavaş gezegenler doğduğun andaki yerlerine döndüğünde hayat yön değiştirir</p></div><ol class="pe-zaman">' + sira + '</ol>';
      k.classList.remove("gizli");
    }
    if (c && c.k === anahtar && c.v && c.v.ok) return ciz(c.v);
    var body = { birthDate: p.birthDate, birthPlace: p.birthPlace }; if (p.birthTime) body.birthTime = p.birthTime.slice(0,5);
    fetch(C.api + "/api/donum-yillari", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(function(j){ if (j && j.ok) lsKoy("ay_donum_v2", { k: anahtar, v: j }); ciz(j); }).catch(function(){});
  }

  /* ================= 3) DOĞUM GÜNÜ SÜRPRİZİ ================= */
  function dogumGunu(){
    var k = $("peDgBolum"), gun = C.N.noktalar["Güneş"]; if (!k || !gun) return;
    var bd = C.prof.birthDate.split("-"), simdi = new Date(), y = simdi.getFullYear();
    var adaylar = [y - 1, y, y + 1].map(function(yy){ return new Date(yy, +bd[1] - 1, +bd[2], 12); });
    var dg = adaylar.filter(function(d){ var f = (d - simdi) / 864e5; return f <= 30 && f >= -14; })[0];
    if (!dg) return;
    // Güneş'in doğduğun dereceye tam döndüğü an (güneş dönüşü)
    function f(t){ return n180(C.A.SunPosition(t).elon - gun.lon); }
    var a = new Date(dg.getTime() - 3 * 864e5), b = new Date(dg.getTime() + 3 * 864e5), fa = f(a);
    if (Math.sign(fa) === Math.sign(f(b))) return;
    for (var i = 0; i < 40; i++){ var m = new Date((a.getTime() + b.getTime()) / 2), fm = f(m); if (Math.sign(fm) === Math.sign(fa)){ a = m; fa = fm; } else b = m; }
    var an = new Date((a.getTime() + b.getTime()) / 2), ml = C.lon("Moon", an), jl = C.lon("Jupiter", an), jev = C.evBul(C.N, jl);
    var bugunGece = new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()), dgGece = new Date(dg.getFullYear(), dg.getMonth(), dg.getDate());
    var yas = dg.getFullYear() - +bd[0], kalan = Math.round((dgGece - bugunGece) / 864e5);
    var bas = kalan > 0 ? kalan + " gün sonra yeni yaşına giriyorsun" : kalan === 0 ? "Doğum günün kutlu olsun ✦" : "Yeni yaşın kutlu olsun ✦";
    var saat = String(an.getHours()).padStart(2,"0") + ":" + String(an.getMinutes()).padStart(2,"0");
    k.innerHTML = '<div class="pe-dg"><div class="k">🎂 ' + yas + '. yaşın</div><h2>' + bas + '</h2>' +
      '<div class="an">Güneş, doğduğun dereceye ' + an.getDate() + " " + AYL[an.getMonth()] + " " + an.getFullYear() + ", saat " + saat + "'te dönüyor (bu cihazın saatiyle). Yeni yaşın tam o an başlıyor.</div>" +
      '<p><b style="color:var(--gold-soft)">Yeni yaşın havası:</b> ' + DG_AY[burcI(ml)] + ' <span class="an">(o an Ay ' + BDA[burcI(ml)] + ')</span></p>' +
      '<p><b style="color:var(--gold-soft)">Bu yaşta şansının yüzü:</b> Jüpiter senin ' + jev + '. evinde, yani ' + esc(C.EVS[jev]) + '.</p>' +
      '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/solar-return-analizi">Yeni yaşının tam haritası →</a><span class="not" style="margin:0;align-self:center">Solar Return raporu: yeni yaşının 12 ayını ay ay anlatır.</span></div></div>';
    k.classList.remove("gizli");
  }

  /* ================= 4) KAYITLI KİŞİYLE ORTAK HAFTA ================= */
  var PUAN = [0, 1, 1, 1, 2, 3, 0, 3, 0, 1, 0, 2, -2];
  var ORTAK_ET = { iyi: "Birlikte vakit geçirmek için çok uygun", orta: "Sakin, olağan bir gün", zor: "Duygular hassas; tartışmayı büyütmeyin" };
  function ortak(){
    var k = $("peOrtakBolum"); if (!k || !C.sb) return;
    C.sb.from("charts").select("*").order("created_at", { ascending: true }).then(function(r){
      var L = (r && r.data || []).filter(function(x){ return x && x.birth_date && x.birth_place; });
      if (!L.length){
        k.innerHTML = '<div class="pk-bas"><h2>Sevdiğinle bu hafta</h2><p>Kayıtlı kişilerinden biriyle ortak günlerinizi gör</p></div><div class="bos">Henüz kayıtlı kimse yok. <a href="/profil#peopleCard">Hesabından</a> sevgilini, eşini ya da en yakın arkadaşını ekle; burada ikinizin haftası görünsün.</div>';
        k.classList.remove("gizli"); return;
      }
      var son = lsAl("ay_ortak_son");
      k.innerHTML = '<div class="pk-bas"><h2>Sevdiğinle bu hafta</h2><p>Yedi gün, ikinizin haritasına göre</p></div><div class="pe-ortak"><select id="peKisi" aria-label="Kişi seç">' + L.map(function(x, i){ return '<option value="' + i + '"' + (son === x.id ? " selected" : "") + '>' + esc(x.name || "İsimsiz") + '</option>'; }).join("") + '</select><div id="peOrtakSonuc"><div class="not">Hesaplanıyor…</div></div></div>';
      k.classList.remove("gizli");
      function sec(){ var x = L[+$("peKisi").value]; lsKoy("ay_ortak_son", x.id); hesapla(x); }
      $("peKisi").onchange = sec; sec();
    }, function(){});
  }
  function hesapla(x){
    var anahtar = [x.birth_date, x.birth_time || "", x.birth_place].join("|"), c = lsAl("ay_kisi2_" + anahtar);
    function ciz(j){
      var O = C.hazirla(j), ad = (x.name || "O").split(" ")[0], satir = [], bugun = new Date();
      for (var i = 0; i < 7; i++){
        var d = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + i, 12), ml = C.lon("Moon", d), e1 = C.evBul(C.N, ml), e2 = C.evBul(O, ml), p = PUAN[e1] + PUAN[e2];
        satir.push({ d: d, e1: e1, e2: e2, p: p });
      }
      var enIyi = satir.slice().sort(function(a, b){ return b.p - a.p; })[0], enZor = satir.slice().sort(function(a, b){ return a.p - b.p; })[0];
      var tur = function(s){ return s === enIyi && s.p >= 3 ? "iyi" : s === enZor && s.p <= 0 ? "zor" : "orta"; };
      var gAd = function(d){ return iso(d) === iso(bugun) ? "Bugün" : GUN[d.getDay()]; };
      var renkE = ["","k","p","k","e","a","p","a","e","k","p","k","e"], buyuk = function(s){ return s.charAt(0).toLocaleUpperCase("tr") + s.slice(1); };
      $("peOrtakSonuc").innerHTML = '<div class="pk-ort-oz">' + (enIyi.p >= 3 ? '<div class="iyi"><small>En güzel gününüz</small><b>' + gAd(enIyi.d) + '</b></div>' : "") + (enZor.p <= 0 ? '<div class="zor"><small>Tartışma çıkmasın</small><b>' + gAd(enZor.d) + '</b></div>' : "") + '</div>' +
        '<ol class="pk-ort">' + satir.map(function(s){ var t = tur(s);
          return '<li class="' + t + '"><span class="g"><small>' + GUNK[s.d.getDay()] + '</small>' + s.d.getDate() + '</span><div><i class="he he-' + renkE[s.e1] + '"></i><span>Sen</span><b>' + esc(buyuk(C.GUNET[s.e1])) + '</b></div><div><i class="he he-' + renkE[s.e2] + '"></i><span>' + esc(ad) + '</span><b>' + esc(buyuk(C.GUNET[s.e2])) + '</b></div></li>'; }).join("") + '</ol>' +
        (O.saat ? "" : '<div class="not">' + esc(ad) + ' için doğum saati kayıtlı olmadığından evleri Güneş burcuna göre yaklaşık hesaplandı.</div>');
    }
    if (c && c.ok) return ciz(c);
    var body = { birthDate: x.birth_date, birthPlace: x.birth_place }; if (x.birth_time) body.birthTime = String(x.birth_time).slice(0,5);
    fetch(C.api + "/api/harita", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(function(j){ if (!j || !j.ok) throw 0; delete j.cark; lsKoy("ay_kisi2_" + anahtar, { ok: true, gezegenler: j.gezegenler, yukselen: j.yukselen, mc: j.mc, evler: j.evler }); ciz(j); })
      .catch(function(){ $("peOrtakSonuc").innerHTML = '<div class="not">Şu an hesaplanamadı, birazdan tekrar dener misin?</div>'; });
  }

  /* ================= 5) PAZARTESİ E-POSTASI İZNİ ================= */
  function mail(){
    var k = $("peMail"); if (!k || !C.sb || !C.kullanici) return;
    var m = C.kullanici.user_metadata || {}, acik = m.weekly_mail === true;
    k.innerHTML = '<div class="pe-mail"><div><b>Her pazartesi haftanı e-postayla gönderelim mi?</b><span>Haftanın gün gün özeti, haritana göre. İstediğin an buradan ya da e-postadaki bağlantıdan kapatabilirsin.</span></div><label class="pe-anahtar"><input type="checkbox" id="peMailA"' + (acik ? " checked" : "") + ' aria-label="Pazartesi e-postası"><i></i></label></div><div class="not" id="peMailN"></div>';
    var yAcik = m.news_mail === true;
    k.innerHTML += '<div class="pe-mail"><div><b>Yeniliklerden haberdar olmak ister misin?</b><span>Sitemize yeni bir özellik ya da rapor geldiğinde ara sıra kısa bir e-posta gönderelim. İstediğin an buradan ya da e-postadaki bağlantıdan kapatabilirsin.</span></div><label class="pe-anahtar"><input type="checkbox" id="peYeniA"' + (yAcik ? " checked" : "") + ' aria-label="Yenilik e-postaları"><i></i></label></div><div class="not" id="peYeniN"></div>';
    k.classList.remove("gizli");
    $("peYeniA").onchange = function(){ var v = this.checked, el = this; $("peYeniN").textContent = "Kaydediliyor…";
      C.sb.auth.updateUser({ data: { news_mail: v, news_mail_onay: v ? new Date().toISOString() : null } }).then(function(r){
        if (r && r.error){ el.checked = !v; $("peYeniN").textContent = "Kaydedilemedi, tekrar dener misin?"; return; }
        $("peYeniN").textContent = v ? "Tamam ✦ Yeni bir şey olduğunda ilk sen duyacaksın." : "Kapatıldı. Yenilik e-postası gelmeyecek.";
        if (window.gtag) gtag("event", v ? "yenilik_mail_ac" : "yenilik_mail_kapat");
      }); };
    $("peMailA").onchange = function(){ var v = this.checked, el = this; $("peMailN").textContent = "Kaydediliyor…";
      C.sb.auth.updateUser({ data: { weekly_mail: v, weekly_mail_onay: v ? new Date().toISOString() : null } }).then(function(r){
        if (r && r.error){ el.checked = !v; $("peMailN").textContent = "Kaydedilemedi, tekrar dener misin?"; return; }
        $("peMailN").textContent = v ? "Tamam ✦ İlk e-postan pazartesi sabahı gelecek." : "Kapatıldı. Artık e-posta gelmeyecek.";
        if (window.gtag) gtag("event", v ? "haftalik_mail_ac" : "haftalik_mail_kapat");
      }); };
  }

  window.AYPanelEk = { baslat: function(ctx){ C = ctx;
    [dogumGunu, aynaCiz, ortak, mail, donum].forEach(function(fn){ try { fn(); } catch(e){ if (window.console) console.warn("panel-ek", e); } });
  } };
})();
