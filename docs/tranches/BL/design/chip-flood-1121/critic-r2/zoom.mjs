// zoom.mjs <in.png> <out.png> <x> <y> <w> <h> <k>: a crop of a picture scaled k times, nearest pixel.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const { PNG } = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("pngjs");
const [inp, out, x0, y0, w, h, k] = process.argv.slice(2).map((v, i) => (i < 2 ? v : Number(v)));
const src = PNG.sync.read(readFileSync(inp)); const dst = new PNG({ width: w * k, height: h * k });
for (let y = 0; y < h * k; y++) for (let x = 0; x < w * k; x++) { const si = ((y0 + Math.floor(y / k)) * src.width + x0 + Math.floor(x / k)) * 4, di = (y * w * k + x) * 4; for (let c = 0; c < 4; c++) dst.data[di + c] = src.data[si + c]; }
writeFileSync(out, PNG.sync.write(dst));
