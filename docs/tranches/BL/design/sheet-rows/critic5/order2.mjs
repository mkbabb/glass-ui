// order2.mjs (order.mjs with each animation's start and current time, and the computed transforms) <engine> <port> <label> <out.json>: one open of the bottom sheet and of the right
// sheet, each frame reading the plate's edge, the frost sampler's, then the plate's again in
// one rAF callback: whether the gap between the two moves with the read order. One browser,
// a context per cell, closed in a finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, port, label, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = [];
try {
    for (const s of ["bot", "side"]) {
        const ctx = await browser.newContext({ viewport: { width: s === "side" ? 1024 : 390, height: 844 }, hasTouch: true });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&s=${s}`);
            await page.waitForFunction(() => window.__cReady === true);
            const rows = await page.evaluate((side) => new Promise((done) => {
                const key = side === "side" ? "left" : "top";
                const rows = [];
                const t0 = performance.now();
                const tick = () => {
                    const p = document.querySelector('[data-slot="sheet-content"]');
                    const h = document.querySelector('[data-slot="glass-graded-halo"]');
                    if (p && h) {
                        const a = p.getBoundingClientRect()[key];
                        const b = h.getBoundingClientRect()[key];
                        const c = p.getBoundingClientRect()[key];
                        const d = h.getBoundingClientRect()[key];
                        rows.push({ t: Math.round(performance.now() - t0), plate1: +a.toFixed(2), halo1: +b.toFixed(2), plate2: +c.toFixed(2), halo2: +d.toFixed(2), pa: p.getAnimations().map((x) => [x.startTime, x.currentTime].map((v) => v == null ? null : +Number(v).toFixed(3)).join("@")).join(","), ha: h.getAnimations().map((x) => [x.startTime, x.currentTime].map((v) => v == null ? null : +Number(v).toFixed(3)).join("@")).join(","), hs: getComputedStyle(h).transform.slice(0, 60), ps: getComputedStyle(p).transform.slice(0, 60), htr: getComputedStyle(h).transitionProperty + "/" + getComputedStyle(h).transitionDuration, hpos: getComputedStyle(h).position + " " + h.style.top });
                    }
                    if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                    else done(rows);
                };
                window.__c.open.value = true;
                requestAnimationFrame(tick);
            }), s);
            res.push({ s, rows });
            const moving = rows.filter((r) => r.plate1 !== r.plate2 || Math.abs(r.halo1 - r.plate1) > 0.05);
            console.log(s, "frames", rows.length, "frames where a second read of the plate differs:", rows.filter((r) => r.plate1 !== r.plate2).length, "largest halo1-plate1:", Math.max(0, ...rows.map((r) => Math.abs(r.halo1 - r.plate1))).toFixed(2), "largest halo2-plate2:", Math.max(0, ...rows.map((r) => Math.abs(r.halo2 - r.plate2))).toFixed(2), JSON.stringify(moving.slice(0, 4)));
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 1));
