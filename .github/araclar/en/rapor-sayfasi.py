#!/usr/bin/env python3
"""İngilizce rapor sayfalarının ortak iskeleti: üst çubuk, çerez şeridi ve kritik stiller mevcut bir İngilizce sayfadan alınır.
Kullanım: python3 .github/araclar/en/rapor-sayfasi.py start-your-report   (gövde: .github/araclar/en/<ad>.html)"""
import re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
S = open(f"{ROOT}/en/where-is-my-future-spouse-from.html", encoding="utf8").read()
def al(d, bayrak=re.S): return re.search(d, S, bayrak).group(0)
for ad in sys.argv[1:]:
    g = open(f"{ROOT}/.github/araclar/en/{ad}.html", encoding="utf8").read()
    bas, govde = re.search(r"<!--HEAD-->(.*?)<!--BODY-->(.*)", g, re.S).groups()
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
{al(r'<script id="ay-tema-js">.*?</script>')}
<script>/\\.html$/.test(location.pathname)&&history.replaceState(null,"",location.pathname.replace(/(index)?\\.html$/,"")+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
{bas.strip()}
{al(r'<style id="am-kritik">.*?</style>')}
{al(r'<style id="ay-cerez-kritik">.*?</style>')}
{al(r'<link href="/en/manifest.json"[^\n]*')}
</head>
<body>
{al(r'<div id="astro-menu">.*?</nav></div>')}
{al(r'<script>/. Hız: ortak menü.*?</script>')}
{govde.strip()}
{al(r'<div aria-label="Cookie notice".*?(?=<script>try)')}{al(r'<script>try.if.localStorage.getItem."ay_cerez_bilgi.*?</script>')}
</body>
</html>
"""
    open(f"{ROOT}/en/{ad}.html", "w", encoding="utf8").write(html)
    print("yazıldı", ad, len(html))
