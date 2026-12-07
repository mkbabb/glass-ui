// arc.mjs <png> <x0> <x1> <y0> <y1>: for each row of a crop, the darkest pixel's mean channel and its
// step below the brighter of its two horizontal neighbours' extremes (the ground to its left, the fill to its right).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { PNG } = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("pngjs");
const [p, x0, x1, y0, y1] = process.argv.slice(2).map((v, i) => (i ? Number(v) : v));
const png = PNG.sync.read(readFileSync(p));
const L = (x, y) => { const i = (y * png.width + x) * 4; return (png.data[i] + png.data[i + 1] + png.data[i + 2]) / 3; };
const out = [];
for (let y = y0; y < y1; y++) { let m = 999, mx = -1; for (let x = x0; x < x1; x++) { const v = L(x, y); if (v < m) { m = v; mx = x; } } out.push(Math.round(m)); }
const ground = L(x0, y0), fill = L(x1 + 20, Math.round((y0 + y1) / 2));
console.log(p.split("/").pop(), "ground", Math.round(ground), "fill", Math.round(fill), "darkest per row:", out.join(" "));
