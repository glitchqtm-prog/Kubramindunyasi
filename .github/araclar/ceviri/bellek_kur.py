#!/usr/bin/env python3
"""Çeviri belleğini (bellek-<dil>.json) bitmiş iş dosyalarından yeniden kurar.
    python3 .github/araclar/ceviri/bellek_kur.py [dil=en]"""
import sys, os, json, glob
sys.path.insert(0, os.path.dirname(__file__))
from hazirla import anahtar, CEV
dil = sys.argv[1] if len(sys.argv) > 1 else "en"
tm = {}
for cevdos in sorted(glob.glob(os.path.join(CEV, "is", dil, "*.%s.json" % dil))):
    isdos = cevdos[: -len(".%s.json" % dil)] + ".json"
    if not os.path.exists(isdos): continue
    cev = json.load(open(cevdos, encoding="utf-8"))
    for p in json.load(open(isdos, encoding="utf-8"))["parcalar"]:
        v = cev.get(str(p["id"]), p.get("hazir"))
        if v is not None and v != "KEEP" and p["tur"] != "js":
            tm[anahtar(p)] = v
json.dump(tm, open(os.path.join(CEV, "bellek-%s.json" % dil), "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
print(len(tm), "kayıt")
