// Test bilgisayarında "astroyuvam.com" adını üstlenip her isteği deneme.astroyuvam.com'a iletir. Dışarıda hiçbir şeyi değiştirmez.
import https from "node:https"; import { readFileSync } from "node:fs";
const H = "deneme.astroyuvam.com", ajan = new https.Agent({ keepAlive: true, maxSockets: 40 });
https.createServer({ key: readFileSync("/tmp/a.key"), cert: readFileSync("/tmp/a.crt") }, (q, y) => {
  const r = https.request({ host: H, servername: H, path: q.url, method: q.method, agent: ajan, headers: { ...q.headers, host: H } }, z => { const h = { ...z.headers }; if (h.location) h.location = h.location.replace(H, "astroyuvam.com"); delete h["x-robots-tag"]; y.writeHead(z.statusCode, h); z.pipe(y); });
  r.on("error", () => { y.writeHead(502); y.end(); }); q.pipe(r);
}).listen(8443, () => console.log("ayna hazır"));
