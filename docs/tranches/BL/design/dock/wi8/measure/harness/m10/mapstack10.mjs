// mapstack10.mjs <dist-dir> <stack...>: MEASURE-10 part H. Each `fn@Chunk.js:line:col` frame of a trace stack mapped
// through the build's source maps to `src/...:line (name)`; a frame with no map is kept as it is. Also importable:
// mapStack(dist, "a < b < c") returns the mapped string.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { SourceMapConsumer } = req("source-map-js");
const maps = new Map();
function consumer(dist, file) {
    const k = dist + "|" + file;
    if (!maps.has(k)) { const p = join(dist, "assets", file + ".map"); maps.set(k, existsSync(p) ? new SourceMapConsumer(JSON.parse(readFileSync(p, "utf8"))) : null); }
    return maps.get(k);
}
export function mapFrame(dist, f) {
    const m = /^(.*)@([^@:]+\.js):(\d+):(\d+)$/.exec(f.trim());
    if (!m) return f.trim();
    const c = consumer(dist, m[2]);
    if (!c) return f.trim();
    const o = c.originalPositionFor({ line: +m[3], column: +m[4] });
    return o.source ? `${o.source.replace(/^.*?\/(src|demo|node_modules)\//, "$1/").replace(/^node_modules\/(@vue\/[^/]+|[^/]+)\/.*$/, "$1")}:${o.line}${o.name ? ` (${o.name})` : ""}` : f.trim();
}
export const mapStack = (dist, s) => s.split(" < ").map((f) => mapFrame(dist, f)).join(" < ");
if (import.meta.url === `file://${process.argv[1]}`) {
    const [dist, ...st] = process.argv.slice(2);
    for (const s of st) console.log(mapStack(dist, s));
}
