"""zamanli-yayin.py: hazır bekleyen sayfaları günü gelince yayına alır.

Sayfalar 'zamanli' dalında, zamanli/<gün>-<sayfa>/ klasöründe bekler (canlı sitede görünmezler).
Her klasörde paket.json ve sayfanın dosyaları bulunur. Yayın saati geçen ve sitede henüz olmayan her paket için:
sayfa dosyaları kopyalanır; Yıldız Günlüğü listesine, ana sayfaya, site haritasına ve llms.txt'ye eklenir;
paketteki iç bağlantılar yazılır. Aynı paket ikinci kez çalışırsa hiçbir şey yapmaz.

Kullanım: python3 zamanli-yayin.py <paketlerin olduğu klasör> [--simdi 2026-12-24T10:15:00+03:00]
"""
import datetime, html, json, os, re, shutil, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uzantisiz import cevir, sayfa as uzantisiz_sayfa

SITE = "https://astroyuvam.com/"
TR = datetime.timezone(datetime.timedelta(hours=3))
oku = lambda p: open(p, encoding="utf-8").read()


def yaz(p, t):
    with open(p, "w", encoding="utf-8") as f:
        f.write(t)


def gunluk_ve_anasayfa(P, sure):
    d, kat = P["sayfa"].removesuffix(".html"), P.get("kat", "burclar")   # adresler uzantısız
    y = oku("yildiz-gunlugu.html")
    if f'href="/{d}"' in y:
        return
    kart = (f'    <a class="post" href="/{d}">\n      <div class="pm">{P["tarihyazi"]} · {sure} dk okuma · {P["etiket"]}</div>\n'
            f'      <h3>{P["h1"]}</h3>\n      <p>{P["ozet"]}</p>\n    </a>\n')
    i = y.index(f'<section class="kat" id="{kat}">')
    j = y.index('<div class="liste">\n', i) + len('<div class="liste">\n')
    y = y[:j] + kart + y[j:]
    y = re.sub(r'(<a href="#' + kat + r'">[^<]*<span>)(\d+)(</span>)', lambda m: m[1] + str(int(m[2]) + 1) + m[3], y)
    m = re.search(r'<script type="application/ld\+json">(\[\{"@context".*?"CollectionPage".*?)</script>', y, flags=re.S)
    ld = json.loads(m[1])
    L = ld[0]["mainEntity"]
    L["itemListElement"].insert(0, {"@type": "ListItem", "position": 1, "url": SITE + d, "name": html.unescape(P["h1"])})
    for k, e in enumerate(L["itemListElement"], 1):
        e["position"] = k
    L["numberOfItems"] = len(L["itemListElement"])
    y = y[:m.start(1)] + json.dumps(ld, ensure_ascii=False) + y[m.end(1):]
    yaz("yildiz-gunlugu.html", y)
    ix = oku("index.html")
    ix = re.sub(r'(<p class="lead rv">)\d+( yazı:)', lambda q: q[1] + str(L["numberOfItems"]) + q[2], ix)
    q = re.search(r'(<div class="yg rv">)(.*?)(</div>)', ix, flags=re.S)
    if q:
        a = [f'<a href="{d}"><small>{P["tarihyazi"]} · {sure} dk okuma</small><b>{P["h1"]}</b></a>'] + re.findall(r"<a href=.*?</a>", q[2], flags=re.S)
        ix = ix[: q.start(2)] + "".join(a[:3]) + ix[q.end(2):]
    yaz("index.html", ix)


def harita_ve_llms(P, bugun):
    d = P["sayfa"].removesuffix(".html")
    m = oku("sitemap.xml")
    if SITE + d + "<" not in m:
        m = m.replace("</urlset>", f'  <url>\n    <loc>{SITE}{d}</loc>\n    <lastmod>{bugun}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>{P.get("oncelik", "0.9")}</priority>\n  </url>\n</urlset>')
        yaz("sitemap.xml", m)
    l = oku("llms.txt")
    if SITE + d + ")" not in l:
        l = l.replace("## Rehber yazılar\n\n", f'## Rehber yazılar\n\n- [{P["h1"]}]({SITE}{d}): {P["llms"]}\n', 1)
        yaz("llms.txt", l)


def baglantilar(P):
    """İç bağlantılar yardımcıdır: aranan metin değişmişse o bağlantı atlanır, sayfa yine yayınlanır."""
    n = atlanan = 0
    for b in P.get("baglanti", []):
        if not os.path.exists(b["dosya"]):
            atlanan += 1
            continue
        t = oku(b["dosya"])
        if b["yerine"] in t:
            continue
        if t.count(b["ara"]) != 1:
            atlanan += 1
            print(f'   atlandı: {b["dosya"]}: {b["ara"][:60]!r}')
            continue
        yaz(b["dosya"], t.replace(b["ara"], b["yerine"]))
        n += 1
    return n, atlanan


def main():
    kok = sys.argv[1]
    simdi = datetime.datetime.now(TR)
    if "--simdi" in sys.argv:
        simdi = datetime.datetime.fromisoformat(sys.argv[sys.argv.index("--simdi") + 1])
    cikan = []
    for ad in sorted(os.listdir(kok)) if os.path.isdir(kok) else []:
        pk = os.path.join(kok, ad, "paket.json")
        if not os.path.exists(pk):
            continue
        P = json.loads(oku(pk))
        P["llms"] = cevir(P["llms"])
        for b in P.get("baglanti", []):
            b["ara"], b["yerine"] = cevir(b["ara"]), cevir(b["yerine"])
        an = datetime.datetime.fromisoformat(P["yayin"])
        if P.get("durum") == "iptal" or os.path.exists(P["sayfa"]):
            continue
        if an > simdi:
            print(f'bekliyor: {P["sayfa"]} ({P["yayin"]})')
            continue
        for f in P["dosyalar"]:
            shutil.copy(os.path.join(kok, ad, f), f)
            if f.endswith((".html", ".js", ".json")):
                yaz(f, uzantisiz_sayfa(oku(f), f) if f.endswith(".html") else cevir(oku(f), f))
        s = oku(P["sayfa"])
        sure = re.search(r"· (\d+) dk okuma", s)[1]
        gunluk_ve_anasayfa(P, sure)
        harita_ve_llms(P, simdi.date().isoformat())
        n, a = baglantilar(P)
        print(f'YAYINDA: {P["sayfa"]} · iç bağlantı {n}, atlanan {a}')
        cikan.append(P)
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a", encoding="utf-8") as f:
            f.write("sayfalar=" + " ".join(P["sayfa"] for P in cikan) + "\n")
            f.write("mesaj=Zamanlı yayın: " + ", ".join(html.unescape(P["h1"]) for P in cikan) + "\n")


if __name__ == "__main__":
    main()
