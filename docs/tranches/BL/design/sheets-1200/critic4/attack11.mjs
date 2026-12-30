// Round 4's critic. node attack11.mjs <chromium|webkit> --build=<name> [--only=a|b]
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

// A. The page brings its chosen row into view as the sheet opens
for (const [m, mode] of [["", {}], [" reduced", { motion: "reduce" }]]) for (const behavior of ["instant", "smooth"]) for (const when of ["the next tick", "two ticks", "a frame", "60 ms", "200 ms"]) for (const [n, o] of [["0.4 of two", L], ["the middle of three", M]])
    await cell(`open · a row into view after ${when}, ${behavior} · ${n}${m}`, { scene: S, opts: { ...o, rows: 40 }, ...P, ...mode }, async (p) => {
        await p.evaluate(async ([when, behavior]) => { w.record(true); w.s.open = true; await w.nextTick(); if (when === "two ticks") await w.nextTick(); if (when === "a frame") await new Promise(requestAnimationFrame); if (/ms/.test(when)) await new Promise((r) => setTimeout(r, parseInt(when))); w.q('[data-row="30"]')?.scrollIntoView({ behavior, block: "center" }); }, [when, behavior]);
        await wait(p, 1700); await p.evaluate(() => w.record(false)); const r = await at(p), s = await st(p); return { pass: Math.abs(r.t - H(o.detent)) < 2 && s.log.length === 0, want: H(o.detent), t: r.t, seen: await seen(p, 30), ...s };
    });
// B. An instant one while the sheet glides
for (const [n, o, to] of [["up", { ...L }, 0.85], ["down", { ...L, detent: 0.85 }, 0.4], ["up to the middle", { ...M, detent: 0.3 }, 0.6]]) for (const ms of [40, 100, 180]) for (const behavior of ["instant", "smooth"])
    await cell(`glide ${n} · a row into view ${ms} ms in, ${behavior}`, { scene: S, opts: { ...o, rows: 40 }, ...P }, async (p) => {
        await show(p); const f = await film(p, () => p.evaluate(([to, ms, behavior]) => { w.set("detent", to); setTimeout(() => w.q('[data-row="30"]').scrollIntoView({ behavior, block: "center" }), ms); }, [to, ms, behavior]), 1800);
        const r = await at(p), s = await st(p), t = tops(f); return { pass: Math.abs(r.t - H(to)) < 2 && s.log.length === 0 && t.step < 130, ...t, t: r.t, ...s };
    });
// C. A phone, and a frame of another origin in the sheet
const frame = (p) => p.evaluate(() => { const f = document.createElement("iframe"); f.src = "http://other.test/inner"; f.style.cssText = "display:block;border:0;width:100%;height:150px;flex:none"; w.q('[data-body]').append(f); return new Promise((r) => (f.onload = r)); });
for (const [n, o, d] of [["0.4 of two", L, 0.4], ["one stop at 0.9", { detents: [0.9], detent: 0.9 }, 0.9], ["no detents", {}, null]]) for (const behavior of ["smooth", "instant"]) for (const block of ["start", "center", "end"]) for (const row of [1, 30])
    await cell(`frame of another origin · ${behavior}, ${block}, row ${row} · ${n}`, { scene: S, opts: { ...o, rows: 40 }, ...P }, async (p) => {
        await show(p); await frame(p); await wait(p, 700); const r0 = await at(p); const f = await film(p, () => p.evaluate(([row, behavior, block]) => w.q(`[data-row="${row}"]`).scrollIntoView({ behavior, block }), [row, behavior, block]), 1700); const s = await st(p), t = tops(f); return { pass: s.open && s.log.length === 0 && Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2, r0: r0.t, ...t, r1: (await at(p))?.t, ...s };
    });
