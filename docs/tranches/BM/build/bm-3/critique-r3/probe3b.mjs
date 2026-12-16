// probe3b.mjs <chromium|webkit> <out.json> [player-critic.js|player-fix.js]: a settle on a
// part whose own stylesheet transitions the property it settles on, as a glass part does that
// glides on its row's token for a tap and plays a release. The page loads the cure's built
// sheet, so the clocks are glass's own. One browser, a context per cell, everything closed in
// `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT, BUNDLE = "player-critic.js"] = process.argv.slice(2);
const js = readFileSync(`${L}/critique-r3/out/${BUNDLE}`);
const A = `${L}/builds/demo-cure/assets`;
const css = readdirSync(A).filter((f) => /^index-.*\.css$/.test(f)).map((f) => readFileSync(`${A}/${f}`, "utf8")).join("\n");
const HTML = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/s.css"><script src="/p.js"></script><style>body{margin:0}
#panel{position:absolute;left:40px;top:80px}#b{width:40px;height:40px;background:#888}
.t-translate{transition:translate var(--spring-dock-duration) var(--spring-dock),background-color var(--duration-slow) linear}
.t-scale{transition:scale var(--spring-press-duration) var(--spring-press)}
.t-opacity{transition:opacity var(--duration-normal) var(--ease-standard)}
.t-own{transition:translate 200ms ease}</style></head>
<body><div id="panel"><div id="b"></div></div></body></html>`;
const server = createServer((req, res) => {
    const t = req.url === "/p.js" ? ["text/javascript", js] : req.url === "/s.css" ? ["text/css", css] : ["text/html", HTML];
    res.writeHead(200, { "content-type": t[0] }); res.end(t[1]);
});
const out = { engine: ENGINE, bundle: BUNDLE, at: new Date().toISOString(), cells: [] };
let browser;
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
// Plays one settle and films it: `cls` is the part's own transition, `act` what ends it.
const FILM = async ({ property, cls, from, to, velocity, row, stopAt, hide }) => {
    const b = document.getElementById("b"), panel = document.getElementById("panel");
    const unit = property === "translate" ? (v) => `${v}px 0` : String;
    b.style.setProperty(property, unit(from));
    void getComputedStyle(b)[property];
    if (cls) b.classList.add(cls);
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
            frames.push({ t: +t.toFixed(0), v: +read().toFixed(3), op: +Number(getComputedStyle(b).opacity).toFixed(3) });
            if (t < (hide ? 1500 : 1100)) requestAnimationFrame(tick); else done();
        };
        requestAnimationFrame(tick);
    });
    const held = frames.find((f) => f.held !== undefined)?.held ?? null;
    const rest = held ?? to;
    const after = frames.filter((f) => f.t !== undefined && ended !== null && f.t > ended + 1);
    const away = after.length ? Math.max(...after.map((f) => Math.abs(f.v - rest))) : null;
    const span = Math.abs(to - from) || 1;
    return { endedAt: ended === null ? null : +ended.toFixed(0), rest: +rest.toFixed(3), farthestFromRestAfterEnd: away === null ? null : +away.toFixed(3),
        framesAwayAfterEnd: after.filter((f) => Math.abs(f.v - rest) > span * 0.01).length, firstFramesAfterEnd: after.slice(0, 6).map((f) => [f.t, f.v]), end: frames.at(-1).v, inline: b.style.getPropertyValue(property) };
};
const CELLS = [
    ["land, no transition of its own", false, { property: "translate", from: 0, to: 240, velocity: 900, row: "dock" }],
    ["land, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 900, row: "dock" }],
    ["stop at 90 ms, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 0, row: "dock", stopAt: 90 }],
    ["land, scale on the press row", false, { property: "scale", cls: "t-scale", from: 1, to: 1.2, velocity: 2, row: "press" }],
    ["land, opacity on the normal clock", false, { property: "opacity", cls: "t-opacity", from: 0, to: 1, velocity: 0, row: "present" }],
    ["reduced fade, opacity on the normal clock", true, { property: "opacity", cls: "t-opacity", from: 0, to: 1, velocity: 0, row: "present" }],
    ["reduced dip, translate on the dock row", true, { property: "translate", cls: "t-translate", from: 0, to: 120, velocity: 0, row: "dock" }],
    ["reduced dip, translate on a site's 200 ms", true, { property: "translate", cls: "t-own", from: 0, to: 120, velocity: 0, row: "dock" }],
    ["hidden when it lands", false, { property: "translate", from: 0, to: 240, velocity: 0, row: "dock", hide: true }],
    ["hidden when it lands, translate on the dock row", false, { property: "translate", cls: "t-translate", from: 0, to: 240, velocity: 0, row: "dock", hide: true }],
];
try {
    browser = await pw[ENGINE].launch({ headless: true });
    out.version = browser.version();
    for (const view of [{ w: 1440, h: 900 }, { w: 390, h: 844 }]) for (const [name, reduced, args] of CELLS) {
        const context = await browser.newContext({ viewport: { width: view.w, height: view.h }, reducedMotion: reduced ? "reduce" : "no-preference" });
        try {
            const p = await context.newPage();
            await p.goto(origin);
            await p.waitForTimeout(150);
            out.cells.push({ view: view.w, name, ...(await p.evaluate(FILM, args)) });
        } catch (e) { out.cells.push({ view: view.w, name, failed: String(e).slice(0, 300) }); }
        finally { await context.close(); }
    }
} finally {
    if (browser) await browser.close();
    server.close();
}
writeFileSync(OUT, JSON.stringify(out, null, 1));
for (const c of out.cells) console.log(`${c.view} ${c.name}: ${c.failed ?? `ended ${c.endedAt} ms, rest ${c.rest}, farthest after ${c.farthestFromRestAfterEnd}, ${c.framesAwayAfterEnd} frames away, first ${JSON.stringify(c.firstFramesAfterEnd.slice(0, 4))}, end ${c.end}, inline "${c.inline}"`}`);
