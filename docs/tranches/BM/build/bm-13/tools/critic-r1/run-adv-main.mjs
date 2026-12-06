// Re-times the adversarial rows in node's main context (a vm context slows global lookups).
import { readFileSync, writeFileSync } from "node:fs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const adv = new Function(readFileSync(`${L}/tools/critic-r1/out/adv.iife.js`, "utf8") + "\n;return adv;")();
adv.run(); // warm
const out = adv.run();
writeFileSync(`${L}/readings/critic-r1/adv-node-main.json`, JSON.stringify({ engine: `node ${process.version} main context, second run`, adversarial: out.adversarial }, null, 2) + "\n");
for (const r of out.adversarial) console.log(r.name, "terms", r.terms.join("/"), "relScalar", r.maxRelScalarDiff.toExponential(2), "ms 11.x / cure", r.ms.join(" / "));
