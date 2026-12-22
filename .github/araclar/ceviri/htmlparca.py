"""Çeviri için HTML parçalayıcı: sayfayı yeniden yazmadan (konumlarla) çevrilecek parçaları bulur.

Parça türleri
  html  : blok öğenin iç HTML'i (satır içi etiketler korunur)
  text  : blok kardeşleri arasında kalan çıplak metin
  attr  : alt, title, placeholder, aria-label, meta content, value ...
  title : <title>
  jsonld: JSON-LD içindeki metin değerleri
  js    : satır içi betiklerdeki dize sabitleri (bağlamıyla)
"""
import re, json, os, subprocess

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
BLOK = {"address", "article", "aside", "blockquote", "body", "button", "caption", "dd", "details", "dialog", "div", "dl", "dt",
        "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr",
        "html", "label", "legend", "li", "main", "nav", "ol", "optgroup", "option", "p", "section", "select", "summary",
        "table", "tbody", "td", "tfoot", "th", "thead", "tr", "ul", "textarea", "noscript", "svg", "template", "pre"}
HAM = {"script", "style", "textarea", "title"}
ATTR_CEVIR = {"alt", "title", "placeholder", "aria-label", "label", "data-tooltip", "aria-description", "data-title"}
META_CEVIR = re.compile(r'^(description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt|keywords|apple-mobile-web-app-title|application-name)$', re.I)

TAG = re.compile(r"<!--.*?-->|<!\[CDATA\[.*?\]\]>|<!DOCTYPE[^>]*>|<(/?)([a-zA-Z][a-zA-Z0-9:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+))?)*)\s*(/?)>", re.S | re.I)
ATTR = re.compile(r"([^\s=>/]+)(?:\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+))?", re.S)

class Dugum:
    __slots__ = ("ad", "bas", "ic_bas", "ic_son", "son", "cocuk", "ust", "attr_metni", "attr_bas")
    def __init__(s, ad, bas, ic_bas, ust, attr_metni, attr_bas):
        s.ad, s.bas, s.ic_bas, s.ust = ad, bas, ic_bas, ust
        s.ic_son = s.son = None
        s.cocuk = []
        s.attr_metni, s.attr_bas = attr_metni, attr_bas

def agac(src):
    kok = Dugum("#kok", 0, 0, None, "", 0)
    yigin = [kok]
    i = 0
    n = len(src)
    hatalar = []
    while i < n:
        m = TAG.search(src, i)
        if not m: break
        if m.group(2) is None:   # yorum / doctype
            i = m.end(); continue
        kapan, ad, attrs, kendi = m.group(1), m.group(2).lower(), m.group(3) or "", m.group(4)
        if not kapan:
            d = Dugum(ad, m.start(), m.end(), yigin[-1], attrs, m.start(3) if m.group(3) else m.end())
            yigin[-1].cocuk.append(d)
            if ad in VOID or kendi:
                d.ic_son = d.son = m.end(); i = m.end(); continue
            if ad in HAM:
                k = re.compile(r"</%s\s*>" % ad, re.I).search(src, m.end())
                d.ic_son, d.son = k.start(), k.end()
                i = k.end(); continue
            yigin.append(d); i = m.end()
        else:
            # eşleşen açık etiketi bul (örtük kapananları kapat)
            j = len(yigin) - 1
            while j > 0 and yigin[j].ad != ad: j -= 1
            if j == 0:
                hatalar.append(("fazla kapanış", ad, m.start())); i = m.end(); continue
            while len(yigin) - 1 > j:
                x = yigin.pop(); x.ic_son = x.son = m.start()
                if x.ad not in ("p", "li", "option", "td", "th", "tr", "dt", "dd"): hatalar.append(("örtük kapanış", x.ad, x.bas))
            x = yigin.pop(); x.ic_son, x.son = m.start(), m.end()
            i = m.end()
    while len(yigin) > 1:
        x = yigin.pop(); x.ic_son = x.son = n
        if x.ad not in ("html", "body", "head"): hatalar.append(("kapanmamış", x.ad, x.bas))
    kok.ic_son = kok.son = n
    return kok, hatalar

def attrlar(d):
    out = {}
    for m in ATTR.finditer(d.attr_metni):
        v = m.group(2)
        if v is None: out[m.group(1).lower()] = (None, None, None); continue
        bas = d.attr_bas + m.start(2)
        if v[0] in "\"'": out[m.group(1).lower()] = (v[1:-1], bas + 1, bas + len(v) - 1)
        else: out[m.group(1).lower()] = (v, bas, bas + len(v))
    return out

HARF = re.compile(r"[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû]")
def metinli(s):
    return bool(HARF.search(re.sub(r"<[^>]+>|&[a-zA-Z#0-9]+;", " ", s)))

def blok_var(d):
    for c in d.cocuk:
        if c.ad in BLOK or c.ad in ("script", "style"): return True
        if blok_var(c): return True
    return False

