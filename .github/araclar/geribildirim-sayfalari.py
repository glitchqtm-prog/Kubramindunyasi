#!/usr/bin/env python3
"""iletisim.html, yorumlar.html ve yorum-yaz.html sayfalarını hakkimizda.html iskeletinden üretir."""
import re, json, os
R="/home/claude/kubramindunyasi"; T=open(R+"/hakkimizda.html",encoding="utf-8").read()
i=T.index("<body>"); art=T.index('<article class="wrap">'); son=T.index("</article>")+len("</article>")
GOVDE_BAS=T[i:art]; GOVDE_SON=T[son:]
stil=re.search(r"<style>\n  :root\{.*?/\*ay-yazi-2\*/\n</style>",T,re.S).group(0)
menu_stil=re.findall(r'<style id="(?!ay-ust)[^"]*">.*?</style>',T,re.S)
ORTAK="""<style>
  html{background:var(--bg-1)}.wrap{max-width:640px}
  .ozet{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:17px;line-height:1.6;color:var(--muted)}
  .kart{background:linear-gradient(180deg,var(--panel-2),var(--panel));border:1px solid var(--line);border-radius:22px;padding:24px 22px;margin:28px 0 0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif}
  .alan{margin:0 0 18px}.alan>label,.alan>.et{display:block;font-size:15px;font-weight:600;color:var(--cream);margin:0 0 7px;line-height:1.4}
  .alan small{display:block;font-size:14px;color:var(--muted);line-height:1.5;margin-top:7px}
  .alan input[type=text],.alan input[type=email],.alan select,.alan textarea{width:100%;min-height:50px;background:var(--bg-1);border:1px solid #33406a;border-radius:13px;color:var(--cream);font:16px/1.5 system-ui,-apple-system,'Segoe UI',sans-serif;padding:12px 14px;appearance:none;-webkit-appearance:none}
  .alan select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23b98f3f' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")!important;background-position:right 15px center!important;background-size:13px 9px!important;background-repeat:no-repeat!important;padding-right:40px}
  .alan textarea{min-height:150px;resize:vertical;display:block}
  .alan ::placeholder{color:#7f7994;opacity:1}
  .alan input:focus-visible,.alan select:focus-visible,.alan textarea:focus-visible{outline:2px solid var(--gold);outline-offset:1px;border-color:var(--gold)}
  .hatali input,.hatali select,.hatali textarea{border-color:#e08a92}
  .hata{display:none;font-size:14.5px;line-height:1.5;color:#f3aab2;margin-top:7px}.hatali .hata,.hata.acik{display:block}
  .onay{display:flex;gap:11px;align-items:flex-start;font-size:15px;line-height:1.5;color:var(--cream);cursor:pointer}
  .alan>label.onay{display:flex;font-size:15.5px;font-weight:400;margin-bottom:0}.nb{white-space:nowrap}
  .onay input{flex:none;width:22px;height:22px;margin:1px 0 0;accent-color:#d9b96a}
  .gonder{width:100%;min-height:54px;border:0;border-radius:999px;background:linear-gradient(180deg,#ecd6a0,#d9b96a);color:#17120a;font:650 17px system-ui,-apple-system,'Segoe UI',sans-serif;cursor:pointer}
  .gonder:disabled{opacity:.6;cursor:default}.gonder:focus-visible,.onay input:focus-visible{outline:2px solid var(--gold-soft);outline-offset:3px}
  .kucuk{font-size:14px;line-height:1.55;color:var(--muted);margin:14px 0 0;text-align:center}.kart a,.sss a,.kucuk a{text-decoration:underline;text-underline-offset:3px}
  .bal{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
  .bitti{text-align:center;padding:10px 0 4px}.bitti svg{width:58px;height:58px;color:var(--gold)}.bitti h2{margin:12px 0 8px;font:400 26px/1.3 Georgia,serif}.bitti p{font-family:inherit;font-size:16.5px;color:var(--cream);line-height:1.6;margin:0 0 10px}
  .sss{margin-top:8px}.sss details{background:var(--panel);border:1px solid var(--line);border-radius:14px;margin:8px 0;padding:0 16px}
  .sss summary{cursor:pointer;padding:14px 0;font-weight:bold;color:var(--cream);list-style:none;font-size:17px;line-height:1.45}
  .sss summary::-webkit-details-marker{display:none}.sss summary::after{content:"+";float:right;color:var(--gold)}.sss details[open] summary::after{content:"–"}
  .sss details p{margin:0 0 14px;font-size:16px}
  [hidden]{display:none!important}
  @media (max-width:520px){h1{font-size:31px}.kart{padding:20px 16px;border-radius:20px}}
@@EK@@</style>"""
TIK='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="27"/><path d="M20.5 33l8 8 15.5-17"/></svg>'

