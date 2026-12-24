// A native popover and dialog tagged `.glass-top-layer`: fades in in every engine; fades out where the
// engine has `overlay` and closes at once where it hasn't; never moves as it closes. The last two shapes
// lose their place with the top layer: a popover in a transformed parent, and a dialog opened with show().
import { run, sleep } from "./lib.mjs";
const track = (page, sel, act, how, ms = 700) => page.evaluate(async ([sel, act, how, ms]) => {
    const el = document.querySelector(sel), out = []; const t0 = performance.now();
    if (act === "open") el[how](); else (el.matches("dialog") ? el.close() : el.hidePopover());
    for (;;) { const c = getComputedStyle(el), r = el.getBoundingClientRect(); out.push([Math.round(performance.now() - t0), +(+c.opacity).toFixed(3), c.visibility === "hidden" ? "none" : c.display, Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]); if (performance.now() - t0 > ms) return out; await new Promise((r) => requestAnimationFrame(r)); }
}, [sel, act, how, ms]);
const between = (f) => f.filter((x) => x[2] !== "none" && x[1] > 0.02 && x[1] < 0.98).length;
const SHAPES = [["popover", "#pop", "showPopover"], ["dialog", "#dlg", "showModal"], ["hosted popover", "#hosted", "showPopover"], ["show() dialog", "#dlg", "show"]];
const cells = [];
for (const w of [1440, 390]) for (const t of ["light", "dark"]) for (const reducedMotion of ["no-preference", "reduce"]) for (const [n, sel, how] of SHAPES)
    cells.push([`${n} ${t} ${w} ${reducedMotion}`, { s: "layer", t, w, ctx: { reducedMotion } }, async (page) => {
        const holds = await page.evaluate(() => CSS.supports("overlay", "auto"));
        const o = await track(page, sel, "open", how); await sleep(200); const c = await track(page, sel, "close", how);
        const rest = o.at(-1), shown = c.filter((x) => x[2] !== "none"); const drift = Math.max(0, ...shown.map((x) => Math.hypot(x[3] - rest[3], x[4] - rest[4])));
        const d = { in: between(o), out: between(c), rest: rest[1], gone: c.at(-1)[2], shownAfter: shown.length, drift: Math.round(drift) };
        return [d.in >= 3 && (holds ? d.out >= 3 : shown.length === 0) && d.rest === 1 && d.gone === "none" && d.drift <= 1, d];
    }]);
await run("layer", cells);
