// glyph.mjs <png> x0 x1 y0 y1: the darkest and the mean luminance in the box, and the
// column of the darkest pixel.
import { PNG } from "pngjs";
import { readFileSync } from "node:fs";
const [f, x0, x1, y0, y1] = process.argv.slice(2);
const P = PNG.sync.read(readFileSync(f));
let min = 999, at = null, sum = 0, n = 0;
for (let y = +y0; y <= +y1; y++) for (let x = +x0; x <= +x1; x++) {
  const i = (y * P.width + x) * 4;
  const l = 0.2126 * P.data[i] + 0.7152 * P.data[i + 1] + 0.0722 * P.data[i + 2];
  sum += l; n++;
  if (l < min) { min = l; at = [x, y]; }
}
console.log(f.split("/").pop().padEnd(36), "min", min.toFixed(1), "at", at, "mean", (sum / n).toFixed(1));
