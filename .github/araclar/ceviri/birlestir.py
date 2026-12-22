#!/usr/bin/env python3
"""Çevirileri Türkçe sayfaya yerleştirip dil klasörüne yazar ve çeviri belleğini günceller.

    python3 .github/araclar/ceviri/birlestir.py koc-burcu.html [dil=en]

Girdi : is/<dil>/<sayfa>.json (hazirla.py) + is/<dil>/<sayfa>.<dil>.json  {"0": "...", "1": "..."}
Çıktı : <dil>/<yeni-ad>.html  (ör. en/aries.html)
Sabit işler: lang, iç bağlantılar, canonical, hreflang, og:url/og:locale, JSON-LD dil ve adresleri,
çevrilmiş ortak betikler (<dil>/js/...).
"""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(__file__))
import htmlparca as H
from hazirla import anahtar, bellek, js_parcala, KOK, CEV

SITE = "https://astroyuvam.com"
DIL_AYAR = {"en": {"locale": "en_US"}}

def harita(dil):
    return json.load(open(os.path.join(CEV, "slugs-%s.json" % dil), encoding="utf-8"))

def cevrilmis_jsler(dil):
    d = os.path.join(KOK, dil, "js")
    return sorted(f for f in os.listdir(d) if f.endswith(".js")) if os.path.isdir(d) else []

def baglantilar(s, dil, slugs, jsler):
    # sayfa adresleri
    adlar = sorted(slugs, key=len, reverse=True)
    desen = re.compile(r"(?P<on>(?:https://astroyuvam\.com)?/?)(?P<ad>%s)(?=[?#\"'\s)\\<,]|$)" % "|".join(re.escape(a) for a in adlar))
    def r(m):
        on = m.group("on")
        onceki = s_ref[0][max(0, m.start() - 1):m.start()]
        if on == "" and re.match(r"[\w./-]", onceki or " "):   # başka bir yolun parçası
            return m.group(0)
        hedef = slugs[m.group("ad")]
        if hedef == "index.html": hedef = ""
        kok = SITE if on.startswith("https") else ""
        return "%s/%s/%s" % (kok, dil, hedef)
    s_ref = [s]
    s = desen.sub(r, s)
    # ana sayfa: href="/" ve "/#..."
    s = re.sub(r'(href=["\'])/(#[^"\']*)?(["\'])', lambda m: "%s/%s/%s%s" % (m.group(1), dil, m.group(2) or "", m.group(3)), s)
    s = re.sub(r'(href=["\'])https://astroyuvam\.com/?(["\'])', r'\1%s/%s/\2' % (SITE, dil), s)
    s = re.sub(r'(["\'])/#([\w-]*)\1', lambda m: "%s/%s/#%s%s" % (m.group(1), dil, m.group(2), m.group(1)), s)
    # göreli dosya yolları kök yola (sayfa artık /<dil>/ altında)
    UZ = r"(?:js|css|png|webp|jpe?g|gif|svg|json|woff2?|mp4|webm|pdf|ico|webmanifest|xml|txt|avif|mp3)"
    s = re.sub(r"(?<=[\"'(=,\s])(?!https?:|//|/|#|data:|mailto:|tel:|javascript:)((?:[\w-]+/)*[\w.-]+\.%s)(?=[?#\"')\s,])" % UZ,
               lambda m: "/" + m.group(1) if os.path.exists(os.path.join(KOK, m.group(1).split("?")[0])) else m.group(0), s)
    # çevrilmiş ortak betikler
    for j in jsler:
        s = re.sub(r"(?<![\w/.-])/%s(?=[?\"'])" % re.escape(j), "/%s/js/%s" % (dil, j), s)
    return s

def yerlestir(src, seg, ceviri, kaynak_adi):
    eksik, out, imlec = [], [], 0
    for i, p in enumerate(seg):
        en = ceviri.get(str(i))
        if en is None:
            eksik.append(i); continue
        if p["tur"] == "jsonld":
            veri, yollar = H.jsonld_dizeleri(src[p["a"]:p["b"]])
            if not isinstance(en, list) or len(en) != len(yollar):
                eksik.append(i); continue
            for (yol, _), deger in zip(yollar, en):
                x = veri
                for k in yol[:-1]: x = x[k]
                x[yol[-1]] = deger
            yeni = "\n" + json.dumps(veri, ensure_ascii=False, indent=1) + "\n"
        elif p["tur"] == "js":
            if en == "KEEP": continue
            q = p["tr"][0]
            if not (isinstance(en, str) and len(en) >= 2 and en[0] == q and en[-1] == q):
                eksik.append(i); continue
            ic = en[1:-1]
            if q != "`" and re.search(r"(?<!\\)%s" % re.escape(q), ic):
                eksik.append(i); continue
            yeni = en
        else:
            yeni = en
            if p["tur"] == "attr":
                yeni = yeni.replace('"', "&quot;")
        out.append(src[imlec:p["a"]]); out.append(yeni); imlec = p["b"]
    out.append(src[imlec:])
    return "".join(out), eksik

