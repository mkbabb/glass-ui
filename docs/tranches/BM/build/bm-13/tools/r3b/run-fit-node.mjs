// Runs the fit bundle in node's main context (so the sparse rows can time each mint) and
// writes readings/r3b/fit-node.json.
import { readFileSync, writeFileSync } from "node:fs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
(0, eval)(readFileSync(`${L}/trees/fit-r3b/fit.iife.js`, "utf8"));
const out = { engine: `node ${process.version}`, ...globalThis.fit.run() };
writeFileSync(`${L}/readings/r3b/fit-node.json`, JSON.stringify(out, null, 2) + "\n");
console.log(out.engine, "rows pass", out.pass, "shared-index RED on round 1 and GREEN on round 2", out.sharedIndexPass);
for (const r of out.rows) console.log(r.pass ? "PASS" : "FAIL", r.name, r.terms.join("/"), "term", r.maxTermDiff, "phase", r.maxPhaseDiff, "scalar", r.maxScalarDiff, r.identicalBits ? "bit-identical" : "", r.sameIndices ? "" : `set-equal=${r.setEqual} by-index=${r.maxValueDiffByIndex} order ${r.indices} -> ${r.indicesCure}`);
for (const r of out.round1) console.log("round1 vs round2", r.identicalBits ? "bit-identical" : "DIFFERS", r.name, r.terms.join("/"));
for (const r of out.sharedIndex) console.log("shared", r.name, "round2", r.round2Pass ? "PASS" : "FAIL", r.round2MaxScalarDiff, "round1", r.round1Pass ? "PASS" : "FAIL", r.round1MaxRelScalarDiff);
console.log("fractional", JSON.stringify(out.fractional));
for (const r of out.sparse) console.log("sparse", JSON.stringify(r));
const o = out.order;
console.log("order: truncation", JSON.stringify(o.truncation));
console.log("order: frequency chain against glass's array sum, every k:", o.frequencyChainVsGlassEveryK, "| amplitude evaluator against it, by k:", o.amplitudeVsGlassByK.join(" "));
console.log("order: the mint's walk is the full sum on every input:", o.untruncatedPass);
for (const r of o.untruncated) console.log("  walk", r.name, "terms", r.terms, "walk", r.walk, "nonzero", r.nonzeroSlots, "vs every slot", r.walkVsEverySlot, "vs glass", r.walkVsGlassFullSum);
for (const r of o.harmonics) console.log("harmonics", JSON.stringify(r));
for (const r of out.rows) console.log("drawn", r.name, r.maxDrawnDiff);
