// seam.mjs <a.png> <b.png> x0 x1: per column in [x0, x1], the largest channel difference
// over the rows the plate covers, and the rows over 4.
import { PNG } from "pngjs";
import { readFileSync } from "node:fs";
const [a, b, x0, x1] = process.argv.slice(2);
const A = PNG.sync.read(readFileSync(a)), B = PNG.sync.read(readFileSync(b));
const out = [];
for (let x = +x0; x <= +x1; x++) {
  let max = 0, n = 0;
  for (let y = 0; y < A.height; y++) {
    const i = (y * A.width + x) * 4;
    const d = Math.max(...[0, 1, 2].map((k) => Math.abs(A.data[i + k] - B.data[i + k])));
    if (d > max) max = d;
    if (d > 4) n++;
  }
  out.push(`${x}:${max}/${n}`);
}
console.log(out.join(" "));