def gez(src, d, out):
    if d.ad in ("script", "style", "template", "head", "code", "pre"):
        return
    if d.ad == "textarea":
        return
    if d.ad == "svg":
        def svg_gez(x):
            for c in x.cocuk:
                if c.ad in ("text", "title", "desc"):
                    ic = src[c.ic_bas:c.ic_son]
                    if ic.strip() and metinli(ic): out.append(("html", c.ic_bas, c.ic_son, ic))
                else:
                    svg_gez(c)
        svg_gez(d)
        return
    if d.ad != "#kok" and d.ad not in ("html", "body") and not blok_var(d):
        ic = src[d.ic_bas:d.ic_son]
        if ic.strip() and metinli(ic):
            out.append(("html", d.ic_bas, d.ic_son, ic))
        return
    # çıplak metinler
    imlec = d.ic_bas
    for c in d.cocuk:
        parca = src[imlec:c.bas]
        if parca.strip() and metinli(parca) and d.ad != "#kok":
            s = len(parca) - len(parca.lstrip()); e = len(parca.rstrip())
            out.append(("text", imlec + s, imlec + e, parca.strip()))
        imlec = c.son
        gez(src, c, out)
    parca = src[imlec:d.ic_son]
    if parca.strip() and metinli(parca) and d.ad not in ("#kok",):
        s = len(parca) - len(parca.lstrip()); e = len(parca.rstrip())
        out.append(("text", imlec + s, imlec + e, parca.strip()))

def hepsi(d):
    yield d
    for c in d.cocuk: yield from hepsi(c)

JS_DIZE = re.compile(r"""(?<![\w$\\])('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)""", re.S)
TR_KELIME = re.compile(r"\b(ve|bir|bu|için|ile|de|da|ne|mi|gün|ay|yıl|saat|burç|harita|doğum|sen|senin|seç|gir|yaz|bul|göster|hesapla|rapor|örn|lütfen)\b", re.I)
_SOZ = None
KOD_KELIME = set("""a an and as at be by do go if in is it me my no of on or so to up us we id px em rem vh vw js css html http https www com net org none auto block flex grid inline hidden visible absolute relative fixed static solid dashed bold normal italic left right top bottom center middle start end true false null undefined function return var let const new this window document div span svg img src href alt type text data value name class style width height color background border margin padding font size line display position opacity transform transition click change input submit load error ok yes""".split())
def tr_sozluk():
    """Sitenin Türkçe sayfalarındaki görünen metinden kelime listesi (yalnız harfli, 2+ harf)."""
    global _SOZ
    if _SOZ is None:
        import glob, html as _h
        kok = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
        soz = set()
        for f in glob.glob(os.path.join(kok, "*.html")):
            t = open(f, encoding="utf-8").read()
            t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", t, flags=re.S)
            t = _h.unescape(re.sub(r"<[^>]+>", " ", t))
            soz.update(w.lower() for w in re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû]{2,}", t))
        ing = set()
        for f in glob.glob(os.path.join(kok, "en", "*.html")):
            t = open(f, encoding="utf-8").read()
            t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", t, flags=re.S)
            t = _h.unescape(re.sub(r"<[^>]+>", " ", t))
            ing.update(w.lower() for w in re.findall(r"[A-Za-z]{2,}", t))
        _SOZ = soz - KOD_KELIME - ing
    return _SOZ

class _Esl:
    def __init__(s, a, b): s.a, s.b = a, b
    def start(s): return s.a
    def end(s): return s.b

ACORN = os.environ.get("ACORN") or "/home/claude/tools/node_modules/acorn"
def acorn_araliklari(kod):
    """acorn ile dize konumları (düzenli ifadelerdeki tırnaklar karışmasın). Node/acorn yoksa None."""
    try:
        r = subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "jsdize.cjs")],
                           input=json.dumps([kod]), capture_output=True, text=True, env=dict(os.environ, ACORN=ACORN), timeout=60)
        if r.returncode: return None
        return json.loads(r.stdout)[0]
    except Exception:
        return None

