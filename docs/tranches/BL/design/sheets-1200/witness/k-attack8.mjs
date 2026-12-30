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

// H. A selection dragged past the edge, on a screen with a mouse and touch
const T = { ...D, touch: true };
for (const [n, c] of [["mouse", D], ["mouse and touch", T]]) for (const [m, o] of [["0.4", L], ["0.85", { ...L, detent: 0.85 }], ["no detents", {}]]) for (const [way, y] of [["down", 899], ["up", 4]])
    await cell(`selection · text dragged ${way} past the sheet's edge · ${m} · ${n}`, { scene: S, opts: { ...o, body: "text", rows: 60 }, site: "p{user-select:text}", ...c }, async (p) => {
        await show(p); const r0 = await at(p); const b = await p.evaluate(() => { const r = [...document.querySelectorAll("[data-row]")].find((e) => e.getBoundingClientRect().top > w.read().t + 90).getBoundingClientRect(); return [r.left + 10, r.top + 12]; });
        const f = await film(p, async () => { await p.mouse.move(...b); await p.mouse.down(); await p.mouse.move(b[0] + 40, (b[1] + y) / 2, { steps: 5 }); await p.mouse.move(b[0] + 60, y, { steps: 5 }); for (let i = 0; i < 12; i++) { await p.mouse.move(b[0] + 60 + (i % 2), y); await wait(p, 80); } await p.mouse.up(); }, 1000);
        const t = tops(f), s = await st(p); return { pass: Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2 && s.open, r0: r0.t, ...t, r1: (await at(p))?.t, list: await listY(p), ...s };
    });
// I. A smooth scroll of a row into view, then at once again (a search that steps through its hits)
await cell("into view · smooth, stepped through five rows 250 ms apart · 0.4 touch 390", { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p) => {
    await show(p); const r0 = await at(p); const f = await film(p, async () => { for (const r of [6, 12, 18, 24, 30]) { await p.evaluate((r) => w.q(`[data-row="${r}"]`).scrollIntoView({ behavior: "smooth", block: "center" }), r); await wait(p, 250); } }, 1500);
    const t = tops(f), s = await st(p); return { pass: Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2, r0: r0.t, ...t, r1: (await at(p))?.t, ...s };
});
for (const [m, k] of [["light", {}], ["dark", { dark: true }], ["reduced", { motion: "reduce" }]]) await cell(`into view · smooth, start, row 30 · 0.4 touch 390 · ${m}`, { scene: S, opts: { ...L, rows: 40 }, ...P, ...k }, async (p) => {
    await show(p); const r0 = await at(p); const f = await film(p, () => p.evaluate(() => w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: "start" })), 1800); const t = tops(f), s = await st(p); return { pass: Math.abs(t.min - r0.t) < 2 && s.d === 0.4, r0: r0.t, ...t, r1: (await at(p))?.t, ...s };
});
await done("attack8");
