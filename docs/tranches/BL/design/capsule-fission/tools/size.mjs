// size.mjs <dist> <label>: one line of the dock's shipped size in a built dist: dist/dock.js
// raw and gzip (level 9), the same minified (rolldown's minifier, as a site's build would)
// raw and gzip, and the dock's CSS (dist/components/dock/**/*.css) raw and gzip.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { minifySync } from "rolldown/experimental";
const [dist, label] = process.argv.slice(2);
const gz = (b) => gzipSync(b, { level: 9 }).length;
const js = readFileSync(join(dist, "dock.js"), "utf8");
const min = minifySync("dock.js", js, { compress: true, mangle: true }).code;
const css = [];
const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p) : p.endsWith(".css") && css.push(p); } };
walk(join(dist, "components/dock"));
const cssAll = css.sort().map((p) => readFileSync(p, "utf8")).join("\n");
console.log([label, js.length, gz(js), min.length, gz(min), Buffer.byteLength(cssAll), gz(cssAll), css.length].join("\t"));
