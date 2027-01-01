#!/usr/bin/env python3
"""Aydınlık tema: her sayfanın kendi <style> kurallarındaki koyu zemin / açık yazı renklerini
aydınlık karşılıklarına çeviren sayfa başına stil dosyaları üretir (tema/<sayfa>.css).

Bu dosyalar yalnızca ziyaretçi menüden aydınlık temayı seçtiyse yüklenir (sayfa başındaki küçük betik);
karanlık temada hiçbir şey indirilmez. Ortak parçalar (menü, çerez bandı, Asterna, alt bilgi) ve
değişkenler tema-acik.css içindedir; ana sayfa da orada elle ayarlanır.

Bir sayfanın tasarımı değiştikten sonra yeniden çalıştır (depo kökünde):
    python3 -m pip install tinycss2
    python3 .github/araclar/tema-uret.py
"""
import re, os, glob, colorsys, html as H
import tinycss2

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "tema")
PRE = 'html[data-tema="acik"]'
ATLA_SAYFA = {"index.html", "telefon-araci.html"}            # ana sayfa tema-acik.css içinde elle
ATLA_SECICI = re.compile(r"\.am-|#astro-menu|#ay-cerez|\.ay-cerez|#asterna|\.ast-|\.nz|\.pk-|\.en\b|\.en-|\.he")
ATLA_JS = {"menu.js", "asterna-widget.js", "sw.js", "pwa.js", "astronomy.browser.min.js", "tanisma-harita.js"}   # ortak parçalar tema-acik.css içinde

# ---------------- renk yardımcıları ----------------
ADLAR = {"white": (255, 255, 255), "black": (0, 0, 0)}
RENK = re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b", re.I)

def coz(s):
    s = s.strip().lower()
    if s in ADLAR: return (*ADLAR[s], 1.0)
    if s.startswith("#"):
        h = s[1:]
        if len(h) in (3, 4): h = "".join(c * 2 for c in h)
        if len(h) not in (6, 8): return None
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
        return (r, g, b, a)
    m = re.match(r"rgba?\(([^)]*)\)", s)
    if m:
        p = [x for x in re.split(r"[\s,/]+", m.group(1).strip()) if x]
        try:
            def k(x): return float(x[:-1]) * 2.55 if x.endswith("%") else float(x)
            r, g, b = (k(x) for x in p[:3])
            a = 1.0
            if len(p) > 3: a = float(p[3][:-1]) / 100 if p[3].endswith("%") else float(p[3])
            return (r, g, b, a)
        except Exception:
            return None
    return None

def hls(c):
    r, g, b, a = c
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    return h * 360, l, s, a

def yaz(h, l, s, a=1.0):
    r, g, b = colorsys.hls_to_rgb((h % 360) / 360, max(0, min(1, l)), max(0, min(1, s)))
    r, g, b = round(r * 255), round(g * 255), round(b * 255)
    if a >= 0.999: return "#%02x%02x%02x" % (r, g, b)
    return "rgba(%d,%d,%d,%s)" % (r, g, b, ("%.3f" % a).rstrip("0").rstrip("."))

def altin(h, s, l=0.6): return 28 <= h <= 58 and s > 0.3 and l < 0.8

def yazi(c):
    """Yazı / çizgi rengi: açık renkler koyulaşır."""
    h, l, s, a = hls(c)
    if a < 0.5:
        if l > 0.6 and not altin(h, s, l): return yaz(250, 0.15, 0.32, min(1, a * 1.1))
        if altin(h, s, l): return yaz(38, 0.33, 0.6, min(1, a + 0.15))
        return None
    if l < 0.55 and not (s > 0.35 and l >= 0.42): return None
    if l < 0.55: return yaz(h, 0.32, min(s, 0.7), a)
    if altin(h, s, l): return yaz(38, 0.33 if l < 0.74 else 0.28, min(s, 0.62), a)
    if s < 0.35 or l > 0.86: return yaz(250, 0.12 + (1 - l) * 0.85, min(s, 0.3) if not (20 <= h <= 70) else 0.3, a)
    return yaz(h, 0.40, min(s, 0.75), a)

def zemin(c):
    """Zemin rengi: koyu zeminler krem / açık panel olur."""
    h, l, s, a = hls(c)
    if a >= 0.5:
        if l <= 0.36: return yaz(40, 0.975 - l * 0.28, 0.55, a)
        return None
    # yarı saydam katmanlar
    if altin(h, s, l): return yaz(38, 0.33, 0.6, a)
    if l > 0.6: return yaz(250, 0.15, 0.32, a * 0.8)
    if l < 0.3: return yaz(40, 0.97, 0.6, a)
    if s > 0.3: return yaz(h, 0.45, s, a)
    return None

