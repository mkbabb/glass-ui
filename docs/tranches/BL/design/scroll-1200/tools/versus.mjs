// versus.mjs <engine> <label> [<base label>]: the strip on <label> held to the base's, from readings/strip/ and the two
// witness files: every tab's offset, the strip's scrollWidth, its flag and its mark at every width, and the solid strip's
// pixels at its start, middle and end. Writes readings/versus-<label>-<engine>.json.
import { createRequire } from "node:module";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const { PNG } = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("pngjs");
const [engine, label, base = "base"] = process.argv.slice(2);
const R = resolve(dirname(fileURLToPath(import.meta.url)), "../readings");
const load = (l) => JSON.parse(readFileSync(join(R, `${l}-${engine}.json`), "utf8")).cells;
const a = load(base), b = load(label), out = {};
let red = 0;
for (const k of Object.keys(b).filter((k) => k.startsWith("strip offsets"))) {
    const same = JSON.stringify(a[k].reading.offsets) === JSON.stringify(b[k].reading.offsets);
    out[k] = same; if (!same) red++;
}
for (const f of readdirSync(join(R, "strip", `${label}-${engine}`)).filter((f) => f.endsWith(".png"))) {
    const [p, q] = [base, label].map((l) => PNG.sync.read(readFileSync(join(R, "strip", `${l}-${engine}`, f))));
    let worst = p.width === q.width && p.height === q.height ? 0 : 999, n = 0;
    for (let i = 0; worst < 999 && i < p.data.length; i++) { const d = Math.abs(p.data[i] - q.data[i]); if (d) n++; worst = Math.max(worst, d); }
    out[f] = { worst, differing: n }; if (worst > 1) red++;
}
writeFileSync(join(R, `versus-${label}-${engine}.json`), JSON.stringify(out, null, 1));
console.log(`versus ${label} against ${base}, ${engine}: ${Object.keys(out).length - red} the same, ${red} not`);
process.exitCode = red ? 1 : 0;
