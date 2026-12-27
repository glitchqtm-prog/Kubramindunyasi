#!/usr/bin/env python3
"""İngilizce sayfaların ortak alt bölümü ve Contact sayfası. Kaç kez çalışırsa çalışsın sonuç aynıdır.
    python3 .github/araclar/en/ortak.py   (sonra ust-cubuk.py ve tema-uret.py)"""
import re, os, glob
K = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")); os.chdir(K)
IG = '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.6" cy="6.4" r="1.15" fill="currentColor" stroke="none"/></svg>'
SUT = [("Astro Yuvam", [("about","About Us"),("contact","Contact Us"),("free-astrology-tools","Free Tools"),("birth-chart-report","Birth Chart Report")]),
 ("Calculators", [("birth-chart-calculator","Birth Chart"),("rising-sign","Rising Sign"),("moon-sign","Moon Sign"),("venus-and-mars-sign-calculator","Venus and Mars Signs"),("black-moon-lilith-calculator","Lilith Sign"),("life-path-number-calculator","Life Path Number")]),
 ("Read", [("zodiac-signs","Zodiac Signs"),("blog","Star Journal"),("sun-moon-rising","Sun, Moon and Rising"),("astrology-houses","The 12 Houses")]),
 ("Legal", [("privacy-policy","Privacy Policy"),("terms-of-use","Terms of Use")])]
def liste(ev=False):
    o = ""
    for b, L in SUT:
        L = list(L)
        if ev and b=="Read": L.append(("#sss","FAQ"))
        o += '<div><h2>%s</h2><ul>%s</ul></div>' % (b, "".join('<li><a href="%s">%s</a></li>' % (h if h[0]=="#" else "/en/"+h, a) for h, a in L))
    return o
TANIM = "Free birth charts and calculators, clear guides to the signs, planets and houses."
CSS = """<style>.ae{border-top:1px solid #1f2942;background:#03050b;margin-top:64px;padding:48px 20px 0;color:#a39db6;font:14.5px/1.6 "Segoe UI",system-ui,sans-serif;text-align:left}.ae>div{max-width:1040px;margin:0 auto}.ae-g{display:grid;grid-template-columns:1fr 1fr;gap:32px 24px}.ae-m{grid-column:1/-1}.ae-b{font-family:Georgia,"Times New Roman",serif;font-size:18px;letter-spacing:2px;color:#d9b96a;font-weight:bold;text-decoration:none}.ae p{margin:12px 0 0;max-width:26em;font-size:14.5px;color:inherit}.ae h2{font:600 13.5px/1.4 "Segoe UI",system-ui,sans-serif;color:#d9b96a;margin:0 0 6px}.ae ul{list-style:none;margin:0;padding:0}.ae li{margin:0}.ae li a{display:inline-block;padding:7px 0;color:#d5cfde;text-decoration:none}.ae li a:hover{color:#e7cf95}.ae-s{display:inline-flex;align-items:center;gap:10px;margin-top:16px;min-height:44px;padding:0 16px 0 12px;border:1px solid #283454;border-radius:999px;color:#d5cfde;text-decoration:none}.ae-a{margin-top:40px!important;border-top:1px solid #1f2942;padding:20px 0 104px;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;font-size:13.5px}@media(min-width:800px){.ae-g{grid-template-columns:1.6fr 1fr 1.1fr 1fr 1fr}.ae-m{grid-column:auto}}</style>"""
ALT = '<!--ae--><footer class="ae">' + CSS + '<div class="ae-g"><div class="ae-m"><a class="ae-b" href="/en/">✦ ASTRO YUVAM</a><p>' + TANIM + '</p><a class="ae-s" href="https://www.instagram.com/astroyuvam" target="_blank" rel="noopener">' + IG + 'Instagram</a></div>' + liste() + '</div><div class="ae-a"><span>© 2026 Astro Yuvam</span><a href="/" hreflang="tr" lang="tr" style="color:inherit">Türkçe</a></div></footer><!--/ae-->'