def cizgi(c):
    h, l, s, a = hls(c)
    if a >= 0.5:
        if l <= 0.36: return yaz(40, 0.80 + l * 0.25, 0.45, a)
        return yazi(c)
    if altin(h, s, l): return yaz(38, 0.33, 0.6, min(1, a + 0.1))
    if l > 0.6: return yaz(250, 0.15, 0.32, min(1, a * 0.9 + 0.04))
    if l < 0.3: return yaz(250, 0.15, 0.32, 0.12)
    return None

def golge(c):
    h, l, s, a = hls(c)
    if l < 0.3: return yaz(38, 0.2, 0.4, a * 0.3)
    return None

def donustur(deger, fn):
    degisti = [False]
    def r(m):
        c = coz(m.group(0))
        if not c: return m.group(0)
        y = fn(c)
        if y is None: return m.group(0)
        degisti[0] = True
        return y
    v = RENK.sub(r, deger)
    return v if degisti[0] else None

def ozellik_fn(ad, ad_var=None):
    ad = ad.lower()
    if ad in ("color", "fill", "stroke", "-webkit-text-fill-color", "caret-color", "text-decoration-color", "accent-color", "stop-color-text"):
        return yazi
    if ad in ("background", "background-color", "background-image", "stop-color", "flood-color"):
        return zemin
    if ad.startswith("border") or ad.startswith("outline") or ad in ("column-rule", "text-emphasis-color"):
        return cizgi
    if ad in ("box-shadow", "text-shadow", "filter"):
        return golge
    if ad.startswith("--"):
        n = ad
        if re.search(r"bg|panel|card|field|surface|zemin|gece|night|kutu", n): return zemin
        if re.search(r"line|border|hair|cizgi", n): return cizgi
        if re.search(r"shadow|golge", n): return golge
        return lambda c: yazi(c) if hls(c)[1] >= 0.45 else zemin(c)
    return None

# ---------------- seçiciler ----------------
def on_ek(secici):
    out = []
    for parca in bol(secici):
        p = parca.strip()
        if not p or ATLA_SECICI.search(p): continue
        if p.startswith(":root"): out.append(PRE + p[5:])
        elif re.match(r"html\b", p): out.append(PRE + p[4:])
        else: out.append(PRE + " " + p)
    return out

def bol(s):
    parcalar, d, cur = [], 0, ""
    for ch in s:
        if ch in "([": d += 1
        if ch in ")]": d -= 1
        if ch == "," and d == 0: parcalar.append(cur); cur = ""
        else: cur += ch
    parcalar.append(cur)
    return parcalar

def kurallar(dugumler, sar=None):
    cikti = []
    for n in dugumler:
        if n.type == "qualified-rule":
            sec = tinycss2.serialize(n.prelude).strip()
            yeni_sec = on_ek(sec)
            if not yeni_sec: continue
            beyan = tinycss2.parse_blocks_contents(n.content, skip_whitespace=True, skip_comments=True)
            satir = []
            beyan = [b for b in beyan if b.type == "declaration"]
            # Dolu renkli düğme / rozet: zemini canlı bir renkse (mor, altın, gül...) üstündeki yazı rengi değişmez
            dolu = False; dolu_koyu = False
            for b in beyan:
                if b.lower_name in ("background", "background-color", "background-image"):
                    ham_z = re.sub(r"var\((--[A-Za-z0-9_-]+)\)", lambda m: VURGU.get(m.group(1), "#d9b96a" if "gold" in m.group(1) else m.group(0)), tinycss2.serialize(b.value))
                    for m in RENK.finditer(ham_z):
                        c = coz(m.group(0))
                        if c and c[3] > 0.5:
                            h_, l_, s_, a_ = hls(c)
                            if s_ > 0.3 and 0.3 < l_ < 0.8:
                                dolu = True
                                if not altin(h_, s_, l_) and l_ < 0.72: dolu_koyu = True
            for b in beyan:
                fn = ozellik_fn(b.lower_name)
                if not fn: continue
                if dolu and fn is yazi:
                    # yazı değişkenle verilmişse karanlık temadaki değerinde kalsın (mor düğmede açık yazı gibi)
                    hv = tinycss2.serialize(b.value).strip()
                    v = re.sub(r"var\((--[A-Za-z0-9_-]+)[^)]*\)", lambda m: KOYU.get(m.group(1), m.group(0)), hv)
                    satir.append("%s:%s%s" % (b.name, v, " !important" if b.important else ""))
                    continue
                ham = tinycss2.serialize(b.value).strip()
                v = donustur(ham, fn)
                if fn is zemin and ALTIN_VAR.search(v or ham):
                    v = ALTIN_VAR.sub(lambda m: "#e7cf95" if re.search(r"soft|2|acik", m.group(1)) else "#d9b96a", v or ham)
                if fn is zemin and VURGU:
                    def _v(m):
                        o = VURGU.get(m.group(1))
                        return o if o else m.group(0)
                    v2 = re.sub(r"var\((--[A-Za-z0-9_-]+)\)", _v, v or ham)
                    if v2 != (v or ham): v = v2
                if v is None:
                    # Değişmeyen değer de yazılır: önek özgüllüğü artırdığı için, yazılmazsa sonraki kural (ör. saydam düğme) ezilirdi
                    if b.lower_name.startswith("--") or b.lower_name in ("box-shadow", "text-shadow", "filter"): continue
                    if b.lower_name.startswith(("border", "outline")) and not RENK.search(ham) and "var(" not in ham and ham not in ("none", "0", "transparent"): continue
                    v = ham
                satir.append("%s:%s%s" % (b.name, v, " !important" if b.important else ""))
            if dolu_koyu and not any(b.lower_name == "color" for b in beyan) and not re.search(r"::?(before|after)", sec):
                satir.append("color:#fffaf0")
            if satir:
                cikti.append(",".join(yeni_sec) + "{" + ";".join(satir) + "}")
        elif n.type == "at-rule" and n.lower_at_keyword in ("media", "supports") and n.content is not None:
            ic = kurallar(tinycss2.parse_blocks_contents(n.content, skip_whitespace=True, skip_comments=True))
            if ic:
                cikti.append("@%s %s{%s}" % (n.at_keyword, tinycss2.serialize(n.prelude).strip(), "".join(ic)))
    return cikti