def jsonld_temizle(js):
    """Türkiye'ye özel alanlar: TL fiyatlı teklifler (dolar fiyatları belli olunca eklenecek), Shopier, areaServed TR."""
    try: v = json.loads(js)
    except Exception: return js
    def g(x):
        if isinstance(x, dict):
            for k in list(x):
                if k in ("offers", "aggregateOffer") and "TRY" in json.dumps(x[k]): del x[k]; continue
                if k == "areaServed" and x[k] in ("TR", "Türkiye", "Turkey", {"@type": "Country", "name": "Türkiye"}): del x[k]; continue
                if k == "sameAs" and isinstance(x[k], list): x[k] = [u for u in x[k] if "shopier" not in str(u)]
                g(x[k])
        elif isinstance(x, list):
            for y in x: g(y)
    g(v)
    return "\n" + json.dumps(v, ensure_ascii=False, indent=1) + "\n"

def sabitler(s, yol, dil, slugs):
    tr_url = "%s/%s" % (SITE, "" if yol == "index.html" else yol)
    hedef = slugs[yol]
    en_url = "%s/%s/%s" % (SITE, dil, "" if hedef == "index.html" else hedef)
    s = re.sub(r'<html lang="tr"', '<html lang="%s"' % dil, s, count=1)
    s = re.sub(r'(<meta property="og:locale" content=")tr_TR(")', r"\g<1>%s\2" % DIL_AYAR[dil]["locale"], s)
    s = re.sub(r'"inLanguage"\s*:\s*"tr(-TR)?"', '"inLanguage": "%s"' % dil, s)
    s = re.sub(r'(<script[^>]*ld\+json[^>]*>)(.*?)(</script>)', lambda m: m.group(1) + jsonld_temizle(m.group(2)) + m.group(3), s, flags=re.S)
    # hreflang (varsa eskisini kaldır)
    s = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*">', "", s)
    alt = '\n<link rel="alternate" hreflang="tr" href="%s">\n<link rel="alternate" hreflang="%s" href="%s">\n<link rel="alternate" hreflang="x-default" href="%s">' % (tr_url, dil, en_url, en_url)
    if re.search(r'<link rel="canonical"[^>]*>', s):
        s = re.sub(r'(<link rel="canonical"[^>]*>)', lambda m: m.group(1) + alt, s, count=1)
    return s, tr_url, en_url

def main(yol, dil="en"):
    slugs = harita(dil)
    src = open(os.path.join(KOK, yol), encoding="utf-8").read()
    isdos = os.path.join(CEV, "is", dil, yol.replace("/", "__") + ".json")
    cevdos = os.path.join(CEV, "is", dil, yol.replace("/", "__") + ".%s.json" % dil)
    is_ = json.load(open(isdos, encoding="utf-8"))["parcalar"]
    cev = json.load(open(cevdos, encoding="utf-8")) if os.path.exists(cevdos) else {}
    for p in is_:
        if str(p["id"]) not in cev and "hazir" in p: cev[str(p["id"])] = p["hazir"]
    seg = js_parcala(src) if yol.endswith(".js") else H.parcala(src)[0]
    assert len(seg) == len(is_), "kaynak değişmiş: hazirla.py'yi yeniden çalıştır"
    yeni, eksik = yerlestir(src, seg, cev, yol)
    if yol.endswith(".js"):
        hedef = os.path.join(KOK, dil, "js", os.path.basename(yol))
        yeni = baglantilar(yeni, dil, slugs, cevrilmis_jsler(dil))
    else:
        yeni = baglantilar(yeni, dil, slugs, cevrilmis_jsler(dil))
        yeni, _, _ = sabitler(yeni, yol, dil, slugs)
        hedef = os.path.join(KOK, dil, slugs[yol])
    # CSS content: içindeki metinler (parçalayıcı görmez)
    for a, b in {"content:\"Asterna\\'ya sor\"": "content:\"Ask Asterna\"", "content:\"Asterna'ya sor\"": "content:\"Ask Asterna\"",
                 '"GG.AA.YYYY"': '"DD.MM.YYYY"', '"SS:DD"': '"HH:MM"', 'aria-label="Kapat"': 'aria-label="Close"',
                 'aria-label=\\"Kapat\\"': 'aria-label=\\"Close\\"'}.items():
        yeni = yeni.replace(a, b)
    fy = os.path.join(CEV, "fiyatlar-usd.json")
    if os.path.exists(fy):
        F = json.load(open(fy, encoding="utf-8"))
        yeni = re.sub(r"\{\{PRICE:(\w+)\}\}", lambda m: "$%.2f" % F[m.group(1)] if m.group(1) in F else m.group(0), yeni)
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    open(hedef, "w", encoding="utf-8").write(yeni)
    # Türkçe artığı kontrolü (görünen metin)
    gor = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", yeni, flags=re.S) if not yol.endswith(".js") else ""
    gor = re.sub(r"<[^>]+>", " ", gor)
    artik = sorted(set(re.findall(r"[^\s<>]*[çğışöüÇĞİŞÖÜ][^\s<>]*", gor)))
    print("%s -> %s | eksik: %s | Türkçe harfli kelime: %d %s" % (yol, os.path.relpath(hedef, KOK), eksik[:20], len(artik), artik[:15]))
    return eksik, artik

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "en")
