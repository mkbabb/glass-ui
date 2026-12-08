// swapdiff.mjs <stacked png> [panels=3]: the pixels that differ between the last two
// panels of a comp cell's frame stack (landed, rest), with each one's place and colours.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { PNG } = require("pngjs");
const img = PNG.sync.read(readFileSync(process.argv[2]));
const n = +(process.argv[3] ?? 3), gap = 6;
const h = (img.height - gap * (n - 1)) / n;
const at = (k, x, y) => { const i = ((k * (h + gap) + y) * img.width + x) * 4; return [...img.data.slice(i, i + 4)]; };
const out = [];
for (let y = 0; y < h; y++) for (let x = 0; x < img.width; x++) {
  const a = at(n - 2, x, y), b = at(n - 1, x, y);
  const d = Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  if (d > 16) out.push({ x, y, landed: a.slice(0, 3).join(","), rest: b.slice(0, 3).join(","), d });
}
console.log(`${process.argv[2].split("/").pop()}: ${img.width}x${h}, ${out.length} px`);
for (const o of out) console.log(`  x ${o.x} y ${o.y}  landed ${o.landed}  rest ${o.rest}  d ${o.d}`);
