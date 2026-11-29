// daraksha-bytes.mjs <dist> : exact bytes (gzip -9) per route eager set and the total, as
// daraksha's check-budget.mjs counts them, plus each chunk's bytes by its name without hash.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";
const DIST = process.argv[2];
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const sizes = new Map(walk(DIST).filter((f) => f.endsWith(".js")).map((f) => [relative(DIST, f), gzipSync(readFileSync(f), { level: 9 }).length]));
const manifest = JSON.parse(readFileSync(join(DIST, ".vite", "manifest.json"), "utf8"));
const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
const isSurah = (f) => /(^|\/)surah-\d+/.test(f);
const graph = (keys) => { const s = new Set(); const v = (k) => { const c = manifest[k]; if (!c || s.has(c.file)) return; s.add(c.file); (c.imports ?? []).forEach(v); }; keys.forEach(v); return s; };
const keyOf = (r) => manifest[r] ? r : Object.keys(manifest).find((k) => manifest[k].isDynamicEntry && manifest[k].name === r.split("/").pop().replace(/\.vue$/, ""));
const out = { routes: {}, total: 0, entry: manifest[entryKey].file, chunks: {} };
for (const r of ["NamePage", "PortraitsPage", "ColourPage", "MotionPage", "ScripturePage"])
    out.routes[r] = [...graph([entryKey, keyOf(`src/pages/${r}.vue`)])].reduce((a, f) => a + (sizes.get(f) ?? 0), 0);
for (const [f, b] of sizes) if (!isSurah(f)) {
    out.total += b;
    const name = f.replace(/^assets\//, "").replace(/-[A-Za-z0-9_-]{8}\.js$/, "");
    out.chunks[name] = (out.chunks[name] ?? 0) + b;
}
console.log(JSON.stringify(out, null, 1));
