// mark.mjs <engine> <origin> <out.json>: the loading Button on /display/buttons, per frame, in four
// cells per scheme: a plain press (the work ends at 2.4 s), a press whose work ends 90 ms into the
// enter, a press again 90 ms into the leave, and the plain press under Reduce Motion. Reads the
// Button's width, the label's left edge and the next Button's left edge on every frame, and the
// largest one-frame step of each as a share of the mark's full travel (the width at rest + loading
// minus at rest). The demo's own setTimeout(…, 2400) is held by an init script so the probe ends
// the work when it chooses. One browser, one context per cell, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
const [engine, origin, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch();
const results = {};
const ALL = [
    { name: "plain", end: 2400, again: null, reduce: false },
    { name: "end-in-enter", end: 90, again: null, reduce: false },
    { name: "press-in-leave", end: 600, again: 690, reduce: false },
    { name: "plain-reduced", end: 1200, again: null, reduce: true },
];
// CELLS env: a comma list of cell names to run (all when unset); MARK_CSS: an unlayered sheet added first.
const CELLS = process.env.CELLS ? ALL.filter((c) => process.env.CELLS.split(",").includes(c.name)) : ALL;
try {
    for (const scheme of ["light", "dark"]) {
        for (const cell of CELLS) {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: cell.reduce ? "reduce" : "no-preference" });
            try {
                await context.addInitScript(() => {
                    const st = window.setTimeout.bind(window);
                    window.setTimeout = (fn, ms, ...a) => (ms === 2400 ? ((window.__endWork = fn), 0) : st(fn, ms, ...a));
                });
                const page = await context.newPage();
                await page.goto(origin + "/display/buttons", { waitUntil: "load" });
                await page.waitForTimeout(1500);
                if (process.env.MARK_CSS) await page.addStyleTag({ content: process.env.MARK_CSS });
                const b = page.locator('[data-scenario="button-loading"]');
                await b.scrollIntoViewIfNeeded();
                await page.waitForTimeout(300);
                const rows = await page.evaluate(({ end, again }) => new Promise((done) => {
                    const btn = document.querySelector('[data-scenario="button-loading"]');
                    const next = document.querySelector('[data-scenario="button-disabled"]');
                    const label = [...btn.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
                    const r = document.createRange();
                    const out = [];
                    let t0 = null, ended = false, pressed = false;
                    const tick = (now) => {
                        if (t0 === null) { t0 = now; btn.click(); }
                        const t = now - t0;
                        if (!ended && t >= end && window.__endWork) { ended = true; window.__endWork(); }
                        if (again !== null && !pressed && t >= again) { pressed = true; btn.click(); }
                        r.selectNodeContents(label);
                        const m = btn.querySelector(".button-mark");
                        const ring = btn.querySelector(".glass-dot-ring");
                        out.push({ t: Math.round(t), w: +btn.getBoundingClientRect().width.toFixed(2), lx: +r.getBoundingClientRect().left.toFixed(2), nx: +next.getBoundingClientRect().left.toFixed(2), marks: btn.querySelectorAll(".glass-dot-ring").length, op: m ? +getComputedStyle(m).opacity : null, ringW: ring ? +ring.getBoundingClientRect().width.toFixed(2) : null });
                        if (t < Math.max(end, again ?? 0) + 900) requestAnimationFrame(tick); else done(out);
                    };
                    requestAnimationFrame(tick);
                }), cell);
                const w0 = rows[0].w;
                const travel = Math.max(...rows.map((x) => x.w)) - w0;
                let wStep = 0, lStep = 0, nStep = 0;
                for (let i = 1; i < rows.length; i++) {
                    wStep = Math.max(wStep, Math.abs(rows[i].w - rows[i - 1].w));
                    lStep = Math.max(lStep, Math.abs(rows[i].lx - rows[i - 1].lx));
                    nStep = Math.max(nStep, Math.abs(rows[i].nx - rows[i - 1].nx));
                }
                const full = 24; // the md mark (16) and its gap (8), the full travel the row cures
                results[`${scheme}/${cell.name}`] = { frames: rows.length, w0, maxW: w0 + travel, wStep: +wStep.toFixed(2), wShare: +(wStep / full).toFixed(3), labelStep: +lStep.toFixed(2), nextStep: +nStep.toFixed(2), maxMarks: Math.max(...rows.map((x) => x.marks)), rows };
                const s = results[`${scheme}/${cell.name}`];
                console.log(`${engine} ${scheme} ${cell.name}: frames ${s.frames}, w ${s.w0}→max ${s.maxW.toFixed(2)}, largest step w ${s.wStep} (share ${s.wShare}), label ${s.labelStep}, next ${s.nextStep}, marks at once ≤ ${s.maxMarks}`);
            } finally { await context.close(); }
        }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(results));
