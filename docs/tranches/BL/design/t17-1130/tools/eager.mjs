// eager.mjs <dist-demo dir> [<other dir>]: the demo's eager graph as boot-graph reads it
// (the entry script and every modulepreload in index.html), hash-stripped; with a second
// dir, the per-file difference.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const read = (dir) => {
    const html = readFileSync(join(dir, "index.html"), "utf8");
    const pre = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
    const ent = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map((m) => m[1]);
    const files = [...new Set([...ent, ...pre])];
    const map = new Map();
    for (const f of files) {
        const rel = f.replace(/^\.?\//, "");
        const name = rel.replace(/-[A-Za-z0-9_-]{8}\.js$/, ".js");
        map.set(name, (map.get(name) ?? 0) + statSync(join(dir, rel)).size); // chunks that share a name add up
    }
    const total = [...map.values()].reduce((a, b) => a + b, 0);
    return { pre: pre.length, ent: ent.length, map, total };
};

const a = read(process.argv[2]);
console.log(`${process.argv[2]}: ${a.pre} modulepreloads + ${a.ent} entry, ${a.total} B`);
if (process.argv[3]) {
    const b = read(process.argv[3]);
    console.log(`${process.argv[3]}: ${b.pre} modulepreloads + ${b.ent} entry, ${b.total} B; delta ${b.total - a.total}`);
    const names = new Set([...a.map.keys(), ...b.map.keys()]);
    for (const n of [...names].sort()) {
        const d = (b.map.get(n) ?? 0) - (a.map.get(n) ?? 0);
        if (d) console.log(`  ${d > 0 ? "+" : ""}${d}\t${n}\t${a.map.get(n) ?? "-"} -> ${b.map.get(n) ?? "-"}`);
    }
}
