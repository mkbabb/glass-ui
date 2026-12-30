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

// A. Typing
for (const mode of ["closed", "open"]) for (const [n, c, o] of [["0.4 mouse 1440", D, L], ["0.4 touch 390", P, L], ["no detents 1440", D, {}], ["no detents 390", P, {}]])
    await cell(`type · a field in a component's ${mode} shadow root takes its spaces, Home and arrows · ${n}`, { scene: S, opts: { ...o, rows: 2 }, ...c }, async (p) => {
        await show(p);
        await p.evaluate((m) => { class F extends HTMLElement { constructor() { super(); const r = this.attachShadow({ mode: m, delegatesFocus: true }); r.innerHTML = "<input style='height:36px'>"; this.field = r.firstChild; } } customElements.define("a-field", F); const f = document.createElement("a-field"); f.style.display = "block"; w.q("[data-body]").prepend(f); f.field.focus(); }, mode);
        await p.keyboard.type("12 Main St"); await p.keyboard.press("Home"); await p.keyboard.type("x");
        const v = await p.evaluate(() => w.q("a-field").field.value); return { pass: v.replace("x", "") === "12 Main St", v };
    });
for (const kind of ["designMode", "contenteditable", "input"]) await cell(`type · in a frame of its own origin, ${kind}`, { scene: S, opts: { ...L, rows: 2 }, ...D }, async (p) => {
    await show(p);
    await p.evaluate(async (k) => { const f = document.createElement("iframe"); f.srcdoc = k === "input" ? "<input>" : k === "contenteditable" ? "<body contenteditable>" : "<body></body>"; f.style.cssText = "width:300px;height:80px"; const l = new Promise((r) => (f.onload = r)); w.q("[data-body]").prepend(f); await l; if (k === "designMode") f.contentDocument.designMode = "on"; f.contentWindow.focus(); (k === "input" ? f.contentDocument.querySelector("input") : f.contentDocument.body).focus(); }, kind);
    await p.keyboard.type("a b c");
    const v = await p.evaluate((k) => { const d = document.querySelector("iframe").contentDocument; return k === "input" ? d.querySelector("input").value : d.body.textContent; }, kind); return { pass: v.replace(/\u00a0/g, " ") === "a b c", v };
});

// B. A smooth scrollIntoView
for (const [n, c, o] of [["0.4 mouse 1440", D, L], ["0.4 touch 390", P, L], ["0.85 390", P, { ...L, detent: 0.85 }], ["no detents 390", P, {}]]) for (const block of ["start", "center", "nearest"]) for (const row of [3, 30])
    await cell(`into view · smooth, ${block}, row ${row} · ${n}`, { scene: S, opts: { ...o, rows: 40 }, ...c }, async (p) => {
        await show(p); const r0 = await at(p);
        const f = await film(p, () => p.evaluate(([b, r]) => w.q(`[data-row="${r}"]`).scrollIntoView({ behavior: "smooth", block: b }), [block, row]), 1800);
        const t = tops(f), r1 = await at(p), s = await st(p), seen = await p.evaluate((r) => { const e = w.q(`[data-row="${r}"]`).getBoundingClientRect(); return e.top >= 0 && e.bottom <= innerHeight + 1; }, row);
        return { pass: Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2 && seen, r0: r0.t, r1: r1.t, ...t, seen, list: await listY(p), ...s };
    });

