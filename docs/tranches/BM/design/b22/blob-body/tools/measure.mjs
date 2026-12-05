// Reads the stand-in engine out of mock.html and steps it at 60 Hz with no browser.
//   node tools/measure.mjs [seconds]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const file = process.env.ENGINE || join(here, "..", "mock.html");
const text = readFileSync(file, "utf8");
const code = file.endsWith(".js") ? text : text.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
new Function(code)();
const { createBlob, measure } = globalThis.BlobSim;
const seconds = +(process.argv[2] || 600), N = 96, DT = 1000 / 60;

function run(name, { age = 0, overrides, splitAt = [] } = {}) {
    const b = createBlob(name, 0x51f15e, overrides);
    b.timeSec = age;
    b.lastPointerMs = age * 1000;
    let prev = null, maxStep = 0, maxStepAt = 0, over2 = 0, reach = 0, freeFrames = 0, frames = 0, maxBodyStep = 0, prevBody = null;
    const perSplit = [];
    let inBeat = false, beat = null;
    for (let f = 0; f < seconds * 60; f++) {
        const t = f / 60;
        if (splitAt.some((s) => Math.abs(s - t) < 1 / 120)) b.forceSplit = true;
        b.step(DT);
        const m = measure(b, N);
        frames++;
        if (prev !== null) {
            const step = Math.abs(m.area - prev) / prev * 100;
            if (step > maxStep) { maxStep = step; maxStepAt = t; }
            if (step > 2) over2++;
            if (beat) { beat.maxStep = Math.max(beat.maxStep, step); }
        }
        if (prevBody !== null) maxBodyStep = Math.max(maxBodyStep, Math.abs(m.bodyR - prevBody));
        prev = m.area; prevBody = m.bodyR;
        if (m.box > reach) reach = m.box;
        if (m.free > 0) freeFrames++;
        const fiss = b.fissioner >= 0;
        if (fiss && !inBeat) { beat = { at: +t.toFixed(2), maxStep: 0, freeMs: 0, tail: 0 }; inBeat = true; }
        if (beat && fiss && m.free > 0) beat.freeMs += DT;
        if (!fiss && inBeat) { inBeat = false; beat.tail = 180; }
        if (beat && !fiss) { if (--beat.tail <= 0) { perSplit.push(beat); beat = null; } }
    }
    const r = (x, d = 3) => +x.toFixed(d);
    return {
        name, age, drawnBead: r(b.drawn), reachMin: r(b.reachMin), reachMax: r(b.reachMax),
        splits: b.splits, largestAreaStepPct: r(maxStep, 2), at: r(maxStepAt, 2), framesOver2pct: over2,
        largestBodyRadiusStep: r(maxBodyStep, 4), furthestOnTheBoxAxes: r(reach), freeBeadShare: r(freeFrames / frames, 3),
        perSplit: perSplit.slice(0, 8).map((s) => ({ at: s.at, maxStepPct: r(s.maxStep, 2), freeMs: Math.round(s.freeMs) })),
    };
}
const out = {
    seconds,
    rest: ["defaults", "preset", "color", "design"].map((n) => run(n)),
    colorAfterFiveMinutes: run("color", { age: 300 }),
    designAfterFiveMinutes: run("design", { age: 300 }),
    forced: { color: run("color", { splitAt: [20] }), design: run("design", { splitAt: [20] }) },
};
console.log(JSON.stringify(out, null, 1));
