# Türkiye'deki gerçek internet sağlayıcılarından açılış ölçümü (yalnız site adresi gönderilir).
import json,time,urllib.request as U,collections
def iste(u,d=None):
    r=U.Request(u,data=json.dumps(d).encode() if d else None,headers={"Content-Type":"application/json","User-Agent":"olcum"}); return json.load(U.urlopen(r,timeout=60))
for yer,sinir in (("TR",40),("DE",5),("AZ",3),("US",4)):
  for ad in ("astroyuvam.com","deneme.astroyuvam.com"):
    try:
        m=iste("https://api.globalping.io/v1/measurements",{"type":"http","target":ad,"limit":sinir,"locations":[{"country":yer}],"measurementOptions":{"protocol":"HTTPS","port":443,"request":{"path":"/iletisim","method":"GET"}}})
        for _ in range(40):
            time.sleep(2); r=iste("https://api.globalping.io/v1/measurements/"+m["id"])
            if r["status"]!="in-progress": break
        S=collections.Counter(); t=[]; kotu=[]
        for x in r["results"]:
            q=x["result"]; k=q.get("statusCode") or q.get("status"); S[k]+=1; a=x["probe"]["network"]+" / "+x["probe"]["city"]
            if k==200: t.append(((q.get("timings") or {}).get("total") or 0,a))
            else: kotu.append(a+" → "+str(k)+" "+str(q.get("rawOutput"))[:90].replace("\n"," "))
        t.sort(); print(yer,ad,dict(S),"ortanca",t[len(t)//2][0] if t else None,"ms, en yavaş",t[-1] if t else None)
        for k in kotu: print("    sorun:",k)
        if ad.startswith("deneme") and yer=="TR": print("    ağlar:",", ".join(sorted({a for _,a in t})))
    except Exception as e: print(yer,ad,"HATA",e, getattr(e,"read",lambda:b"")()[:200])