// D. The page brings a row into view when it hears the new detent
if (CR) for (const [n, o, dy, to] of [["up from 0.3", { ...M, detent: 0.3 }, -230, 0.6], ["down from 1", { ...M, detent: 1 }, 300, 0.6], ["down to 0.4", { ...L, detent: 0.85 }, 330, 0.4]]) for (const when of ["at once", "tick", "frame", "120"]) for (const behavior of ["smooth", "instant"])
    await cell(`heard · a pull ${n}, then a row into view ${when}, ${behavior}`, { scene: S, opts: { ...o, rows: 40 }, ...P }, async (p) => {
        await show(p); const r0 = await at(p); await p.evaluate(([when, behavior]) => { window.onDetent = () => { window.onDetent = null; const go = () => w.q('[data-row="30"]').scrollIntoView({ behavior, block: "center" }); if (when === "at once") go(); else if (when === "tick") w.nextTick(go); else if (when === "frame") requestAnimationFrame(go); else setTimeout(go, 120); }; }, [when, behavior]);
        await pull(p, 195, r0.t + 30, dy, 500); await wait(p, 2400); const r = await at(p), s = await st(p); return { pass: Math.abs(r?.t - H(to)) < 2 && s.log.length === 1, t: r?.t, want: H(to), ...s };
    });
// E. A page that answers the press itself, ahead of the click
if (CR) for (const type of ["pointerdown", "touchend", "pointerup", "click"]) for (const behavior of ["smooth", "instant"])
    await cell(`tap · a row into view on ${type}, ${behavior}`, { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p, page) => {
        await show(p); const r0 = await at(p); const b = await p.evaluate(([type, behavior]) => { const e = w.q('[data-row="2"]'); e.addEventListener(type, () => w.q('[data-row="30"]').scrollIntoView({ behavior, block: "start" })); const r = e.getBoundingClientRect(); return [r.x + 60, r.y + 20]; }, [type, behavior]);
        const f = await film(p, () => page.touchscreen.tap(...b), 1700), t = tops(f), s = await st(p); return { pass: Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2 && s.log.length === 0, r0: r0.t, ...t, ...s };
    });
// F. Rows arrive and the last is brought into view, as a chat does
for (const [n, o] of [["0.4", L], ["no detents", {}]]) for (const behavior of ["smooth", "instant"]) for (const [m, mode] of [["", {}], [" reduced", { motion: "reduce" }]])
    await cell(`grow · rows arrive and the last comes into view, ${behavior} · ${n}${m}`, { scene: S, opts: { ...o, rows: 3 }, ...P, ...mode }, async (p) => {
        await show(p); const r0 = await at(p); const f = await film(p, () => p.evaluate(async (behavior) => { await w.set("rows", 40); w.q('[data-row="39"]').scrollIntoView({ behavior, block: "end" }); }, behavior), 1900); const r = await at(p), s = await st(p), t = tops(f); const want = n === "0.4" ? H(0.4) : 0; return { pass: Math.abs(r.t - want) < 2 && s.log.length === 0 && (mode.motion || t.step < 150), r0: r0.t, ...t, t: r.t, seen: await seen(p, 39), ...s };
    });