# altın düğmeler aydınlıkta da parlak altın kalır (üstlerindeki koyu yazı okunsun)
ALTIN_VAR = re.compile(r"var\((--[a-z-]*gold[a-z0-9-]*)\)")
STIL = re.compile(r"<style([^>]*)>(.*?)</style>", re.S | re.I)
ICSTIL = re.compile(r'\sstyle="([^"]*)"')
SVGATTR = re.compile(r'\s(fill|stroke|stop-color)="([^"]+)"')

VURGU = {}
KOYU = {}          # sayfanın karanlık temadaki değişken değerleri
def vurgu_topla(src):
    """Sayfanın kendi :root değişkenlerinden canlı vurgu renkleri (mor, gül, turkuaz...).
    Bunlar zemin olarak kullanıldığında (düğmeler) özgün rengi korunur."""
    VURGU.clear(); KOYU.clear()
    for css in [c for a, c in STIL.findall(src)]:
        for m in re.finditer(r":root[^{]*\{([^}]*)\}", css):
            for k, v in re.findall(r"(--[A-Za-z0-9_-]+)\s*:\s*([^;}]+)", m.group(1)):
                if coz(v.strip()): KOYU.setdefault(k, v.strip())
    for css in [c for a, c in STIL.findall(src)]:
        for m in re.finditer(r"(--[A-Za-z0-9_-]+)\s*:\s*([^;}]+)", css):
            c = coz(m.group(2).strip())
            if not c: continue
            h, l, s_, a = hls(c)
            if s_ > 0.3 and l > 0.45 and a > 0.9 and not altin(h, s_, l):
                VURGU[m.group(1)] = m.group(2).strip()

def js_stilleri(js):
    """Betiklerin sayfaya eklediği stil metinlerinden (tırnak içindeki CSS) kuralları toplar."""
    js = re.sub(r"""(['"`])\s*\+\s*(?://[^\n]*\n\s*)?\1""", "", js)
    out = []
    for m in re.finditer(r"([^{}'\"`;]+)\{([^{}]*)\}", js):
        sec, ic = m.group(1).strip().lstrip(","), m.group(2).strip()
        if not re.match(r"^[.#@\w\s\-:,>()\[\]=*+~]+$", sec) or not re.search(r"[.#][A-Za-z]", sec) or re.search(r"(?<!:not)(?<!:is)(?<!:where)(?<!:nth-child)(?<!:nth-of-type)(?<!:has)\(", sec): continue
        bs = [b for b in ic.split(";") if b.strip()]
        if not bs or not all(re.match(r"^\s*-{0,2}[a-z][a-z0-9-]*\s*:\s*[^={}]+$", b) and (not re.search(r"['\"]", b) or re.match(r"^\s*(font|content|--)", b)) for b in bs): continue
        out.append(sec + "{" + ic + "}")
    return "".join(out)

