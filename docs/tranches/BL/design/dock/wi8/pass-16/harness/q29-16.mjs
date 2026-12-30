// q29-16.mjs <port> <out-dir>: question 29's right column, atlas's figure header as production builds it (r-films.vue:
// shape="rounded", 10 px): folded, open, 1 s after the pointer leaves and folded again by a press outside, light and dark, at
// 1440 and scale 2. Chromium, one browser, a context a scheme. Each frame is kept with its dock's corner, its renderer and
// m15/blur15.mjs's blur figure, in <out-dir>/films16.json.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
const HH = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/harness";
const { blurFigure, rendererOf } = await import(`${HH}/m15/blur15.mjs`);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const [port, out] = process.argv.slice(2), sleep = (ms) => new Promise((r) => setTimeout(r, ms)), meta = [];
mkdirSync(out, { recursive: true });
const b = await pw.chromium.launch();
try {
    for (const scheme of ["light", "dark"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/?cell=r-films&scheme=${scheme}`); await p.waitForFunction(() => window.__animReady); await p.mouse.move(2, 880); await sleep(1500);
            const D = "[data-testid=dock]", row = p.locator("[data-testid=row] .a-controls"), nb = () => p.evaluate(() => JSON.stringify(document.querySelector("[data-nb=key]").getBoundingClientRect()));
            const at0 = await nb();
            const shot = async (moment, wanted) => {
                const r = await row.boundingBox(), file = `${out}/films16.${scheme}.${meta.length}.png`;
                await p.screenshot({ path: file, clip: { x: r.x - 16, y: r.y - 16, width: r.width + 32, height: r.height + 32 } });
                const st = await p.evaluate((d) => { const e = document.querySelector(d); return { posture: e.classList.contains("expanded") ? "open" : "folded", corner: getComputedStyle(e.querySelector(":scope > .dock-plate")).borderTopLeftRadius }; }, D);
                const bf = await blurFigure(p, { sel: D }).catch((e) => ({ figure: null, ok: false, why: String(e).slice(0, 80) }));
                meta.push({ file, scheme, moment, wanted, ...st, titleStill: (await nb()) === at0, renderer: rendererOf(b, "chromium"), blur: bf.figure, blurOk: bf.ok, why: bf.why });
            };
            await shot("folded", "folded");
            const f = await p.locator("[data-testid=face]").boundingBox(); await p.mouse.move(f.x + f.width / 2 - 6, f.y + f.height / 2); await p.mouse.move(f.x + f.width / 2, f.y + f.height / 2, { steps: 3 }); await sleep(1200);
            await shot("open", "open"); await p.mouse.move(700, 880, { steps: 3 }); await sleep(1000); await shot("1 s after the pointer leaves", "open");
            await p.mouse.click(700, 880); await sleep(900); await shot("folded again by a press outside", "folded");
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(`${out}/films16.json`, JSON.stringify(meta, null, 1)); for (const m of meta) console.log(JSON.stringify(m)); }
