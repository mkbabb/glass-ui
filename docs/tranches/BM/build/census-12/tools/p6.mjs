// The P-6 join: each published runtime name against its readers at the sites (named imports), in glass's demo, and in glass's src.
// node tools/p6.mjs   (writes readings/p6.tsv)
import fs from "node:fs";
import path from "node:path";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const TREE = process.env.TREE || path.join(D, "trees/r1-544f552aa");
const read = (f) => fs.readFileSync(path.join(D, "readings", f), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const BUILT = /(^|\/)www\/glass\/|^bench\/paired\/sheets\/|^bench\/corpus\//;
const surface = read("surface.tsv").filter((r) => r[2] === "value");
const imports = read("imports.tsv").filter((r) => !BUILT.test(r[2]));

// site readers by name
const siteBy = new Map();
for (const [site, sha, p, line, sub, name, kind] of imports) {
  if (!name || name === "*" || name === "default") continue;
  const k = name;
  if (!siteBy.has(k)) siteBy.set(k, new Map());
  const m = siteBy.get(k);
  if (!m.has(site)) m.set(site, new Set());
  m.get(site).add(`${p}:${line} (${sub}${kind === "type" ? ", type" : ""})`);
}
// word index over the tree's src and demo
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "node_modules") walk(p, out); }
    else if (/\.(ts|vue|js|mjs|css)$/.test(e.name)) out.push(p);
  }
  return out;
};
const index = (root) => {
  const m = new Map();
  for (const f of walk(path.join(TREE, root))) {
    const text = fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
    const words = new Set(text.match(/[A-Za-z_$][\w$]*/g) || []);
    for (const w of words) { if (!m.has(w)) m.set(w, []); m.get(w).push(path.relative(TREE, f)); }
  }
  return m;
};
const srcIdx = index("src");
const demoIdx = index("demo");
const rows = [];
for (const [entry, name, kind, decl] of surface) {
  const declFile = decl.split(":")[0];
  const sites = siteBy.get(name);
  const siteList = sites ? [...sites.keys()].sort() : [];
  const srcReaders = (srcIdx.get(name) || []).filter((f) => f !== declFile && !/(^|\/)index\.ts$/.test(f));
  const demoReaders = demoIdx.get(name) || [];
  rows.push([entry, name, decl, siteList.join(",") || "-", sites ? [...sites.values()].map((s) => [...s][0]).slice(0, 3).join(" | ") : "", demoReaders.length, demoReaders.slice(0, 2).join(" "), srcReaders.length, srcReaders.slice(0, 2).join(" ")]);
}
fs.writeFileSync(path.join(D, "readings/p6.tsv"), ["entry\tname\tdecl\tsites\tsiteLines\tdemoFiles\tdemoSample\tsrcFiles\tsrcSample", ...rows.map((r) => r.join("\t"))].join("\n") + "\n");
const none = rows.filter((r) => r[3] === "-" && r[5] === 0);
const demoOnly = rows.filter((r) => r[3] === "-" && r[5] > 0);
const distinct = (rs) => new Set(rs.map((r) => r[1])).size;
console.log(`runtime rows ${rows.length} (${distinct(rows)} names); read by a site ${distinct(rows.filter((r) => r[3] !== "-"))}; demo only ${distinct(demoOnly)}; read by nobody ${distinct(none)}`);
