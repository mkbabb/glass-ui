// mark.mjs <engine> <origin> <out.json>: the loading Button on /display/buttons at 1440, per frame.
// From the round-1 critic's mark.mjs (tools/critic-r1/mark.mjs), with three reduced-motion cells and
// the mark's own reads. Cells, each light and dark:
//   plain            the work ends at 2.4 s
//   end-in-enter     the work ends 90 ms into the enter
//   press-in-leave   the work ends at 600 ms and starts again at 690 ms, inside the 250 ms leave
//   plain-reduced    Reduce Motion, the work ends at 1.2 s
//   end-in-enter-reduced    Reduce Motion, the work ends 60 ms into the enter
//   press-in-leave-reduced  Reduce Motion, the work ends at 600 ms and starts again at 660 ms
// Every frame reads the Button's width, the label's and the next Button's left edges, the slot's
// shown opacity (0 while it is display: none), the ring's width and `--dot-ring-extent`, how many
// rings are in the Button and which ring element it is. Summaries: the largest one-frame step of the
// width, the label and the neighbour (as a share of the md mark and its gap, 24 px), of the shown
// opacity, the ring elements seen, and the time each leg takes to settle. The demo's own
// setTimeout(…, 2400) is held by an init script so the probe ends the work when it chooses.
// One browser, one context per cell, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";

