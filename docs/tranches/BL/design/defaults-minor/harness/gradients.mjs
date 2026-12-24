import { readFileSync, readdirSync, statSync } from "node:fs"; import { join } from "node:path"; import { createRequire } from "node:module";
const root = process.argv[2]; const require = createRequire(root + "/package.json"); const postcss = require("postcss");
const walk = (d) => readdirSync(d).flatMap((e) => { const p = join(d, e); return statSync(p).isDirectory() ? walk(p) : [p]; });
const hits = {};
for (const f of walk(join(root, "src"))) { if (!/\.(css|vue)$/.test(f)) continue; const t = readFileSync(f, "utf8"); const css = f.endsWith(".vue") ? [...t.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]) : [t];
  for (const c of css) postcss.parse(c).walkDecls((d) => { if (!/gradient\(/.test(d.value) || /mask/.test(d.prop)) return; const sel = d.parent.selector ?? d.parent.params; (hits[f.slice(root.length + 1)] ??= []).push(`${String(sel).replace(/\s+/g, " ").slice(0, 60)} | ${d.prop}: ${d.value.replace(/\s+/g, " ").slice(0, 110)}`); }); }
for (const [f, h] of Object.entries(hits)) { console.log(f, h.length); for (const x of h) console.log("    " + x); }
