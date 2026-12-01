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

console.log(`ok: ${scripts.length} script, ${(html.length / 1024).toFixed(1)} KB`);
