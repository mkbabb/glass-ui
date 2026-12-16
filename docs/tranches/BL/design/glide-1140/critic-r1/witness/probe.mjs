// The critic's real-time cells, read on trees/harness-<state>/probe.html with the real clock
// and real frames (no seeking). One browser per run, a new context per cell, each closed in a
// finally; the static server stops on exit. Run through the guard:
//   guarded -- node probe.mjs chromium --states c1stack,c1cure
//   guarded --exclusive webkit -- node probe.mjs webkit --states c1stack,c1cure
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
const states = flag("states", "c1stack,c1cure").split(",");
const themes = flag("themes", "light").split(",");
const only = flag("cells", "").split(",").filter(Boolean);
const out = resolve(here, flag("out", `../readings/probe-${engineName}.json`));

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

/** Frames strictly between two places, and whether it ever moves back or past. */
function travel(frames, from, to) {
    const xs = frames.map(([, x]) => x);
    const dir = Math.sign(to - from);
    const between = xs.filter((x) => (x - from) * dir > 0.5 && (to - x) * dir > 0.5).length;
    const past = r2(Math.max(...xs.map((x) => (x - to) * dir)));
    const landedAt = frames.find(([, x], i) => xs.slice(i).every((y) => Math.abs(y - to) <= 0.5))?.[0] ?? null;
    return { between, past, landedAt: landedAt === null ? null : r2(landedAt) };
}

const cells = {
    // A set after quiet, read in real time: frames between, never past, landed, and the pace and
    // travel mark gone once it rests.
    async set({ page, D }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        const { frames } = await page.evaluate(() => P.run(600, [[0, 80]]));
        const after = await page.evaluate(() => P.state());
        return { ...travel(frames, from, to), after, pass: travel(frames, from, to).between >= 2 && !after.travel && !after.paceMs };
    },
    // A 20 Hz writer on timers for 1 s, read on real frames: holds and largest step after D, and
    // the pace cleared 600 ms after the stream stops.
    async stream20({ page, D }) {
        const writes = [];
        for (let k = 0; k * 50 <= 1000; k++) writes.push([k * 50, 20 + 0.05 * (k + 1) * 50]);
        const { frames, writes: done } = await page.evaluate((w) => P.run(1600, w), writes);
        const ppu = await page.evaluate(() => (P.x(100) - P.x(0)) / 100);
        const last = done[done.length - 1][0];
        const st = steps(frames).filter(([t]) => t >= D + 60 && t <= last);
        const holds = st.filter(([, s]) => Math.abs(s) < 0.05).length;
        const dts = frames.slice(1).map(([t], i) => t - frames[i][0]);
        const meanFrame = dts.reduce((a, b) => a + b, 0) / dts.length;
        const own = r2(0.05 * ppu * meanFrame);
        const maxStep = r2(Math.max(...st.map(([, s]) => s)));
        const after = await page.evaluate(() => P.state());
        return { holds, frames: st.length, maxStep, ownAdvance: own, meanFrameMs: r2(meanFrame), after, pass: holds === 0 && maxStep <= own + 1 && !after.paceMs };
    },
    // A writer on every frame for 1 s: holds after D, and the pace cleared after it stops.
    async display({ page, D }) {
        const { frames } = await page.evaluate(() => P.run(1000, [], { from: 20, speed: 0.05 }));
        const st = steps(frames).filter(([t]) => t >= D + 50);
        const holds = st.filter(([, s]) => Math.abs(s) < 0.05).length;
        const maxStep = r2(Math.max(...st.map(([, s]) => s)));
        const minStep = r2(Math.min(...st.map(([, s]) => s)));
        await wait(page, 600);
        const after = await page.evaluate(() => P.state());
        return { holds, frames: st.length, maxStep, minStep, after, pass: holds === 0 && !after.paceMs };
    },
    // Presets to 80 and back to 20 50 ms later; then, at rest, the slider's box narrows by 80 px.
    // Read: the pace left on the root at rest, and whether the thumb lands with the narrowed
    // track (as with no write before it) or glides behind it.
    async backResize({ page }) {
        const { frames } = await page.evaluate(() => P.run(600, [[0, 80], [50, 20]]));
        const rest = await page.evaluate(() => P.state());
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = await page.evaluate(() => P.x(20));
        return { backFrames: frames.length, rest, resize: { from: before, to, ...travel(rf, before, to) }, pass: !rest.paceMs && travel(rf, before, to).between === 0 };
    },
    // A stream of 20 Hz writes for 300 ms while the slider's box is `display: none` (a closed
    // panel), then shown; at rest, the box narrows by 80 px. Read: the pace left on the root,
    // and whether the thumb lands with the narrowed track or glides behind it.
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
        return { rest, resize: { from: before, to, ...travel(rf, before, to) }, pass: !rest.paceMs && travel(rf, before, to).between === 0 };
    },
    // The same narrowing with no write before it: the control.
    async resize({ page }) {
        const before = await page.evaluate(() => P.centre());
        await page.evaluate(() => P.width(240));
        const { frames: rf } = await page.evaluate(() => P.run(300));
        const to = await page.evaluate(() => P.x(20));
        return { resize: { from: before, to, ...travel(rf, before, to) }, pass: travel(rf, before, to).between === 0 };
    },
    // A write that changes the page's array in place.
    async inplace({ page }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        await page.evaluate(() => P.setInPlace(80));
        const { frames } = await page.evaluate(() => P.run(400));
        frames.unshift([-1, from]);
        return { ...travel(frames, from, to), pass: travel(frames, from, to).between >= 2 };
    },
    // value.js's channel slider rule: a set after quiet.
    async valuejs({ page }) {
        const from = await page.evaluate(() => P.centre());
        const to = await page.evaluate(() => P.x(80));
        const { frames } = await page.evaluate(() => P.run(500, [[0, 80]]));
        const st = await page.evaluate(() => P.state());
        return { ...travel(frames, from, to), thumbTransition: st.thumbTransition, pass: travel(frames, from, to).between >= 2 };
    },
    // eddiediff: a level set by a press on a count (a commit after quiet), then a key step the
    // model does not take up, then its commit 600 ms on.
    async edd({ page }) {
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
        return { press, thumbTransition, key: { preview, largestMoveFromLevel3Px: keyMoved }, commit, pass: press.between >= 2 && commit.between >= 2 };
    },
    // A 20 Hz stream for 600 ms, then a mouse press on the thumb and a 60 px move over 12
    // frames: the thumb under the pointer on each frame.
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
    // A set to 80 after quiet; 60 ms into its glide a mouse press on the thumb where it is
    // drawn, then a 60 px move left over 12 frames: the thumb under the pointer on each frame.
    async grabMidSet({ page }) {
        await page.evaluate(() => P.run(60, [[0, 80]]));
        const box = await page.locator(".slider-thumb").boundingBox();
        const y = box.y + box.height / 2;
        let x = box.x + box.width / 2;
        await page.mouse.move(x, y);
        const value = await page.evaluate(() => P.x(80));
        await page.mouse.down();
        const atDown = await page.evaluate(() => P.state());
        const atEvent = await page.evaluate(() => P.down());
        const pressOffset = r2(atEvent.centre - atEvent.x);
        const press = [];
        for (let i = 0; i < 4; i++) {
            await page.evaluate(() => new Promise((ok) => requestAnimationFrame(ok)));
            press.push(r2((await page.evaluate(() => P.centre())) - x));
        }
        const off = [];
        for (let i = 0; i < 12; i++) {
            x -= 5;
            await page.mouse.move(x, y);
            await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
            off.push(r2((await page.evaluate(() => P.centre())) - x));
        }
        await page.mouse.up();
        const worst = Math.max(...off.map(Math.abs));
        const drift = Math.max(...press.concat(off).map((o) => Math.abs(o - pressOffset)));
        return { pressedAt: r2(box.x + box.width / 2), valueAt: value, thumbAtPressEventMinusPointer: pressOffset, pressFramesOffsetPx: press, offsetsPx: off, driftFromPressPx: r2(drift), pass: drift <= 1 };
    },
    // At rest, a press on the track 60 px ahead of the thumb, then a move of 5 px every two
    // frames from the first frame on: where the thumb sits against the pointer.
    async trackPressDrag({ page }) {
        const box = await page.locator(".slider-thumb").boundingBox();
        const y = box.y + box.height / 2;
        let x = box.x + box.width / 2 + 60;
        await page.mouse.move(x, y);
        await page.mouse.down();
        const off = [];
        for (let i = 0; i < 10; i++) {
            x += 5;
            await page.mouse.move(x, y);
            await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
            off.push(r2((await page.evaluate(() => P.centre())) - x));
        }
        await page.mouse.up();
        const worst = Math.max(...off.map(Math.abs));
        return { offsetsPx: off, worst: r2(worst), pass: worst <= 1 };
    },
    // The display writer's steps, frame by frame, for the record.
    async displaySteps({ page }) {
        const { frames, writes } = await page.evaluate(() => P.run(600, [], { from: 20, speed: 0.05 }));
        const st = steps(frames).filter(([t]) => t >= 250);
        return { steps: st.slice(0, 40).map(([t, s]) => [r2(t), s]), pass: true };
    },
    // A display-rate stream for 300 ms, stopped; 40 ms on, a key step: it travels on the set's
    // clock, not on a pace left behind.
    async keyAfterStream({ page, D }) {
        await page.evaluate(() => P.run(300, [], { from: 20, speed: 0.05 }));
        await wait(page, 40);
        await page.focus(".slider-thumb");
        await page.keyboard.press("ArrowRight");
        const st = await page.evaluate(() => P.state());
        const ms = st.running.find((a) => a.p === "translate")?.ms ?? null;
        return { state: st, pass: ms !== null && Math.abs(ms - D) < 1 };
    },
};

