// mark.mjs <engine> <origin> <out.json>: the loading Button on /display/buttons, per frame, on
// schedules the build seat's six cells did not run. Adapted from tools/r2/mark.mjs.
// Each cell is a list of events in ms from the first press ("press" clicks the Button, "end" runs
// the demo's held 2400 ms timeout). Cells, each light and dark:
//   second-press        end 600, press again at 1300 after the leave is done, end 1900
//   triple              end 90 (in the enter), press 200 (in that leave), end 700
//   press-at-leave-end  end 600, press 748 (the leave's last frames)
//   sm-press-in-leave   data-size="sm" (gap 4 px), end 600, press 690
//   phone-press-in-leave  viewport 390 (gap 4 px at md), end 600, press 690
//   second-press-reduced, triple-reduced (end 60, press 120, end 600), sm-plain-reduced (end 1200)
// Every frame reads the Button's width, the label's and the next Button's left edges, the slot's
// shown opacity and width, the ring's width and `--dot-ring-extent`, and the ring element.
// One browser per run, one context per cell, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";

const [engine, origin, out] = process.argv.slice(2);
const ALL = [
    { name: "second-press", ev: [[600, "end"], [1300, "press"], [1900, "end"]], reduce: false },
    { name: "triple", ev: [[90, "end"], [200, "press"], [700, "end"]], reduce: false },
    { name: "press-at-leave-end", ev: [[600, "end"], [748, "press"], [1300, "end"]], reduce: false },
    { name: "sm-press-in-leave", ev: [[600, "end"], [690, "press"], [1300, "end"]], reduce: false, size: "sm", full: 20 },
    { name: "phone-press-in-leave", ev: [[600, "end"], [690, "press"], [1300, "end"]], reduce: false, width: 390, full: 20 },
    { name: "second-press-reduced", ev: [[600, "end"], [1300, "press"], [1900, "end"]], reduce: true },
    { name: "triple-reduced", ev: [[60, "end"], [120, "press"], [600, "end"]], reduce: true },
    { name: "sm-plain-reduced", ev: [[1200, "end"]], reduce: true, size: "sm", full: 20 },
];
const CELLS = process.env.CELLS ? ALL.filter((c) => process.env.CELLS.split(",").includes(c.name)) : ALL;
const results = {};
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    for (const scheme of ["light", "dark"]) {
        for (const cell of CELLS) {
            const context = await browser.newContext({
                viewport: { width: cell.width ?? 1440, height: 900 },
                colorScheme: scheme,
                reducedMotion: cell.reduce ? "reduce" : "no-preference",
            });
            try {
                await context.addInitScript(() => {
                    const st = window.setTimeout.bind(window);
                    window.setTimeout = (fn, ms, ...a) => (ms === 2400 ? ((window.__endWork = fn), 0) : st(fn, ms, ...a));
                });
                const page = await context.newPage();
                await page.goto(origin + "/display/buttons", { waitUntil: "load" });
                await page.waitForTimeout(1500);
                await page.locator('[data-scenario="button-loading"]').scrollIntoViewIfNeeded();
                if (cell.size) await page.evaluate((s) => document.querySelector('[data-scenario="button-loading"]').setAttribute("data-size", s), cell.size);
                await page.waitForTimeout(300);
                const rows = await page.evaluate(
                    ({ ev }) =>
                        new Promise((done) => {
                            const btn = document.querySelector('[data-scenario="button-loading"]');
                            const next = document.querySelector('[data-scenario="button-disabled"]');
                            const label = [...btn.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
                            const r = document.createRange();
                            const ids = new WeakMap();
                            let nextId = 0, t0 = null, i = 0;
                            const rows = [];
                            const last = ev[ev.length - 1][0];
                            const tick = (now) => {
                                if (t0 === null) { t0 = now; btn.click(); }
                                const t = now - t0;
                                const fired = [];
                                while (i < ev.length && t >= ev[i][0]) {
                                    const [, act] = ev[i++];
                                    if (act === "end" && window.__endWork) window.__endWork();
                                    if (act === "press") btn.click();
                                    fired.push(act);
                                }
                                r.selectNodeContents(label);
                                const slot = btn.querySelector(".button-mark");
                                const ring = btn.querySelector(".glass-dot-ring");
                                if (ring && !ids.has(ring)) ids.set(ring, ++nextId);
                                const cs = slot ? getComputedStyle(slot) : null;
                                const shown = !!slot && cs.display !== "none";
                                rows.push({
                                    t: Math.round(t),
                                    fired: fired.join(","),
                                    w: +btn.getBoundingClientRect().width.toFixed(2),
                                    lx: +r.getBoundingClientRect().left.toFixed(2),
                                    nx: +next.getBoundingClientRect().left.toFixed(2),
                                    shown,
                                    ring: ring ? ids.get(ring) : 0,
                                    op: shown ? +(+cs.opacity).toFixed(3) : 0,
                                    slotW: shown ? +slot.getBoundingClientRect().width.toFixed(2) : 0,
                                    mr: shown ? cs.marginInlineEnd : null,
                                    ringW: shown && ring ? +ring.getBoundingClientRect().width.toFixed(2) : null,
                                    ext: shown && ring ? +(+getComputedStyle(ring).getPropertyValue("--dot-ring-extent")).toFixed(3) : null,
                                    gap: getComputedStyle(btn).columnGap,
                                });
                                if (t < last + 700) requestAnimationFrame(tick);
                                else done(rows);
                            };
                            requestAnimationFrame(tick);
                        }),
                    cell,
                );
                const full = cell.full ?? 24;
                const w0 = rows[0].w;
                const step = (key) => {
                    let m = 0, at = null;
                    for (let k = 1; k < rows.length; k++) {
                        const d = Math.abs(rows[k][key] - rows[k - 1][key]);
                        if (d > m) { m = d; at = rows[k].t; }
                    }
                    return { m: +m.toFixed(3), at };
                };
                const ws = step("w"), ls = step("lx"), ns = step("nx");
                let opStep = 0, opAt = null, edge = [];
                for (let k = 1; k < rows.length; k++) {
                    const a = rows[k - 1], b = rows[k];
                    if (a.shown && b.shown && Math.abs(b.op - a.op) > opStep) { opStep = Math.abs(b.op - a.op); opAt = b.t; }
                    if (a.shown !== b.shown) edge.push({ t: b.t, to: b.shown ? "shown" : "hidden", dw: +(b.w - a.w).toFixed(2), slotW: a.shown ? a.slotW : b.slotW });
                }
                // The second press: the ring's extent on the first frames it shows again after a hide.
                let reshow = null;
                const hid = rows.findIndex((x, k) => k > 0 && rows[k - 1].shown && !x.shown);
                if (hid > 0) {
                    const back = rows.findIndex((x, k) => k > hid && x.shown);
                    if (back > 0) reshow = rows.slice(back, back + 8).map((x) => ({ t: x.t, slotW: x.slotW, ext: x.ext, op: x.op }));
                }
                const end = rows[rows.length - 1];
                const summary = {
                    frames: rows.length, w0, wMax: Math.max(...rows.map((x) => x.w)), wEnd: end.w,
                    full, wStep: ws.m, wShare: +(ws.m / full).toFixed(3), wStepAt: ws.at,
                    labelStep: ls.m, nextStep: ns.m, opStep: +opStep.toFixed(3), opAt,
                    rings: new Set(rows.map((x) => x.ring).filter(Boolean)).size,
                    gaps: [...new Set(rows.map((x) => x.gap))],
                    edge, reshow, rows,
                };
                results[`${scheme}/${cell.name}`] = summary;
                const s = summary;
                console.log(
                    `${engine} ${scheme} ${cell.name}: frames ${s.frames}, w ${s.w0}→${s.wMax}→${s.wEnd}, gap ${s.gaps.join("/")}, ` +
                        `step w ${s.wStep} (share ${s.wShare} of ${full}, at ${s.wStepAt}), label ${s.labelStep}, next ${s.nextStep}; ` +
                        `opacity step ${s.opStep} (at ${s.opAt}); rings ${s.rings}; edges ${JSON.stringify(s.edge)}` +
                        (s.reshow ? `; reshow ${JSON.stringify(s.reshow.slice(0, 5))}` : ""),
                );
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results));
