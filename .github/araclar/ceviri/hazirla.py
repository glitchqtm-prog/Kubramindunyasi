#!/usr/bin/env python3
"""Bir Türkçe sayfanın (ya da .js dosyasının) çevrilecek parçalarını iş dosyasına yazar.

    python3 .github/araclar/ceviri/hazirla.py koc-burcu.html [dil=en]

Çıktı: .github/araclar/ceviri/is/<dil>/<sayfa>.json
  {"kaynak": "koc-burcu.html", "parcalar": [{"id": 0, "tur": "html", "tr": "...", ...}, ...]}
Çeviri belleğinde (bellek-<dil>.json) birebir karşılığı olan parçalar "hazir" alanıyla gelir;
çevirmen onları değiştirmeden bırakabilir.
"""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(__file__))
import htmlparca as H

KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
CEV = os.path.dirname(os.path.abspath(__file__))

def bellek(dil):
    p = os.path.join(CEV, "bellek-%s.json" % dil)
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}

def anahtar(p):
    return p["tur"] + "\u241f" + (json.dumps(p["tr"], ensure_ascii=False) if not isinstance(p["tr"], str) else p["tr"])

def js_parcala(src):
    return [{"tur": "js", "a": a, "b": b, "tr": ham, "baglam": bag} for a, b, ham, bag in H.js_dizeleri(src, 0)]

def main(yol, dil="en"):
    src = open(os.path.join(KOK, yol), encoding="utf-8").read()
    if yol.endswith(".js"):
        seg, hata = js_parcala(src), []
    else:
        seg, hata = H.parcala(src)
    tm = bellek(dil)
    is_ = []
    for i, p in enumerate(seg):
        k = {"id": i, "tur": p["tur"], "tr": p["tr"]}
        if p.get("ad"): k["ad"] = p["ad"]
        if p.get("baglam") and p["baglam"].strip() != p["tr"].strip(): k["baglam"] = p["baglam"]
        h = tm.get(anahtar(p))
        if p["tur"] == "js" and p["tr"] in ("'id=\"ay-tema-css\" '",): h = "KEEP"
        if h is not None: k["hazir"] = h
        is_.append(k)
    cikis = os.path.join(CEV, "is", dil, yol.replace("/", "__") + ".json")
    os.makedirs(os.path.dirname(cikis), exist_ok=True)
    # Kaynak ya da parçalayıcı değiştiyse eski çevirileri yeni numaralara taşı
    cevdos = cikis[:-5] + ".%s.json" % dil
    if os.path.exists(cikis) and os.path.exists(cevdos):
        import difflib
        eski = json.load(open(cikis, encoding="utf-8"))["parcalar"]
        cev = json.load(open(cevdos, encoding="utf-8"))
        a = [anahtar(p) for p in eski]; b = [anahtar(p) for p in is_]
        if a != b:
            yeni_cev = {}
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
                if tag == "equal":
                    for k in range(i2 - i1):
                        v = cev.get(str(eski[i1 + k]["id"]))
                        if v is not None: yeni_cev[str(is_[j1 + k]["id"])] = v
            json.dump(yeni_cev, open(cevdos, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            print("  çeviriler yeni numaralara taşındı: %d / %d" % (len(yeni_cev), len(cev)))
    json.dump({"kaynak": yol, "parcalar": is_}, open(cikis, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    acik = [p for p in is_ if "hazir" not in p]
    print("%s: %d parça (%d bellekten), %d karakter çevrilecek; yapı uyarısı: %d" % (
        yol, len(is_), len(is_) - len(acik), sum(len(json.dumps(p["tr"], ensure_ascii=False)) for p in acik), len(hata)))
    return cikis

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "en")
