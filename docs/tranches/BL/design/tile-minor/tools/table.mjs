// table.mjs <label>...: the lowest words and edge contrast of each state over a run's cells, and its pass count.
import { existsSync, readFileSync } from "node:fs"; import { dirname, resolve } from "node:path"; import { fileURLToPath } from "node:url";
const L = resolve(dirname(fileURLToPath(import.meta.url)), "..");
for (const label of process.argv.slice(2)) for (const e of ["chromium", "webkit"]) { const f = `${L}/readings/${label}-${e}.json`; if (!existsSync(f)) continue; const { at, out } = JSON.parse(readFileSync(f)); const m = {};
    for (const r of out) { const k = /^(words|edge) (.*)/.exec(r.name); if (!k) continue; const v = Math.min(...Object.values(r.got)); const c = (m[k[2]] ??= {}); if (!(c[k[1]]?.[0] <= v)) c[k[1]] = [v, r.cell]; }
    console.log(`\n${label} ${e} ${at.slice(4, 21)}: ${out.filter((r) => r.ok).length} of ${out.length}`); for (const [k, v] of Object.entries(m)) console.log(k.padEnd(42), v.words, v.edge); }
