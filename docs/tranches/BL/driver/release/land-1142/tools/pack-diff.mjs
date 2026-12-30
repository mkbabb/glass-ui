// pack-diff.mjs <before.json> <after.json>: two `npm pack --dry-run --json` listings, the
// unpacked total and every file whose size moved, hashed chunk names folded to their stem.
import { readFileSync } from "node:fs";
const load = (f) => { const p = JSON.parse(readFileSync(f, "utf8")); return Array.isArray(p) ? p[0] : Object.values(p)[0]; };
const [a, b] = process.argv.slice(2, 4).map(load);
const fold = (p) => { const m = {}; for (const f of p.files) { const k = f.path.replace(/-[A-Za-z0-9_-]{8}(\.(?:js|css|woff2))$/, "$1"); m[k] = (m[k] ?? 0) + f.size; } return m; };
const [x, y] = [fold(a), fold(b)];
const rows = [...new Set([...Object.keys(x), ...Object.keys(y)])].map((k) => [k, x[k] ?? 0, y[k] ?? 0, (y[k] ?? 0) - (x[k] ?? 0)]).filter((r) => r[3]).sort((p, q) => Math.abs(q[3]) - Math.abs(p[3]));
console.log(`${a.unpackedSize} -> ${b.unpackedSize} (${b.unpackedSize - a.unpackedSize}), files ${a.files.length} -> ${b.files.length}`);
for (const [k, p, q, d] of rows) console.log(`${d > 0 ? "+" : ""}${d}\t${p}\t${q}\t${k}`);
