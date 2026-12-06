// Runs the critic's fit bundle in node and writes readings/critic-r2/fit-node.json.
import { readFileSync, writeFileSync } from "node:fs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
(0, eval)(readFileSync(`${L}/trees/fit-out/fit.iife.js`, "utf8"));
const out = { engine: `node ${process.version}`, ...globalThis.fit.run() };
out.high = [];
for (const k of [32768, 1 << 18, 1 << 20, 1 << 22]) {
  const r0 = process.memoryUsage().rss;
  const r = globalThis.fit.timeHigh(k);
  r.rssGrowMB = Math.round((process.memoryUsage().rss - r0) / 1e6);
  out.high.push(r);
}
writeFileSync(`${L}/readings/critic-r2/fit-node.json`, JSON.stringify(out, null, 2) + "\n");
const rec = out.record;
console.log(out.engine, "record rows pass", rec.pass, `${rec.rows.filter((r) => r.pass).length}/${rec.rows.length}`, "sharedIndexPass", rec.sharedIndexPass, "round1==round2 on glass inputs", rec.round1.every((r) => r.identicalBits));
for (const r of rec.rows) if (!r.pass || !r.identicalBits) console.log(" row", r.pass ? "PASS" : "FAIL", r.identicalBits ? "bits" : "near", r.name, r.maxScalarDiff, r.sameIndices ? "" : `${r.indices} -> ${r.indicesCure}`);
for (const r of rec.sharedIndex) console.log(" shared", r.name, "r2", r.round2Pass, r.round2MaxScalarDiff, "r1", r.round1Pass, r.round1MaxRelScalarDiff);
for (const a of out.adv) console.log(" adv", a.name, "| cure", JSON.stringify(a.cureVs11x), "| r1", JSON.stringify(a.round1Vs11x), a.note);
console.log(" sweep", JSON.stringify(out.sweep));
console.log(" story", JSON.stringify(out.story));
for (const h of out.high) console.log(" high", JSON.stringify(h));
