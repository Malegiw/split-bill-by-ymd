// Cek cepat sebelum deploy: setiap script inline harus bisa di-parse,
// dan halaman harus tetap membawa judul serta catatan lisensi pihak ketiga.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);

if (!scripts.length) throw new Error("index.html tidak punya script inline");
scripts.forEach((code, i) => new vm.Script(code, { filename: `index.html#script${i + 1}` }));

for (const need of ["<!DOCTYPE html>", "<title>Split Bill by YMD</title>", "Copyright (c) 2026 Lorenzo Cabra"]) {
  if (!html.includes(need)) throw new Error(`index.html kehilangan: ${need}`);
}

// Parser struk: baris hasil baca dari struk buatan harus menghasilkan item dan total yang tepat.
const app = scripts.find((s) => s.includes("function parseRows("));
const cut = (a, b) => app.slice(app.indexOf(a), app.indexOf(b));
const parser = `const pad=n=>String(n).padStart(2,"0"),$t=s=>s;${cut("const med=", "/* direction of the text")}${cut("/* ══ Rows to bill ══", "/* On-device reading: once")};parseRows`;
const parseRows = new vm.Script(parser).runInThisContext();
const cases = JSON.parse(readFileSync(new URL("./scan-rows.json", import.meta.url), "utf8"));
cases.forEach((c, n) => {
  const r = parseRows({ W: c.W, H: c.H, rows: c.rows.map(([y, h, s, xs]) => ({ y, h, ch: [...s].map((ch, i) => ({ c: ch, p: 0.99, x: xs[i], a: [] })) })) });
  const got = JSON.stringify(r.items.map((i) => [i.qty, i.qty * i.price]));
  const sum = r.items.reduce((a, i) => a + i.qty * i.price, 0) - r.discount + r.service + r.tax + r.fees.reduce((a, f) => a + f.amount, 0);
  if (got !== JSON.stringify(c.want.items) || sum !== c.want.total || !r.ok) throw new Error(`parser struk contoh ${n + 1}: item ${got}, total ${sum}, seharusnya ${JSON.stringify(c.want)}`);
});

console.log(`ok: ${cases.length} struk contoh, ${scripts.length} script, ${(html.length / 1024).toFixed(1)} KB`);
