// Round 4's critic: attack11's failures again, three times each, and more ways to hear a detent. node attack12.mjs <chromium|webkit> --build=<name> [--only=a|b]
import { open, wait, ENG, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const CR = ENG === "chromium", S = "sheet";
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 }, L = { detents: [0.4, 0.85], detent: 0.4 }, M = { detents: [0.3, 0.6, 1], detent: 0.6 };
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const tops = (f) => { const v = f.filter((x) => x.t != null).map((x) => x.t); let j = 0; for (let i = 1; i < v.length; i++) j = Math.max(j, Math.abs(v[i] - v[i - 1])); return { min: Math.min(...v), max: Math.max(...v), step: Math.round(j) }; };
const st = (p) => p.evaluate(() => ({ open: w.s.open, d: w.s.detent, log: w.log.map((x) => x.v) }));
const seen = (p, r) => p.evaluate((r) => { const b = w.q(`[data-row="${r}"]`)?.getBoundingClientRect(); return !!b && b.top >= w.read().t && b.bottom <= innerHeight + 1; }, r);
async function pull(p, x, y, dy, ms = 260, k = 12) { const c = await p.context().newCDPSession(p), t = (type, b) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y: b, id: 1 }] }); await t("touchStart", y); for (let i = 1; i <= k; i++) { await t("touchMove", y + dy * i / k); await wait(p, ms / k); } await t("touchEnd"); }
const H = (d) => 844 * (1 - d);


const sure = async (name, o, fn) => { for (const i of [1, 2, 3]) await cell(`${name} · run ${i}`, o, fn); };
const go = (p, row, behavior, block) => p.evaluate(([r, behavior, block]) => w.q(`[data-row="${r}"]`).scrollIntoView({ behavior, block }), [row, behavior, block]);
const held = (r0, f, s) => { const t = tops(f); return { pass: s.open && s.log.length === 0 && Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2, r0: r0.t, ...t, ...s }; };
for (const [m, mode] of [["light", {}], ["reduced", { motion: "reduce" }]]) for (const when of [1, 2, 3, 4, 5]) await sure(`open · a row into view after ${when} ticks, smooth · ${m}`, { scene: S, opts: { ...L, rows: 40 }, ...P, ...mode }, async (p) => {
    await p.evaluate(async (n) => { w.s.open = true; for (let i = 0; i < n; i++) await w.nextTick(); w.found = !!w.q('[data-row="30"]'); w.q('[data-row="30"]')?.scrollIntoView({ behavior: "smooth", block: "center" }); }, when); await wait(p, 1700); const r = await at(p), s = await st(p); return { pass: Math.abs(r.t - H(0.4)) < 2 && s.log.length === 0, t: r.t, found: await p.evaluate(() => w.found), ...s };
});
if (CR) for (const how of ["handler", "watch", "watch, post"]) for (const [m, mode] of [["light", {}], ["dark", { dark: true }], ["reduced", { motion: "reduce" }]]) await sure(`heard · a pull down to 0.4, then a row into view, smooth, by ${how} · ${m}`, { scene: S, opts: { ...L, detent: 0.85, rows: 40 }, ...P, ...mode }, async (p) => {
    await show(p); const r0 = await at(p); await p.evaluate((how) => { let n = 0; const go = () => { if (!n++) w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: "center" }); }; if (how === "handler") window.onDetent = go; else w.watch(() => w.s.detent, go, { flush: how === "watch" ? "pre" : "post" }); }, how);
    await pull(p, 195, r0.t + 30, 330, 500); await wait(p, 2400); const r = await at(p), s = await st(p); return { pass: Math.abs(r?.t - H(0.4)) < 2 && s.log.length === 1, t: r?.t, want: H(0.4), ...s };
});
if (CR) for (const type of ["pointerup", "touchend"]) for (const [m, mode] of [["light", {}], ["dark", { dark: true }], ["reduced", { motion: "reduce" }]]) await sure(`tap · a row into view on ${type}, smooth · ${m}`, { scene: S, opts: { ...L, rows: 40 }, ...P, ...mode }, async (p, page) => {
    await show(p); const r0 = await at(p); const b = await p.evaluate((type) => { const e = w.q('[data-row="2"]'); e.addEventListener(type, () => w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: "start" })); const r = e.getBoundingClientRect(); return [r.x + 60, r.y + 20]; }, type);
    const f = await film(p, () => page.touchscreen.tap(...b), 1700); return held(r0, f, await st(p));
});
for (const ms of [40, 100]) await sure(`glide up · a row into view ${ms} ms in, instant`, { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p) => {
    await show(p); const f = await film(p, () => p.evaluate((ms) => { w.set("detent", 0.85); setTimeout(() => w.q('[data-row="30"]').scrollIntoView({ block: "center" }), ms); }, ms), 1500); const v = f.map((x) => Math.round(x.t)); const t = tops(f); return { pass: t.step < 130, ...t, way: v.filter((x, i) => x !== v[i - 1]).slice(0, 14) };
});
if (CR) for (const [ms, busy] of [[60, 80], [60, 160], [120, 160]]) await cell(`flick · ${ms} ms, a page busy ${busy} ms at a time, eight times`, { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p) => {
    await show(p); await p.evaluate((b) => { const work = () => { const t = performance.now(); while (performance.now() - t < b); setTimeout(work, 2); }; work(); }, busy);
    const c = await p.context().newCDPSession(p), t = (type, y) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y, id: 1 }] }); const got = [];
    for (let i = 0; i < 8; i++) { const sent = [t("touchStart", 700)]; for (let k = 1; k <= 6; k++) { await new Promise((r) => setTimeout(r, ms / 6)); sent.push(t("touchMove", 700 - 30 * k)); } sent.push(t("touchEnd")); await Promise.all(sent); await wait(p, 1500); got.push((await st(p)).d); await p.evaluate(() => w.set("detent", 0.4)); await wait(p, 1200); }
    return { pass: got.every((d) => d === 0.85), got };
});
await done("attack12");
