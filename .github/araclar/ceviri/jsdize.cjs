// JS kaynağındaki dize sabitlerinin ve şablon dizelerinin konumları (acorn ile; düzenli ifadelerdeki tırnaklar karışmaz).
// Girdi: stdin'den JSON dizi [kod1, kod2, ...]  Çıktı: [[[bas,son],...], ...]  (ayrıştırılamazsa null)
const yol = process.env.ACORN || "acorn";
const acorn = require(yol);
let girdi = "";
process.stdin.on("data", d => girdi += d).on("end", () => {
  const kodlar = JSON.parse(girdi);
  const out = kodlar.map(kod => {
    for (const sourceType of ["script", "module"]) {
      try {
        const res = []; const yigin = [];
        for (const t of acorn.tokenizer(kod, { ecmaVersion: "latest", sourceType, allowHashBang: true, allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true })) {
          if (t.type.label === "string") { if (!yigin.length) res.push([t.start, t.end]); }
          else if (t.type.label === "`") {
            if (yigin.length && yigin[yigin.length - 1].ic === 0) { const b = yigin.pop().bas; if (!yigin.length) res.push([b, t.end]); }
            else yigin.push({ bas: t.start, ic: 0 });
          }
          else if (t.type.label === "${") { if (yigin.length) yigin[yigin.length - 1].ic++; }
          else if (t.type.label === "}" ) { if (yigin.length && yigin[yigin.length - 1].ic > 0) yigin[yigin.length - 1].ic--; }
          else if (t.type.label === "{" ) { if (yigin.length && yigin[yigin.length - 1].ic > 0) yigin[yigin.length - 1].ic++; }
        }
        // UTF-16 konumlarını kod noktası konumlarına çevir (Python dizinleri)
        const map = new Int32Array(kod.length + 1); let cp = 0;
        for (let i = 0; i < kod.length; i++) {
          map[i] = cp;
          const c = kod.charCodeAt(i);
          if (c >= 0xD800 && c <= 0xDBFF && i + 1 < kod.length) { map[i + 1] = cp; i++; }
          cp++;
        }
        map[kod.length] = cp;
        return res.map(([a, b]) => [map[a], map[b]]);
      } catch (e) {}
    }
    return null;
  });
  process.stdout.write(JSON.stringify(out));
});
