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

// J. The frost of a sheet narrower than the screen, or standing in from it: its box and what is painted beside the plate
const { writeFileSync } = await import("node:fs");
const FORMS = { "max-width, centred": "max-width:480px;width:100%;margin-inline:auto", "a width": "width:480px", "a margin": "margin:0 24px" , "insets": "left:480px;right:480px" };
for (const [n, c] of [["1440 light", D], ["1440 dark", { ...D, dark: true }], ["1440 reduced", { ...D, motion: "reduce" }]]) for (const [k, css] of Object.entries(FORMS)) for (const [m, o] of [["0.4", L], ["no detents", {}]])
    await cell(`frost · ${k} · ${m} · ${n}`, { scene: S, opts: { ...o, modal: false, stay: true, cls: "witc", rows: 8 }, site: `.witc{${css}}`, ...c }, async (p) => {
        await p.evaluate(() => (document.body.style.background = "repeating-linear-gradient(90deg,#c33 0 12px,#fff 12px 24px)"));
        await show(p); const r = await p.evaluate(() => ["sheet-content", "glass-graded-halo"].map((s) => { const b = w.q(`[data-slot="${s}"]`)?.getBoundingClientRect(); return b && [b.left, b.right, b.top].map(Math.round); }));
        if (k === "max-width, centred" && m === "0.4") await p.screenshot({ path: `frost-${BUILD}-${n.replace(" ", "-")}.png` });
        return { pass: String(r[0]) === String(r[1]), r };
    });
// K. Shift and an arrow, for a selection
await cell("keys · Shift and Arrow Down carry a selection of the sheet's text", { scene: S, opts: { body: "text", rows: 4 }, ...D }, async (p) => {
    await show(p); await p.evaluate(() => { const t = w.q('[data-row="0"]').firstChild; getSelection().setBaseAndExtent(t, 0, t, 2); }); const a = await p.evaluate(() => String(getSelection()).length); await p.keyboard.press("Shift+ArrowDown"); await p.keyboard.press("Shift+ArrowDown"); const b = await p.evaluate(() => String(getSelection()).length); return { pass: b > a, a, b };
});
await done("attack9");
