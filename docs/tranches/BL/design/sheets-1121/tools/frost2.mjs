// frost2.mjs <readings.json>: the see-through frost shots (paint=2: a half-clear blue plate
// over the red sampler on white). Down the strip's middle column, a row is the plate's where
// the blend halves the red channel (plate over white, pink or red), the sampler's alone where
// it is pink or red with no plate over it. Printed: the plate's first row; the sampler-alone
// rows above it (the sampler standing above the plate's edge); and the plate's top rows with
// no sampler under them (pale: the sampler's edge below the plate's).
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
const plateOf = (r, g, b) => r > 100 && r < 155 && b > 150;
const haloAlone = (r, g, b) => r > 200 && (g < 235 || b < 235) && !plateOf(r, g, b);
const pale = (r, g, b) => plateOf(r, g, b) && g > 120;
for (const row of JSON.parse(readFileSync(process.argv[2], "utf8"))) {
    if (row.group !== "frost" || row.error || row.paint !== 2 || !row.png) continue;
    const png = PNG.sync.read(Buffer.from(row.png, "base64"));
    const scale = png.width / 90;
    const x = Math.round(45 * scale);
    const px = (y) => { const i = (png.width * y + x) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
    let top = null;
    for (let y = 0; y < png.height; y += 1) if (plateOf(...px(y))) { top = y; break; }
    if (top === null) { console.log(`${row.label} ${row.engine} ${row.name}: no plate`); continue; }
    let above = 0;
    for (let y = top - 1; y >= 0 && haloAlone(...px(y)); y -= 1) above += 1;
    let paleRows = 0;
    for (let y = top; y < png.height && pale(...px(y)); y += 1) paleRows += 1;
    const s = (n) => Math.round((n / scale) * 10) / 10;
    console.log(`${row.label} ${row.engine} ${row.name}: plate from ${s(top)}; sampler alone above it ${s(above)} px; plate with no sampler under its edge ${s(paleRows)} px; colour under the edge ${px(top + Math.round(paleRows) + 2).join(",")}`);
}
