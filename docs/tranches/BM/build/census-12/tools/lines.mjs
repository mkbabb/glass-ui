// Prints the site reader lines for the keys named on the command line (or a group with g:<group>), merged across each site's refs.
// node tools/lines.mjs <key|g:group> ... [--glass] [--max N]
import fs from "node:fs";
import path from "node:path";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const args = process.argv.slice(2);
const withGlass = args.includes("--glass");
const maxI = args.indexOf("--max");
const MAX = maxI >= 0 ? Number(args[maxI + 1]) : 40;
const want = args.filter((a, i) => a !== "--glass" && a !== "--max" && !(maxI >= 0 && i === maxI + 1));
export const BUILT = /(^|\/)www\/glass\/|^bench\/paired\/sheets\/|^bench\/corpus\//;
const sites = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const refName = Object.fromEntries(sites.map((s) => [s[3], s[2]]));
const read = (f) => fs.readFileSync(path.join(D, "readings", f), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const hits = read("hits.tsv");
const props = read("props.tsv");
for (const w of want) {
  const isG = w.startsWith("g:");
  const keys = isG ? [...new Set([...hits, ...props].filter((r) => r[1] === w.slice(2)).map((r) => r[0]))] : [w];
  for (const k of keys) {
    const rows = hits.filter((r) => r[0] === k).map((r) => ({ site: r[2], sha: r[3], p: r[4], ln: r[5], text: r[6] }))
      .concat(props.filter((r) => r[0] === k).map((r) => ({ site: r[2], sha: r[3], p: r[4], ln: r[5], text: `<${r[6]} ${r[7]}${r[8] ? `="${r[8]}"` : ""}> [${r[9]}]` })));
    console.log(`\n### ${k}`);
    const bySite = {};
    for (const r of rows) {
      if (r.site === "glass" && !withGlass) continue;
      if (BUILT.test(r.p)) { (bySite[r.site + " (built copies)"] ??= new Map()).set(r.p, { ...r, refs: new Set([refName[r.sha] || r.sha]) }); continue; }
      const m = (bySite[r.site] ??= new Map());
      const id = `${r.p}:${r.ln}:${r.text}`;
      if (!m.has(id)) m.set(id, { ...r, refs: new Set() });
      m.get(id).refs.add(refName[r.sha] || "tree");
    }
    if (!Object.keys(bySite).length) console.log("(no site reader)");
    for (const [s, m] of Object.entries(bySite)) {
      const arr = [...m.values()];
      if (s.endsWith("(built copies)")) { console.log(`- ${s}: ${arr.length} files`); continue; }
      console.log(`- ${s}: ${arr.length} lines`);
      for (const r of arr.slice(0, MAX)) console.log(`    ${r.p}:${r.ln}  ${r.text.slice(0, 150)}  {${[...r.refs].join(",")}}`);
      if (arr.length > MAX) console.log(`    … ${arr.length - MAX} more`);
    }
  }
}
