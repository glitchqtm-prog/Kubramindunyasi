IP=$(dig +short deneme.astroyuvam.com | grep -E '^[0-9.]+$' | head -1); echo "ADRES $IP"
R="--resolve astroyuvam.com:443:$IP --resolve astroyuvam.com:80:$IP --resolve www.astroyuvam.com:443:$IP --resolve www.astroyuvam.com:80:$IP"
for u in https://astroyuvam.com/ https://astroyuvam.com/iletisim https://astroyuvam.com/iletisim.html https://astroyuvam.com/menu.js http://astroyuvam.com/iletisim https://www.astroyuvam.com/iletisim?a=1 http://www.astroyuvam.com/iletisim https://astroyuvam.com/en https://astroyuvam.com/olmayan https://astroyuvam.com/robots.txt https://astroyuvam.com/sw.js; do
  echo "YENI $u → $(curl -s -m 40 $R -o /tmp/y -D /tmp/h -w '%{http_code} %{ssl_verify_result} %{redirect_url}' $u) $(sha1sum </tmp/y | cut -c1-8) $(tr -d '\r' </tmp/h | grep -iE '^(server|x-robots-tag|x-github-request-id|content-type|cf-cache-status):' | tr '\n' ' ')"
  echo "ESKI $u → $(curl -s -m 40 -o /tmp/y -w '%{http_code} %{ssl_verify_result} %{redirect_url}' $u) $(sha1sum </tmp/y | cut -c1-8)"; done
echo | openssl s_client -connect $IP:443 -servername astroyuvam.com 2>/dev/null | openssl x509 -noout -subject -issuer -enddate -ext subjectAltName | tr '\n' ' '; echo
