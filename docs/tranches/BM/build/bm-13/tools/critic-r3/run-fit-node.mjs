// Runs the critic fit bundle in node's main context; writes readings/critic-r3/fit-node.json.
import { readFileSync, writeFileSync } from "node:fs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
(0, eval)(readFileSync(`${L}/trees/k3fit/fit.iife.js`, "utf8"));
const out = { engine: `node ${process.version}`, ...globalThis.fit.run() };
writeFileSync(`${L}/readings/critic-r3/fit-node.json`, JSON.stringify(out, null, 2) + "\n");
console.log(out.engine);
