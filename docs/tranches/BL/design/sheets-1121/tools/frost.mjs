// frost.mjs <readings.json>: the frost shots. In each screenshot (a strip 90 px wide down the
// viewport's middle) the plate is painted blue and the frost sampler red, the sampler a rung
// under the plate. Down the strip's middle column: the first row of the plate's blue, the first
// row of the sampler's red; red above the blue is the sampler standing ahead of the plate in
// paint, by that many rows. Also the per-frame film: the largest gap between the two boxes.
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
const rows = JSON.parse(readFileSync(process.argv[2], "utf8"));
const isRed = (r, g, b) => r > 180 && g < 90 && b < 90;
const isBlue = (r, g, b) => b > 180 && r < 90 && g < 90;
for (const row of rows) {
    if (row.group !== "frost" || row.error) continue;
    if (row.png) {
        const png = PNG.sync.read(Buffer.from(row.png, "base64"));
        const scale = png.width / 90;
        const x = Math.round(45 * scale);
        let red = null, blue = null;
        for (let y = 0; y < png.height; y += 1) {
            const i = (png.width * y + x) * 4;
            const [r, g, b] = [png.data[i], png.data[i + 1], png.data[i + 2]];
            if (red === null && isRed(r, g, b)) red = y / scale;
            if (blue === null && isBlue(r, g, b)) blue = y / scale;
        }
        const anim = (row.anims ?? []).filter((a) => a.slot === "sheet-content" || a.slot === "glass-graded-halo").map((a) => `${a.slot === "sheet-content" ? "plate" : "halo"} ${a.state} ${a.current === null ? "-" : Math.round(a.current)}/${a.start === null ? "-" : Math.round(a.start)}`);
        const lead = red !== null && blue !== null ? Math.round((blue - red) * 100) / 100 : null;
        console.log(`${row.label} ${row.engine} ${row.name}: plate's first blue row ${blue}, sampler's first red row ${red}, red above the plate ${lead} px | ${anim.join("; ")}`);
    } else if (row.frames) {
        const both = row.frames.filter((f) => f.plate !== null && f.halo !== null);
        const gaps = both.map((f) => Math.round((f.plate - f.halo) * 100) / 100);
        const nz = both.map((f, i) => ({ t: f.t, gap: gaps[i], plate: f.plate })).filter((f) => Math.abs(f.gap) > 0.05);
        console.log(`${row.label} ${row.engine} ${row.name}: ${both.length} frames with both boxes; the sampler ahead of the plate on ${nz.length}; the largest gaps ${JSON.stringify(nz.sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap)).slice(0, 6))}`);
    }
}
