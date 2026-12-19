// fade.mjs <chromium|webkit> <label,...>: the critic's round 2 witness for the reduced fade's
// clock. On the page, a stop() or a retarget() mid fade must write or start from the opacity
// the page draws at that moment: the handle now reads its value off the fade's own clock
// (`progress`), and the page draws the eased fade. Each cell reads the page's opacity, then
// stops or retargets in the same task and reads again. Under Reduce Motion and with motion
// allowed, light and dark, at 1440 and 390. One browser, a context per cell, both closed in
// `finally`; the server stops on exit.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const [E, LABELS] = process.argv.slice(2);
const files = {};
for (const l of LABELS.split(",")) files[l] = { js: readFileSync(`${L}/trees/c2-out/player-${l}.js`), css: readFileSync(`${L}/trees/c2-out/player-${l}.css`, "utf8") };
const html = (l) => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/${l}/s.css"><script src="/${l}/p.js"></script><style>body{margin:0}#b{position:absolute;left:40px;top:80px;width:40px;height:40px;background:#888}</style><div id="b"></div>`;
const server = createServer((req, res) => {
    const [, l, f] = req.url.split("/");
    const t = f === "p.js" ? ["text/javascript", files[l].js] : f === "s.css" ? ["text/css", files[l].css] : ["text/html", html(l)];
    res.writeHead(200, { "content-type": t[0] }); res.end(t[1]);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
// Each cell: [name, from, to, at (ms into the fade), action]
const CELLS = [];
for (const at of [30, 60, 90, 120]) {
    CELLS.push([`stop() in, at ${at} ms`, 0, 1, at, "stop"]);
    CELLS.push([`stop() out, at ${at} ms`, 1, 0.2, at, "stop"]);
    CELLS.push([`retarget() in, at ${at} ms`, 0, 1, at, "retarget"]);
}
const out = []; let browser;
try {
    browser = await pw[E].launch({ headless: true });
    for (const label of LABELS.split(",")) for (const scheme of ["light", "dark"]) for (const w of [1440, 390]) for (const reduce of [true, false]) {
        const context = await browser.newContext({ viewport: { width: w, height: 844 }, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference" });
        try {
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${server.address().port}/${label}/`);
            for (const [name, from, to, at, action] of CELLS) {
                const r = await page.evaluate(async ([from, to, at, action]) => {
                    const b = document.getElementById("b");
                    b.getAnimations().forEach((a) => a.cancel()); b.style.removeProperty("opacity");
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from, to });
                    while (Number(run.animation.currentTime ?? 0) < at) await new Promise((r) => requestAnimationFrame(r));
                    const t = Number(run.animation.currentTime);
                    const before = Number(getComputedStyle(b).opacity);
                    const state = run.state().value;
                    let next = null;
                    if (action === "stop") run.stop(); else next = run.retarget(0.5);
                    const after = Number(getComputedStyle(b).opacity);
                    const inline = b.style.opacity;
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    const later = Number(getComputedStyle(b).opacity);
                    next?.stop();
                    return { t, before, state, after, inline, later };
                }, [from, to, at, action]);
                const jump = Math.abs(r.after - r.before);
                const holds = jump <= 0.02;
                out.push({ engine: E, label, scheme, w, reduce, name, ...r, jump, holds });
                console.log(`${holds ? "GREEN" : "RED  "} ${E} ${label} ${scheme} ${w} ${reduce ? "reduce" : "motion"} ${name}: t=${r.t.toFixed(1)} drawn ${r.before.toFixed(3)} state ${r.state.toFixed(3)} after ${r.after.toFixed(3)} (jump ${jump.toFixed(3)}) inline=${r.inline} next frames ${r.later.toFixed(3)}`);
            }
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
writeFileSync(`${L}/critique-r2/readings/fade-${E}.json`, JSON.stringify(out, null, 1));
