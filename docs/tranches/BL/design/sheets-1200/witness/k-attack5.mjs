// Round 2's critic. node attack3.mjs <chromium|webkit> --build=<cure|base1> [--only=]
import { open, wait, ENG, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const CR = ENG === "chromium", S = "sheet", OLD = BUILD.startsWith("base");
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 };
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const log = (p) => p.evaluate(() => w.log.map((l) => l.v));
const st = (p) => p.evaluate(() => ({ open: w.s.open, d: w.s.detent }));
const L = { detents: [0.4, 0.85], detent: 0.4 };
async function cdp(p) { const c = await p.context().newCDPSession(p); return (type, pts) => c.send("Input.dispatchTouchEvent", { type, touchPoints: pts }); }
const pt = (x, y, id) => ({ x, y, id });
async function swipe(p, x, y, dy, ms = 260) { const t = await cdp(p); await t("touchStart", [pt(x, y, 1)]); for (let i = 1; i <= 12; i++) { await t("touchMove", [pt(x, y + dy * i / 12, 1)]); await wait(p, ms / 12); } await t("touchEnd", []); }


if (CR) for (const [n, c] of [["light", {}], ["dark", { dark: true }], ["reduced", { motion: "reduce" }]]) for (const other of ["page", "map"]) await cell(`A hold the ${other} with one finger, tap a row that sets the top detent with another, lift both · ${n}`, { scene: S, opts: { ...L, modal: false, stay: true }, ...P, ...c }, async (p) => {
    await show(p); await p.evaluate((o) => { w.q('[data-row="0"]').addEventListener("touchend", () => w.set("detent", 0.85)); if (o === "map") { const m = document.createElement("div"); m.style.cssText = "position:fixed;inset:0 0 60% 0;touch-action:none;background:#acd"; document.body.append(m); } }, other);
    const b = await p.evaluate(() => { const r = w.q('[data-row="0"]').getBoundingClientRect(); return [r.x + 60, r.y + 20]; }); const t = await cdp(p); const a = pt(100, 200, 1);
    await t("touchStart", [a]); await wait(p, 80); await t("touchStart", [a, pt(...b, 2)]); await wait(p, 60); await t("touchEnd", [a]); await wait(p, 200); await t("touchEnd", []); await wait(p, 3000);
    const r = await at(p); const stuck = { t: r.t, d: r.d }; await p.evaluate(() => w.set("detent", 0.4)); await wait(p, 200); await p.evaluate(() => w.set("detent", 0.85)); await wait(p, 2000); return { pass: Math.abs(r.t - 126.6) < 2, stuck, later: (await at(p)).t }; });
await cell("G keys · on a mouse's screen PageDown scrolls the list at the lower detent", { scene: S, opts: { ...L, rows: 40 }, ...D }, async (p) => { await show(p); await p.evaluate(() => w.q('[data-row="0"]').focus({ preventScroll: true })); await p.keyboard.press("PageDown"); await wait(p, 900); const r = await p.evaluate(() => ({ y: w.q("[data-body]").scrollTop, t: w.read().t })); return { pass: r.y > 50 || r.t < 500, r }; });
if (CR) for (const rows of [40, 800]) await cell(`H cost · a drag from 0.4 to 0.85, ${rows} rows`, { scene: S, opts: { ...L, rows }, ...P }, async (p) => { await show(p); const c = await p.context().newCDPSession(p); await c.send("Performance.enable"); const m = async () => Object.fromEntries((await c.send("Performance.getMetrics")).metrics.map((x) => [x.name, x.value])); const a = await m(); await swipe(p, 195, 760, -330, 400); await wait(p, 900); const b = await m(); return { pass: false, layouts: b.LayoutCount - a.LayoutCount, layoutMs: +(1000 * (b.LayoutDuration - a.LayoutDuration)).toFixed(1), styleMs: +(1000 * (b.RecalcStyleDuration - a.RecalcStyleDuration)).toFixed(1), script: +(1000 * (b.ScriptDuration - a.ScriptDuration)).toFixed(1), d: (await st(p)).d }; });
await done("k-attack5");
