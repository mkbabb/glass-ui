// seam.mjs (round 2: the critic's round 1 seam probe, the page also 0.5 px off, a third point 0.05 px inside) <engine> <port> <out.json> <labels>: the open dock whose run overflows (s=scroll), at a
// device scale of 2, where half a CSS pixel is a device pixel. The run rests where its snap puts
// it, so seat-2 peeks at the clip's leading edge. A real pointer is set at points inside Enlarge's
// box, 0.25 and 0.5 px from its edge, and pressed: which control hovers and which takes the click.
// One browser for the run, a context per cell, both closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [engine, port, out, labelsArg] = process.argv.slice(2);
const base = `http://127.0.0.1:${port}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const result = { engine, when: new Date().toISOString(), cells: [] };
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    for (const label of labelsArg.split(",")) {
        for (const preset of ["cockpit", "house"]) {
            for (const dx of [0, 0.3, 0.5]) {
                for (const off of [-0.5, -0.25, -0.05]) {
                    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
                    try {
                        const page = await ctx.newPage();
                        await page.goto(`${base}/${label}/?c=1&s=scroll&dx=${dx}${preset === "house" ? "&preset=none" : ""}`);
                        await page.waitForFunction(() => window.__cReady === true || !!window.__cError, null, { timeout: 30000 });
                        await page.mouse.move(700, 600);
                        await page.evaluate(() => document.querySelector(".glass-dock .dock-layers > .dock-run").scrollBy({ left: 70, behavior: "instant" }));
                        await sleep(900);
                        const g = await page.evaluate(() => {
                            const e = document.querySelector('[data-c="enlarge"]').getBoundingClientRect();
                            const d = document.querySelector(".glass-dock").getBoundingClientRect();
                            const r = document.querySelector(".glass-dock .dock-layers > .dock-run").getBoundingClientRect();
                            window.__ev = [];
                            const name = (t) => t.closest?.("[data-c]")?.dataset.c ?? (t.classList?.contains("dock-run") ? "run" : t.className?.toString().split(" ")[0] || t.tagName);
                            for (const type of ["pointerover", "click"]) document.addEventListener(type, (ev) => window.__ev.push([type, name(ev.target)]), true);
                            return { right: e.right, runLeft: r.left, y: d.top + d.height / 2 };
                        });
                        const x = g.right + off;
                        await page.mouse.move(x, g.y);
                        await sleep(60);
                        await page.mouse.down();
                        await page.mouse.up();
                        await sleep(60);
                        const ev = await page.evaluate(() => window.__ev);
                        const cell = { label, preset, dx, off, x, enlargeRight: g.right, runLeft: g.runLeft, hover: ev.filter((e) => e[0] === "pointerover").map((e) => e[1]).slice(-1)[0] ?? null, click: ev.filter((e) => e[0] === "click").map((e) => e[1])[0] ?? null };
                        result.cells.push(cell);
                        console.log(JSON.stringify(cell));
                    } catch (e) {
                        result.cells.push({ label, preset, dx, off, error: String(e) });
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
    }
} finally {
    await browser?.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