def ekle(src, yol):
    """Sayfanın çağırdığı yerel stil dosyaları ve betiklerdeki stiller de sayfanın parçası sayılır."""
    css = ""
    for h in re.findall(r'<link[^>]*rel="stylesheet"[^>]*href="/?([\w./-]+\.css)', src):
        if h.startswith("tema"): continue
        for aday in (h, os.path.join(os.path.dirname(yol), h)):
            f = os.path.join(ROOT, aday)
            if os.path.isfile(f): css += open(f, encoding="utf-8").read() + "\n"; break
    ek = ""
    for h in dict.fromkeys(re.findall(r"/?((?:en/js/)?[\w-]+(?:\.browser\.min)?\.js)\b", src)):
        f = os.path.join(ROOT, h)
        if os.path.basename(h) in ATLA_JS or not os.path.isfile(f): continue
        js = open(f, encoding="utf-8").read(); css += js_stilleri(js) + "\n"; ek += js + "\n"
    # sayfa içi betiklerin eklediği stiller
    for js in re.findall(r"<script(?![^>]*(?:json|ay-tema-js))[^>]*>(.*?)</script>", src, flags=re.S): css += js_stilleri(js) + "\n"
    return "<style>" + css + "</style>" + src + "<!--" + ek + "-->"

# Ay'ın evresini çizen resimler olduğu gibi kalır (aydınlık yüz açık, gölge koyu)
AY_DISI = ':not(:is(.ay-svg,.moon-wrap,.dl-ay,#ayCiz,.at-ust-ay,.at-b-ay,[aria-label^="Ay evresi"],[aria-label^="Moon phase"]) *)'

def sayfa_css(src, yol=""):
    src = ekle(src, yol)
    vurgu_topla(src)
    parcalar = []
    for attr, css in STIL.findall(src):
        if re.search(r'id="(am-kritik|ay-cerez-kritik)"', attr): continue
        parcalar += kurallar(tinycss2.parse_stylesheet(css, skip_whitespace=True, skip_comments=True))
    # öğelerin kendi style="" yazımları (tam değerle eşleşir)
    for st in sorted(set(ICSTIL.findall(src))):
        satir = []
        for b in tinycss2.parse_blocks_contents(H.unescape(st), skip_whitespace=True, skip_comments=True):
            if b.type != "declaration": continue
            fn = ozellik_fn(b.lower_name)
            if not fn: continue
            v = donustur(tinycss2.serialize(b.value).strip(), fn)
            if v: satir.append("%s:%s !important" % (b.name, v))
        if satir:
            parcalar.append('%s [style="%s"]{%s}' % (PRE, st.replace('"', '\\"'), ";".join(satir)))
    # SVG öznitelikleri
    for ad, deger in sorted(set(SVGATTR.findall(src))):
        c = coz(deger)
        if not c: continue
        l = hls(c)[1]
        y = yazi(c) if l >= 0.55 else (zemin(c) if ad != "stroke" else cizgi(c))
        if y and ad != "stop-color":
            parcalar.append('%s [%s="%s" i]%s{%s:%s}' % (PRE, ad, deger, AY_DISI, ad, y))
        elif y:
            parcalar.append('%s [stop-color="%s" i]%s{stop-color:%s}' % (PRE, deger, AY_DISI, zemin(c) or y))
    return parcalar

def anahtar(yol):
    p = yol[:-5] if yol.endswith(".html") else yol
    s = p.split("/")
    q = ""
    if s[0] == "en": s = s[1:]; q = "en__"
    return q + (s[0] + "__x" if len(s) > 1 else s[0])

def main():
    os.makedirs(OUT, exist_ok=True)
    gruplar = {}
    for yol in sorted(glob.glob("**/*.html", root_dir=ROOT, recursive=True)):
        if yol.startswith("gomme/"): continue   # başka sitelere gömülen kutular kendi rengini taşır
        if yol.startswith((".github", "tema/")) or yol in ATLA_SAYFA or re.sub(r"^en/", "", yol) == "index.html": continue
        src = open(os.path.join(ROOT, yol), encoding="utf-8").read()
        if "ay-tema-js" not in src: continue
        gruplar.setdefault(anahtar(yol), []).extend(sayfa_css(src, yol))
    yazilan = 0
    for k, kural in gruplar.items():
        tekil = list(dict.fromkeys(kural))
        open(os.path.join(OUT, k + ".css"), "w", encoding="utf-8").write("/* otomatik: .github/araclar/tema-uret.py */\n" + "\n".join(tekil) + "\n")
        yazilan += 1
    print(yazilan, "dosya")

if __name__ == "__main__":
    main()
