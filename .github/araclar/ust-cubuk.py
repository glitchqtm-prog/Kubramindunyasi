#!/usr/bin/env python3
"""Üst çubuk: her sayfaya dil düğmesi (TR sayfada EN, EN sayfada TR) ve aydınlık / karanlık tema düğmesi koyar.

Dil düğmesi sayfanın kendi karşılığına gider (hreflang satırından okunur); karşılığı yoksa öbür dilin ana sayfasına.
Tema seçimi tarayıcıda "ay-tema" adıyla hatırlanır; varsayılan karanlıktır. Aydınlık renkler tema-acik.css ve
tema/<sayfa>.css dosyalarından yalnızca aydınlık tema seçildiyse yüklenir (tema-uret.py üretir).
Kaç kez çalıştırılırsa çalıştırılsın sonuç aynıdır. Yeni sayfa eklendikten sonra depo kökünde:
    python3 .github/araclar/ust-cubuk.py && python3 .github/araclar/tema-uret.py
"""
import re, os, glob, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))

TEMA_JS = ('<script id="ay-tema-js">(function(){var d=document.documentElement,p=location.pathname.replace(/^\\//,"").replace(/\\.html$/,"").split("/"),'
 'q=p[0]==="en"?(p.shift(),"en__"):"",k=q+(p.length>1&&p[1]?p[0]+"__x":(p[0]||"index")),u=["/tema-acik.css"].concat(/index$/.test(k)?[]:["/tema/"+k+".css"]);'
 'function y(){if(!document.getElementById("ay-tema-css"))u.forEach(function(f,i){var l=document.createElement("link");if(!i)l.id="ay-tema-css";l.rel="stylesheet";l.href=f;document.head.appendChild(l)})}'
 'function r(a){var m=document.querySelector(\'meta[name="theme-color"]\');if(m){if(!m.dataset.k)m.dataset.k=m.content;m.content=a?"#f6f0e4":m.dataset.k}}'
 'try{if(localStorage.getItem("ay-tema")==="acik"){d.setAttribute("data-tema","acik");document.write(u.map(function(f,i){return\'<link \'+(i?"":\'id="ay-tema-css" \')+\'rel="stylesheet" href="\'+f+\'">\'}).join(""));document.addEventListener("DOMContentLoaded",function(){r(1)})}}catch(e){}'
 'document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".am-tema");if(!b)return;var a=d.getAttribute("data-tema")!=="acik";'
 'if(a){y();d.setAttribute("data-tema","acik")}else d.removeAttribute("data-tema");r(a);try{localStorage.setItem("ay-tema",a?"acik":"koyu")}catch(x){}})})();</script>')

CSS = ('<style id="ay-ust">.am-nav{max-width:960px}#astro-menu .am-drop-menu{background:#070a14}'
 '#astro-menu .am-ayar{display:inline-flex;align-items:center;gap:4px;margin:0 -6px 0 -4px}'
 '#astro-menu .am-dil,#astro-menu .am-tema{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;padding:0 6px;border:0;border-radius:999px;background:none;color:#f0e6d2;opacity:.85;cursor:pointer;text-decoration:none;font:650 13.5px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.05em;transition:background .2s,color .2s,opacity .2s}'
 '#astro-menu .am-dil{gap:6px}#astro-menu .am-dil svg,#astro-menu .am-tema svg{flex:none;display:block}'
 '#astro-menu .am-dil:hover,#astro-menu .am-tema:hover{background:rgba(217,185,106,.12);color:#e7cf95;opacity:1}'
 '#astro-menu .am-dil:focus-visible,#astro-menu .am-tema:focus-visible{outline:2px solid #e7cf95;outline-offset:1px}'
 '#astro-menu .am-dil-one{background:#d9b96a;color:#17120a;opacity:1;height:30px!important;margin-right:4px}#astro-menu .am-dil-one:hover{background:#e7cf95;color:#17120a}'
 '.am-tema-a{display:none}html[data-tema="acik"] .am-tema-g{display:none}html[data-tema="acik"] .am-tema-a{display:inline}'
 '@media (min-width:601px) and (max-width:900px){#astro-menu .am-links{gap:13px;font-size:13.5px}#astro-menu .am-links>a,#astro-menu .am-drop-btn{font-size:13.5px}#astro-menu .am-brand{font-size:16px;letter-spacing:1px}#astro-menu .am-cta{padding:0 15px}#astro-menu .am-dil svg{display:none}#astro-menu .am-dil,#astro-menu .am-tema{min-width:34px;padding:0 4px}}'
 '@media (min-width:601px) and (max-width:767px){#astro-menu .am-nav{flex-wrap:wrap;justify-content:center;row-gap:4px}}'
 '@media (max-width:600px){#astro-menu .am-brand{width:fit-content}#astro-menu .am-cta{width:92px;padding:0!important;justify-content:center;text-align:center}#astro-menu .am-ayar{position:absolute;top:12px;right:calc(var(--pad,20px) + 97px);height:42px;gap:0;margin:0}#astro-menu .am-dil svg{display:none}#astro-menu .am-dil,#astro-menu .am-tema{min-width:38px;height:42px;padding:0 4px;font-size:14px}}'
 '@media (max-width:420px){#astro-menu .am-brand{font-size:16px;letter-spacing:1.2px}}'
 '@media (max-width:374px){#astro-menu .am-brand{font-size:14.5px;letter-spacing:.6px}#astro-menu .am-cta{width:84px;font-size:13px}#astro-menu .am-ayar{right:calc(var(--pad,20px) + 86px)}#astro-menu .am-dil,#astro-menu .am-tema{min-width:33px;padding:0 2px}}'
 '@media (max-width:339px){#astro-menu .am-brand{font-size:13px;letter-spacing:0}}'
 '</style>')

