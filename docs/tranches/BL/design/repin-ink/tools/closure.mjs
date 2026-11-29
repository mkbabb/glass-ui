// closure.mjs <dist-dir> <entry.js>...: the static import closure of glass entries in a built
// dist, with each module's raw and gzip -9 bytes. Prints one line per module and the totals.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
const [dist, ...entries] = process.argv.slice(2);
const seen = new Map();
const walk = (f) => {
    if (seen.has(f)) return;
    const src = readFileSync(join(dist, f), "utf8");
    seen.set(f, { raw: Buffer.byteLength(src), gz: gzipSync(src, { level: 9 }).length });
    for (const m of src.matchAll(/(?:^|[;\n}])\s*(?:import|export)\b[^"'`]*?from\s*["']\.\/([^"']+)["']|^import\s*["']\.\/([^"']+)["']/gm)) {
        const dep = m[1] ?? m[2];
        if (dep.endsWith(".js")) walk(dep);
    }
};
for (const e of entries) walk(e);
let raw = 0, gz = 0;
for (const [f, s] of [...seen].sort()) { raw += s.raw; gz += s.gz; console.log(`${f.replace(/-[A-Za-z0-9_-]{8}\.js$/, ".js")}\t${s.raw}\t${s.gz}`); }
console.log(`TOTAL\t${raw}\t${gz}\t(${seen.size} modules)`);
