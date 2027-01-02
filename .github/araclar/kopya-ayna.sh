openssl req -x509 -newkey rsa:2048 -nodes -keyout /tmp/a.key -out /tmp/a.crt -days 2 -subj "/CN=astroyuvam.com" -addext "subjectAltName=DNS:astroyuvam.com" 2>/dev/null
sudo apt-get install -y -qq libnss3-tools >/dev/null 2>&1; mkdir -p $HOME/.pki/nssdb; certutil -d sql:$HOME/.pki/nssdb -N --empty-password 2>/dev/null; certutil -d sql:$HOME/.pki/nssdb -A -t "C,," -n ayna -i /tmp/a.crt
nohup node .github/araclar/kopya-ayna.mjs >/tmp/ayna.log 2>&1 & sleep 2; cat /tmp/ayna.log
