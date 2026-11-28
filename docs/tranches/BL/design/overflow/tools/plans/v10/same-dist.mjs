// same-dist.mjs <distA> <distB>: compares two demo builds file by file with the content
// hashes taken out of names and references, and prints each file whose text differs, with
// the first differing stretch of each. Prints "same" when every file matches.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const [A, B] = process.argv.slice(2);
const HASH = /-[A-Za-z0-9_-]{8}(\.(?:js|css|woff2?|svg|png|wasm))/g;
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
// Two files can share a name once the hash is out (a lucide icon and a story both named
// settings): such a name keeps its texts sorted, joined, so the pair compares as a set.
const load = (root) => {
    const m = new Map();
    for (const p of walk(root)) { const k = relative(root, p).replace(HASH, "-H$1"); m.set(k, [...(m.get(k) ?? []), readFileSync(p, "latin1").replace(HASH, "-H$1")]); }
    return new Map([...m].map(([k, v]) => [k, v.sort().join("\n----\n")]));
};
const a = load(A), b = load(B);
let n = 0;
for (const k of new Set([...a.keys(), ...b.keys()])) {
    const x = a.get(k), y = b.get(k);
    if (x === y) continue;
    n++;
    if (x === undefined || y === undefined) { console.log(`${k}: only in ${x === undefined ? B : A}`); continue; }
    let i = 0; while (i < x.length && x[i] === y[i]) i++;
    let j = 0; while (j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
    console.log(`${k}: ${x.length} → ${y.length} bytes\n  - ${JSON.stringify(x.slice(Math.max(0, i - 60), x.length - j + 20))}\n  + ${JSON.stringify(y.slice(Math.max(0, i - 60), y.length - j + 20))}`);
}
console.log(n ? `${n} files differ` : "same");
