// analyze-pix.mjs <probe.json> <pixdir>: the plate's overlap read from the seeked frames.
// For each change, O is the region both root boxes cover, inset 6 px from each edge, so no
// rim, corner or shadow edge is in it. At each seek t, with k = t / 140:
//   dev    the mean of |frame - ((1-k) before + k after)| over O, per channel, 0 to 255:
//          how far the overlap is from a straight cross-fade of the two rest frames;
//   toward the share of the way from that cross-fade toward the bare page (the dock
//          hidden), by projection: 1 is the bare page (a plate that has gone), 0 the
//          cross-fade, below 0 a plate thicker than either rest;
//   page   for scale, the mean of |page - before| over O.
// The faces are hidden on this page, so O shows only plate.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const { PNG } = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("pngjs");

const r2 = (x) => +x.toFixed(2);
const r3 = (x) => +x.toFixed(3);
const load = (f) => PNG.sync.read(readFileSync(f));

const [probe, pixdir] = process.argv.slice(2);
const res = JSON.parse(readFileSync(probe, "utf8"));
const out = { engine: res.engine, browser: res.browser, cells: {} };
for (const [key, d] of Object.entries(res.out)) {
    if (!key.startsWith("pix/")) continue;
    if (d.error) { out.cells[key] = { error: d.error }; continue; }
    const tree = key.split("/")[1];
    const dir = join(pixdir, `${res.engine}-${tree}`);
    const cell = {};
    for (const [name, c] of Object.entries(d)) {
        if (!c || !c.before) continue;
        const { before: A, after: B, clip } = c;
        const x0 = Math.max(A[0], B[0]) + 6, y0 = Math.max(A[1], B[1]) + 6;
        const x1 = Math.min(A[0] + A[2], B[0] + B[2]) - 6, y1 = Math.min(A[1] + A[3], B[1] + B[3]) - 6;
        if (!(x1 > x0 && y1 > y0)) { cell[name] = { overlap: null }; continue; }
        const img = (s) => load(join(dir, `${name}-${s}.png`));
        const pb = img("before"), pa = img("after"), pp = img("page");
        const W = pb.width;
        const idx = [];
        for (let y = Math.ceil(y0 - clip.y); y < Math.floor(y1 - clip.y); y++)
            for (let x = Math.ceil(x0 - clip.x); x < Math.floor(x1 - clip.x); x++) idx.push((y * W + x) * 4);
        let pageDev = 0;
        for (const i of idx) for (let ch = 0; ch < 3; ch++) pageDev += Math.abs(pp.data[i + ch] - pb.data[i + ch]);
        pageDev /= idx.length * 3;
        const seeks = [];
        for (const t of c.seeks) {
            const f = img(`t${t}`);
            const k = t / 140;
            let dev = 0, num = 0, den = 0;
            for (const i of idx) {
                for (let ch = 0; ch < 3; ch++) {
                    const ref = (1 - k) * pb.data[i + ch] + k * pa.data[i + ch];
                    const v = f.data[i + ch] - ref;
                    const g = pp.data[i + ch] - ref;
                    dev += Math.abs(v);
                    num += v * g;
                    den += g * g;
                }
            }
            seeks.push({ t, dev: r2(dev / (idx.length * 3)), toward: r3(den ? num / den : 0) });
        }
        const worst = seeks.reduce((m, s) => (s.dev > m.dev ? s : m), seeks[0]);
        cell[name] = { overlapPx: [r2(x1 - x0), r2(y1 - y0)], page: r2(pageDev), worst, seeks };
    }
    out.cells[key] = cell;
}
console.log(JSON.stringify(out, null, 1));
