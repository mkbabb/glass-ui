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


// A. real touches: the sheet is dragged, a second finger lands on the page, the sheet's lifts first
if (CR) for (const [n, y0, dy, shut] of [["up", 700, -330, false], ["shut", 560, 280, true]]) for (const when of [3, 10, 12]) for (const ta of ["", "none"]) await cell(`A second finger on the page${ta ? " (touch-action none, a map)" : ""} at step ${when} of a drag ${n}, and it lifts last`, { scene: S, opts: { ...L, modal: false, stay: true }, ...P }, async (p) => {
    await show(p); if (ta) await p.evaluate(() => { const m = document.createElement("div"); m.style.cssText = "position:fixed;inset:0 0 60% 0;touch-action:none;background:#acd"; document.body.append(m); });
    const t = await cdp(p); const b = pt(100, 200, 2); await t("touchStart", [pt(195, y0, 1)]); let two = false;
    for (let i = 1; i <= 12; i++) { if (i === when) { two = true; await t("touchStart", [pt(195, y0 + dy * (i - 1) / 12, 1), b]); } await t("touchMove", [pt(195, y0 + dy * i / 12, 1), ...(two ? [b] : [])]); await wait(p, 25); }
    await t("touchEnd", [b]); await wait(p, 500); await t("touchEnd", []); await wait(p, 3000);
    const r = await at(p), s = await st(p); return { pass: shut ? (!s.open && r === null) || Math.abs(r?.t - 506.4) < 2 : Math.abs(r.t - 844 * (1 - s.d)) < 2, r: r && r.t, s, log: await log(p) }; });
// B. with and without `scroll`
if (CR) for (const scroll of [false, true]) for (const [n, opts, y] of [["no detents, long", { rows: 60 }, 300], ["no detents, fits", { rows: 8 }, 480], ["at the top detent", { detents: [0.5, 0.9], detent: 0.9, rows: 40 }, 300], ["at the lower detent", { detents: [0.5, 0.9], detent: 0.5, rows: 40 }, 500]]) for (const dark of [false, true]) await cell(`B ${scroll ? "scroll" : "without scroll"} · a 300 px pull on the body closes or lowers it · ${n} · ${dark ? "dark" : "light"}`, { scene: S, opts: { ...opts, scroll }, ...P, dark }, async (p) => { await show(p); const a = await at(p); const mid = []; const t = await cdp(p); await t("touchStart", [pt(195, y, 1)]); for (let i = 1; i <= 12; i++) { await t("touchMove", [pt(195, y + 25 * i, 1)]); await wait(p, 22); } mid.push((await at(p)).t); await t("touchEnd", []); await wait(p, 1500); const b = await at(p); return { pass: b === null || b.t - a.t > 100, a: a.t, mid, b: b && b.t }; });
// D, E in dark and Reduce Motion, and the rail on a phone turned on its side
for (const [n, c] of [["dark", { dark: true }], ["reduced", { motion: "reduce" }]]) { 
  await cell(`D key · Home at 0.4 · touch 1440 · ${n}`, { scene: S, opts: { ...L, detent: 0.4 }, ...D, touch: true, ...c }, async (p) => { await show(p); await p.evaluate(() => w.q('[data-row="0"]').focus({ preventScroll: true })); const a = await at(p); const f = await film(p, () => p.keyboard.press("Home"), 1500); const v = f.map((x) => x.t); return { pass: Math.max(...v) <= a.t + 2, a: a.t, hi: Math.max(...v), dim: Math.min(...f.map((x) => x.dim)) }; });
}
for (const [n, c] of [["touch 844x390", { w: 844, h: 390, touch: true }], ["1440 dark", { ...D, dark: true }], ["1440 reduced", { ...D, motion: "reduce" }]]) for (const [from, to] of [[0.85, 0.4], [0.4, 0.85]]) await cell(`E rail · its close button in view, no jump · ${from} to ${to} · ${n}`, { scene: S, opts: { ...L, detent: from, side: OLD ? "right" : "end", rows: 4 }, ...c }, async (p) => { await show(p); await p.evaluate(() => { window.xs = []; const f = () => { if (!window.xs) return; const b = w.q('[data-slot="dialog-close"]').getBoundingClientRect(); window.xs.push([b.left, +getComputedStyle(w.q('[data-slot="sheet-content"]')).opacity]); requestAnimationFrame(f); }; f(); }); await p.evaluate((t) => w.set("detent", t), to); await wait(p, 1500); const v = (await p.evaluate(() => window.xs)).filter((x) => x[1] > 0.3); let big = 0; for (let i = 1; i < v.length; i++) big = Math.max(big, Math.abs(v[i][0] - v[i - 1][0])); const out = v.filter((x) => x[0] >= c.w).length; return { pass: out === 0 && big < 120, out, of: v.length, big }; });
if (CR) await cell("E rail · dragged by a finger from 0.4 to 0.85, its close button never jumps · 844x390", { scene: S, opts: { ...L, side: OLD ? "right" : "end", rows: 4 }, w: 844, h: 390, touch: true }, async (p) => { await show(p); await p.evaluate(() => { window.xs = []; const f = () => { window.xs.push(w.q('[data-slot="dialog-close"]').getBoundingClientRect().left); requestAnimationFrame(f); }; f(); }); const t = await cdp(p); await t("touchStart", [pt(560, 250, 1)]); for (let i = 1; i <= 12; i++) { await t("touchMove", [pt(560 - 30 * i, 250, 1)]); await wait(p, 25); } await t("touchEnd", []); await wait(p, 1500); const v = await p.evaluate(() => window.xs); let big = 0; for (let i = 1; i < v.length; i++) big = Math.max(big, Math.abs(v[i] - v[i - 1])); return { pass: big < 80, big, lo: Math.min(...v), hi: Math.max(...v), r: await at(p) }; });
await done("k-attack4");
