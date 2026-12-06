// Runs the critic's fit bundle in node and writes readings/critic-r1/adv-node.json.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const ctx = { Float64Array, Uint32Array, Math, Map, WeakMap, Array, Object, JSON, Number, String, RangeError, Error, performance };
vm.createContext(ctx);
vm.runInContext(readFileSync(`${L}/tools/critic-r1/out/adv.iife.js`, "utf8") + "\n;globalThis.__out = adv.run();", ctx);
const out = { engine: `node ${process.version}`, ...ctx.__out };
writeFileSync(`${L}/readings/critic-r1/adv-node.json`, JSON.stringify(out, null, 2) + "\n");
for (const r of out.adversarial) console.log(r.sameOrder ? "same-order" : "ORDER", r.name, "terms", r.terms.join("/"), "relScalar", r.maxRelScalarDiff.toExponential(2), "ms", r.ms.join(" / "), r.sameOrder ? "" : r.order.join("  ->  "));
console.log("build rows pass:", out.build.pass);
for (const r of out.build.rows) if (!r.pass || !r.identicalBits) console.log(" ", r.pass ? "PASS" : "FAIL", r.name, r.identicalBits ? "" : `term ${r.maxTermDiff} scalar ${r.maxScalarDiff}`, r.sameIndices ? "" : `${r.indices} -> ${r.indicesCure}`);
