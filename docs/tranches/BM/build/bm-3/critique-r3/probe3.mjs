// probe3.mjs <chromium|webkit> <out.json>: round 3's critic probe of the settle player on a
// bundle built from the critic's own tree. One browser for the run, a context per cell;
// every context, the browser and the server are closed in `finally`.
//   hidden-end     a settle whose part is hidden (display: none, as v-show hides a panel)
//                  before it lands, and shown again afterwards
//   hidden-start   a settle started while its part is hidden, then shown
//   detached-end   a settle whose node leaves the page before it lands and comes back
//                  (KeepAlive, a Teleport that moves)
//   hidden-dip     the same as hidden-end under Reduce Motion
//   hidden-stop    stop() while the part is hidden
//   idle-start     a settle started after 3 s with no frame asked for: where its first frames
//                  are drawn
//   stale-handle   a handle used again after its own retarget
//   transition     a part whose own stylesheet transitions the property it settles on
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const C = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/critique-r3";
const [ENGINE, OUT] = process.argv.slice(2);
const js = readFileSync(`${C}/out/player-critic.js`);
const HTML = `<!doctype html><html><head><meta charset="utf-8"><script src="/p.js"></script><style>body{margin:0}
#panel{position:absolute;left:40px;top:80px}#b{width:40px;height:40px;background:#888}.moves{transition:translate .3s linear}</style></head>
<body><div id="panel"><div id="b"></div></div></body></html>`;
const server = createServer((req, res) => {
    if (req.url === "/p.js") { res.writeHead(200, { "content-type": "text/javascript" }); return res.end(js); }
    res.writeHead(200, { "content-type": "text/html" }); res.end(HTML);
});
const out = { engine: ENGINE, at: new Date().toISOString(), cells: [] };
let browser;
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
async function cell(name, reduced, fn) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const p = await context.newPage();
        const errors = [];
        p.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await p.goto(origin);
        await p.evaluate(() => {
            const b = document.getElementById("b"), panel = document.getElementById("panel");
            window.H = {
                b, panel,
                wait: (ms) => new Promise((r) => setTimeout(r, ms)),
                frame: () => new Promise((r) => requestAnimationFrame(() => r())),
                opts: (o) => ({ property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240, ...o }),
                x: () => Number.parseFloat(getComputedStyle(b).translate) || 0,
                left: () => Math.round(b.getBoundingClientRect().x - 40),
            };
        });
        out.cells.push({ name, reduced, ...(await p.evaluate(fn)), errors });
    } catch (e) { out.cells.push({ name, reduced, failed: String(e).slice(0, 300) }); }
    finally { await context.close(); }
}
const hiddenEnd = async () => {
    const { b, panel, wait, frame, opts, left } = window.H;
    const run = window.playSpring(b, opts());
    await wait(60);
    panel.style.display = "none";
    await wait(900);
    const whileHidden = { state: run.state(), inline: b.style.translate, playState: run.animation.playState };
    panel.style.display = "";
    await frame(); await frame();
    return { whileHidden, shownAt: left(), rest: 240, inline: b.style.translate, state: run.state() };
};
try {
    browser = await pw[ENGINE].launch({ headless: true });
    out.version = browser.version();
    await cell("hidden-end", false, hiddenEnd);
    await cell("hidden-dip", true, hiddenEnd);
    await cell("hidden-start", false, async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        panel.style.display = "none";
        const run = window.playSpring(b, opts());
        await wait(900);
        panel.style.display = "";
        await frame(); await frame();
        return { shownAt: left(), rest: 240, inline: b.style.translate, state: run.state() };
    });
    await cell("detached-end", false, async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(60);
        panel.remove();
        await wait(900);
        document.body.append(panel);
        await frame(); await frame();
        return { shownAt: left(), rest: 240, inline: b.style.translate, state: run.state() };
    });
    await cell("hidden-stop", false, async () => {
        const { b, panel, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(90);
        panel.style.display = "none";
        run.stop();
        const held = run.state();
        panel.style.display = "";
        await frame(); await frame();
        return { held, shownAt: left(), inline: b.style.translate };
    });
    await cell("visible-end", false, async () => {
        const { b, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(900); await frame();
        return { shownAt: left(), rest: 240, inline: b.style.translate, state: run.state() };
    });
    await cell("idle-start", false, async () => {
        const { b, wait, frame, opts, left } = window.H;
        await wait(3000);
        const run = window.playSpring(b, opts());
        const at0 = { timeline: document.timeline.currentTime, now: performance.now(), currentTime: run.animation.currentTime, value: run.state().value };
        const frames = [];
        for (let i = 0; i < 4; i++) { await frame(); frames.push({ t: +Number(run.animation.currentTime).toFixed(1), x: left() }); }
        return { at0, behind: +(at0.now - at0.timeline).toFixed(1), frames };
    });
    await cell("stale-handle", false, async () => {
        const { b, wait, frame, opts, left } = window.H;
        const run = window.playSpring(b, opts());
        await wait(90);
        const before = run.state();
        const next = run.retarget(300);
        const after = run.state();
        await wait(60);
        const drawn = left();
        const third = run.retarget(100);
        await frame(); await frame();
        return { before, oldHandleAfterRetarget: after, drawnBeforeSecond: drawn, firstKeyframeOfSecond: third.animation.effect.getKeyframes()[0].translate, drawnAfterSecond: left(), liveHandle: next.state() };
    });
    await cell("transition", false, async () => {
        const { b, wait, frame, opts } = window.H;
        b.classList.add("moves");
        const run = window.playSpring(b, opts());
        const seen = [];
        const t0 = performance.now();
        while (performance.now() - t0 < 1100) { await frame(); seen.push({ t: Math.round(performance.now() - t0), x: +window.H.x().toFixed(1) }); }
        let back = 0;
        for (let i = 1; i < seen.length; i++) back = Math.min(back, seen[i].x - seen[i - 1].x);
        return { end: seen.at(-1), largestStepBack: +back.toFixed(1), state: run.state() };
    });
} finally {
    if (browser) await browser.close();
    server.close();
}
writeFileSync(OUT, JSON.stringify(out, null, 1));
for (const c of out.cells) console.log(JSON.stringify(c));
