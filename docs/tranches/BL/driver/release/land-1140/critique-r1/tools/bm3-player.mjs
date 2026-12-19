// bm3-player.mjs <chromium|webkit> <label>[,<label>...] [--executable <path>]: the 11.4.0
// landing's witness for BM-3's two player fixes, built from the BM-3 round 3 critic's probes
// (probe3.mjs, probe3b.mjs) on the bundle tools/build-player.sh makes from the tree
// (trees/player/player-<label>.{js,css}: the player and glass's motion tokens). Light and
// dark, at 1440 and 390; each cell under the motion it names.
//   B9, a settle that ends while its part is not rendered: hidden before it lands, hidden
//   before it starts, taken off the page and put back, stop() while hidden, and the dip of the
//   first under Reduce Motion. Holds when the part shows again where the handle says it is.
//   B10, a part whose own sheet transitions the property it settles on: a landing and a
//   stop() on the dock row's translate, a landing on the press row's scale and on the normal
//   clock's opacity, the reduced fade and the reduced dips. Holds when no frame after the end
//   stands more than 1 % of the travel from the rest.
// One browser per label, a context per cell, every context, the browser and the server closed
// in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const argv = process.argv.slice(2);
const ENGINE = argv[0];
const LABELS = argv[1].split(",");
const exe = argv.includes("--executable") ? argv[argv.indexOf("--executable") + 1] : undefined;
const tag = argv.includes("--tag") ? argv[argv.indexOf("--tag") + 1] : ENGINE;

const STYLE = `body{margin:0}#panel{position:absolute;left:40px;top:80px}#b{width:40px;height:40px;background:#888}
.t-translate{transition:translate var(--spring-dock-duration) var(--spring-dock),background-color var(--duration-slow) linear}
.t-scale{transition:scale var(--spring-press-duration) var(--spring-press)}
.t-opacity{transition:opacity var(--duration-normal) var(--ease-standard)}
.t-own{transition:translate 200ms ease}`;

// One settle filmed on every frame (probe3b's): `cls` is the part's own transition.
const FILM = async ({ property, cls, from, to, velocity, row, stopAt, hide }) => {
    const b = document.getElementById("b"), panel = document.getElementById("panel");
    const unit = property === "translate" ? (v) => `${v}px 0` : String;
    b.style.setProperty(property, unit(from));
    void getComputedStyle(b)[property];
    if (cls) b.classList.add(cls);
    // The part's own transition as the page resolves it: a cell whose clock is 0 s (the dock
    // row under Reduce Motion) has none to replay.
    const cs = getComputedStyle(b);
    const ownClock = cls ? `${cs.transitionProperty} ${cs.transitionDuration}` : null;
    const read = () => { const v = getComputedStyle(b)[property]; return v === "none" ? (property === "scale" ? 1 : 0) : Number.parseFloat(v); };
    const frames = [];
    const t0 = performance.now();
    const run = window.playSpring(b, { property, format: unit, row, from, to, velocity });
    let ended = null;
    run.animation.finished.then(() => (ended = performance.now() - t0), () => {});
    if (stopAt) setTimeout(() => { run.stop(); ended = performance.now() - t0; frames.push({ held: run.state().value }); }, stopAt);
    if (hide) { setTimeout(() => (panel.style.display = "none"), 60); setTimeout(() => (panel.style.display = ""), 900); }
    await new Promise((done) => {
        const tick = () => {
            const t = performance.now() - t0;
            frames.push({ t: +t.toFixed(0), v: +read().toFixed(3) });
            if (t < (hide ? 1500 : 1100)) requestAnimationFrame(tick); else done();
        };
        requestAnimationFrame(tick);
    });
    const held = frames.find((f) => f.held !== undefined)?.held ?? null;
    const rest = held ?? to;
    const after = frames.filter((f) => f.t !== undefined && ended !== null && f.t > ended + 1 && (!hide || f.t > 905));
    const span = Math.abs(to - from) || 1;
    const away = after.filter((f) => Math.abs(f.v - rest) > span * 0.01);
    return { ownClock, endedAt: ended === null ? null : +ended.toFixed(0), rest: +rest.toFixed(3), framesAwayAfterEnd: away.length,
        farthest: after.length ? +Math.max(...after.map((f) => Math.abs(f.v - rest))).toFixed(3) : null,
        firstAfterEnd: after.slice(0, 5).map((f) => [f.t, f.v]), end: frames.at(-1).v, inline: b.style.getPropertyValue(property),
        holds: ended !== null && away.length === 0 };
};

// probe3's cells, each judged on where the part shows again.
const HIDDEN = {
    "hidden before it lands": async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(60);
        panel.style.display = "none";
        await wait(900);
        const state = run.state();
        panel.style.display = "";
        await frame(); await frame();
        return { state, shownAt: left(), inline: b.style.translate, holds: Math.abs(left() - state.value) <= 1 && Math.abs(state.value - 240) <= 1 };
    },
    "hidden before it starts": async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        panel.style.display = "none";
        const run = window.playSpring(b, opts());
        await wait(900);
        panel.style.display = "";
        await frame(); await frame();
        const state = run.state();
        return { state, shownAt: left(), inline: b.style.translate, holds: Math.abs(left() - 240) <= 1 };
    },
    "taken off the page and put back": async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(60);
        panel.remove();
        await wait(900);
        document.body.append(panel);
        await frame(); await frame();
        const state = run.state();
        return { state, shownAt: left(), inline: b.style.translate, holds: Math.abs(left() - 240) <= 1 };
    },
    "stop() while hidden": async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(90);
        panel.style.display = "none";
        run.stop();
        const held = run.state();
        panel.style.display = "";
        await frame(); await frame();
        return { held, shownAt: left(), inline: b.style.translate, holds: held.value > 20 && Math.abs(left() - held.value) <= 1 };
    },
};