def sayfa(ad,baslik,aciklama,ld,govde,ek_stil="",robots=None,en=None):
    u="https://astroyuvam.com/"+ad
    h="""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<script>/\\.html$/.test(location.pathname)&&history.replaceState(null,"",location.pathname.replace(/(index)?\\.html$/,"")+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<meta name="description" content="%s">
%s<link rel="canonical" href="%s">
<meta property="og:type" content="website">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta property="og:url" content="%s">
<meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="https://astroyuvam.com/og/index.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="/favicon-32x32.png" sizes="32x32">
<link rel="icon" href="/favicon-16x16.png" sizes="16x16">
%s%s
%s
%s
</head>
"""%(baslik,aciklama,('<meta name="robots" content="%s">\n'%robots) if robots else "",u,baslik,aciklama,u,
     ('<script type="application/ld+json">%s</script>\n'%json.dumps(ld,ensure_ascii=False)) if ld else "",stil,ORTAK.replace("@@EK@@",ek_stil),"\n".join(menu_stil))
    open(R+"/%s.html"%ad,"w",encoding="utf-8").write(h+GOVDE_BAS+govde+GOVDE_SON)
    print(ad,len(h+GOVDE_BAS+govde+GOVDE_SON))

# ————————————————————————— BİZE YAZ —————————————————————————
sayfa("iletisim","Bize Yaz: İletişim ve Müşteri Desteği | Astro Yuvam",
 "Siparişinle ilgili bir sorun mu var, hangi raporu alacağına mı karar veremedin? Mesajını bırak, Astro Yuvam e-postana cevap versin.",
 {"@context":"https://schema.org","@type":"ContactPage","name":"Bize Yaz","url":"https://astroyuvam.com/iletisim","inLanguage":"tr-TR",
  "mainEntity":{"@type":"Organization","@id":"https://astroyuvam.com/#org","name":"Astro Yuvam","url":"https://astroyuvam.com/","email":"astroyuvam@gmail.com",
  "contactPoint":{"@type":"ContactPoint","contactType":"customer support","email":"astroyuvam@gmail.com","url":"https://astroyuvam.com/iletisim","availableLanguage":["tr"]}}},
"""<article class="wrap">
  <p class="kicker">İletişim</p>
  <h1>Bize yaz</h1>
  <p class="ozet">Mesajını okuyup en geç iki gün içinde <span class="nb">e-postana</span> cevap veriyoruz.</p>
  <section class="kart" aria-label="Mesaj formu">
    <form id="f" novalidate>
      <div class="alan"><label for="konu">Konu</label>
        <select id="konu" name="konu"><option value="siparis">Siparişim ya da raporum</option><option value="soru">Rapor almadan önce sorum var</option><option value="sorun">Sitede bir sorun gördüm</option><option value="oneri">Öneri ya da görüş</option><option value="diger">Diğer</option></select></div>
      <div class="alan"><label for="ad">Adın</label><input type="text" id="ad" name="ad" autocomplete="name" maxlength="60"><div class="hata" role="alert"></div></div>
      <div class="alan"><label for="eposta">E-postan</label><input type="email" id="eposta" name="eposta" autocomplete="email" inputmode="email" maxlength="120" aria-describedby="ep-not"><small id="ep-not">Sipariş verdiysen siparişte yazdığın adresi yaz, hemen bulalım.</small><div class="hata" role="alert"></div></div>
      <div class="alan"><label for="mesaj">Mesajın</label><textarea id="mesaj" name="mesaj" maxlength="3000"></textarea><div class="hata" role="alert"></div></div>
      <div class="bal" aria-hidden="true"><label>Burayı boş bırak <input type="text" name="web" tabindex="-1" autocomplete="off"></label></div>
      <button class="gonder" type="submit">Mesajı gönder</button>
      <p class="hata" id="genel" role="alert" style="text-align:center"></p>
      <p class="kucuk">Bilgilerini yalnızca sana cevap vermek için kullanırız. <a href="/gizlilik-kvkk">Gizlilik ve KVKK</a></p>
    </form>
    <div class="bitti" id="bitti" tabindex="-1" hidden>"""+TIK+"""<h2>Mesajın bize ulaştı</h2><p>Cevabı <b id="b-ep"></b> adresine göndereceğiz.</p><p class="kucuk">Gelen kutunda göremezsen spam klasörüne de bak.</p></div>
  </section>

  <h2>Belki cevabı burada</h2>
  <div class="sss">
    <details><summary>Raporum gelmedi</summary><p>Klasik raporlar aynı gün ya da en geç ertesi sabah, Pusula raporları 48 saat, Altın Pusula 72 saat içinde e-postana gelir. Süre dolduysa önce spam ve Tanıtımlar klasörlerine bak. Orada da yoksa yukarıdan yaz, siparişine bakalım.</p></details>
    <details><summary>Doğum bilgimi yanlış yazdım</summary><p>Hemen yukarıdan yaz. Siparişte kullandığın e-postayı ve doğru doğum tarihini, saatini, yerini eklemen yeterli.</p></details>
    <details><summary>Hangi raporu alacağımı bilmiyorum</summary><p><a href="/fiyatlar">Rapor fiyatları</a> sayfasında bütün raporlar ve örnekleri var. İstersen sağ alttaki Asterna'ya aklındaki konuyu anlat, sana uygun olanı birlikte bulun.</p></details>
    <details><summary>Bilgilerimin silinmesini istiyorum</summary><p>Konuyu "Diğer" seçip yazman yeterli. Haklarının tamamı <a href="/gizlilik-kvkk">Gizlilik ve KVKK</a> metninde.</p></details>
  </div>
  <p class="kucuk" style="margin-top:30px">Formu kullanmak istemezsen: <a href="mailto:astroyuvam@gmail.com">astroyuvam@gmail.com</a></p>
</article>
<script>
(function(){
  var f=document.getElementById("f"),b=f.querySelector(".gonder"),g=document.getElementById("genel"),gonderiliyor=false;
  function alan(id){return document.getElementById(id).closest(".alan")}
  function hata(id,m){var a=alan(id);a.classList.toggle("hatali",!!m);a.querySelector(".hata").textContent=m||"";document.getElementById(id).setAttribute("aria-invalid",m?"true":"false")}
  ["ad","eposta","mesaj"].forEach(function(id){document.getElementById(id).addEventListener("input",function(){hata(id,"")})});
  function bak(v){var h={};if(v.ad.length<2)h.ad="Adını yazar mısın?";if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v.eposta))h.eposta="E-posta adresini kontrol eder misin? Cevabı oraya göndereceğiz.";if(v.mesaj.length<5)h.mesaj="Mesajını yazar mısın?";return h}
  function goster(h){["ad","eposta","mesaj"].forEach(function(id){hata(id,h[id])});var ilk=["ad","eposta","mesaj"].filter(function(id){return h[id]})[0];if(ilk)document.getElementById(ilk).focus();return !ilk}
  var q=new URLSearchParams(location.search).get("konu");if(q&&f.konu.querySelector('option[value="'+q.replace(/[^a-z]/g,"")+'"]'))f.konu.value=q;
  f.addEventListener("submit",function(e){
    e.preventDefault();if(gonderiliyor)return;
    var v={konu:f.konu.value,ad:f.ad.value.trim(),eposta:f.eposta.value.trim(),mesaj:f.mesaj.value.trim(),web:f.web.value,sayfa:"/iletisim"};
    g.classList.remove("acik");if(!goster(bak(v)))return;
    gonderiliyor=true;b.disabled=true;b.textContent="Gönderiliyor…";
    fetch("https://astro-rapor.onrender.com/api/bize-yaz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)})
    .then(function(r){return r.json()}).then(function(j){
      if(j.ok){document.getElementById("b-ep").textContent=v.eposta;f.hidden=true;var t=document.getElementById("bitti");t.hidden=false;t.focus({preventScroll:true});t.closest(".kart").scrollIntoView({block:"center"});if(window.gtag)gtag("event","bize_yaz",{konu:v.konu});return}
      if(j.hata){goster(j.hata);return}
      throw new Error(j.mesaj||"")
    }).catch(function(x){g.textContent=/mısın|yazabilirsin/.test(x.message)?x.message:"Mesajın gönderilemedi, yazdıkların burada duruyor. İnternetini kontrol edip yeniden dener misin?";g.classList.add("acik")})
    .then(function(){gonderiliyor=false;b.disabled=false;b.textContent="Mesajı gönder"});
  });
})();
</script>""")