// G. One sheet over another: each frost on its own plate
for (const [n, c] of [["390", P], ["1440", D]]) for (const [m, mode] of [["light", {}], ["dark", { dark: true }]]) await cell(`frost · a sheet over a sheet, each on its own plate · ${n} ${m}`, { scene: S, opts: { ...L, detent: 0.85, rows: 6, nest: true }, site: ".inner{width:300px}", ...c, ...mode }, async (p) => {
    await show(p); await p.evaluate(() => w.set("nest", true)); await wait(p, 1000);
    const v = await p.evaluate(() => [...document.querySelectorAll('[data-slot="sheet-carrier"]')].map((c) => { const b = (s) => { const r = c.querySelector(`:scope > [data-slot="${s}"]`)?.getBoundingClientRect(); return r && [r.left, r.right, r.top, r.bottom].map(Math.round); }; return [b("sheet-content"), b("glass-graded-halo")]; }));
    return { pass: v.length === 2 && v.every(([a, b]) => a && b && a.every((x, i) => Math.abs(x - b[i]) < 2)), v };
});
// H. A quick flick on a page that is busy for longer
if (CR) for (const [ms, busy] of [[30, 0], [60, 80], [60, 160], [120, 160], [200, 250]]) await cell(`flick · ${ms} ms, a page busy ${busy} ms at a time, eight times`, { scene: S, opts: { ...L, rows: 40 }, ...P }, async (p) => {
    await show(p); if (busy) await p.evaluate((b) => { const work = () => { const t = performance.now(); while (performance.now() - t < b); setTimeout(work, 2); }; work(); }, busy);
    const c = await p.context().newCDPSession(p), t = (type, y) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y, id: 1 }] }); const got = [];
    for (let i = 0; i < 8; i++) { const sent = [t("touchStart", 700)]; for (let k = 1; k <= 6; k++) { await new Promise((r) => setTimeout(r, ms / 6)); sent.push(t("touchMove", 700 - 30 * k)); } sent.push(t("touchEnd")); await Promise.all(sent); await wait(p, 1500); got.push((await st(p)).d); await p.evaluate(() => w.set("detent", 0.4)); await wait(p, 1200); }
    return { pass: got.every((d) => d === 0.85), got };
});
// I. More fields the path hides
const KINDS = ["textarea", "contenteditable", "closed in open", "closed in closed", "slotted", "in a frame", "end side", "select", "number"];
for (const kind of KINDS) for (const [n, c] of [["390", P], ["1440", D]]) await cell(`type · ${kind} · ${n}`, { scene: S, opts: { ...L, rows: 30, ...(kind === "end side" && !BUILD.startsWith("base") ? { side: "end" } : {}) }, ...c }, async (p) => {
    await show(p); await p.evaluate(async (kind) => {
        customElements.define("x-f", class extends HTMLElement {}); const body = w.q("[data-body]"); let doc = document;
        if (kind === "in a frame") { const f = document.createElement("iframe"); f.src = "/inner"; f.style.cssText = "display:block;width:100%;height:150px"; body.prepend(f); await new Promise((r) => (f.onload = r)); doc = f.contentDocument; }
        const mk = () => { const e = doc.createElement("x-f"); e.style.display = "block"; return e; }; const f = mk(); let r = f.attachShadow({ mode: "closed" });
        if (kind === "closed in open") { const outer = mk(); outer.attachShadow({ mode: "open" }).append(f); (body).prepend(outer); } else if (kind === "in a frame") doc.body.prepend(f); else body.prepend(f);
        if (kind === "closed in closed") { const g = mk(); r.append(g); r = g.attachShadow({ mode: "closed" }); }
        let e; if (kind === "textarea") e = doc.createElement("textarea"); else if (kind === "contenteditable") { e = doc.createElement("div"); e.contentEditable = "true"; e.style.minHeight = "30px"; } else if (kind === "select") { e = doc.createElement("select"); e.innerHTML = "<option>a<option>b<option>c"; } else { e = doc.createElement("input"); if (kind === "number") { e.type = "number"; e.value = "1"; } }
        if (kind === "slotted") { r.innerHTML = "<slot></slot>"; f.append(e); } else r.append(e); window.field = e; e.focus({ preventScroll: true });
    }, kind); await wait(p, 900); const r0 = await at(p);
    const f = await film(p, async () => { if (kind === "select" || kind === "number") { await p.keyboard.press("ArrowDown"); await p.keyboard.press("ArrowUp"); await p.keyboard.press("ArrowUp"); } else { await p.keyboard.type("a b c"); await p.keyboard.press("ArrowLeft"); await p.keyboard.type(" "); } }, 700);
    const v = await p.evaluate(() => window.field.value ?? window.field.textContent.replace(/\u00a0/g, " ")), t = tops(f); const want = kind === "number" ? ["2"] : kind === "select" ? ["a", "b", "c"] : ["a b  c"]; return { pass: want.includes(v) && Math.abs(t.min - r0.t) < 2 && Math.abs(t.max - r0.t) < 2, v, r0: r0.t, ...t, ...(await st(p)) };
});
await done("attack11");
