// The stand-in over three seeds of five minutes each: color's values on 11.2.0's engine
// against the design. Reads the engine out of mock.html, as measure.mjs does.
//   node tools/seeds.mjs [seconds]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "..", "mock.html"), "utf8");
new Function(text.match(/<script id="engine">([\s\S]*?)<\/script>/)[1])();
const { createBlob, measure } = globalThis.BlobSim;
const DT = 1000 / 60, N = 80, seconds = +(process.argv[2] || 300);
function run(name, seed) {
    const b = createBlob(name, seed);
    let prev = null, maxStep = 0, over2 = 0, cut = 0, frames = 0, free = 0;
    const beats = []; let beat = null;
    for (let f = 0; f < seconds * 60; f++) {
        b.step(DT); const m = measure(b, N); frames++;
        if (prev !== null) { const st = (Math.abs(m.area - prev) / prev) * 100; if (st > maxStep) maxStep = st; if (st > 2) over2++; }
        prev = m.area; if (m.box > 0.5) cut++; if (m.free > 0) free++;
        const splitting = b.fissioner >= 0;
        if (splitting && !beat) beat = { freeMs: 0 };
        if (splitting && m.free > 0) beat.freeMs += DT;
        if (!splitting && beat) { beats.push(Math.round(beat.freeMs)); beat = null; }
    }
    return { seed, splits: b.splits, largestAreaStepPct: +maxStep.toFixed(2), framesOver2pct: over2, gooPastTheBox: +(cut / frames).toFixed(4), beadFree: +(free / frames).toFixed(3), splitsFreeMs: beats };
}
for (const name of ["color", "design"]) {
    const rows = [11, 22, 33].map((seed) => run(name, seed));
    const mean = (k) => +(rows.reduce((a, r) => a + r[k], 0) / rows.length).toFixed(4);
    const beats = rows.flatMap((r) => r.splitsFreeMs);
    console.log(JSON.stringify({ name, seconds, gooPastTheBox: mean("gooPastTheBox"), beadFree: mean("beadFree"), largestAreaStepPct: Math.max(...rows.map((r) => r.largestAreaStepPct)), framesOver2pct: mean("framesOver2pct"), splits: beats.length, splitsWithABeadFreeHalfASecond: beats.filter((ms) => ms >= 500).length, medianFreeMs: beats.slice().sort((x, y) => x - y)[beats.length >> 1], rows }));
}