# ————————————————————————— YORUMLAR —————————————————————————
sayfa("yorumlar","Müşteri Yorumları: Raporunu Alanlar Ne Dedi? | Astro Yuvam",
 "Astro Yuvam raporlarını satın alanların yazdığı yorumlar. Olumlu olumsuz ayrılmadan, tarih sırasıyla.",None,
"""<article class="wrap">
  <p class="kicker">Yorumlar</p>
  <h1>Raporunu alanlar ne dedi?</h1>
  <p class="ozet">Buradaki yorumları yalnızca bizden rapor alanlar yazabiliyor.</p>
  <div id="yr-tam"><p style="text-align:center;color:var(--muted)">Yorumlar açılıyor…</p></div>
  <h2 id="kurallar">Yorumlar nasıl yayınlanıyor?</h2>
  <ul class="kural">
    <li><b>Kim yazabilir:</b> Yalnızca raporu satın alan kişi. Teslimden sonra e-postasına ona özel bir bağlantı gönderiyoruz, her rapor için bir yorum yazılabiliyor.</li>
    <li><b>Ne yayınlanır:</b> Olumlu ya da olumsuz bütün yorumlar, yazıldığı gibi. Yorum için indirim, hediye ya da ücret vermiyoruz.</li>
    <li><b>Ne yayınlanmaz:</b> Hakaret, kişisel bilgi, reklam ve yasaya aykırı içerik (sağlık iddiası gibi). Yayınlanmayan yorumun nedenini yazan kişiye bildiriyoruz.</li>
    <li><b>Sıralama:</b> En yeni yorum üstte durur. İstersen puana göre sıralayabilirsin.</li>
    <li><b>Süre:</b> Yorumlar en az bir yıl yayında kalır.</li>
    <li><b>Değişiklik:</b> Yorumunu değiştirmek ya da kaldırmak istersen <a href="/iletisim">bize yaz</a>.</li>
  </ul>
</article>
<script src="/yorumlar.js" defer></script>""",
"""  .wrap{max-width:760px}
  .kural{padding:0;margin:0;list-style:none}.kural li{font:16px/1.6 system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--cream);margin:0 0 12px}.kural b{color:var(--gold-soft)}.kural a{text-decoration:underline;text-underline-offset:3px}
  #yr-tam{margin:30px 0 46px}
  .yr-ust{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;margin:0 0 26px}
  .yr-ort{text-align:center}.yr-ort b{display:block;font:400 56px/1 Georgia,serif;color:var(--gold-soft);margin-bottom:10px}.yr-ort>span:last-child{display:block;margin-top:9px;font-size:15px;color:var(--muted)}
  .yr-cb{display:grid;grid-template-columns:62px 1fr 26px;gap:12px;align-items:center;font-size:14.5px;color:var(--muted);line-height:2}.yr-cb i{height:8px;border-radius:9px;background:rgba(240,230,210,.1);overflow:hidden}.yr-cb u{display:block;height:100%;border-radius:9px;background:var(--gold)}.yr-cb span:last-child{text-align:right}
  .yr-sz{display:flex;gap:12px;margin:0 0 18px}.yr-sz label{flex:1;min-width:0;font-size:14px;color:var(--muted);line-height:1.8}.yr-sz select{display:block;width:100%;min-height:46px;background:var(--panel);border:1px solid var(--line);border-radius:12px;color:var(--cream);font:16px system-ui,sans-serif;padding:0 34px 0 13px;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23b98f3f' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")!important;background-position:right 15px center!important;background-size:13px 9px!important;background-repeat:no-repeat!important;text-overflow:ellipsis}
  #yr-tam .yr-l{grid-template-columns:1fr}.yr-fz{margin-top:20px;min-height:46px;padding:0 24px;border-radius:999px;background:none;border:1px solid var(--gold);color:var(--gold-soft);font:600 15.5px system-ui,sans-serif;cursor:pointer}
  @media (max-width:560px){.yr-ust{grid-template-columns:1fr;gap:20px}}
""",robots="noindex,follow")