const server = await serve();
const port = server.address().port;
const engine = engineName === "webkit" ? webkit : chromium;
const browser = await engine.launch({ headless: true });
const results = [];
const FX = { valuejs: "valuejs", edd: "edd" };
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (only.length && !only.includes(name)) continue;
        for (const theme of themes) {
            for (const reduced of [false, true]) {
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
                        const qs = new URLSearchParams({ fx: FX[name] ?? "plain", v: "20" });
                        if (theme === "dark") qs.set("dark", "");
                        await page.goto(`http://127.0.0.1:${port}/${state}/probe.html?${qs}`);
                        await page.waitForSelector("body[data-ready]");
                        await wait(page, 600);
                        const r = await cell({ page, D: reduced ? 100 : 200 });
                        row = { cell: name, engine: engineName, state, theme, reduced, ...r, errors };
                    } catch (e) {
                        row = { cell: name, engine: engineName, state, theme, reduced, pass: false, error: String(e).slice(0, 400), errors };
                    } finally {
                        await context.close();
                    }
                    results.push(row);
                    await mkdir(dirname(out), { recursive: true });
                    await writeFile(out, JSON.stringify(results, null, 2));
                    const { cell: _c, engine: _e, state: _s, theme: _t, reduced: _r, errors: _x, frames: _f, ...brief } = row;
                    console.log(`${row.pass ? "GREEN" : "RED  "} ${name} ${engineName} ${state} ${theme}${reduced ? " reduced" : ""} ${JSON.stringify(brief).slice(0, 300)}`);
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
