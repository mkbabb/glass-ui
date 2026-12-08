// h2pend11.mjs <port> <engine> <out.json>: MEASURE-11 part H2 (RU-208: "an outlet cell still failing on the rebuilt judge
// is read for cause before any cure"). On the build's preview, w-outlet at 1440 with a fine pointer: the dock opened by a
// hover and folded by a press outside, as p3-fold-outlet-fine does. A MutationObserver on the dock's root records every
// element added to or removed from its subtree whose class names a region (`dock-persistent`, `dock-persistent-end`,
// `dock-run`, `dock-layers`), with its time from the open's start and the dock's posture class then; and each region's
// element is tagged on load, so the read after the open says whether the element the carrier tracked at rest is the one
// it reads in the travel (the carrier opens a new track, `fresh`, when a region's element changes: useDockBody.ts:405-410).
// One browser, one context, closed in a finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [, , port, eng, out] = process.argv;
const engine = eng === "webkit" ? webkit : chromium;
const b = await engine.launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const res = { engine: eng, cells: [] };
try {
    for (const cell of ["w-outlet", "w-g7"]) {
        const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`);
            await page.waitForSelector(`[data-testid=${cell}]`);
            await page.waitForTimeout(800);
            await page.evaluate((sel) => {
                const root = document.querySelector(`[data-testid=${sel}]`);
                window.__ev = [];
                window.__t0 = performance.now();
                let k = 0;
                for (const el of root.querySelectorAll(".dock-persistent, .dock-persistent-end, .dock-run, .dock-layers")) el.dataset.h2 = `rest${k++}`;
                const tag = (n) => n.nodeType === 1 && /dock-(persistent|run|layers)/.test(n.className || "");
                new MutationObserver((ms) => {
                    for (const m of ms) {
                        for (const n of m.addedNodes) if (tag(n)) window.__ev.push({ t: +(performance.now() - window.__t0).toFixed(1), what: "added", cls: n.className, posture: root.className.match(/\b(expanded|collapsed)\b/)?.[1] });
                        for (const n of m.removedNodes) if (tag(n)) window.__ev.push({ t: +(performance.now() - window.__t0).toFixed(1), what: "removed", cls: n.className, h2: n.dataset?.h2, posture: root.className.match(/\b(expanded|collapsed)\b/)?.[1] });
                    }
                }).observe(root, { childList: true, subtree: true });
                window.__regions = () => [...root.querySelectorAll(".dock-persistent, .dock-persistent-end")].map((el) => ({ cls: el.className, h2: el.dataset.h2 ?? "new", w: +el.getBoundingClientRect().width.toFixed(1) }));
            }, cell);
            const before = await page.evaluate(() => window.__regions());
            await page.hover(`[data-testid=${cell}]`);
            await page.waitForTimeout(1200);
            const open = await page.evaluate(() => window.__regions());
            let routed = null;
            if (cell === "w-g7") {
                await page.mouse.move(8, 120);
                await page.evaluate(() => document.querySelector("[data-testid=w-g7-toggle-route]").click());
                await page.waitForTimeout(1200);
                routed = await page.evaluate(() => window.__regions());
            }
            await page.mouse.click(4, 4);
            await page.waitForTimeout(1500);
            const folded = await page.evaluate(() => window.__regions());
            const ev = await page.evaluate(() => window.__ev);
            res.cells.push({ cell, before, open, routed, folded, ev });
        } finally {
            await ctx.close();
        }
    }
} finally {
    await b.close();
}
writeFileSync(out, JSON.stringify(res, null, 1));
for (const c of res.cells) {
    console.log(`${eng} ${c.cell}: rest ${JSON.stringify(c.before.map((r) => r.h2))} open ${JSON.stringify(c.open.map((r) => r.h2))}${c.routed ? ` routed ${JSON.stringify(c.routed.map((r) => r.h2))}` : ""} folded ${JSON.stringify(c.folded.map((r) => r.h2))}`);
    for (const e of c.ev) console.log(`   ${e.t} ms ${e.what} ${e.cls}${e.h2 ? ` (${e.h2})` : ""} [${e.posture}]`);
}