// C. A list of plain text, by the keyboard and after a click
for (const [n, o] of [["0.4", L], ["0.85", { ...L, detent: 0.85 }], ["no detents", {}]]) {
    await cell(`text · Tab reaches a list of plain text and Page Down scrolls it · ${n}`, { scene: S, opts: { ...o, body: "text", rows: 60 }, ...D }, async (p) => {
        await show(p); const seen = []; let hit = false;
        for (let i = 0; i < 6 && !hit; i++) { await p.keyboard.press("Tab"); const a = await p.evaluate(() => { const e = document.activeElement; return e.dataset.slot ?? (e.dataset.body !== undefined ? "list" : e.tagName); }); seen.push(a); hit = a === "list" || a === "sheet-content-region"; }
        await press(p, "PageDown"); return { pass: hit && (await listY(p)) > 50, seen, list: await listY(p) };
    });
    await cell(`text · a click on a line, then Page Down · ${n}`, { scene: S, opts: { ...o, body: "text", rows: 60 }, ...D }, async (p) => {
        await show(p); const b = await p.evaluate(() => { const r = w.q('[data-row="1"]').getBoundingClientRect(); return [r.left + 30, r.top + 20]; }); await p.mouse.click(...b);
        const a = await p.evaluate(() => { const e = document.activeElement; return e.dataset.slot ?? (e.dataset.body !== undefined ? "list" : e.tagName); });
        await press(p, "PageDown"); return { pass: (await listY(p)) > 50, a, list: await listY(p) };
    });
}
await cell("text · focus on the list stays as the page lowers the sheet", { scene: S, opts: { ...L, detent: 0.85, body: "text", rows: 60 }, ...D }, async (p) => {
    await show(p); const name = () => p.evaluate(() => { const e = document.activeElement; return e.dataset.slot ?? (e.dataset.body !== undefined ? "list" : e.tagName); }); const seen = [];
    for (let i = 0; i < 6; i++) { await p.keyboard.press("Tab"); seen.push(await name()); if (/list|region/.test(seen.at(-1))) break; }
    const a = await name(); await p.evaluate(() => w.set("detent", 0.4)); await wait(p, 900); const b = await name(); return { pass: a === b && /list|region/.test(a), a, b, seen };
});

// D. A site's own style on a held list
if (CR) await cell("style · a list whose own style string changes below the top still lets a finger raise the sheet", { scene: S, opts: { ...L, body: "text", rows: 60 }, ...P }, async (p) => {
    await p.evaluate(() => w.set("css", "color:inherit")); await show(p); await p.evaluate(() => w.q("[data-body]").setAttribute("style", "color:red")); await wait(p, 100);
    const a = await at(p); await pull(p, 195, 760, 0, -330); await wait(p, 900); const b = await at(p); return { pass: b.t < a.t - 100, a: a.t, b: b.t, list: await listY(p) };
});

// E. Glass's own controls in it
if (CR) for (const drift of [0, 25]) for (const [n, o] of [["0.4", L], ["no detents", {}]]) await cell(`slider · dragged across by a finger with ${drift} px of drift · ${n}`, { scene: S, opts: { ...o, body: "kit", rows: 4 }, ...P }, async (p) => {
    await show(p); const r0 = await at(p); const b = await p.evaluate(() => { const r = (w.q('[data-body] [role="slider"]')).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    const f = await film(p, () => pull(p, ...b, 160, drift), 900); const v = await p.evaluate(() => w.s.sl?.[0]); return { pass: v > 45 && tops(f).step < 3 && (await at(p)).t === r0.t, v, ...tops(f) };
});
for (const [n, c] of [["390", P], ["1440", D]]) await cell(`select · opened by a key in a sheet at 0.4, End and Enter · ${n}`, { scene: S, opts: { ...L, body: "kit", rows: 4 }, ...c }, async (p) => {
    await show(p); const r0 = await at(p); await p.evaluate(() => w.q("[data-st]").focus()); const f = await film(p, async () => { await p.keyboard.press("Enter"); await wait(p, 500); await p.keyboard.press("End"); await wait(p, 300); await p.keyboard.press("Enter"); }, 700);
    return { pass: (await p.evaluate(() => w.s.sel)) === "v39" && tops(f).step < 2, sel: await p.evaluate(() => w.s.sel), ...tops(f), r0: r0.t };
});

// F. A sheet with a width of its own, centred, and its frost
for (const [n, o] of [["0.4", L], ["no detents", {}]]) await cell(`centred · mx-auto and a width, with its frost · ${n}`, { scene: S, opts: { ...o, cls: "witc", rows: 8 }, site: ".witc{max-width:480px;width:100%;margin-inline:auto}", ...D }, async (p) => {
    await show(p); const r = await p.evaluate(() => ["sheet-content", "glass-graded-halo"].map((s) => { const e = w.q(`[data-slot="${s}"]`); const b = e?.getBoundingClientRect(); return b && [b.left, b.right, b.top].map(Math.round); })); return { pass: r[0][0] === 480 && String(r[0]) === String(r[1]), r };
});

// G. Motion off, and the scrim at each rung
await cell("off · with motion off the scrim reads the rung", { scene: S, opts: { ...L, motion: "off", rows: 30 }, ...D }, async (p) => { await show(p); const a = await at(p); await p.evaluate(() => w.set("detent", 0.85)); await wait(p, 900); const b = await at(p); return { pass: b.t < a.t - 100 && b.dim > a.dim, a, b }; });
await done("attack7");
