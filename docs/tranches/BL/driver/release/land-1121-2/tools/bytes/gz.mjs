// gz.mjs <dist>: raw and gzipped bytes (level 9) of the library build's dock script
// (dist/dock.js), the dock's stylesheets (dist/components/dock/styles/**.css, summed) and
// every .js and .css file in the build, one line each as JSON.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";
const dist = process.argv[2];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist);
const size = (fs) => fs.reduce((a, f) => { const b = readFileSync(f); return [a[0] + b.length, a[1] + gzipSync(b, { level: 9 }).length]; }, [0, 0]);
const sets = {
    "dock.js": files.filter((f) => relative(dist, f) === "dock.js"),
    "dock css": files.filter((f) => relative(dist, f).startsWith("components/dock/styles/") && f.endsWith(".css")),
    "all js": files.filter((f) => f.endsWith(".js")),
    "all css": files.filter((f) => f.endsWith(".css")),
};
const out = {};
for (const [k, fs] of Object.entries(sets)) { const [raw, gz] = size(fs); out[k] = { files: fs.length, raw, gz }; }
console.log(JSON.stringify(out));
