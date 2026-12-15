// h4lines12.mjs <port> <out.json> [--engine chromium|webkit]: MEASURE-12 part H.4 (RU-272 as amended M2, RU-270 as
// amended M3). On a demo build planted with m12/plant12.py's diag-carrier, per sync of the carrier (window.__h12): whether
// `readLines` ran, whether the face it walks was null, its leaves (count, tallest span) and the flag it set; the corner
// `restRadius` read with the `--dock-plate-cross-px` it read through and the box that sync holds; and the cross the sync
// writes later (`out`). Cells: w-xf (collapse=false) at mount and through its four face swaps (Layers, Type, Media,
// Assets, each by a click and a settle), w-speedtest (collapse=false) at mount and 3 s on, w-tallrow mounted, at 1440 by
// 900 fine; and w-xf at 390 coarse. One browser, a context per cell, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, outFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const take = (p) => p.evaluate(() => { const l = window.__h12 ?? []; window.__h12 = []; return l.filter((e) => e.k === "sync" || e.k === "out"); });
const brief = (l) => l.map((e) => e.k === "out" ? { k: "out", t: +e.t.toFixed(1), cross: e.cross } : { k: "sync", t: +e.t.toFixed(1), reason: e.reason, lines: e.lines, faceNull: e.faceNull, flag: e.flag, leaves: e.leaves ? { n: e.leaves.n, tallest: e.leaves.tallest.map((x) => +x.toFixed(2)), spans: e.leaves.spans.map((s) => s.map((x) => +x.toFixed(1))) } : null, rNext: +e.rNext.toFixed(2), cap: e.cap === null ? null : +(+e.cap).toFixed(2), crossVar: e.crossVar, h: +e.h.toFixed(2), posture: e.posture });
try {
    for (const [cell, steps, vp] of [
        ["w-xf", ["w-xf-layers", "w-xf-type", "w-xf-media", "w-xf-assets"], { width: 1440, height: 900 }],
        ["w-xf", ["w-xf-layers", "w-xf-type", "w-xf-media", "w-xf-assets"], { width: 390, height: 844, coarse: true }],
        ["w-speedtest", [], { width: 1440, height: 900 }],
        ["w-tallrow", [], { width: 1440, height: 900 }],
    ]) {
        const c = await b.newContext({ viewport: { width: vp.width, height: vp.height }, ...(vp.coarse ? { hasTouch: true, ...(engine === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`);
            await p.waitForSelector(`[data-testid=${cell}]`, { timeout: 20000 }); await sleep(1500);
            const rec = { cell, vp, mount: brief(await take(p)), swaps: [] };
            for (const s of steps) {
                if (vp.coarse) await p.locator(`[data-testid=${s}]`).tap(); else await p.locator(`[data-testid=${s}]`).click();
                await sleep(1200);
                const dock = await p.evaluate((cell) => { const d = document.querySelector(`[data-testid=${cell}]`); const r = d.getBoundingClientRect(); const pl = d.querySelector(":scope > .dock-plate"); return { lines: d.hasAttribute("data-dock-lines"), corner: getComputedStyle(pl).borderTopLeftRadius, cross: +r.height.toFixed(2), crossVar: d.style.getPropertyValue("--dock-plate-cross-px") }; }, cell);
                rec.swaps.push({ to: s, log: brief(await take(p)), rest: dock });
            }
            if (!steps.length) { await sleep(3000); rec.after = brief(await take(p)); }
            out.push(rec);
            const all = [rec.mount, ...rec.swaps.map((x) => x.log), rec.after ?? []].flat().filter((e) => e.k === "sync");
            console.log(`${cell} ${vp.width}${vp.coarse ? " coarse" : ""}: ${all.length} syncs, readLines ran on ${all.filter((e) => e.lines).length}, face null on ${all.filter((e) => e.lines && e.faceNull).length} of those; flag ${[...new Set(all.map((e) => e.flag))].join("/")}; ` + rec.swaps.map((x) => `${x.to}: lines ${x.rest.lines} corner ${x.rest.corner} cross ${x.rest.cross} (syncs ${x.log.filter((e) => e.k === "sync").map((e) => `${e.reason}:${e.lines ? (e.faceNull ? "null" : "walked") : "-"} r${e.rNext}/var ${e.crossVar}/h ${e.h}`).join(", ")}; out ${x.log.filter((e) => e.k === "out").map((e) => e.cross).join(",")})`).join(" | "));
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
