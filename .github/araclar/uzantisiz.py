#!/usr/bin/env python3
"""uzantisiz.py: site içindeki adreslerden .html uzantısını kaldırır (astroyuvam.com/burclar gibi).

Dosyalar diskte .html olarak kalır; GitHub Pages uzantısız adresi aynı dosyadan sunar, eski .html adresler de açılmaya devam eder.
Bağlantı, canonical, hreflang, og:url, yapısal veri, site haritası ve llms.txt çevrilir; her sayfanın başına,
eski adresle gelen ziyaretçinin adres çubuğunu temizleyen küçük bir kod eklenir. Tekrar çalıştırmak güvenlidir.

Üretici betikler (gen-burc.mjs, gen-gokyuzu.mjs, zamanli-yayin.py) sayfa yazdıktan sonra iş akışlarında bu çalışır.
Kullanım: python3 .github/araclar/uzantisiz.py [--denetle] [dosya ...]
"""
import os, re, subprocess, sys

ATLA = {"sw.js", "google58017e5d2dc8e588.html", "telefon-araci.html"}
TEMIZLE = ('<script>/\\.html$/.test(location.pathname)&&history.replaceState(null,"",location.pathname'
           '.replace(/(index)?\\.html$/,"")+location.search+location.hash)</script>')
YOL = r"(?:[A-Za-z0-9_-]+/)*"
AD = r"[A-Za-z0-9_-]+"


def cevir(t, dosya=""):
    ev = "/en/" if dosya.startswith("en/") else "/"
    # Üyelik dönüş adresleri giriş sisteminde bu hâliyle kayıtlı; onlara dokunulmaz.
    sakla = []

    def koru(m):
        sakla.append(m[0])
        return f"\x00{len(sakla) - 1}\x00"

    t = re.sub(r'(?:emailRedirectTo|redirectTo):\s*"[^"]*"', koru, t)
    son = lambda yol, ad: yol if ad == "index" else yol + ad
    # 1) tam adresler
    t = re.sub(rf"(astroyuvam\.com/)({YOL})({AD})\.html\b", lambda m: m[1] + son(m[2], m[3]), t)
    # 2) kökten başlayanlar: "/x.html", '/x.html', (/x.html), url=/x.html
    t = re.sub(rf"((?:[\"'`(\\]|url=|&quot;)/)({YOL})({AD})\.html(?=[\"'`?#)\\& ])", lambda m: m[1] + son(m[2], m[3]), t)
    # 3) göreli bağlantılar: href="x.html"
    t = re.sub(rf"(href=\\?[\"'])({YOL})({AD})\.html(?=[\"'\\?#])", lambda m: m[1] + (ev if m[3] == "index" and not m[2] else son(m[2], m[3])), t)
    # adres parametresi içindekiler: geri=%2Fpanelim.html
    t = re.sub(rf"(=%2F)({AD})\.html\b", r"\1\2", t)
    # veri dosyalarındaki sayfa adları: page: "x.html" ve ["…","panelim.html"]
    t = re.sub(rf"((?:\bpage\s*:\s*|,)\")({AD})\.html(?=\")", r"\1\2", t)
    # 4) kodda birleştirilenler: '-burcu.html"', '.html" ve "order.html?type="
    t = re.sub(r"(?<=['\"`}])(-burcu)?\.html(?=\\?[\"'#?])", lambda m: m[1] or "", t)
    t = re.sub(r"(?<=[\"'(])(order|tamamla)\.html(?=\?)", r"\1", t)
    return re.sub("\x00(\\d+)\x00", lambda m: sakla[int(m[1])], t)


def sayfa(t, dosya):
    t = cevir(t, dosya)
    if TEMIZLE not in t:
        t = re.sub(r'(<meta charset="?utf-8"?\s*/?>)', lambda m: m[1] + TEMIZLE, t, count=1, flags=re.I)
    return t


def dosyalar():
    L = subprocess.run(["git", "ls-files", "-co", "--exclude-standard"], capture_output=True, text=True).stdout.split("\n")
    for f in L:
        if not f or f.startswith(".github/") or os.path.basename(f) in ATLA or not os.path.exists(f):
            continue
        if re.search(r"\.(html|js|json|xml|txt)$", f) and not f.endswith(".min.js"):
            yield f


def main():
    denetle = "--denetle" in sys.argv
    secili = [a for a in sys.argv[1:] if not a.startswith("--")]
    n = 0
    for f in secili or dosyalar():
        with open(f, encoding="utf-8") as h:
            e = h.read()
        y = sayfa(e, f) if f.endswith(".html") else cevir(e, f)
        if y != e:
            n += 1
            if not denetle:
                with open(f, "w", encoding="utf-8") as h:
                    h.write(y)
    print(f"uzantisiz: {n} dosya {'değişecek' if denetle else 'güncellendi'}")
    if denetle and n:
        sys.exit(1)


if __name__ == "__main__":
    main()