def js_dizeleri(kod, taban):
    """Kullanıcıya görünmesi olası dize sabitleri (konum, ham, bağlam)."""
    out = []
    # yorumları atla
    temiz = re.sub(r"/\*.*?\*/", lambda m: " " * len(m.group(0)), kod, flags=re.S)
    temiz = re.sub(r"(?<![:\\\"'`])//[^\n]*", lambda m: " " * len(m.group(0)), temiz)
    araliklar = acorn_araliklari(kod)
    eslesmeler = [(a, b) for a, b in araliklar] if araliklar is not None else [(m.start(), m.end()) for m in JS_DIZE.finditer(temiz)]
    for bas, son in eslesmeler:
        m = _Esl(bas, son)
        ham = kod[m.start():m.end()]
        ic = ham[1:-1]
        if len(ic) < 2 or not HARF.search(ic): continue
        turkce = bool(re.search(r"[çğıöşüÇĞİÖŞÜ]", ic)) or bool(TR_KELIME.search(ic))
        kelime = bool(re.fullmatch(r"[A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,}[.!?:]?", ic))
        duz = re.sub(r"<[^>]+>|\$\{[^}]*\}|&[a-z#0-9]+;", " ", ic)
        kel = re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû]{2,}", duz)
        kodumsu = bool(re.search(r"[A-Z][a-z]+[A-Z]|_|^[a-z0-9]+(-[a-z0-9]+)+$|^[.#][\w-]+", duz.strip()))
        sozde = bool(kel) and not kodumsu and any(k.lower() in tr_sozluk() for k in kel)
        cumle = turkce or kelime or sozde
        if not cumle: continue
        if re.fullmatch(r"[\w./-]+\.(css|js|json|html|png|webp|svg|jpg|woff2)|[\w-]+/|[a-z]{2}", ic): continue   # dosya yolu, dil kodu
        if not turkce and re.search(r"[{};]\s*[\w-]+\s*:", ic): continue          # css
        if not turkce and not kelime and re.search(r"\w+=[\"']", ic) and not re.search(r">[^<]*[A-Za-zÇĞİÖŞÜçğıöşü]{3,}", ic): continue  # öznitelik parçası
        if re.fullmatch(r"[\w\-./:#?=&%]+", ic) and not (turkce or kelime or sozde): continue   # adres / anahtar
        if re.match(r"^(https?:|/|#|data:|mailto:)", ic) and " " not in ic: continue
        if re.fullmatch(r"[\s\w\-:;.,#()%!]+", ic) and re.search(r"\b(px|rem|em|rgba?|solid|flex|none|auto|absolute|relative)\b", ic) and not turkce: continue  # css
        satir_bas = kod.rfind("\n", 0, m.start()) + 1
        satir_son = kod.find("\n", m.end()); satir_son = len(kod) if satir_son < 0 else satir_son
        baglam = kod[max(satir_bas, m.start() - 140):min(satir_son, m.end() + 80)]
        out.append((taban + m.start(), taban + m.end(), ham, baglam))
    return out

def jsonld_dizeleri(js):
    """JSON-LD'deki çevrilecek metin değerleri: yol listesi ve metin."""
    try:
        veri = json.loads(js)
    except Exception:
        return None, []
    yollar = []
    def gez_j(v, yol, anahtar=None):
        if isinstance(v, dict):
            for k, x in v.items(): gez_j(x, yol + [k], k)
        elif isinstance(v, list):
            for i, x in enumerate(v): gez_j(x, yol + [i], anahtar)
        elif isinstance(v, str):
            if anahtar and (anahtar.startswith("@") or anahtar in ("url", "image", "logo", "sameAs", "datePublished", "dateModified", "inLanguage", "priceCurrency", "price", "telephone", "email", "contentUrl", "thumbnailUrl", "embedUrl", "uploadDate", "duration", "isoCode", "validFrom", "priceValidUntil", "availability", "itemCondition", "target", "urlTemplate", "query-input", "item")):
                return
            if re.match(r"^https?://", v) or not HARF.search(v): return
            yollar.append((yol, v))
    gez_j(veri, [])
    return veri, yollar

def parcala(src):
    kok, hatalar = agac(src)
    seg = []
    for tur, a, b, metin in (lambda o: (gez(src, kok, o), o)[1])([]):
        seg.append({"tur": tur, "a": a, "b": b, "tr": metin})
    for d in hepsi(kok):
        if d.ad == "#kok": continue
        at = attrlar(d)
        for ad, (v, a, b) in at.items():
            if v is None or a is None: continue
            if ad in ATTR_CEVIR or (ad == "value" and d.ad == "input" and (at.get("type", ("",))[0] or "").lower() in ("button", "submit", "reset")):
                if metinli(v): seg.append({"tur": "attr", "a": a, "b": b, "tr": v, "ad": ad})
        if d.ad == "meta" and "content" in at:
            nm = (at.get("name") or at.get("property") or (None,))[0] or ""
            v, a, b = at["content"]
            if META_CEVIR.match(nm) and v and metinli(v):
                seg.append({"tur": "attr", "a": a, "b": b, "tr": v, "ad": "meta:" + nm})
        if d.ad == "title" and d.ust and d.ust.ad == "head":
            seg.append({"tur": "title", "a": d.ic_bas, "b": d.ic_son, "tr": src[d.ic_bas:d.ic_son]})
        if d.ad == "script":
            tip = (at.get("type") or ("",))[0] or ""
            kod = src[d.ic_bas:d.ic_son]
            if "ld+json" in tip:
                veri, yollar = jsonld_dizeleri(kod)
                if veri is not None and yollar:
                    seg.append({"tur": "jsonld", "a": d.ic_bas, "b": d.ic_son, "tr": [v for _, v in yollar], "yollar": [y for y, _ in yollar]})
            elif "src" not in at and tip in ("", "text/javascript", "module", "application/javascript"):
                for a, b, ham, baglam in js_dizeleri(kod, d.ic_bas):
                    seg.append({"tur": "js", "a": a, "b": b, "tr": ham, "baglam": baglam})
    seg.sort(key=lambda s: s["a"])
    # iç içe binenleri ele (ör. title öğesi hem gezinti hem title)
    temiz, son = [], -1
    for s in seg:
        if s["a"] < son: continue
        temiz.append(s); son = s["b"]
    return temiz, hatalar
