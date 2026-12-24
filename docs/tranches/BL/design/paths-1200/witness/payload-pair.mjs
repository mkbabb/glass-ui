// What a site loads by entry, base package against cure. node payload-pair.mjs <base pkg> <cure pkg>
import { readPayload } from "../trees/t/scripts/payload.mjs"; import { save } from "./lib.mjs";
const [a, b] = process.argv.slice(2).map((r) => readPayload(r)); const rows = [];
for (const n of [...new Set([...Object.keys(a.entries), ...Object.keys(b.entries)])]) { const x = a.entries[n], y = b.entries[n]; rows.push({ entry: n.replace("@mkbabb/glass-ui", "."), base: x?.gzip ?? null, cure: y?.gzip ?? null, script: [x?.script ?? null, y?.script ?? null], sheet: [x?.sheet ?? null, y?.sheet ?? null] }); }
save("payload-pair", { problems: b.problems, rows }); for (const r of rows) if (r.base === null || r.cure === null || Math.abs(r.cure - r.base) > 300) console.log(r.entry.padEnd(28), r.base, r.cure, "sheet", r.sheet.join(" > ")); console.log(b.problems);