DUNYA = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3.2 12h17.6M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>'
AYGUNES = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><g class="am-tema-g" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"></path></g><path class="am-tema-a" d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z" fill="currentColor"></path></svg>'

def ayar(en, href):
    """en=True: İngilizce sayfa (düğme TR gösterir)."""
    if en:
        dil = '<a class="am-dil" href="%s" hreflang="tr" lang="tr" title="Türkçe" aria-label="Türkçe sürüme geç">%sTR</a>' % (href, DUNYA)
        t = "Light or dark theme"
    else:
        dil = '<a class="am-dil" href="%s" hreflang="en" lang="en" title="English" aria-label="Switch to English">%sEN</a>' % (href, DUNYA)
        t = "Aydınlık veya karanlık tema"
    return '<span class="am-ayar">%s<button type="button" class="am-tema" aria-label="%s" title="%s">%s</button></span>' % (dil, t, t, AYGUNES)

ATLA = re.compile(r"^(google[0-9a-f]+|offline|asterna-test|telefon-araci)\.html$")
YONLENDIRME = re.compile(r'<meta http-equiv="refresh"', re.I)

def sayfa(s, yol):
    if ATLA.match(yol) or "<head" not in s or YONLENDIRME.search(s): return s
    en = yol.startswith("en/")
    s = re.sub(r'<script id="ay-tema-js">.*?</script>\n?', "", s, flags=re.S)
    s = re.sub(r'<style id="ay-ust">.*?</style>\n?', "", s, flags=re.S)
    s = re.sub(r'\.am-tema\{flex:none.*?/\*ay-tema-1\*/', "", s, flags=re.S)  # eski deneme stili
    s = re.sub(r'(<meta charset="?[^>]*>)\n?', lambda m: m.group(1) + "\n" + TEMA_JS + "\n", s, count=1, flags=re.I)
    if 'id="astro-menu"' in s:
        s = s.replace("</head>", CSS + "\n</head>", 1)
        m = re.search(r'<link[^>]*hreflang="%s"[^>]*>' % ("tr" if en else "en"), s)
        h = re.search(r'href="https?://[^/"]+([^"]*)"', m.group(0)).group(1) if m else ("/" if en else "/en/")
        i = s.index('id="astro-menu"'); j = s.index("</nav>", i)
        nav = s[i:j]
        nav = re.sub(r'<span class="am-ayar">.*?</button></span>', "", nav, flags=re.S)
        nav = re.sub(r'<a href="[^"]*" hreflang="tr" lang="tr">Türkçe</a>', "", nav)
        nav, n = re.subn(r'(<a (?:href="[^"]*" class="am-cta"|class="am-cta" href="[^"]*")>)', lambda m: ayar(en, h or "/") + m.group(1), nav, count=1)
        assert n == 1, yol
        s = s[:i] + nav + s[j:]
    return s

def main():
    denetle = "--denetle" in sys.argv; deg = 0
    for yol in sorted(glob.glob("**/*.html", root_dir=ROOT, recursive=True)):
        if yol.startswith("gomme/"): continue   # başka sitelere gömülen kutular kendi rengini taşır
        if yol.startswith((".github", "node_modules")): continue
        f = os.path.join(ROOT, yol); s = open(f, encoding="utf-8").read(); y = sayfa(s, yol)
        if y != s:
            deg += 1
            if not denetle: open(f, "w", encoding="utf-8").write(y)
    print(("eksik" if denetle else "güncellenen"), "sayfa:", deg)
    if denetle and deg: sys.exit(1)

if __name__ == "__main__":
    main()
