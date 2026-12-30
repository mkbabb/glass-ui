// Round 3's critic. node attack7.mjs <chromium|webkit> --build=<name> [--only=a|b]
import { open, wait, ENG, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const CR = ENG === "chromium", S = "sheet";
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 };
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const tops = (f) => { const v = f.filter((x) => x.t != null).map((x) => x.t); let j = 0; for (let i = 1; i < v.length; i++) j = Math.max(j, Math.abs(v[i] - v[i - 1])); return { min: Math.min(...v), max: Math.max(...v), step: Math.round(j) }; };
const st = (p) => p.evaluate(() => ({ open: w.s.open, d: w.s.detent, log: w.log.map((x) => x.v) }));
const L = { detents: [0.4, 0.85], detent: 0.4 };
const listY = (p) => p.evaluate(() => { const b = w.q("[data-body]"), r = w.q('[data-slot="sheet-content-region"]'); return b ? Math.round(Math.max(b.scrollTop, r.scrollTop)) : null; });
const press = async (p, k) => { await p.keyboard.down(k); await wait(p, 200); await p.keyboard.up(k); await wait(p, 500); };
async function pull(p, x, y, dx, dy, ms = 260, k = 12) { const c = await p.context().newCDPSession(p), t = (type, a, b) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: a, y: b, id: 1 }] }); await t("touchStart", x, y); for (let i = 1; i <= k; i++) { await t("touchMove", x + dx * i / k, y + dy * i / k); await wait(p, ms / k); } await t("touchEnd"); }

// L. The form changes while the sheet is open (a window crossing a site's phone width: atlas's filters, gaggle's sheets)
const E = BUILD.startsWith("base") ? "right" : "end";
const box = (p) => p.evaluate(() => { const r = w.read(); const x = w.q('[data-slot="dialog-close"]').getBoundingClientRect(), h = w.q('[data-slot="glass-graded-halo"]').getBoundingClientRect(); return { l: Math.round(r.l), r: Math.round(r.r), t: Math.round(r.t), b: Math.round(r.b), x: x.top >= 0 && x.right <= innerWidth && x.left >= 0 && x.bottom <= innerHeight, halo: [h.left, h.right, h.top].map(Math.round).join() === [r.l, r.r, r.t].map(Math.round).join(), open: w.s.open, d: w.s.detent }; });
for (const [n, k] of [["light", {}], ["reduced", { motion: "reduce" }]]) await cell(`form · a bottom sheet with detents becomes an edge sheet and comes back, open all the while · ${n}`, { scene: S, opts: { ...L, modal: false, stay: true, rows: 40 }, ...D, ...k }, async (p) => {
    await show(p); const a = await box(p);
    await p.evaluate(async (e) => { w.s.side = e; w.s.detents = undefined; }, E); await wait(p, 900); const b = await box(p);
    await p.evaluate(async () => { w.s.side = "bottom"; w.s.detents = [0.4, 0.85]; }); await wait(p, 900); const c = await box(p);
    await p.evaluate(() => w.set("detent", 0.85)); await wait(p, 900); const d = await box(p); await p.evaluate(() => w.set("open", false)); await wait(p, 900); const gone = await p.evaluate(() => !w.q('[data-slot="sheet-content"]'));
    return { pass: b.x && b.r === 1440 && b.t === 0 && b.b === 900 && c.t === a.t && c.x && d.t === 135 && b.halo && c.halo && gone, a, b, c, d, gone };
});
await cell("form · detents put on and taken off an open bottom sheet", { scene: S, opts: { rows: 40 }, ...D }, async (p) => {
    await show(p); const a = await box(p); await p.evaluate(() => { w.s.detents = [0.4, 0.85]; w.s.detent = 0.4; }); await wait(p, 900); const b = await box(p); await p.evaluate(() => { w.s.detents = undefined; }); await wait(p, 900); const c = await box(p);
    return { pass: b.t === 540 && b.x && c.t === a.t && c.x, a, b, c };
});
await cell("form · open from the first render stands at its rung", { scene: S, opts: { ...L, rows: 40 }, ...D }, async (p) => { await p.evaluate(() => { w.s.open = true; }); await wait(p, 1000); const a = await box(p); return { pass: a.t === 540 && a.x, a }; });
// M. A finger lets go as the page closes the sheet, or the sheet goes from the page under a finger
if (CR) await cell("form · closed by the page under a moving finger: it leaves, and opens again at its rung", { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p) => {
    await show(p); const pullIt = pull(p, 195, 700, 0, -200, 500); await wait(p, 200); await p.evaluate(() => w.set("open", false)); await pullIt; await wait(p, 1000); const gone = await p.evaluate(() => !w.q('[data-slot="sheet-content"]')); await show(p); const a = await at(p); return { pass: gone && Math.abs(a.t - 506) < 2, gone, a };
});
// N. Smooth, in a sheet whose site gives its list a scroll of its own at the top rung, and focus by a site with a smooth html
await cell("into view · html { scroll-behavior: smooth }, a row focused at 0.4", { scene: S, opts: { ...L, rows: 40 }, site: "html,[data-body]{scroll-behavior:smooth}", ...P }, async (p) => { await show(p); const f = await film(p, () => p.evaluate(() => w.q('[data-row="30"]').focus()), 1500), t = tops(f), s = await st(p); return { pass: t.step < 2 && s.d === 0.4, ...t, ...s }; });
await done("attack10");