const [engine, origin, out] = process.argv.slice(2);
const ALL = [
    { name: "plain", end: 2400, again: null, reduce: false },
    { name: "end-in-enter", end: 90, again: null, reduce: false },
    { name: "press-in-leave", end: 600, again: 690, reduce: false },
    { name: "plain-reduced", end: 1200, again: null, reduce: true },
    { name: "end-in-enter-reduced", end: 60, again: null, reduce: true },
    { name: "press-in-leave-reduced", end: 600, again: 660, reduce: true },
];
const CELLS = process.env.CELLS ? ALL.filter((c) => process.env.CELLS.split(",").includes(c.name)) : ALL;
const FULL = 24; // the md mark (16) and its gap (8)
const results = {};
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    for (const scheme of ["light", "dark"]) {
        for (const cell of CELLS) {
            const context = await browser.newContext({
                viewport: { width: 1440, height: 900 },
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
                await page.waitForTimeout(300);
                const rows = await page.evaluate(
                    ({ end, again }) =>
                        new Promise((done) => {
                            const btn = document.querySelector('[data-scenario="button-loading"]');
                            const next = document.querySelector('[data-scenario="button-disabled"]');
                            const label = [...btn.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
                            const r = document.createRange();
                            const ids = new WeakMap();
                            let nextId = 0;
                            const rows = [];
                            let t0 = null, ended = false, pressed = false;
                            const tick = (now) => {
                                if (t0 === null) { t0 = now; btn.click(); }
                                const t = now - t0;
                                if (!ended && t >= end && window.__endWork) { ended = true; window.__endWork(); }
                                if (again !== null && !pressed && t >= again) { pressed = true; btn.click(); }
                                r.selectNodeContents(label);
                                const slot = btn.querySelector(".button-mark");
                                const ring = btn.querySelector(".glass-dot-ring");
                                if (ring && !ids.has(ring)) ids.set(ring, ++nextId);
                                const cs = slot ? getComputedStyle(slot) : null;
                                const shown = slot && cs.display !== "none";
                                rows.push({
                                    t: Math.round(t),
                                    w: +btn.getBoundingClientRect().width.toFixed(2),
                                    lx: +r.getBoundingClientRect().left.toFixed(2),
                                    nx: +next.getBoundingClientRect().left.toFixed(2),
                                    marks: btn.querySelectorAll(".glass-dot-ring").length,
                                    ring: ring ? ids.get(ring) : 0,
                                    op: shown ? +(+cs.opacity).toFixed(3) : 0,
                                    slotW: shown ? +slot.getBoundingClientRect().width.toFixed(2) : 0,
                                    ringW: shown && ring ? +ring.getBoundingClientRect().width.toFixed(2) : null,
                                    ext: shown && ring ? +(+getComputedStyle(ring).getPropertyValue("--dot-ring-extent")).toFixed(3) : null,
                                });
                                if (t < Math.max(end, again ?? 0) + 900) requestAnimationFrame(tick);
                                else done(rows);
                            };
                            requestAnimationFrame(tick);
                        }),
                    cell,
                );
                const w0 = rows[0].w;
                const wMax = Math.max(...rows.map((x) => x.w));
                const step = (key) => {
                    let m = 0, at = null;
                    for (let i = 1; i < rows.length; i++) {
                        const d = Math.abs(rows[i][key] - rows[i - 1][key]);
                        if (d > m) { m = d; at = rows[i].t; }
                    }
                    return { m: +m.toFixed(3), at };
                };
                const ws = step("w"), ls = step("lx"), ns = step("nx");
                // The shown opacity's largest step between two frames that both show the slot, and the
                // slot's width on any frame where it appears or goes (the edge, which should be no width).
                let opStep = 0, opStepAt = null, edgeW = 0;
                for (let i = 1; i < rows.length; i++) {
                    const a = rows[i - 1], b = rows[i];
                    if (a.slotW > 0 && b.slotW > 0 && Math.abs(b.op - a.op) > opStep) { opStep = Math.abs(b.op - a.op); opStepAt = b.t; }
                    if ((a.op > 0) !== (b.op > 0)) edgeW = Math.max(edgeW, a.op > 0 ? a.slotW : b.slotW);
                }
                const os = { m: +opStep.toFixed(3), at: opStepAt };
                // Settle: from the press to the first frame at the full width, and from the work's end to
                // the first frame back at the rest width (each within 0.1 px).
                const firstAt = (from, pred) => rows.find((x) => x.t >= from && pred(x))?.t ?? null;
                const open = firstAt(0, (x) => Math.abs(x.w - wMax) < 0.1);
                const close = cell.again === null ? firstAt(cell.end, (x) => Math.abs(x.w - w0) < 0.1) : null;
                const shownRows = rows.filter((x) => x.op > 0 && x.ringW !== null);
                const summary = {
                    frames: rows.length,
                    w0,
                    wMax,
                    wStep: ws.m, wShare: +(ws.m / FULL).toFixed(3), wStepAt: ws.at,
                    labelStep: ls.m, nextStep: ns.m,
                    opStep: os.m, opStepAt: os.at, edgeW,
                    rings: new Set(rows.map((x) => x.ring).filter(Boolean)).size,
                    maxMarks: Math.max(...rows.map((x) => x.marks)),
                    openMs: open,
                    closeMs: close === null ? null : close - cell.end,
                    ringWRange: shownRows.length ? [Math.min(...shownRows.map((x) => x.ringW)), Math.max(...shownRows.map((x) => x.ringW))] : null,
                    extMin: shownRows.length ? Math.min(...shownRows.map((x) => x.ext)) : null,
                    rows,
                };
                results[`${scheme}/${cell.name}`] = summary;
                const s = summary;
                console.log(
                    `${engine} ${scheme} ${cell.name}: frames ${s.frames}, w ${s.w0}→${s.wMax}, ` +
                        `largest step w ${s.wStep} (share ${s.wShare}, at ${s.wStepAt} ms), label ${s.labelStep}, next ${s.nextStep}; ` +
                        `opacity step ${s.opStep} (at ${s.opStepAt} ms), slot width where it appears or goes ${s.edgeW}; rings seen ${s.rings}, at once ≤ ${s.maxMarks}; ` +
                        `open ${s.openMs} ms, close ${s.closeMs} ms; ring width ${JSON.stringify(s.ringWRange)}, extent min ${s.extMin}`,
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
