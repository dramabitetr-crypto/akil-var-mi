/* Bölümlerin İngilizcesini üretir: bolumler1.js + bolumler2.js içindeki her metni
   ceviri/en.json'daki karşılığıyla değiştirip www/bolumler.en.js dosyasını yazar.
   Oyun mantığı tek yerde (Türkçe dosyalarda) durur, çeviri dosyası elle düzenlenmez.

   Kullanım:  npm install --no-save acorn acorn-walk   (bir kez)
              node araclar/cevir.js
   Çevirisi olmayan metin varsa listeler ve hata verir: karşılığını ceviri/en.json'a ekle. */
const fs = require("fs"), path = require("path"), kok = path.join(__dirname, "..");
const bul = (ad) => { for (const y of [ad, "/tmp/acorn/node_modules/" + ad]) { try { return require(y); } catch (e) {} } throw new Error(ad + " yok: npm install --no-save acorn acorn-walk"); };
const acorn = bul("acorn"), walk = bul("acorn-walk");
const S = JSON.parse(fs.readFileSync(path.join(kok, "ceviri/en.json"), "utf8"));
const renk = /^(linear-gradient|#|rgba|radial)/, kimlik = /^[A-Za-z0-9_>\-]+$/, eksik = [];
const KIMLIK_ALANI = new Set(["id", "bg", "em", "type", "flash", "kind"]);
let cikti = "/* Akıl Var Mı? – İngilizce bölümler. ELLE DÜZENLEME: araclar/cevir.js üretir. */\n";
for (const d of ["bolumler1.js", "bolumler2.js"]) {
  const src = fs.readFileSync(path.join(kok, "www", d), "utf8"), degis = [];
  walk.ancestor(acorn.parse(src, { ecmaVersion: 2022 }), {
    Literal(n, anc) {
      if (typeof n.value !== "string") return;
      const v = n.value, p = anc[anc.length - 2];
      if (p.type === "Property" && p.key === n) return;
      if (Object.prototype.hasOwnProperty.call(S, v) && !(p.type === "BinaryExpression" && /^[!=]==?$/.test(p.operator))) { degis.push([n.start, n.end, JSON.stringify(S[v])]); return; }
      if (renk.test(v) || !/[A-Za-zÇĞİÖŞÜçğıöşü]{2}/.test(v)) return;
      if (p.type === "Property" && KIMLIK_ALANI.has(p.key.name)) return;
      if (kimlik.test(v)) return; // eşya kimliği ("ocak", "kettle>priz")
      eksik.push(d + ":" + src.slice(0, n.start).split("\n").length + "  " + v);
    },
    TemplateLiteral(n) { if (n.quasis.some((q) => /[A-Za-zÇĞİÖŞÜçğıöşü]{2}/.test(q.value.raw))) eksik.push(d + " şablon metin: " + src.slice(n.start, n.end)); }
  });
  let s = "", son = 0; degis.sort((a, b) => a[0] - b[0]);
  for (const [a, b, m] of degis) { s += src.slice(son, a) + m; son = b; }
  s += src.slice(son);
  cikti += s.replace(/^\/\*[\s\S]*?\*\/\n/, "").replace(/^[ \t]*\/\/.*$/gm, "").replace(/\n{2,}/g, "\n") + "\n";
}
if (eksik.length) { console.error("Çevirisi olmayan " + eksik.length + " metin:\n" + eksik.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(kok, "www/bolumler.en.js"), cikti);
console.log("www/bolumler.en.js yazıldı,", Math.round(cikti.length / 1024), "KB");