# ————————————————————————— YORUM YAZ —————————————————————————
YILDIZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.9-4.68 4.5 1.13 6.45L12 17.25 6.25 20.35l1.13-6.45L2.7 9.4l6.45-.9z"/></svg>'
YAZI={1:"Bana göre değildi",2:"Beklediğim gibi çıkmadı",3:"İdare eder",4:"Beğendim",5:"Çok beğendim"}
yl="".join('<label title="%d yıldız"><input type="radio" name="yildiz" value="%d" aria-label="%d yıldız: %s">%s</label>'%(n,n,n,YAZI[n],YILDIZ) for n in range(1,6))
sayfa("yorum-yaz","Yorumunu Yaz | Astro Yuvam","Astro Yuvam raporun için yorum yaz.",None,
"""<article class="wrap">
  <p class="kicker">Yorumun</p>
  <h1 id="bas">Raporun nasıldı?</h1>
  <p class="ozet" id="alt">Bağlantın açılıyor…</p>
  <section class="kart" id="kart" hidden>
    <form id="f" novalidate>
      <div class="alan" id="a-yildiz"><span class="et" id="y-et">Kaç yıldız verirsin?</span><div class="yz" role="radiogroup" aria-labelledby="y-et">"""+yl+"""</div><small id="y-yazi">Yıldızlara dokunarak seç</small><div class="hata" role="alert"></div></div>
      <div class="alan" id="a-metin"><label for="metin">Ne düşündün? <span style="font-weight:400;color:var(--muted)">(istersen boş bırak)</span></label><textarea id="metin" maxlength="1500" placeholder="En çok hangi bölüm sana uydu? Eksik bulduğun bir şey oldu mu?"></textarea><div class="hata" role="alert"></div></div>
      <div class="alan" id="a-ad"><label for="ad">Görünecek adın</label><input type="text" id="ad" maxlength="40" autocomplete="given-name" placeholder="Ayşe K."><small id="ad-not">Soyadının yalnızca ilk harfi görünür.</small>
        <label class="onay" style="margin-top:12px"><input type="checkbox" id="gizli"><span>Adım görünmesin</span></label></div>
      <div class="alan" id="a-izin"><label class="onay"><input type="checkbox" id="izin"><span>Puanımın, yorumumun ve seçtiğim adın sitede yayınlanmasını kabul ediyorum. <a href="/gizlilik-kvkk" target="_blank">KVKK</a> · <a href="/yorumlar#kurallar" target="_blank">Yayın kuralları</a></span></label><div class="hata" role="alert"></div></div>
      <button class="gonder" type="submit">Yorumumu gönder</button>
      <p class="hata" id="genel" role="alert" style="text-align:center"></p>
      <p class="kucuk">Beğenmediğin yerleri de açıkça yazabilirsin. Olumsuz yorumlar da yayınlanır.</p>
    </form>
  </section>
  <section class="kart bitti" id="bitti" tabindex="-1" hidden></section>
</article>
<script>
(function(){
  var API="https://astro-rapor.onrender.com/api/",k=new URLSearchParams(location.search).get("k")||"",$=function(i){return document.getElementById(i)},f=$("f"),b=f.querySelector(".gonder"),D=null,is=false;
  var Y={1:"Bana göre değildi",2:"Beklediğim gibi çıkmadı",3:"İdare eder",4:"Beğendim",5:"Çok beğendim"},TIK='"""+TIK+"""';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function hata(a,m){var e=$("a-"+a);e.classList.toggle("hatali",!!m);e.querySelector(".hata").textContent=m||""}
  function puan(){var c=f.querySelector("[name=yildiz]:checked");return c?+c.value:0}
  function boya(n){[].forEach.call(f.querySelectorAll(".yz label"),function(l,i){l.classList.toggle("d",i<n)});$("y-yazi").textContent=n?Y[n]:"Yıldızlara dokunarak seç"}
  f.querySelector(".yz").addEventListener("change",function(){boya(puan());hata("yildiz","")});
  $("metin").addEventListener("input",function(){hata("metin","")});$("izin").addEventListener("change",function(){hata("izin","")});
  function adGor(){var g=$("gizli").checked,p=$("ad").value.trim().replace(/\\s+/g," ").split(" ").filter(Boolean).map(function(x){return x.charAt(0).toLocaleUpperCase("tr")+x.slice(1)});$("ad").disabled=g;
    if(p.length>1&&p[p.length-1].replace(".","").length>1)p[p.length-1]=p[p.length-1].charAt(0)+".";
    $("ad-not").textContent=g||!p.length?(g?"Yorumunda “Astro Yuvam müşterisi” yazacak.":"Soyadının yalnızca ilk harfi görünür."):"Sitede böyle görünecek: "+p.join(" ")}
  $("ad").addEventListener("input",adGor);$("gizli").addEventListener("change",adGor);
  function son(h,p,ek){$("kart").hidden=true;$("alt").hidden=true;$("bas").hidden=true;var t=$("bitti");t.innerHTML=h+p+(ek||"");t.hidden=false;t.focus({preventScroll:true});scrollTo(0,0)}
  function digerleri(){return D&&D.diger&&D.diger.length?'<p class="kucuk" style="margin-top:22px">Diğer raporun için de yazmak ister misin?</p>'+D.diger.map(function(x){return'<p><a class="ikinci" href="/yorum-yaz?k='+encodeURIComponent(x.k)+'">'+esc(x.rapor)+"</a></p>"}).join(""):""}
  fetch(API+"yorum-davet?k="+encodeURIComponent(k)).then(function(r){return r.json()}).then(function(j){
    if(!j.ok){if(j.gecici)throw 0;son("<h2>Bu bağlantı açılmadı</h2>",'<p>Bağlantı eksik kopyalanmış olabilir. E-postandaki düğmeye yeniden basar mısın?</p><p class="kucuk">Yine açılmazsa <a href="/iletisim">bize yaz</a>.</p>');return}
    D=j;if(j.yazildi){son(TIK+"<h2>Yorumunu almıştık</h2>","<p>"+esc(j.rapor)+" için yazdığın yorum bizde, teşekkür ederiz.</p>",digerleri());return}
    $("bas").textContent=j.rapor+" nasıldı?";$("alt").textContent="Bir dakikanı alır. Karar vermeye çalışan birine çok yardımı olur.";$("kart").hidden=false;
  }).catch(function(){son("<h2>Şu an açılamadı</h2>","<p>Sayfayı birazdan yeniler misin?</p>")});
  f.addEventListener("submit",function(e){
    e.preventDefault();if(is)return;var n=puan(),g=$("genel");g.classList.remove("acik");
    hata("yildiz",n?"":"Kaç yıldız verdiğini seçer misin?");hata("izin",$("izin").checked?"":"Yorumunu sitede gösterebilmemiz için bu onay gerekiyor.");hata("metin","");
    if(!n){$("a-yildiz").scrollIntoView({block:"center"});return}if(!$("izin").checked)return;
    is=true;b.disabled=true;b.textContent="Gönderiliyor…";
    fetch(API+"yorum",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({k:k,yildiz:n,metin:$("metin").value,ad:$("ad").value,adGizli:$("gizli").checked,izin:true})})
    .then(function(r){return r.json()}).then(function(j){
      if(j.ok){if(window.gtag)gtag("event","yorum_yazildi",{yildiz:n});son(TIK+"<h2>Teşekkür ederiz</h2>",j.durum==="yayinda"?'<p>Yorumun yayında. <a href="/yorumlar">Yorumlar sayfasında</a> görebilirsin.</p>':"<p>Yorumunda sağlıkla ilgili bir ifade geçtiği için önce bakacağız. Yayınlayamazsak nedenini e-postana yazarız.</p>",digerleri());return}
      if(j.yazildi){son(TIK+"<h2>Yorumunu almıştık</h2>","<p>Bu rapor için yazdığın yorum bizde.</p>",digerleri());return}
      if(j.alan==="metin"){hata("metin",j.mesaj);$("metin").focus();return}
      g.textContent=j.mesaj||"Şu an kaydedemedik, birazdan yeniden dener misin?";g.classList.add("acik")
    }).catch(function(){g.textContent="Gönderilemedi, yazdıkların burada duruyor. İnternetini kontrol edip yeniden dener misin?";g.classList.add("acik")})
    .then(function(){is=false;b.disabled=false;b.textContent="Yorumumu gönder"});
  });
})();
</script>""",
"""  body #asterna-fab{display:none}
  .yz{display:flex;gap:2px;margin:0 -6px}.yz label{position:relative;flex:0 0 54px;height:54px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:12px}
  .yz input{position:absolute;inset:0;opacity:0;margin:0;width:100%;height:100%;cursor:pointer}.yz svg{width:40px;height:40px;pointer-events:none;transition:transform .15s}
  .yz path{fill:none;stroke:#8b8299;stroke-width:1.3}.yz .d path{fill:var(--gold);stroke:var(--gold)}.yz label:active svg{transform:scale(.9)}.yz label:focus-within{outline:2px solid var(--gold-soft)}
  #y-yazi{font-size:16px;color:var(--cream);min-height:24px}.alan input:disabled{opacity:.45}
  .ikinci{display:inline-block;padding:12px 22px;border:1px solid var(--gold);border-radius:999px;text-decoration:none!important;color:var(--gold-soft);font-weight:600}
""",robots="noindex,nofollow")
