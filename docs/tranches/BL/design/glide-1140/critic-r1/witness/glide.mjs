// The glide witness: R-13's cells (a) to (f), and (h) under Reduce Motion, read on the
// pages tools/witness/build.sh builds (trees/harness-<state>). One browser per run, a new
// context per form, each closed in a finally; the static server stops on exit. Writes run
// on the page's virtual clock (harness.ts), and the thumb's drawn place is read at each
// 60 Hz and 120 Hz frame time. Run through the guard:
//   guarded -- node glide.mjs chromium --states stack,cure --out ../../readings/glide-chromium.json
//   guarded --exclusive webkit -- node glide.mjs webkit --states stack,cure --out ../../readings/glide-webkit.json
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join, dirname, resolve } from "node:path";
import { chromium, webkit } from "playwright";

const here = new URL(".", import.meta.url).pathname;
const trees = join(here, "../../trees");
const args = process.argv.slice(2);
const engineName = args[0];
const flag = (name, dflt) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : dflt;
};
const states = flag("states", "stack,cure").split(",");
const out = resolve(here, flag("out", `../../readings/glide-${engineName}.json`));
const onlyCells = flag("cells", "").split(",").filter(Boolean);
const themes = flag("themes", "light,dark").split(",");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
function serve() {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://x");
        const [, state, ...rest] = url.pathname.split("/");
        try {
            const body = await readFile(join(trees, `harness-${state}`, rest.join("/") || "harness.html"));
            res.writeHead(200, { "content-type": TYPES[extname(url.pathname)] ?? "application/octet-stream" });
            res.end(body);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

/** The largest slope of a CSS easing (`linear` or `cubic-bezier(...)`), sampled. */
function maxSlope(easing) {
    const m = /cubic-bezier\(([^)]+)\)/.exec(easing ?? "");
    if (!m) return 1;
    const [x1, y1, x2, y2] = m[1].split(",").map(Number);
    const b = (a, c, t) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * c + t ** 3;
    const y = (x) => {
        let lo = 0;
        let hi = 1;
        for (let i = 0; i < 50; i++) {
            const mid = (lo + hi) / 2;
            if (b(x1, x2, mid) < x) lo = mid;
            else hi = mid;
        }
        return b(y1, y2, (lo + hi) / 2);
    };
    let best = 0;
    for (let i = 0; i < 2000; i++) best = Math.max(best, (y((i + 1) / 2000) - y(i / 2000)) * 2000);
    return best;
}

const r2 = (n) => Math.round(n * 100) / 100;
const steps = (frames) => frames.slice(1).map(([t, x], i) => [t, x - frames[i][1]]);

/** A stream from rest: `hzW` writes a second, `speed` value units a ms, from v0. */
function streamWrites(hzW, until, speed = 0.05, v0 = 20) {
    const iv = 1000 / hzW;
    const w = [];
    for (let k = 0; k * iv <= until; k++) w.push([k * iv, v0 + speed * (k + 1) * iv]);
    return w;
}

/** The pointer's cadence for a slow drag on another slider, 0.5 px a frame at 60 Hz: an
 *  event every `pattern[i]` frames, each carrying the pointer's place. */
function dragWrites(pattern, pxPerUnit, until, v0 = 20) {
    const F = 1000 / 60;
    const w = [];
    let f = 0;
    for (let i = 0; f * F <= until; i++) {
        f += pattern[i % pattern.length];
        w.push([f * F, v0 + (0.5 * f) / pxPerUnit]);
    }
    return w;
}

/** The first frame time from which the thumb stays within `slack` px of the latest value
 *  written one interval before (it has met the stream), or null. */
function meetTime(frames, writes, X, iv, slack) {
    const latest = (t) => {
        let v = null;
        for (const [tw, vw] of writes) if (tw <= t + 1e-6) v = vw;
        return v;
    };
    const lastT = writes[writes.length - 1][0];
    const lagOk = frames.map(([t, x]) => {
        if (t > lastT) return true;
        const v = latest(t);
        const prev = latest(t - iv);
        return v === null || x >= X(prev ?? v) - slack;
    });
    for (let i = 0; i < frames.length; i++) if (lagOk.slice(i).every(Boolean)) return frames[i][0];
    return null;
}

const D = (reduced) => (reduced ? 100 : 200);

const cells = {
    // (a) A set after rest passes through the values between on D's frames, never past its
    // target, and lands within D. `end` sets the track's end.
    async set({ run, X, reduced, hz }) {
        const out = {};
        for (const [name, to] of [["mid", 80], ["end", 100]]) {
            const { frames, glides } = await run({ writes: [[0, to]], hz, until: 400 }, 20);
            const from = X(20);
            const target = X(to);
            const xs = frames.map(([, x]) => x);
            const between = xs.filter((x) => x > from + 0.5 && x < target - 0.5).length;
            const monotone = xs.every((x, i) => i === 0 || x >= xs[i - 1] - 0.05);
            const past = r2(Math.max(...xs) - target);
            const landed = frames.find(([, x], i) => xs.slice(i).every((y) => Math.abs(y - target) <= 0.5))?.[0] ?? null;
            const step = 1000 / hz;
            out[name] = {
                pass: between >= (reduced ? 2 : 3) && monotone && past <= 0.5 && landed !== null && landed <= D(reduced) + step,
                between,
                monotone,
                pastTarget: past,
                landedMs: landed,
                glide: glides[0],
            };
        }
        return { pass: out.mid.pass && out.end.pass, reading: out };
    },

    // (b) Writers at 10, 20 and 30 Hz, and (e) at 20, 30 and 60 Hz, each a stream from
    // rest. (b) reads the frames after the thumb has met the stream: each write glides
    // over its interval (no frame holds still), and the largest one-frame step is the
    // stream's own advance in a frame plus 1 px at most. (e) reads the start: the thumb
    // meets the stream within D, then trails it by one interval at most, and no frame's
    // step exceeds the largest step of a set over the same span (from rest to where the
    // stream stands at D) on the set's own curve.
    async stream({ run, X, reduced, hz }) {
        const out = {};
        const pxPerUnit = (X(100) - X(0)) / 100;
        const speed = 0.05;
        const own = speed * pxPerUnit * (1000 / hz);
        for (const hzW of [10, 20, 30, 60]) {
            const iv = 1000 / hzW;
            const writes = streamWrites(hzW, 1000, speed);
            const { frames, glides } = await run({ writes, hz, until: 1000 }, 20);
            const st = steps(frames);
            const lastT = writes[writes.length - 1][0];
            const from = D(reduced) + iv;
            const window = st.filter(([t]) => t >= from && t <= lastT);
            const maxStep = r2(Math.max(...window.map(([, s]) => s)));
            const holds = window.filter(([, s]) => s < 0.05).length;
            const ownIv = speed * pxPerUnit * iv;
            const meet = meetTime(frames, writes, (v) => X(v), iv, 0.5);
            // The set it is held to runs from rest to where the stream stands at D.
            let atD = 20;
            for (const [tw, vw] of writes) if (tw <= D(reduced) + 1e-6) atD = vw;
            const setSlope = maxSlope(glides[0]?.easing);
            const bound = r2((setSlope * (X(atD) - X(20)) * (1000 / hz)) / D(reduced));
            // The start: every frame up to D, the first write's landing (if it lands) included.
            const startPeak = r2(Math.max(...st.filter(([t]) => t <= D(reduced) + 1e-6).map(([, s]) => s)));
            const trail = r2(
                Math.max(
                    ...frames
                        .filter(([t]) => meet !== null && t >= meet && t <= lastT)
                        .map(([t, x]) => {
                            let v = 20;
                            for (const [tw, vw] of writes) if (tw <= t + 1e-6) v = vw;
                            return X(v) - x;
                        }),
                ),
            );
            out[`${hzW}Hz`] = {
                b: hzW <= 30 ? { pass: maxStep <= r2(own + 1) && holds === 0, maxStep, ownAdvance: r2(own), holds } : undefined,
                e: hzW >= 20
                    ? {
                          pass: meet !== null && meet <= D(reduced) + 1e-6 && startPeak <= bound && trail <= r2(ownIv + 0.5),
                          metMs: meet === null ? null : r2(Math.max(0, meet)),
                          startPeak,
                          setBound: bound,
                          startPeakOverOwn: r2(startPeak / own),
                          trailPx: trail,
                          oneIntervalPx: r2(ownIv),
                      }
                    : undefined,
                glides: glides.slice(0, 4).concat(glides.slice(-2)),
            };
        }
        const b = Object.values(out).filter((o) => o.b).every((o) => o.b.pass);
        const e = Object.values(out).filter((o) => o.e).every((o) => o.e.pass);
        return { pass: b && e, passB: b, passE: e, reading: out };
    },

    // (c) A writer at the display's rate (60 Hz at 60, 120 Hz at 120): after the first D
    // the thumb shows each value no later than one frame after its write and moves by the
    // stream's own step. The lag is the reading: the cure shows each value one frame after
    // its write, BM-5 on its own frame. The first write after a start glides as a set.
    async display({ run, X, reduced, hz }) {
        const pxPerUnit = (X(100) - X(0)) / 100;
        const speed = 0.05;
        const writes = streamWrites(hz, 600, speed);
        const { frames, glides } = await run({ writes, hz, until: 600 }, 20);
        const step = 1000 / hz;
        const lastT = writes[writes.length - 1][0];
        const win = frames.filter(([t]) => t >= D(reduced) + 2 * step && t <= lastT);
        const valueAt = (t) => {
            let v = 20;
            for (const [tw, vw] of writes) if (tw <= t + 1e-6) v = vw;
            return v;
        };
        const lagOne = r2(Math.max(...win.map(([t, x]) => Math.abs(x - X(valueAt(t - step))))));
        const lagNone = r2(Math.max(...win.map(([t, x]) => Math.abs(x - X(valueAt(t))))));
        const st = steps(frames).filter(([t]) => t >= D(reduced) + 2 * step && t <= lastT);
        const own = speed * pxPerUnit * step;
        const stepOff = r2(Math.max(...st.map(([, s]) => Math.abs(s - own))));
        const lag = lagNone <= 0.5 ? 0 : lagOne <= 0.5 ? 1 : null;
        return {
            pass: lag !== null && stepOff <= 0.5,
            reading: { lagFrames: lag, offByOneFrame: lagOne, offOnItsFrame: lagNone, stepOffOwn: stepOff, first: glides.slice(0, 3) },
        };
    },

    // (d) A slider fed by a slow drag on another slider: 0.5 px a frame, a pointer event
    // every other frame (`even`), and the same with the uneven cadence a real pointer
    // gives (`uneven`, a reading). Once met, the thumb holds still on no frame and moves
    // at most the drag's own 0.5 px a frame plus 0.25 px.
    async linked({ run, X, reduced, hz }) {
        const pxPerUnit = (X(100) - X(0)) / 100;
        const out = {};
        for (const [name, pattern] of [["even", [2]], ["uneven", [2, 2, 1, 3, 2, 2, 2, 1, 3, 2]]]) {
            const writes = dragWrites(pattern, pxPerUnit, 1200);
            const { frames } = await run({ writes, hz, until: 1200 }, 20);
            const lastT = writes[writes.length - 1][0];
            const own = 0.5 * (60 / hz);
            const win = steps(frames).filter(([t]) => t >= D(reduced) + 100 && t <= lastT);
            const holds = win.filter(([, s]) => s < 0.02).length;
            const maxStep = r2(Math.max(...win.map(([, s]) => s)));
            out[name] = { pass: holds === 0 && maxStep <= own + 0.25, holds, frames: win.length, maxStep, ownAdvance: own };
        }
        return { pass: out.even.pass, reading: out };
    },

    // (f) Two presets 50 ms apart: the second starts from where the thumb is drawn (no
    // frame jumps more than half again the first glide's own largest step), its glide ends
    // no sooner than the first's would have (read from the running transition), and it
    // comes to rest at its value without passing it. `back` returns
    // to the first's start (a reading: CSS shortens a transition that reverses to its own
    // start by the share already run).
    async presets({ run, X, reduced, hz }) {
        const out = {};
        for (const [name, second] of [["turn", 40], ["back", 20]]) {
            const { frames, glides } = await run({ writes: [[0, 80], [50, second]], hz, until: 450 }, 20);
            const st = steps(frames);
            const firstSteps = st.filter(([t]) => t <= 50).map(([, s]) => Math.abs(s));
            const firstMax = Math.max(...firstSteps, 0);
            const after = st.filter(([t]) => t > 50);
            const jump = r2(Math.max(...after.map(([, s]) => Math.abs(s))));
            const target = X(second);
            const xs = frames.map(([, x]) => x);
            const landed = frames.find(([, x], i) => xs.slice(i).every((y) => Math.abs(y - target) <= 0.5))?.[0] ?? null;
            const below = r2(target - Math.min(...xs.filter((_, i) => frames[i][0] > 50)));
            const firstEnd = D(reduced);
            const turnEnds = glides[1] && glides[1].ms !== null ? r2(glides[1].t + glides[1].ms) : null;
            out[name] = {
                pass:
                    name === "back"
                        ? jump <= Math.max(r2(firstMax * 1.5), 0.5) && below <= 0.5
                        : jump <= Math.max(r2(firstMax * 1.5), 0.5) && below <= 0.5 && turnEnds !== null && turnEnds >= firstEnd - 0.5,
                turnEnds,
                firstLargestStep: r2(firstMax),
                largestStepAfterTurn: jump,
                pastTarget: below,
                landedMs: landed,
                firstWouldEnd: firstEnd,
                glides,
            };
        }
        return { pass: out.turn.pass, reading: out };
    },
};

const server = await serve();
const port = server.address().port;
const engine = engineName === "webkit" ? webkit : chromium;
const browser = await engine.launch({ headless: true });
const results = [];
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (onlyCells.length && !onlyCells.includes(name)) continue;
        for (const hz of [60, 120]) {
            for (const theme of themes) {
                for (const reduced of [false, true]) {
                    for (const state of states) {
                        const context = await browser.newContext({
                            viewport: { width: 1440, height: 900 },
                            deviceScaleFactor: 1,
                            colorScheme: theme,
                            reducedMotion: reduced ? "reduce" : "no-preference",
                        });
                        const page = await context.newPage();
                        const errors = [];
                        page.on("pageerror", (e) => errors.push(String(e)));
                        // A fresh page for each run, so each run starts from rest.
                        const run = async (spec, v0) => {
                            const q = new URLSearchParams({ v: String(v0) });
                            if (theme === "dark") q.set("dark", "");
                            await page.goto(`http://127.0.0.1:${port}/${state}/harness.html?${q}`);
                            await page.waitForSelector("body[data-ready]");
                            await page.waitForTimeout(100);
                            return page.evaluate((s) => window.__run(s), spec);
                        };
                        const X0 = { x0: null, x100: null };
                        const X = (v) => X0.x0 + (v / 100) * (X0.x100 - X0.x0);
                        let row;
                        try {
                            await run({ writes: [], hz: 60, until: 0 }, 20);
                            X0.x0 = await page.evaluate(() => window.__x(0));
                            X0.x100 = await page.evaluate(() => window.__x(100));
                            const r = await cell({ run, X, reduced, hz, theme, state });
                            row = { cell: name, engine: engineName, state, theme, hz, reduced, ...r, errors };
                        } catch (e) {
                            row = { cell: name, engine: engineName, state, theme, hz, reduced, pass: false, error: String(e).slice(0, 400), errors };
                        } finally {
                            await context.close();
                        }
                        results.push(row);
                        await mkdir(dirname(out), { recursive: true });
                        await writeFile(out, JSON.stringify(results, null, 2));
                        const brief = row.error ?? (name === "stream" ? `b ${row.passB} e ${row.passE}` : "");
                        console.log(`${row.pass ? "GREEN" : "RED  "} ${name} ${engineName} ${state} ${theme} ${hz}Hz${reduced ? " reduced" : ""} ${brief}`);
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
await writeFile(out, JSON.stringify(results, null, 2));