const CELLS = [
    ...Object.keys(HIDDEN).map((name) => ["B9", name, false, null]),
    ["B9", "hidden before it lands", true, null],
    ["B9", "film: hidden when it lands, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 0, row: "dock", hide: true }],
    ["B10", "land, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 900, row: "dock" }],
    ["B10", "stop at 90 ms, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 0, row: "dock", stopAt: 90 }],
    ["B10", "land, scale on the press row", false, { property: "scale", cls: "t-scale", from: 1, to: 1.2, velocity: 2, row: "press" }],
    ["B10", "land, opacity on the normal clock", false, { property: "opacity", cls: "t-opacity", from: 0, to: 1, velocity: 0, row: "present" }],
    ["B10", "reduced fade, opacity on the normal clock", true, { property: "opacity", cls: "t-opacity", from: 0, to: 1, velocity: 0, row: "present" }],
    ["B10", "reduced dip, translate on the dock row", true, { property: "translate", cls: "t-translate", from: 0, to: 120, velocity: 0, row: "dock" }],
    ["B10", "reduced dip, translate on a site's 200 ms", true, { property: "translate", cls: "t-own", from: 0, to: 120, velocity: 0, row: "dock" }],
    ["control", "land, no transition of its own", false, { property: "translate", from: 0, to: 240, velocity: 900, row: "dock" }],
];

const out = { engine: ENGINE, at: new Date().toISOString(), runs: [] };
for (const label of LABELS) {
    const js = readFileSync(`${L}/trees/player/player-${label}.js`);
    const css = readFileSync(`${L}/trees/player/player-${label}.css`, "utf8");
    const HTML = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/s.css"><script src="/p.js"></script><style>${STYLE}</style></head><body><div id="panel"><div id="b"></div></div></body></html>`;
    const server = createServer((req, res) => {
        const t = req.url === "/p.js" ? ["text/javascript", js] : req.url === "/s.css" ? ["text/css", css] : ["text/html", HTML];
        res.writeHead(200, { "content-type": t[0] });
        res.end(t[1]);
    });
    await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
    const origin = `http://127.0.0.1:${server.address().port}`;
    const run = { label, cells: [] };
    let browser;
    try {
        browser = await pw[ENGINE].launch({ headless: true, ...(exe ? { executablePath: exe } : {}) });
        run.version = browser.version();
        for (const scheme of ["light", "dark"])
            for (const view of [{ w: 1440, h: 900 }, { w: 390, h: 844 }])
                for (const [item, name, reduced, film] of CELLS) {
                    const context = await browser.newContext({ viewport: { width: view.w, height: view.h }, colorScheme: scheme, reducedMotion: reduced ? "reduce" : "no-preference" });
                    try {
                        const p = await context.newPage();
                        const errors = [];
                        p.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                        await p.goto(origin);
                        await p.waitForTimeout(150);
                        await p.evaluate(() => {
                            const b = document.getElementById("b"), panel = document.getElementById("panel");
                            window.H = {
                                b, panel,
                                wait: (ms) => new Promise((r) => setTimeout(r, ms)),
                                frame: () => new Promise((r) => requestAnimationFrame(() => r())),
                                opts: (o) => ({ property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240, ...o }),
                                left: () => Math.round(b.getBoundingClientRect().x - 40),
                            };
                        });
                        const r = film ? await p.evaluate(FILM, film) : await p.evaluate(HIDDEN[name]);
                        run.cells.push({ item, name, reduced, scheme, view: view.w, ...r, errors });
                    } catch (e) {
                        run.cells.push({ item, name, reduced, scheme, view: view.w, holds: false, failed: String(e).slice(0, 300) });
                    } finally {
                        await context.close();
                    }
                }
    } finally {
        if (browser) await browser.close();
        server.close();
    }
    out.runs.push(run);
    const by = {};
    for (const c of run.cells) { by[c.item] ??= [0, 0]; by[c.item][1]++; if (c.holds) by[c.item][0]++; }
    console.log(`${label} ${ENGINE} ${run.version}: ${Object.entries(by).map(([k, [h, n]]) => `${k} ${h} of ${n}`).join(", ")}`);
    for (const c of run.cells.filter((c) => !c.holds)) console.log(`  red ${c.item} ${c.view} ${c.scheme} ${c.name}: ${c.failed ?? JSON.stringify({ shownAt: c.shownAt, state: c.state ?? c.held, away: c.framesAwayAfterEnd, first: c.firstAfterEnd })}`);
}
writeFileSync(`${L}/critique-r1/readings/bm3-player-${tag}.json`, JSON.stringify(out, null, 1));