def contact():
    t = open("iletisim.html", encoding="utf-8").read(); a = open("en/about.html", encoding="utf-8").read()
    nav = re.search(r'<div id="astro-menu">.*?</nav></div>', a, re.S).group(0); yuk = re.search(r'<script>/\* Hız: ortak menü.*?</script>', a, re.S).group(0); ck = re.search(r'<div aria-label="Cookie notice".*', a, re.S).group(0)
    pwa = "".join(re.findall(r'<link[^>]*manifest[^>]*>', a)[:1])
    kafa = t[:t.index("<body")]
    kafa = kafa.replace('<html lang="tr">', '<html lang="en">'); kafa = re.sub(r'<title>.*?</title>', '<title>Contact Us | Astro Yuvam</title>', kafa); D = "Question about your report, or something not working? Leave us a message and we will reply by email within two days."
    kafa = re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*', lambda m: m.group(1)+D, kafa); kafa = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1)+"Contact Us | Astro Yuvam", kafa)
    kafa = kafa.replace("https://astroyuvam.com/iletisim", "https://astroyuvam.com/en/contact"); kafa = re.sub(r'<link[^>]*hreflang[^>]*>\n?', "", kafa); kafa = re.sub(r'<link[^>]*manifest[^>]*>', pwa, kafa)
    kafa = re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">{"@context":"https://schema.org","@type":"ContactPage","name":"Contact Us","url":"https://astroyuvam.com/en/contact","inLanguage":"en","mainEntity":{"@type":"Organization","@id":"https://astroyuvam.com/#org","name":"Astro Yuvam","url":"https://astroyuvam.com/","email":"astroyuvam@gmail.com"}}</script>', kafa, count=1, flags=re.S)
    kafa = kafa.replace('<link rel="canonical" href="https://astroyuvam.com/en/contact">', '<link rel="canonical" href="https://astroyuvam.com/en/contact">\n<link rel="alternate" hreflang="tr" href="https://astroyuvam.com/iletisim">\n<link rel="alternate" hreflang="en" href="https://astroyuvam.com/en/contact">')
    g = t[t.index('<article class="wrap"'):t.index('<div id="ay-cerez"')]
    C = [("İletişim","Contact"),("<h1>Bize yaz</h1>","<h1>Write to us</h1>"),('Mesajını okuyup en geç iki gün içinde <span class="nb">e-postana</span> cevap veriyoruz.',"We read every message and reply by email within two days."),('aria-label="Mesaj formu"','aria-label="Message form"'),
     ('>Konu</label>','>Topic</label>'),("Siparişim ya da raporum","My order or report"),("Rapor almadan önce sorum var","A question about my birth chart"),("Sitede bir sorun gördüm","Something on the site is not working"),("Öneri ya da görüş","A suggestion"),(">Diğer<",">Something else<"),
     ('>Adın</label>','>Your name</label>'),('>E-postan</label>','>Your email</label>'),("Sipariş verdiysen siparişte yazdığın adresi yaz, hemen bulalım.","If you ordered a report, use the same address so we can find it."),('>Mesajın</label>','>Your message</label>'),("Burayı boş bırak","Leave this empty"),
     ('Mesajı gönder',"Send message"),('Bilgilerini yalnızca sana cevap vermek için kullanırız. <a href="/gizlilik-kvkk">Gizlilik ve KVKK</a>','We use your details only to reply to you. <a href="/en/privacy-policy">Privacy Policy</a>'),("Mesajın bize ulaştı","We got your message"),('Cevabı <b id="b-ep"></b> adresine göndereceğiz.','We will reply to <b id="b-ep"></b>.'),("Gelen kutunda göremezsen spam klasörüne de bak.","If you cannot see our reply, check your spam folder too."),
     ('Formu kullanmak istemezsen:','Prefer email?'),("Adını yazar mısın?","Please enter your name."),("E-posta adresini kontrol eder misin? Cevabı oraya göndereceğiz.","Please check your email address. That is where we will reply."),("Mesajını yazar mısın?","Please write your message."),("Gönderiliyor…","Sending…"),
     ('g.textContent=/mısın|yazabilirsin/.test(x.message)?x.message:"Mesajın gönderilemedi, yazdıkların burada duruyor. İnternetini kontrol edip yeniden dener misin?"','g.textContent="Your message could not be sent. Your text is still here, so please check your connection and try again."'),
     ('if(j.hata){goster(j.hata);return}','if(j.hata){goster({ad:j.hata.ad&&"Please check your name.",eposta:j.hata.eposta&&"Please check your email address.",mesaj:j.hata.mesaj&&"Please check your message."});return}'),('sayfa:"/iletisim"','sayfa:"/en/contact"')]
    for x, y in C:
        assert x in g, x
        g = g.replace(x, y)
    S = [("Can I use the calculators for free?","Yes. The birth chart and every other calculator on the site are free, and you do not need an account."),("My birth time is missing or wrong. What now?",'You can still use the <a href="/en/birth-chart-calculator">birth chart calculator</a> without a time. It shows your planets by sign and leaves out the rising sign and houses, because those need an exact time.'),("Please delete my data",'Choose "Something else" and tell us. Your rights are listed in the <a href="/en/privacy-policy">Privacy Policy</a>.')]
    g = re.sub(r'<h2>Belki cevabı burada</h2>\s*<div class="sss">.*?</div>', lambda m: '<h2>Quick answers</h2>\n  <div class="sss">\n'+"\n".join('    <details><summary>%s</summary><p>%s</p></details>' % z for z in S)+'\n  </div>', g, flags=re.S)
    ck = re.sub(r'<!--ae-->.*?<!--/ae-->', '', ck, flags=re.S)
    open("en/contact.html","w",encoding="utf-8").write(kafa + '<body>\n' + nav + '\n' + yuk + '\n' + g + ck)
    if 'href="https://astroyuvam.com/en/contact"' not in t: open("iletisim.html","w",encoding="utf-8").write(t.replace('<link rel="canonical" href="https://astroyuvam.com/iletisim">','<link rel="canonical" href="https://astroyuvam.com/iletisim">\n<link rel="alternate" hreflang="tr" href="https://astroyuvam.com/iletisim">\n<link rel="alternate" hreflang="en" href="https://astroyuvam.com/en/contact">'))

def altlar():
    n = 0
    for f in sorted(glob.glob("en/*.html")):
        s = open(f, encoding="utf-8").read()
        if 'http-equiv="refresh"' in s: continue
        if f=="en/index.html":
            y = re.sub(r'(<div class="ft-m">\s*<a class="ft-b" href="[^"]*">✦ ASTRO YUVAM</a>)(\s*<p>.*?</p>)?', lambda m: m.group(1)+"\n<p>"+TANIM+"</p>", s, count=1, flags=re.S)
            i = y.index('</div>', y.index('class="ft-s"')); j = y.index('<div class="ft-a">'); y = y[:i+6] + "\n" + liste(True) + "\n</div>\n" + y[j:]
        else:
            y = re.sub(r'<!--ae-->.*?<!--/ae-->\n?', "", s, flags=re.S); m = list(re.finditer(r'<div[^>]*id="ay-cerez"', y)); i = m[-1].start() if m else y.rindex("</body>"); y = y[:i] + ALT + "\n" + y[i:]
        if y!=s: n += 1; open(f, "w", encoding="utf-8").write(y)
    print("alt bölüm:", n, "sayfa")
contact(); altlar()
