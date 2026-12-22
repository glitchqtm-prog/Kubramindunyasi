#!/usr/bin/env python3
"""Çevrilmiş dosyayı denetler: satır içi betiklerin sözdizimi (node --check), JSON-LD, başlık/açıklama uzunluğu.
    python3 .github/araclar/ceviri/kontrol.py en/aries.html [en/js/menu.js ...]"""
import sys, re, json, subprocess, tempfile, os
for yol in sys.argv[1:]:
    src = open(yol, encoding="utf-8").read()
    sorun = []
    if yol.endswith(".js"):
        r = subprocess.run(["node", "--check", yol], capture_output=True, text=True)
        if r.returncode: sorun.append(r.stderr.strip().splitlines()[-1] if r.stderr.strip() else "node hata")
    else:
        for i, m in enumerate(re.finditer(r"<script([^>]*)>(.*?)</script>", src, re.S)):
            at, kod = m.group(1), m.group(2)
            if "src=" in at or not kod.strip(): continue
            if "ld+json" in at:
                try: json.loads(kod)
                except Exception as e: sorun.append("JSON-LD %d: %s" % (i, e))
                continue
            with tempfile.NamedTemporaryFile("w", suffix=".mjs" if "module" in at else ".js", delete=False) as f:
                f.write(kod); ad = f.name
            r = subprocess.run(["node", "--check", ad], capture_output=True, text=True); os.unlink(ad)
            if r.returncode:
                hata = [l for l in r.stderr.splitlines() if "Error" in l]
                sorun.append("betik %d: %s" % (i, hata[0] if hata else r.stderr[-200:]))
        t = re.search(r"<title>(.*?)</title>", src, re.S)
        d = re.search(r'<meta name="description" content="([^"]*)"', src)
        if t: print("  title (%d): %s" % (len(t.group(1)), t.group(1)))
        if d: print("  description (%d)" % len(d.group(1)))
    print("%s: %s" % (yol, "TAMAM" if not sorun else "SORUN " + " | ".join(sorun)))
