/* /glitchqtm-prog/Kubramindunyasi/onizleme-en/panel-ek.js — Kozmik Panel'in üyelere özel ek bölümleri.
 * 1) Haritan seni nasıl anlatıyor: Chiron / Ay / Venüs / Lilith burcundan "ayna cümleleri" + hikâye kartı (1080×1920 PNG)
 * 2) Hayatının dönüm yılları (sunucuda Swiss Ephemeris ile hesaplanır, cihazda saklanır)
 * 3) Doğum günü sürprizi: Güneş'in doğduğun dereceye döndüğü an + yeni yaşın havası
 * 4) Kayıtlı kişiyle ortak hafta
 * 5) Pazartesi e-postası izni
 * /glitchqtm-prog/Kubramindunyasi/onizleme-en/en/my-cosmic-panel.html, panel açılınca window.AYPanelEk.baslat(ctx) çağırır. Yapay zekâ kullanılmaz. */
(function () {
  "use strict";
  var BN = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
  var BDA = ["in Aries","in Taurus","in Gemini","in Cancer","in Leo","in Virgo","in Libra","in Scorpio","in Sagittarius","in Capricorn","in Aquarius","in Pisces"];
  var AYL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var GUN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var GUNK = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  /* ---------- ayna cümleleri (her burç için tek, kısa, "ben buyum" cümlesi) ---------- */
  // Her nokta için bir cümle girişi; her burçta 3 cümle, hangisinin çıkacağı noktanın burçtaki derecesine göre seçilir
  // (0-10°, 10-20°, 20-30°). Böylece aynı burçtaki herkese aynı cümle çıkmaz.
  var AYNA = [
    { id: "chiron", nokta: "Chiron", giris: "What wears me out the most", m: [
      ["having to be the strong one all the time.","going into every battle alone.","handling everything before anyone even asks."],
      ["feeling like what I have will never be enough.","measuring myself by what I own.","needing to control everything just to feel safe."],
      ["always being misunderstood.","never being able to quiet the voice in my head.","trying to explain and still not being understood."],
      ["mothering everyone but myself.","giving everyone the care I never got at home.","not feeling fully at ease even in my own home."],
      ["working so hard and still going unseen.","cheering everyone on and never hearing a single cheer for me.","feeling I always have to do something to be loved."],
      ["being found lacking no matter what I do.","never being able to tell myself “that’s enough.”","fixing everyone’s work and never catching up on mine."],
      ["giving myself up so everyone else is comfortable.","always being the one who stays quiet so no one gets hurt.","always being the one who gives in a relationship."],
      ["getting hurt by the very person I trusted most.","never fully opening up to anyone.","keeping everything bottled up inside."],
      ["always hoping and always ending up disappointed.","the people I believed in leaving me halfway.","my mind being somewhere else even when I’m laughing."],
      ["having to grow up too early.","never being allowed to look weak.","quietly carrying everyone’s load."],
      ["feeling like a stranger even in a crowd.","showing up for everyone and belonging nowhere.","always standing a little outside for being different."],
      ["listening to everyone’s troubles with no one to listen to mine.","forgiving everyone but myself.","not being able to say no."]] },
    { id: "ay", nokta: "Ay", giris: "On a bad day", m: [
      ["don’t leave me alone, but don’t crowd me either.","let me blow off some steam, it’ll pass.","take me for a short walk, don’t make me talk."],
      ["just sit with me quietly and make me a cup of tea.","my favorite food fixes everything.","don’t rush me, I need time to come back to myself."],
      ["talk to me, don’t go silent on me.","tell me something to take my mind off it.","just text me “how are you?”, even that’s enough."],
      ["hug me. don’t ask for explanations.","let me stay home under a blanket.","make me something like my mom’s cooking."],
      ["tell me how much I mean to you.","make me laugh, help me feel like me again.","be there, but don’t look at me with pity."],
      ["help me, but skip the advice.","let me tidy up, that’s how I calm down.","don’t make it bigger, let’s find a fix together."],
      ["let’s talk without raising our voices.","tell me you’re not mad at me, I’ll handle the rest.","let’s go somewhere nice for a change of scene."],
      ["don’t lie to me, I can handle the rest.","don’t ask about everything, I’ll talk when I’m ready.","show me you’re there, saying it isn’t enough."],
      ["don’t box me in, give me room to breathe.","take me somewhere, the road always helps.","make me laugh without making a big deal of it."],
      ["don’t tell anyone about the moment I fell apart.","tell me what I can do, not what I should do.","leave me to myself for a while, I’ll pull it together."],
      ["let me step away for a bit, I’ll come back.","don’t try to figure me out, just don’t judge me.","not a crowd, one friend is enough."],
      ["don’t try to understand, just be there.","let me cry, I’ll feel lighter after.","put on a song and let’s be quiet together."]] },
    { id: "venus", nokta: "Venüs", giris: "The fastest way to lose me", m: [
      ["always leaving the first move to me.","answering my message hours later.","making me feel ordinary."],
      ["breaking your word.","shaking my trust even once.","rushing everything and cornering me."],
      ["being boring.","leaving my messages on read.","acting like you’re not listening to what I say."],
      ["looking down on my family.","calling my feelings overdramatic.","disappearing when I’m having a hard time."],
      ["embarrassing me in front of others.","paying more attention to someone else than to me.","forgetting the days that matter to me."],
      ["not seeing the effort I put in.","not caring about the little things.","making promises and keeping none of them."],
      ["rudeness. especially in front of other people.","turning every topic into a fight.","making me feel like one option among many."],
      ["lying. even a little.","hiding something from me.","telling my secret to someone else."],
      ["restricting me and making me account for everything.","making fun of my dreams.","trying to keep me stuck where I am."],
      ["forgetting a promise you made.","never making any plans for the future.","not taking me seriously."],
      ["trying to change me.","being jealous of my friends.","leaving me no room to breathe."],
      ["mocking my feelings.","being cold and distant.","thinking romance is pointless."]] },
    { id: "lilith", nokta: "Lilith", giris: "I don’t show it, but", m: [
      ["I’m actually really angry.","I hate waiting.","being second best drives me crazy."],
      ["I still don’t fully believe I deserve the life I want.","there are things I don’t want to share with anyone.","I can’t stand having my peace disturbed."],
      ["the things I don’t say far outnumber the things I do.","I argue with everyone for hours in my head.","feeling unheard eats me up inside."],
      ["sometimes I want someone to take care of me too.","I get hurt very easily.","I’m still not speaking to some people."],
      ["I want to be seen, and I’m embarrassed that I want it.","I’m terrified of being forgotten.","when I’m not appreciated, it quietly gets to me."],
      ["I’m so tired of trying to look perfect.","I notice everyone’s mistakes, I just keep quiet.","I criticize myself for something every single day."],
      ["I get along with everyone, but I’m fully at ease with no one.","I’ve said yes to so many things I wanted to say no to.","I’ve swallowed a lot just to avoid a fight."],
      ["I get jealous.","I never forget anything.","sometimes I test everyone a little."],
      ["sometimes I want to drop everything and leave.","I’m a little scared of getting attached.","when I’m bored, part of me has already left."],
      ["I’m sick of having to look strong.","I’m really afraid of failing.","sometimes I want someone to handle everything for me too."],
      ["no one seems to really get me.","sometimes I want to pull away from people completely.","following rules is really hard for me."],
      ["there are days I truly want to run away.","I live a completely different life in my head.","I never give myself the chances I give other people."]] }
  ];

  /* ---------- doğum günü: yeni yaşın duygusal havası (yeni yaşın başladığı andaki Ay burcu) ---------- */
  var DG_AY = [
    "A year of quick decisions and fresh starts; your patience may run a little short.",
    "A calmer, more settled year, with money, home and peace of mind in focus.",
    "A busy year: new people, lots of messages, classes and short trips.",
    "Family and home take center stage: a move, building a nest or growing closer to family.",
    "A year to be seen and to follow your heart; love and pleasure grow.",
    "A year for getting organized: your work, health and daily habits get a refresh.",
    "A year of relationships: getting close to someone, weighing a relationship, finding middle ground.",
    "A deep year: ending something and starting over, rebuilding trust.",
    "A year that widens your horizons: travel, learning and a new outlook on life.",
    "A year of effort and results: more responsibility, but you reap what you sow.",
    "A year full of surprises: new friends, unexpected changes and a sense of freedom.",
    "An emotional, intuitive year: resting, forgiving and listening to your inner voice."];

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
    ".pe-onizle img{width:200px;max-width:46vw;border-radius:14px;border:1px solid var(--line);box-shadow:0 16px 40px rgba(0,0,0,.5)}" +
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
      return { id: a.id, giris: a.giris, cumle: a.m[i][d], alt: (a.nokta === "Lilith" ? "Black Moon Lilith" : a.nokta) + " " + BDA[i] }; }).filter(Boolean);
  }
  function aynaCiz(){
    var L = aynaListe(), k = $("peAynaBolum"); if (!k || !L.length) return;
    var secili = lsAl("ay_ayna_secim") || ["chiron","ay","venus","lilith"];
    k.innerHTML = '<div class="bolum-b"><h2>How your chart describes you</h2><span>Four sentences that are yours, from four points in your birth chart</span></div>' +
      '<div class="pe-ayna" id="peAyna">' + L.map(function(x){ return '<label><input type="checkbox" value="' + x.id + '"' + (secili.indexOf(x.id) >= 0 ? " checked" : "") + '><span><small>' + esc(x.giris) + '…</small><b>' + esc(x.cumle) + '</b><em>' + esc(x.alt) + '</em></span></label>'; }).join("") + '</div>' +
      '<div class="pe-arac"><button class="btn" type="button" id="peKartBtn">📤 Create my story card</button><label><input type="checkbox" id="peIsim" checked> Show my name on the card</label><span class="not" style="margin:0">Pick just one sentence and the card will show it large.</span></div>' +
      '<div class="pe-onizle" id="peOnizle"><img id="peImg" alt="Story card preview" width="200" height="356"><p id="peNot"></p></div>';
    k.classList.remove("gizli");
    $("peAyna").addEventListener("change", function(){ lsKoy("ay_ayna_secim", [].slice.call(this.querySelectorAll("input:checked")).map(function(i){ return i.value; })); });
    $("peKartBtn").onclick = function(){ kartUret(); };
  }
  function satirla(ctx, metin, genislik){
    var kel = String(metin).split(" "), sat = [], cur = "";
    kel.forEach(function(w){ var t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > genislik && cur){ sat.push(cur); cur = w; } else cur = t; });
    if (cur) sat.push(cur); return sat;
  }
  // Kart için zarif başlık yazı tipi (yalnızca kart oluşturulurken yüklenir; gelmezse Georgia kullanılır)
  var FONT_SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif", FONT_SANS = "'Segoe UI', Roboto, Arial, sans-serif";
  function fontHazir(){
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    if (!document.getElementById("pe-font")) { var l = document.createElement("link"); l.id = "pe-font"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&display=swap"; document.head.appendChild(l); }
    var bekle = Promise.all(["700 90px 'Playfair Display'", "italic 500 40px 'Playfair Display'", "500 60px 'Playfair Display'"].map(function(f){ return document.fonts.load(f, "ĞŞİçğış"); }));
    return Promise.race([bekle, new Promise(function(r){ setTimeout(r, 2500); })]).catch(function(){});
  }
  function altin(x, x0, y0, x1, y1){ var g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#f6e3ad"); g.addColorStop(.45, "#d6ad5c"); g.addColorStop(.7, "#f3dc9c"); g.addColorStop(1, "#b98f43"); return g; }
  function arkaPlan(x, W, H){
    x.fillStyle = "#040509"; x.fillRect(0, 0, W, H);
    // bulutsular
    [[.18,.16,760,"rgba(52,78,140,.55)"],[.9,.48,820,"rgba(110,40,96,.38)"],[.3,.78,760,"rgba(39,63,117,.5)"],[.75,.95,600,"rgba(120,70,40,.18)"],[.5,.2,460,"rgba(217,185,106,.13)"]].forEach(function(n){
      var g = x.createRadialGradient(n[0]*W, n[1]*H, 0, n[0]*W, n[1]*H, n[2]); g.addColorStop(0, n[3]); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    // yıldızlar (her kartta aynı desen)
    var t = 11; function r(){ t = (t * 9301 + 49297) % 233280; return t / 233280; }
    for (var i = 0; i < 260; i++){ var sx = r() * W, sy = r() * H, sr = Math.pow(r(), 3) * 2.6 + .35; x.globalAlpha = .18 + r() * .6; x.fillStyle = r() > .85 ? "#f3dc9c" : "#efe6ff"; x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fill(); }
    x.globalAlpha = 1;
    // parıltılar yalnızca kenar boşluklarında (yazıların üstüne gelmesin)
    [[150,210,12],[930,250,9],[38,760,8],[1044,900,10],[40,1300,9],[1042,1480,8],[150,1690,10],[930,1660,12]].forEach(function(q){ parilti(x, q[0], q[1], q[2], .7); });
    // ince kumlanma
    var n = document.createElement("canvas"); n.width = n.height = 160; var nx = n.getContext("2d"), im = nx.createImageData(160, 160);
    for (var q = 0; q < im.data.length; q += 4){ var v = r() * 255; im.data[q] = im.data[q+1] = im.data[q+2] = v; im.data[q+3] = 9; }
    nx.putImageData(im, 0, 0); x.fillStyle = x.createPattern(n, "repeat"); x.fillRect(0, 0, W, H);
  }
  function parilti(x, cx, cy, s, a){
    x.save(); x.globalAlpha = a; var g = x.createRadialGradient(cx, cy, 0, cx, cy, s * 1.6); g.addColorStop(0, "rgba(255,240,200,.9)"); g.addColorStop(1, "rgba(255,240,200,0)");
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, s * 1.6, 0, 7); x.fill();
    x.fillStyle = "#fff6dc"; x.beginPath(); x.moveTo(cx, cy - s); x.quadraticCurveTo(cx, cy, cx + s * .22, cy); x.quadraticCurveTo(cx, cy, cx, cy + s); x.quadraticCurveTo(cx, cy, cx - s * .22, cy); x.quadraticCurveTo(cx, cy, cx, cy - s); x.fill();
    x.beginPath(); x.moveTo(cx - s * .7, cy); x.quadraticCurveTo(cx, cy, cx, cy + s * .16); x.quadraticCurveTo(cx, cy, cx + s * .7, cy); x.quadraticCurveTo(cx, cy, cx, cy - s * .16); x.quadraticCurveTo(cx, cy, cx - s * .7, cy); x.fill();
    x.restore();
  }
  function yuvarlak(x, l, t, w, h, r){ x.beginPath(); x.moveTo(l + r, t); x.lineTo(l + w - r, t); x.arcTo(l + w, t, l + w, t + r, r); x.lineTo(l + w, t + h - r); x.arcTo(l + w, t + h, l + w - r, t + h, r); x.lineTo(l + r, t + h); x.arcTo(l, t + h, l, t + h - r, r); x.lineTo(l, t + r); x.arcTo(l, t, l + r, t, r); x.closePath(); }
  function cerceve(x, W, H){
    var a = 60, b = 80;
    yuvarlak(x, a, a, W - 2 * a, H - 2 * a, 26); x.strokeStyle = altin(x, 0, 0, W, H); x.lineWidth = 3; x.stroke();
    yuvarlak(x, b, b, W - 2 * b, H - 2 * b, 16); x.strokeStyle = "rgba(217,185,106,.32)"; x.lineWidth = 1.2; x.stroke();
    // köşe süsleri: ince köşe çizgileri + küçük elmas
    [[b, b, 1, 1], [W - b, b, -1, 1], [b, H - b, 1, -1], [W - b, H - b, -1, -1]].forEach(function(k){
      var cx = k[0] + k[2] * 26, cy = k[1] + k[3] * 26;
      x.strokeStyle = "rgba(231,207,149,.75)"; x.lineWidth = 1.6; x.beginPath();
      x.moveTo(cx, cy + k[3] * 70); x.lineTo(cx, cy); x.lineTo(cx + k[2] * 70, cy); x.stroke();
      x.fillStyle = "#e7cf95"; x.beginPath(); x.moveTo(cx, cy - 7); x.lineTo(cx + 7, cy); x.lineTo(cx, cy + 7); x.lineTo(cx - 7, cy); x.closePath(); x.fill();
    });
  }
  function kemer(x, W, H, ic, renk, kalin){
    var L = ic, R = W - ic, T = ic + (W - 2 * ic) / 2, B = H - ic, rr = (W - 2 * ic) / 2;
    x.beginPath(); x.moveTo(L, B); x.lineTo(L, T); x.arc(W / 2, T, rr, Math.PI, 0); x.lineTo(R, B); x.closePath(); x.strokeStyle = renk; x.lineWidth = kalin; x.stroke();
  }
  function cark(x, cx, cy, R){
    x.save(); x.globalAlpha = .2; x.strokeStyle = "#d9b96a";
    [R, R * .86, R * .62].forEach(function(rr, i){ x.lineWidth = i ? 1 : 1.6; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); });
    for (var i = 0; i < 72; i++){ var a = i * Math.PI / 36, uz = i % 6 === 0 ? R * .62 : R * (i % 3 === 0 ? .9 : .94); x.lineWidth = i % 6 === 0 ? 1.4 : 1; x.beginPath(); x.moveTo(cx + Math.cos(a) * uz, cy + Math.sin(a) * uz); x.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); x.stroke(); }
    for (var k = 0; k < 12; k++){ var b = (k + .5) * Math.PI / 6; x.fillStyle = "#e7cf95"; x.beginPath(); x.arc(cx + Math.cos(b) * R * .74, cy + Math.sin(b) * R * .74, 3.2, 0, 7); x.fill(); }
    x.restore();
  }
  function hilal(x, cx, cy, r){
    x.save(); x.fillStyle = altin(x, cx - r, cy - r, cx + r, cy + r); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(cx + r * .42, cy - r * .18, r * .86, 0, 7); x.fill(); x.restore();
  }
  function ayrac(x, cx, cy, w){
    x.save(); x.strokeStyle = "rgba(217,185,106,.55)"; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(cx - w, cy); x.lineTo(cx - 22, cy); x.moveTo(cx + 22, cy); x.lineTo(cx + w, cy); x.stroke();
    x.fillStyle = "#e7cf95"; x.beginPath(); x.moveTo(cx, cy - 11); x.lineTo(cx + 11, cy); x.lineTo(cx, cy + 11); x.lineTo(cx - 11, cy); x.closePath(); x.fill();
    [-1, 1].forEach(function(sg){ x.beginPath(); x.arc(cx + sg * (w + 8), cy, 3.5, 0, 7); x.fill(); });
    x.restore();
  }
  function harfAralik(x, metin, cx, y, aralik){
    var top = 0, h = metin.split(""); h.forEach(function(c){ top += x.measureText(c).width + aralik; }); top -= aralik;
    var px = cx - top / 2; x.textAlign = "left"; h.forEach(function(c){ x.fillText(c, px, y); px += x.measureText(c).width + aralik; }); x.textAlign = "center";
  }
  function kartUret(){
    var L = aynaListe(), sec = [].slice.call(document.querySelectorAll("#peAyna input:checked")).map(function(i){ return i.value; });
    var S = L.filter(function(x){ return sec.indexOf(x.id) >= 0; });
    if (!S.length){ $("peOnizle").classList.add("acik"); $("peNot").textContent = "Pick at least one sentence to put on the card."; return; }
    $("peKartBtn").disabled = true; $("peKartBtn").textContent = "Making your card…";
    fontHazir().then(function(){ ciz(S); });
  }
  function ciz(S){
    var W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d");
    arkaPlan(x, W, H);
    // düz çift altın çerçeve + köşe süsleri + tepede ince gezegen yörüngesi
    cerceve(x, W, H);
    var ad = ($("peIsim") && $("peIsim").checked) ? (C.prof.name || "").split(" ")[0] : "";
    cark(x, W / 2, 400, 270);
    x.textAlign = "center"; x.textBaseline = "alphabetic";
    x.fillStyle = "#d9b96a"; x.font = "600 28px " + FONT_SANS; harfAralik(x, "ACCORDING TO MY BIRTH CHART", W / 2, 300, 7);
    x.save(); x.shadowColor = "rgba(217,185,106,.45)"; x.shadowBlur = 30;
    x.fillStyle = altin(x, W / 2 - 300, 330, W / 2 + 300, 450); x.font = "700 " + (ad && ad.length > 8 ? 96 : 112) + "px " + FONT_SERIF; x.fillText(ad || "this is me", W / 2, 438); x.restore();
    if (ad){ x.fillStyle = "#c7b3f0"; x.font = "italic 500 44px " + FONT_SERIF; x.fillText("is like this", W / 2, 506); }
    ayrac(x, W / 2, ad ? 580 : 540, 170);
    var ust = ad ? 650 : 610, alt = H - 470;
    if (S.length === 1){
      var t = S[0], boy = 74, sl;
      for (var den = 0; den < 6; den++){ x.font = "500 " + boy + "px " + FONT_SERIF; sl = satirla(x, t.cumle.charAt(0).toLocaleUpperCase("tr") + t.cumle.slice(1), W - 260); if (sl.length <= 4) break; boy -= 6; }
      var blokH = 70 + sl.length * boy * 1.3 + 70, yy = ust + (alt - ust - blokH) / 2;
      x.save(); x.globalAlpha = .55; x.fillStyle = altin(x, W / 2 - 60, yy - 150, W / 2 + 60, yy - 20); x.font = "700 210px " + FONT_SERIF; x.fillText("“", W / 2, yy - 10); x.restore();
      x.fillStyle = "#e7cf95"; x.font = "italic 500 46px " + FONT_SERIF; x.fillText(t.giris + "…", W / 2, yy + 40);
      x.fillStyle = "#f7f0e2"; x.font = "500 " + boy + "px " + FONT_SERIF; var ly = yy + 70 + boy * 1.05; sl.forEach(function(q){ x.fillText(q, W / 2, ly); ly += boy * 1.3; });
      x.fillStyle = "#a99cd6"; x.font = "28px " + FONT_SANS; harfAralik(x, t.alt.toLocaleUpperCase("tr"), W / 2, ly + 30, 3);
    } else {
      var boy2 = S.length > 3 ? 52 : 58, plan;
      for (var d2 = 0; d2 < 8; d2++){
        x.font = "500 " + boy2 + "px " + FONT_SERIF;
        plan = S.map(function(t){ var sl = satirla(x, t.cumle, W - 230); return { t: t, sl: sl, h: 44 + 16 + sl.length * boy2 * 1.25 + 34 }; });
        if (plan.reduce(function(a, b){ return a + b.h; }, 0) + (S.length - 1) * 56 <= alt - ust) break; boy2 -= 4;
      }
      var topH = plan.reduce(function(a, b){ return a + b.h; }, 0), bosluk = Math.max(56, Math.min(120, (alt - ust - topH) / (S.length - 1))), yy2 = ust + Math.max(0, (alt - ust - topH - bosluk * (S.length - 1)) / 2);
      plan.forEach(function(b, i){
        x.fillStyle = "#e7cf95"; x.font = "italic 500 36px " + FONT_SERIF; x.fillText(b.t.giris + "…", W / 2, yy2 + 36);
        x.fillStyle = "#f7f0e2"; x.font = "500 " + boy2 + "px " + FONT_SERIF; var ly2 = yy2 + 44 + 16 + boy2 * .95; b.sl.forEach(function(q){ x.fillText(q, W / 2, ly2); ly2 += boy2 * 1.25; });
        x.fillStyle = "#a99cd6"; x.font = "24px " + FONT_SANS; harfAralik(x, b.t.alt.toLocaleUpperCase("tr"), W / 2, ly2 + 2, 3);
        yy2 += b.h;
        if (i < plan.length - 1){ x.save(); x.fillStyle = "rgba(231,207,149,.7)"; x.beginPath(); x.arc(W / 2 - 18, yy2 + bosluk / 2 - 8, 3, 0, 7); x.arc(W / 2, yy2 + bosluk / 2 - 8, 4.5, 0, 7); x.fill(); x.beginPath(); x.arc(W / 2 + 18, yy2 + bosluk / 2 - 8, 3, 0, 7); x.fill(); x.restore(); yy2 += bosluk; }
      });
    }
    // alt bölüm
    ayrac(x, W / 2, H - 400, 120);
    x.fillStyle = "#f3dc9c"; x.font = "italic 500 50px " + FONT_SERIF; x.fillText("what’s yours?", W / 2, H - 312);
    x.fillStyle = "#cfc5e0"; x.font = "30px " + FONT_SANS; x.fillText("check your birth chart for free", W / 2, H - 262);
    var pw = 400, ph = 66, py = H - 222; x.save(); x.strokeStyle = altin(x, W / 2 - pw / 2, py, W / 2 + pw / 2, py + ph); x.lineWidth = 2;
    x.beginPath(); if (x.roundRect) x.roundRect(W / 2 - pw / 2, py, pw, ph, 33); else x.rect(W / 2 - pw / 2, py, pw, ph); x.stroke(); x.restore();
    x.fillStyle = altin(x, W / 2 - 160, py, W / 2 + 160, py + ph); x.font = "700 32px " + FONT_SANS; harfAralik(x, "astroyuvam.com", W / 2, py + 44, 2);
    cv.toBlob(function(b){
      $("peKartBtn").disabled = false; $("peKartBtn").textContent = "📤 Create my story card";
      if (!b) return;
      var url = URL.createObjectURL(b), dosya = null;
      try { dosya = new File([b], "haritam-astroyuvam.png", { type: "image/png" }); } catch(e){}
      $("peImg").src = url; $("peOnizle").classList.add("acik");
      var paylasabilir = dosya && navigator.canShare && navigator.canShare({ files: [dosya] });
      $("peNot").innerHTML = paylasabilir ? 'Your card is ready. <button class="btn" type="button" id="pePaylas">Share to your story</button> <a class="btn ghost" id="peIndir" download="my-chart-astroyuvam.png" href="' + url + '">Download</a>' : 'Your card is ready. <a class="btn" id="peIndir" download="my-chart-astroyuvam.png" href="' + url + '">Download card</a><br><span style="font-size:12.5px">Once it’s downloaded, you can share it to your Instagram story or send it to someone.</span>';
      if (paylasabilir) $("pePaylas").onclick = function(){ navigator.share({ files: [dosya], text: "this is me, according to my birth chart 👀 what’s yours?" }).catch(function(){}); };
      if (window.gtag) gtag("event", "panel_kart", { adet: S.length });
    }, "image/png");
  }

  /* ================= 2) HAYATININ DÖNÜM YILLARI ================= */
  function donum(){
    var k = $("peDonumBolum"); if (!k) return;
    var p = C.prof, anahtar = [p.birthDate, p.birthTime, p.birthPlace].join("|"), c = lsAl("ay_donum_v1");
    function ciz(j){
      if (!j || !j.ok || !j.olaylar || !j.olaylar.length) return;
      var bugun = iso(new Date()), yil = 365.25 * 864e5;
      var sira = j.olaylar.map(function(o){
        var ilk = new Date(o.ilk), son = new Date(o.son), durum = bugun < iso(new Date(ilk.getTime() - .5 * yil)) ? "gelecek" : bugun > iso(new Date(son.getTime() + .5 * yil)) ? "gecti" : "simdi";
        var fark = (ilk - new Date()) / yil, rz = durum === "simdi" ? "you’re in this period now" : durum === "gecti" ? "behind you" : (fark < 1 ? Math.max(1, Math.round(fark * 12)) + " mo away" : Math.round(fark) + " yr away");
        var tarih = AYL[ilk.getMonth()] + " " + ilk.getFullYear() + (o.son !== o.ilk && son.getFullYear() * 12 + son.getMonth() !== ilk.getFullYear() * 12 + ilk.getMonth() ? " – " + AYL[son.getMonth()] + " " + son.getFullYear() : "");
        return '<li class="' + durum + '"><div class="yas">' + Math.floor(o.yas) + '<small>yrs</small></div><i class="nk"></i><div><b>' + esc(o.baslik) + '<span class="rz">' + rz + '</span></b><div class="tr">' + tarih + '</div><p>' + esc(o.metin) + (durum === "gecti" ? " <em style='color:var(--gold-soft);font-style:normal'>Think back: what was happening in those years?</em>" : "") + '</p></div></li>';
      }).join("");
      k.innerHTML = '<div class="bolum-b"><h2>The turning-point years of your life</h2><span>Life changes direction when the slow planets come back to where they were when you were born</span></div><ol class="pe-zaman">' + sira + '</ol>';
      k.classList.remove("gizli");
    }
    if (c && c.k === anahtar && c.v && c.v.ok) return ciz(c.v);
    var body = { birthDate: p.birthDate, birthPlace: p.birthPlace }; if (p.birthTime) body.birthTime = p.birthTime.slice(0,5);
    fetch(C.api + "/api/donum-yillari", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(function(j){ if (j && j.ok) lsKoy("ay_donum_v1", { k: anahtar, v: j }); ciz(j); }).catch(function(){});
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
    var bas = kalan > 0 ? kalan + "-day countdown to your new year" : kalan === 0 ? "Happy birthday ✦" : "Hope your new year is off to a great start ✦";
    var saat = String(an.getHours()).padStart(2,"0") + ":" + String(an.getMinutes()).padStart(2,"0");
    k.innerHTML = '<div class="pe-dg"><div class="k">🎂 ' + yas + ' this year</div><h2>' + bas + '</h2>' +
      '<div class="an">The Sun returns to the exact degree it held when you were born on ' + an.getDate() + " " + AYL[an.getMonth()] + " " + an.getFullYear() + ", at " + saat + " (your device’s time). Your new year begins at that very moment.</div>" +
      '<p><b style="color:var(--gold-soft)">The mood of your new year:</b> ' + DG_AY[burcI(ml)] + ' <span class="an">(at that moment the Moon is ' + BDA[burcI(ml)] + ')</span></p>' +
      '<p><b style="color:var(--gold-soft)">Where your luck lies this year:</b> Jupiter is in house ' + jev + ' of your chart, which covers ' + esc(C.EVS[jev]) + '.</p>' +
      '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/solar-return-reading.html">The full chart for your new year →</a><span class="not" style="margin:0;align-self:center">Solar Return Report: the 12 months of your new year, month by month.</span></div></div>';
    k.classList.remove("gizli");
  }

  /* ================= 4) KAYITLI KİŞİYLE ORTAK HAFTA ================= */
  var PUAN = [0, 1, 1, 1, 2, 3, 0, 3, 0, 1, 0, 2, -2];
  var ORTAK_ET = { iyi: "A great day to spend time together", orta: "A calm, ordinary day", zor: "Feelings are sensitive; don’t let an argument grow" };
  function ortak(){
    var k = $("peOrtakBolum"); if (!k || !C.sb) return;
    C.sb.from("charts").select("*").order("created_at", { ascending: true }).then(function(r){
      var L = (r && r.data || []).filter(function(x){ return x && x.birth_date && x.birth_place; });
      if (!L.length){
        k.innerHTML = '<div class="bolum-b"><h2>This week with someone you love</h2><span>See the days you share with one of your saved people</span></div><div class="bos">You haven’t saved anyone yet. Add your partner, spouse or best friend in <a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/profile.html">your profile</a> to see your week together here.</div>';
        k.classList.remove("gizli"); return;
      }
      var son = lsAl("ay_ortak_son");
      k.innerHTML = '<div class="bolum-b"><h2>This week with someone you love</h2><span>Which house the Moon is moving through in each of your charts</span></div><div class="pe-ortak"><select id="peKisi" aria-label="Choose a person">' + L.map(function(x, i){ return '<option value="' + i + '"' + (son === x.id ? " selected" : "") + '>' + esc(x.name || "Unnamed") + '</option>'; }).join("") + '</select><div id="peOrtakSonuc"><div class="not">Calculating…</div></div></div>';
      k.classList.remove("gizli");
      function sec(){ var x = L[+$("peKisi").value]; lsKoy("ay_ortak_son", x.id); hesapla(x); }
      $("peKisi").onchange = sec; sec();
    }, function(){});
  }
  function hesapla(x){
    var anahtar = [x.birth_date, x.birth_time || "", x.birth_place].join("|"), c = lsAl("ay_kisi_" + anahtar);
    function ciz(j){
      var O = C.hazirla(j), ad = (x.name || "O").split(" ")[0], satir = [], bugun = new Date();
      for (var i = 0; i < 7; i++){
        var d = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + i, 12), ml = C.lon("Moon", d), e1 = C.evBul(C.N, ml), e2 = C.evBul(O, ml), p = PUAN[e1] + PUAN[e2];
        satir.push({ d: d, e1: e1, e2: e2, p: p });
      }
      var enIyi = satir.slice().sort(function(a, b){ return b.p - a.p; })[0], enZor = satir.slice().sort(function(a, b){ return a.p - b.p; })[0];
      var tur = function(s){ return s === enIyi && s.p >= 3 ? "iyi" : s === enZor && s.p <= 0 ? "zor" : "orta"; };
      var gAd = function(d){ return iso(d) === iso(bugun) ? "Today" : GUN[d.getDay()]; };
      $("peOrtakSonuc").innerHTML = '<div class="enler" style="margin-top:12px">' + (enIyi.p >= 3 ? '<span>💞 ' + esc(ad) + ' &amp; you, best day: <b>' + gAd(enIyi.d) + '</b></span>' : "") + (enZor.p <= 0 ? '<span>🌧️ Sensitive day: <b>' + gAd(enZor.d) + '</b></span>' : "") + '</div>' +
        '<table><tr><th>Day</th><th>Your house</th><th>' + esc(ad) + "'" + bulunma(ad) + '</th></tr>' + satir.map(function(s){ var t = tur(s);
          return '<tr class="' + t + '"><td><b>' + GUNK[s.d.getDay()] + " " + s.d.getDate() + '</b>' + (t !== "orta" ? '<div class="et">' + ORTAK_ET[t] + '</div>' : "") + '</td><td>' + s.e1 + ' · ' + esc(C.GUNET[s.e1]) + '</td><td>' + s.e2 + ' · ' + esc(C.GUNET[s.e2]) + '</td></tr>'; }).join("") + '</table>' +
        (O.saat ? "" : '<div class="not">' + esc(ad) + '’s birth time isn’t saved, so their houses are estimated from their Sun sign.</div>');
    }
    if (c && c.ok) return ciz(c);
    var body = { birthDate: x.birth_date, birthPlace: x.birth_place }; if (x.birth_time) body.birthTime = String(x.birth_time).slice(0,5);
    fetch(C.api + "/api/harita", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(function(j){ if (!j || !j.ok) throw 0; delete j.cark; lsKoy("ay_kisi_" + anahtar, { ok: true, gezegenler: j.gezegenler, yukselen: j.yukselen, mc: j.mc, evler: j.evler }); ciz(j); })
      .catch(function(){ $("peOrtakSonuc").innerHTML = '<div class="not">Couldn’t calculate this right now. Could you try again in a moment?</div>'; });
  }

  /* ================= 5) PAZARTESİ E-POSTASI İZNİ ================= */
  function mail(){
    var k = $("peMail"); if (!k || !C.sb || !C.kullanici) return;
    var m = C.kullanici.user_metadata || {}, acik = m.weekly_mail === true;
    k.innerHTML = '<div class="pe-mail"><div><b>📬 Want your week by email every Monday?</b><span>A day-by-day summary of your week, based on your chart. You can turn it off anytime, here or with the link in the email.</span></div><label class="pe-anahtar"><input type="checkbox" id="peMailA"' + (acik ? " checked" : "") + ' aria-label="Monday email"><i></i></label></div><div class="not" id="peMailN"></div>';
    var yAcik = m.news_mail === true;
    k.innerHTML += '<div class="pe-mail"><div><b>✦ Want to hear what’s new?</b><span>When we add a new feature or report, we’ll send you a short email now and then. You can turn it off anytime, here or with the link in the email.</span></div><label class="pe-anahtar"><input type="checkbox" id="peYeniA"' + (yAcik ? " checked" : "") + ' aria-label="Update emails"><i></i></label></div><div class="not" id="peYeniN"></div>';
    k.classList.remove("gizli");
    $("peYeniA").onchange = function(){ var v = this.checked, el = this; $("peYeniN").textContent = "Saving…";
      C.sb.auth.updateUser({ data: { news_mail: v, news_mail_onay: v ? new Date().toISOString() : null } }).then(function(r){
        if (r && r.error){ el.checked = !v; $("peYeniN").textContent = "Couldn’t save. Could you try again?"; return; }
        $("peYeniN").textContent = v ? "Done ✦ You’ll be the first to hear when something new comes out." : "Turned off. You won’t get update emails.";
        if (window.gtag) gtag("event", v ? "yenilik_mail_ac" : "yenilik_mail_kapat");
      }); };
    $("peMailA").onchange = function(){ var v = this.checked, el = this; $("peMailN").textContent = "Saving…";
      C.sb.auth.updateUser({ data: { weekly_mail: v, weekly_mail_onay: v ? new Date().toISOString() : null } }).then(function(r){
        if (r && r.error){ el.checked = !v; $("peMailN").textContent = "Couldn’t save. Could you try again?"; return; }
        $("peMailN").textContent = v ? "Done ✦ Your first email arrives Monday morning." : "Turned off. You won’t get any more emails.";
        if (window.gtag) gtag("event", v ? "haftalik_mail_ac" : "haftalik_mail_kapat");
      }); };
  }

  window.AYPanelEk = { baslat: function(ctx){ C = ctx;
    [dogumGunu, aynaCiz, ortak, mail, donum].forEach(function(fn){ try { fn(); } catch(e){ if (window.console) console.warn("panel-ek", e); } });
  } };
})();
