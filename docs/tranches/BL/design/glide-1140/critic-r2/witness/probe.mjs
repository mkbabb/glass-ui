// The real-time cells, read on trees/harness-<state>/probe.html with the real clock and the
// browser's own frames (no seeking). Adapted from the critic's round-1 probe
// (critic-r1/witness/probe.mjs). One browser per run, a new context per cell, each closed in
// a finally; the static server stops on exit. Chromium runs on the GPU lane (ANGLE on
// Metal); each row records the renderer and the frame clock it ran on. Run through the guard:
//   guarded --cpu-cores 0 -- node probe.mjs chromium --states stack,cure2
//   guarded --exclusive webkit --cpu-cores 0 -- node probe.mjs webkit --states stack,cure2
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
const states = flag("states", "stack,cure2").split(",");
const themes = flag("themes", "light").split(",");
const only = flag("cells", "").split(",").filter(Boolean);
const repeat = Number(flag("repeat", "1"));
const motions = flag("motion", "both") === "both" ? [false, true] : [flag("motion") === "reduce"];
const out = resolve(here, flag("out", `../../readings/probe-${engineName}.json`));

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
function serve() {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://x");
        const [, state, ...rest] = url.pathname.split("/");
        try {
            const body = await readFile(join(trees, `harness-${state}`, rest.join("/") || "probe.html"));
            res.writeHead(200, { "content-type": TYPES[extname(url.pathname)] ?? "application/octet-stream" });
            res.end(body);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const r2 = (n) => Math.round(n * 100) / 100;
const steps = (frames) => frames.slice(1).map(([t, x], i) => [t, r2(x - frames[i][1])]);
const wait = (page, ms) => page.waitForTimeout(ms);
const clock = (frames) => {
    const dts = frames.slice(1).map(([t], i) => t - frames[i][0]);
    const mean = dts.reduce((a, b) => a + b, 0) / dts.length;
    const sd = Math.sqrt(dts.reduce((a, b) => a + (b - mean) ** 2, 0) / dts.length);
    return { frameMs: r2(mean), frameSdMs: r2(sd), frames: dts.length };
};

/** Frames strictly between two places, and whether it ever moves back or past. */
function travel(frames, from, to) {
    const xs = frames.map(([, x]) => x);
    const dir = Math.sign(to - from);
    const between = xs.filter((x) => (x - from) * dir > 0.5 && (to - x) * dir > 0.5).length;
    const past = r2(Math.max(...xs.map((x) => (x - to) * dir)));
    const landedAt = frames.find(([, x], i) => xs.slice(i).every((y) => Math.abs(y - to) <= 0.5))?.[0] ?? null;
    return { between, past, landedAt: landedAt === null ? null : r2(landedAt) };
}

/** Holds (frames that move under 0.05 px) and steps over a stream's steady stretch; for
 *  each hold, the frame times and steps on either side of it. */
function steady(frames, t0, t1) {
    const all = steps(frames);
    const st = all.filter(([t]) => t >= t0 && t <= t1);
    const at = all.map(([t, s], i) => ({ t: r2(t), s, i })).filter(({ t, s }) => t >= t0 && t <= t1 && Math.abs(s) < 0.05);
    return {
        holds: at.length,
        read: st.length,
        maxStep: r2(Math.max(...st.map(([, s]) => s))),
        minStep: r2(Math.min(...st.map(([, s]) => s))),
        holdsAt: at.slice(0, 6).map(({ i }) => all.slice(Math.max(0, i - 2), i + 3).map(([t, s]) => [r2(t), s])),
    };
}


async function planCell(page, speed, plan, from, to, allow) {
    const { frames, writes } = await page.evaluate(([s, p]) => P.runPlan(p[p.length - 1][1] + 60, 20, s, p), [speed, plan]);
    const ppu = await page.evaluate(() => (P.x(100) - P.x(0)) / 100);
    const st = steps(frames);
    const win = st.map(([t, s], i) => ({ t, s, dt: t - frames[i][0] })).filter(({ t }) => t > from && t <= to);
    // Each frame's own advance is the stream's speed over that frame's own time.
    // A frame's own advance is the stream's speed over that frame's time while it writes.
    const ratios = win.map(({ t, s, dt }) => ({ t: r2(t), s, own: r2(speed * ppu * dt), r: r2(s / (speed * ppu * dt)) }));
    const worst = ratios.reduce((a, b) => (b.r > a.r ? b : a), { r: 0 });
    const back = win.filter(({ s }) => s < -0.05).length;
    const holds = win.filter(({ s }) => Math.abs(s) < 0.05).length;
    const c = clock(frames);
    return { worst, maxStep: r2(Math.max(...win.map(({ s }) => s))), back, holds, clock: c, writes: writes.length, around: ratios.filter(({ t }) => Math.abs(t - worst.t) < 6 * c.frameMs), pass: worst.r <= allow + 0.5 && back === 0 };
}

const cells = {
    // A set after quiet: frames between, never past, landed, and the pace and mark gone at rest.
    async set({ page }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        const { frames } = await page.evaluate(() => P.run(600, [[0, 80]]));
        const after = await page.evaluate(() => P.state());
        const t = travel(frames, from, to);
        return { ...t, clock: clock(frames), after, pass: t.between >= 2 && t.past <= 0.5 && !after.travel && !after.paceMs };
    },
    // A 20 Hz writer on timers for 1 s: holds and largest step once met, and the pace gone
    // 600 ms after the stream stops.
    async stream20({ page, D }) {
        const writes = [];
        for (let k = 0; k * 50 <= 1000; k++) writes.push([k * 50, 20 + 0.05 * (k + 1) * 50]);
        const { frames, writes: done } = await page.evaluate((w) => P.run(1600, w), writes);
        const ppu = await page.evaluate(() => (P.x(100) - P.x(0)) / 100);
        const last = done[done.length - 1][0];
        const s = steady(frames, D + 60, last);
        const c = clock(frames);
        const own = r2(0.05 * ppu * c.frameMs);
        const gaps = done.slice(1).map(([t], i) => r2(t - done[i][0]));
        const after = await page.evaluate(() => P.state());
        return { ...s, ownAdvance: own, clock: c, writeGapsMs: { min: Math.min(...gaps), max: Math.max(...gaps) }, after, pass: s.holds === 0 && s.maxStep <= own + 1 && !after.paceMs };
    },
    // A writer on every frame for 1 s: holds once met, and the pace gone after it stops.
    async display({ page, D }) {
        const { frames } = await page.evaluate(() => P.run(1000, [], { from: 20, speed: 0.05 }));
        const s = steady(frames, D + 50, 1000);
        await wait(page, 600);
        const after = await page.evaluate(() => P.state());
        return { ...s, clock: clock(frames), after, pass: s.holds === 0 && !after.paceMs };
    },
    // A slow drag on another control, as a page relays it: a write on frames 1 to 3 apart
    // (cycled 2, 2, 1, 3, 2, 2, 2, 1, 3, 2), at 0.5 px a 60 Hz frame, for 1.2 s.
    async uneven({ page, D }) {
        const ppu = await page.evaluate(() => (P.x(100) - P.x(0)) / 100);
        const speed = 0.5 / ppu / (1000 / 60);
        const { frames, writes } = await page.evaluate(
            (sp) => P.run(1200, [], { from: 20, speed: sp, gaps: [2, 2, 1, 3, 2, 2, 2, 1, 3, 2] }),
            speed,
        );
        const last = writes[writes.length - 1][0];
        const s = steady(frames, D + 100, last);
        await wait(page, 600);
        const after = await page.evaluate(() => P.state());
        return { ...s, clock: clock(frames), after, pass: s.holds === 0 && !after.paceMs };
    },
    // Presets to 80 and back to 20 50 ms later: how long the glide back runs (a reading).
    async back({ page }) {
        const from = await page.evaluate(() => P.x(20));
        const { frames } = await page.evaluate(() => P.run(500, [[0, 80], [50, 20]]));
        const xs = frames.map(([, x]) => x);
        const peak = Math.max(...xs);
        const turnAt = frames.find(([, x]) => x === peak)[0];
        const restAt = frames.find(([t, x], i) => t > turnAt && xs.slice(i).every((y) => Math.abs(y - from) <= 0.5))?.[0] ?? null;
        const st = steps(frames).filter(([t]) => t > 50).map(([, s]) => Math.abs(s));
        return { peakPx: r2(peak - from), turnMs: r2(turnAt), restMs: restAt === null ? null : r2(restAt), largestStepBackPx: r2(Math.max(...st)), pass: true };
    },
    // Presets to 80 and back to 20 50 ms later; then, at rest, the box narrows by 80 px.
    // The pace must be gone at rest, so the thumb moves with the narrowed track.
    async backResize({ page }) {
        await page.evaluate(() => P.run(600, [[0, 80], [50, 20]]));
        const rest = await page.evaluate(() => P.state());
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = await page.evaluate(() => P.x(20));
        const t = travel(rf, before, to);
        return { rest, resize: { from: before, to, ...t }, pass: !rest.paceMs && t.between === 0 };
    },
    // A 20 Hz stream for 300 ms while the box is `display: none`, then shown; at rest the box
    // narrows by 80 px. The pace must be gone, so the thumb moves with the narrowed track.
    async hiddenResize({ page }) {
        await page.evaluate(() => P.hide(true));
        const writes = [];
        for (let k = 0; k * 50 <= 300; k++) writes.push([k * 50, 20 + 0.05 * (k + 1) * 50]);
        await page.evaluate((w) => P.run(700, w), writes);
        await page.evaluate(() => P.hide(false));
        await page.evaluate(() => P.run(400));
        const rest = await page.evaluate(() => P.state());
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = rf[rf.length - 1][1];
        const t = travel(rf, before, to);
        return { rest, resize: { from: before, to, ...t }, pass: !rest.paceMs && t.between === 0 };
    },
    // A set to the end and a stream past it (the value clamps, so no glide starts); at rest
    // the box narrows by 80 px.
    async clampResize({ page }) {
        await page.evaluate(() => P.run(500, [[0, 100]]));
        const writes = [];
        for (let k = 0; k <= 4; k++) writes.push([k * 50, 101 + k]);
        await page.evaluate((w) => P.run(500, w), writes);
        const rest = await page.evaluate(() => P.state());
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = rf[rf.length - 1][1];
        const t = travel(rf, before, to);
        return { rest, resize: { from: before, to, ...t }, pass: !rest.paceMs && t.between === 0 };
    },
    // The same narrowing with no write before it: the control.
    async resize({ page }) {
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = await page.evaluate(() => P.x(20));
        const t = travel(rf, before, to);
        return { resize: { from: before, to, ...t }, pass: t.between === 0 };
    },
    // A write that changes the page's array in place.
    async inplace({ page }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        await page.evaluate(() => P.setInPlace(80));
        const { frames } = await page.evaluate(() => P.run(400));
        frames.unshift([-1, from]);
        const t = travel(frames, from, to);
        return { ...t, pass: t.between >= 2 };
    },
    // value.js's channel rule (`fx=valuejs`), or the same with glass's travel in its list
    // (`fx=valuejsRide`): a set after quiet.
    async valuejs({ page, fx }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        const { frames } = await page.evaluate(() => P.run(500, [[0, 80]]));
        const st = await page.evaluate(() => P.state());
        const t = travel(frames, from, to);
        // A rule without the travel lands (a reading); with it, the set glides.
        return { fx, ...t, thumbTransition: st.thumbTransition, pass: fx === "valuejs" ? true : t.between >= 2 };
    },
    // eddiediff (`fx=edd`, its rules; `fx=eddBare`, the block gone): a level set by a press
    // on a count (a commit after quiet), then a key step the model does not take up, then
    // its commit 600 ms on.
    async edd({ page, fx }) {
        const x = (l) => page.evaluate((l) => P.x(l, 1, 4), l);
        const from = await x(1);
        const to = await x(3);
        await page.evaluate(() => P.commit(3));
        const { frames } = await page.evaluate(() => P.run(500));
        frames.unshift([-1, from]);
        const press = travel(frames, from, to);
        const thumbTransition = (await page.evaluate(() => P.state())).thumbTransition;
        await page.focus(".slider-thumb");
        await page.keyboard.press("ArrowRight");
        const { frames: kf } = await page.evaluate(() => P.run(500));
        const at3 = await x(3);
        const keyMoved = r2(Math.max(...kf.map(([, x]) => Math.abs(x - at3))));
        const preview = await page.evaluate(() => P.preview());
        await page.evaluate((l) => P.commit(l), preview ?? 4);
        const { frames: cf } = await page.evaluate(() => P.run(500));
        cf.unshift([-1, at3]);
        const commit = travel(cf, at3, await x(4));
        return { fx, press, thumbTransition, key: { preview, largestMoveFromLevel3Px: keyMoved }, commit, pass: fx === "edd" ? true : press.between >= 2 && commit.between >= 2 };
    },
    // A 20 Hz stream for 600 ms, then a mouse press on the thumb and a 60 px move over 12
    // frames: the thumb keeps its distance from the pointer from the press on.
    async grab({ page }) {
        const writes = [];
        for (let k = 0; k * 50 <= 600; k++) writes.push([k * 50, 20 + 0.05 * (k + 1) * 50]);
        await page.evaluate((w) => P.run(620, w), writes);
        const box = await page.locator(".slider-thumb").boundingBox();
        const y = box.y + box.height / 2;
        let x = box.x + box.width / 2;
        await page.mouse.move(x, y);
        await page.mouse.down();
        const atEvent = await page.evaluate(() => P.down());
        const pressOffset = r2(atEvent.centre - atEvent.x);
        const off = [];
        for (let i = 0; i < 12; i++) {
            x += 5;
            await page.mouse.move(x, y);
            await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
            off.push(r2((await page.evaluate(() => P.centre())) - x));
        }
        await page.mouse.up();
        const drift = Math.max(...off.map((o) => Math.abs(o - pressOffset)));
        return { thumbAtPressEventMinusPointer: pressOffset, offsetsPx: off, driftFromPressPx: r2(drift), pass: drift <= 1 };
    },
    // A display-rate stream for 300 ms, stopped; 40 ms on, a key step: it travels on the
    // set's clock, not on a pace left behind.
    async keyAfterStream({ page, D }) {
        await page.evaluate(() => P.run(300, [], { from: 20, speed: 0.05 }));
        await wait(page, 40);
        await page.focus(".slider-thumb");
        await page.keyboard.press("ArrowRight");
        const st = await page.evaluate(() => P.state());
        const ms = st.running.find((a) => a.p === "translate")?.ms ?? null;
        return { at: st, pass: ms !== null && Math.abs(ms - D) < 1 };
    },
    // THE CRITIC'S (round 2). A writer on every frame for 300 ms, quiet for 1.5 D, then on
    // every frame again; and a writer every other frame for 600 ms, then on every frame. The
    // largest one-frame step after the change, against the stream's own advance in a frame.
    async resume({ page, D }) {
        return planCell(page, 0.12, [[0, 300, 1], [300 + 1.5 * D, 600 + 1.5 * D, 1]], 300 + 1.5 * D, 600 + 1.5 * D, 1);
    },
    async accel({ page }) {
        return planCell(page, 0.12, [[0, 300, 2], [300.001, 600, 1]], 300, 600, 2);
    },
    // The timeline's current time in a timer task, against the last frame's time and the clock.
    async timeline({ page }) {
        const rows = await page.evaluate(() => P.timeline(40));
        const col = (i) => rows.map((r) => r[i]);
        const stat = (xs) => ({ min: Math.min(...xs), max: Math.max(...xs) });
        return { timelineMinusLastFrame: stat(col(0)), nowMinusLastFrame: stat(col(1)), timelineMinusNow: stat(col(2)), sample: rows.slice(0, 8), pass: true };
    },
};
// The fixtures each cell runs on.
const FX = { valuejs: ["valuejs", "valuejsRide"], edd: ["edd", "eddBare"] };

const server = await serve();
const port = server.address().port;
const engine = engineName === "webkit" ? webkit : chromium;
const launch = engineName === "webkit" ? { headless: true } : { headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] };
const browser = await engine.launch(launch);
const results = [];
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (only.length && !only.includes(name)) continue;
        for (const fx of FX[name] ?? ["plain"]) {
            for (const theme of themes) {
                for (const reduced of motions) {
                    for (let rep = 0; rep < repeat; rep++) {
                        for (const state of states) {
                            const context = await browser.newContext({
                                viewport: { width: 1000, height: 600 },
                                deviceScaleFactor: 1,
                                colorScheme: theme,
                                reducedMotion: reduced ? "reduce" : "no-preference",
                            });
                            const page = await context.newPage();
                            const errors = [];
                            page.on("pageerror", (e) => errors.push(String(e)));
                            let row;
                            try {
                                const qs = new URLSearchParams({ fx, v: "20" });
                                if (theme === "dark") qs.set("dark", "");
                                await page.goto(`http://127.0.0.1:${port}/${state}/probe.html?${qs}`);
                                await page.waitForSelector("body[data-ready]");
                                await wait(page, 600);
                                const renderer = await page.evaluate(() => P.renderer());
                                const r = await cell({ page, D: reduced ? 100 : 200, fx });
                                row = { cell: name, fx, engine: engineName, state, theme, reduced, rep, renderer, ...r, errors };
                            } catch (e) {
                                row = { cell: name, fx, engine: engineName, state, theme, reduced, rep, pass: false, error: String(e).slice(0, 400), errors };
                            } finally {
                                await context.close();
                            }
                            results.push(row);
                            await mkdir(dirname(out), { recursive: true });
                            await writeFile(out, JSON.stringify(results, null, 2));
                            const { cell: _c, engine: _e, state: _s, theme: _t, reduced: _r, errors: _x, renderer: _g, rep: _p, fx: _f, ...brief } = row;
                            console.log(`${row.pass ? "GREEN" : "RED  "} ${name} ${fx} ${engineName} ${state} ${theme}${reduced ? " reduced" : ""} #${rep} ${JSON.stringify(brief).slice(0, 280)}`);
                        }
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
