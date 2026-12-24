// Which source modules name a class that only another part's stylesheet defines. node cross.mjs <tree>
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const T = path.resolve(process.argv[2]); const req = createRequire(T + "/package.json"); const postcss = req("postcss");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]);
const files = walk(T + "/src"); const own = (f) => { const r = path.relative(T + "/src", f).split("/"); return r[0] !== "components" ? "foundation" : r[1] === "_shared" ? "_shared/" + (r.length > 3 ? r[2] : r[2]) : r[1]; };
const def = new Map(); const add = (c, o) => (def.get(c) ?? def.set(c, new Set()).get(c)).add(o);
const classes = (css, o) => { postcss.parse(css).walkRules((r) => { for (const m of r.selector.matchAll(/\.((?:\\.|[A-Za-z_-])(?:\\.|[\w-])*)/g)) add(m[1].replace(/\\/g, ""), o); }); postcss.parse(css).walkAtRules("utility", (r) => add(r.params, o)); };
for (const f of files.filter((f) => f.endsWith(".css"))) { const b = path.basename(f); classes(fs.readFileSync(f, "utf8"), own(f) === "_shared/feedback" ? "_shared/" + b : own(f)); }
const out = new Map();
for (const f of files.filter((f) => /\.(vue|ts)$/.test(f))) { let s = fs.readFileSync(f, "utf8"); s = s.replace(/<style[\s\S]*?<\/style>/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*\/\/.*$/gm, "");
  const t = new Set(); for (const m of s.matchAll(/["'`]([^"'`]*?)["'`]/g)) for (const c of m[1].split(/\s+/)) t.add(c);
  for (const c of t) { const d = def.get(c); if (!d || d.has("foundation") || d.has(own(f))) continue; for (const x of d) { const k = own(f) + " -> " + x; (out.get(k) ?? out.set(k, new Set()).get(k)).add(path.basename(f) + ":" + c); } } }
for (const [k, v] of [...out].sort()) console.log(k, "\t", [...v].join(" "));
console.log("--- foundation sheets naming a part's class");
for (const f of files.filter((f) => f.endsWith(".css") && own(f) === "foundation")) { const hits = new Map(); postcss.parse(fs.readFileSync(f, "utf8")).walkRules((r) => { for (const m of r.selector.matchAll(/\.((?:\\.|[A-Za-z_-])(?:\\.|[\w-])*)/g)) { const d = def.get(m[1]); const parts = [...(d ?? [])].filter((x) => x !== "foundation"); if (parts.length) hits.set(m[1], parts); } }); if (hits.size) console.log(path.relative(T, f), [...hits].map(([c, p]) => c + "(" + p + ")").join(" ")); }
