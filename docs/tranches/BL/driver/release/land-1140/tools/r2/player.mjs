// player.mjs <chromium|webkit> <label>: round 2's witness for the reduced fade, the round 1
// critic's critic-player.mjs but for its paths. The settle player (trees/player/player-<label>)
// under Reduce Motion on an opacity change: stop() and retarget() while the part is off the
// page (as KeepAlive keeps it) or not rendered, and stop() after the fade has landed. The same
// with motion allowed beside it. Light and dark, at 1440 and 390. All closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const [E, LABEL] = process.argv.slice(2);
const js = readFileSync(`${L}/trees/player/player-${LABEL}.js`), css = readFileSync(`${L}/trees/player/player-${LABEL}.css`, "utf8");
const HTML = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/s.css"><script src="/p.js"></script><style>body{margin:0}#panel{position:absolute;left:40px;top:80px}#b{width:40px;height:40px;background:#888}.dim{opacity:.4}</style><div id="panel"><div id="b"></div></div>`;
const server = createServer((req, res) => { const t = req.url === "/p.js" ? ["text/javascript", js] : req.url === "/s.css" ? ["text/css", css] : ["text/html", HTML]; res.writeHead(200, { "content-type": t[0] }); res.end(t[1]); });
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const CELLS = {
    // The part fades in; halfway, its view is put away and the settle is stopped there; the view comes back.
    "stop() off the page, mid fade": async () => {
        const { b, panel, wait, frame, op } = window.H;
        const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from: 0.2, to: 1 });
        await wait(70);
        const drawn = op();
        const away = document.createElement("div"); away.append(panel);
        run.stop();
        const state = run.state();
        document.body.append(panel); await frame(); await frame();
        return { drawn, state, inline: b.style.opacity, shown: op(), holds: Math.abs(op() - drawn) <= 0.15 };
    },
    "stop() not rendered, mid fade": async () => {
        const { b, panel, wait, frame, op } = window.H;
        const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from: 0.2, to: 1 });
        await wait(70);
        const drawn = op();
        panel.style.display = "none";
        run.stop();
        const state = run.state();
        panel.style.display = ""; await frame(); await frame();
        return { drawn, state, inline: b.style.opacity, shown: op(), holds: Math.abs(op() - drawn) <= 0.15 };
    },
    // The fade lands at 1, then the view is put away (KeepAlive's deactivated hook stops every handle).
    "landed at 1, then stop() off the page": async () => {
        const { b, panel, wait, frame, op } = window.H;
        const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from: 0, to: 1 });
        await run.animation.finished; await wait(400);
        const away = document.createElement("div"); away.append(panel);
        const state = run.state();
        run.stop();
        document.body.append(panel); await frame(); await frame();
        return { state, inline: b.style.opacity, shown: op(), holds: Math.abs(op() - 1) <= 0.01 && state.value === 1 };
    },
    // The fade lands at 1; the part is later dimmed by a class with its inline value cleared; stop() then.
    "landed, dimmed by a class, then stop()": async () => {
        const { b, wait, frame, op } = window.H;
        const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from: 0, to: 1 });
        await run.animation.finished; await wait(400);
        b.style.removeProperty("opacity"); b.classList.add("dim"); await frame();
        run.stop();
        b.classList.remove("dim"); await frame(); await frame();
        return { inline: b.style.opacity, shown: op(), holds: Math.abs(op() - 1) <= 0.01 };
    },
    "retarget() off the page, mid fade": async () => {
        const { b, panel, wait, frame, op } = window.H;
        const run = window.playSpring(b, { property: "opacity", format: String, row: "present", from: 1, to: 0.6 });
        await wait(70);
        const away = document.createElement("div"); away.append(panel);
        const next = run.retarget(1);
        document.body.append(panel); await frame();
        const first = op();
        await wait(600);
        return { first, inline: b.style.opacity, shown: op(), holds: first >= 0.55 && Math.abs(op() - 1) <= 0.01 };
    },
};
const out = []; let browser;
try {
    browser = await pw[E].launch({ headless: true });
    for (const scheme of ["light", "dark"]) for (const w of [1440, 390]) for (const reduce of [true, false]) for (const name of Object.keys(CELLS)) {
        const context = await browser.newContext({ viewport: { width: w, height: 844 }, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference" });
        try {
            const page = await context.newPage(); const errors = []; page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
            await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForTimeout(120);
            await page.evaluate(() => { const b = document.getElementById("b"), panel = document.getElementById("panel"); window.H = { b, panel, wait: (ms) => new Promise((r) => setTimeout(r, ms)), frame: () => new Promise((r) => requestAnimationFrame(() => r())), op: () => +(+getComputedStyle(b).opacity).toFixed(3) }; });
            const r = await page.evaluate(CELLS[name]);
            out.push({ engine: E, scheme, w, reduce, name, ...r, errors });
            console.log(`${r.holds ? "GREEN" : "RED  "} ${E} ${scheme} ${w} ${reduce ? "reduce" : "motion"} ${name}: ${JSON.stringify({ drawn: r.drawn, state: r.state, inline: r.inline, shown: r.shown, first: r.first })} ${errors.join()}`);
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
writeFileSync(`${L}/readings/r2/player-${LABEL}-${E}.json`, JSON.stringify(out, null, 1));
