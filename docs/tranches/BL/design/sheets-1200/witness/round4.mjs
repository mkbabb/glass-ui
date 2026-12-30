// The Sheet's frost, a page's own scroll of a row, and a field the path hides. sheet.mjs runs these after its own; alone:
// node round4.mjs <chromium|webkit> --build=<name> [--only=a|b]
import { open, wait, ENG, BUILD } from "./lib.mjs";
const CR = ENG === "chromium", OLD = BUILD.startsWith("base");
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 }, L = { detents: [0.4, 0.85], detent: 0.4 };
const MODES = [["light", {}], ["dark", { dark: true }], ["reduced", { motion: "reduce" }]];
const show = async (p, ms = 1000) => { await p.evaluate(() => w.set("open", true)); await wait(p, ms); };
const at = (p) => p.evaluate(() => w.read());
const film = async (p, fn, ms) => { await p.evaluate(() => w.record(true)); await fn(); await wait(p, ms); return p.evaluate(() => w.record(false)); };
const span = (f) => { const v = f.filter((x) => x.t != null).map((x) => x.t); return { min: Math.min(...v), max: Math.max(...v) }; };
const st = (p) => p.evaluate(() => ({ open: w.s.open, d: w.s.detent, log: w.log.map((x) => x.v) }));
/** The film and the end of one that must not move the sheet, nor say a detent. */
const still = async (p, r0, f) => { const t = span(f), s = await st(p); return { ok: Math.abs(t.min - r0.t) < 1 && Math.abs(t.max - r0.t) < 1 && s.open && s.log.length === 0, r0: r0.t, ...t, ...s }; };
const inView = (p, r) => p.evaluate((r) => { const b = w.q(`[data-row="${r}"]`).getBoundingClientRect(), f = w.q("[data-foot]")?.getBoundingClientRect().top ?? innerHeight; return b.top >= w.read().t && b.bottom <= Math.min(innerHeight, f) + 1; }, r);
const into = (p, row, how) => p.evaluate(([r, how]) => w.q(`[data-row="${r}"]`).scrollIntoView(how), [row, how]);
async function touch(p) { const c = await p.context().newCDPSession(p); return (type, x, y) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] }); }
/** Its events are sent on time, whether or not the page has answered the last. */
const flick = async (p, x, y, dy, ms, k = 6) => { const t = await touch(p), sent = [t("touchStart", x, y)]; for (let i = 1; i <= k; i++) { await new Promise((r) => setTimeout(r, ms / k)); sent.push(t("touchMove", x, y + dy * i / k)); } sent.push(t("touchEnd")); await Promise.all(sent); };

export async function round4(cell) {
// 1. The frost is the plate's: at rest, on every frame of the way in, between two stops and out, and in what is painted beside it.
const FORMS = [["a width", "width:480px"], ["a cap, centred", "max-width:480px;width:100%;margin-inline:auto"], ["a margin", "margin:0 24px"], ["insets", "left:200px;right:200px"], ["none", ""]];
const both = (p, fn, ms) => p.evaluate(async ([k, v, ms]) => {
    const box = (s) => { const e = w.q(`[data-slot="${s}"]`); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.right, b.top, b.bottom]; };
    let off = 0, n = 0, on = true; const after = new MessageChannel(); after.port1.onmessage = () => { const a = box("sheet-content"), b = box("glass-graded-halo"); if (a && b) { n++; off = Math.max(off, ...a.map((x, i) => Math.abs(x - b[i]))); } else if (a && !b) off = 1e4; };
    const tick = () => { after.port2.postMessage(0); if (on) requestAnimationFrame(tick); }; tick(); await w.set(k, v); await new Promise((r) => setTimeout(r, ms)); on = false; return { off: +off.toFixed(2), n, box: box("glass-graded-halo") };
}, [...fn, ms]);
const SIDES = OLD ? ["bottom", "top"] : ["bottom", "top", "end"];
for (const [m, mode] of MODES) for (const sd of SIDES) for (const [n, css] of FORMS) for (const [k, o] of [["0.4", L], ["no detents", {}]]) {
    if (sd === "end" && (k !== "0.4" || n === "insets")) continue;
    await cell(`frost · ${n} · ${sd}, ${k} · ${m}`, { scene: "sheet", opts: { ...o, side: sd, modal: false, stay: true, rows: 6 }, site: `[data-slot="sheet-content"]{${css}}`, ...D, ...mode }, async (p) => {
        const a = await both(p, ["open", true], 900); const r = await at(p); const b = k === "0.4" ? await both(p, ["detent", 0.85], 900) : a; const c = await both(p, ["open", false], 700);
        const narrow = sd === "end" || !css ? true : r.r - r.l < 1400; return { pass: Math.max(a.off, b.off, c.off) < 1 && a.n > 10 && narrow, in: a, glide: b.off, out: c.off, plate: [r.l, r.r, r.t] };
    });
}
for (const [m, mode] of MODES) for (const [n, css, x] of [["a width", "width:480px", 700], ["a cap, centred", "max-width:480px;width:100%;margin-inline:auto", 40]]) for (const [k, o] of [["0.4", L], ["no detents", { rows: 10 }]])
    await cell(`frost · nothing is painted beside it · ${n} · ${k} · ${m}`, { scene: "sheet", opts: { rows: 6, ...o, modal: false, stay: true }, site: `[data-slot="sheet-content"]{${css}}`, ...D, ...mode }, async (p, page) => {
        await p.evaluate(() => (document.body.style.background = "repeating-linear-gradient(90deg,#c33 0 12px,#fff 12px 24px)"));
        const clip = { x, y: 560, width: 300, height: 330 }; const a = await page.screenshot({ clip }); await show(p); const b = await page.screenshot({ clip }); return { pass: a.equals(b) };
    });

// 2. A page brings a row into view: the list goes, the sheet stays, and no detent is said.
for (const [m, mode] of MODES) for (const [dev, c] of [["390", P], ["1440", D]]) for (const behavior of ["smooth", "instant"]) for (const block of ["start", "center", "end", "nearest"]) for (const row of [3, 30])
    await cell(`into view · ${behavior}, ${block}, row ${row} · ${dev} ${m}`, { scene: "sheet", opts: { ...L, rows: 40, foot: true }, ...c, ...mode }, async (p) => {
        await show(p); const r0 = await at(p); const s = await still(p, r0, await film(p, () => into(p, row, { behavior, block }), 1500)); const seen = await inView(p, row); return { pass: s.ok && seen, seen, ...s };
    });
for (const [m, mode] of MODES) {
    await cell(`into view · smooth, five rows 250 ms apart · 390 ${m}`, { scene: "sheet", opts: { ...L, rows: 40 }, ...P, ...mode }, async (p) => { await show(p); const r0 = await at(p); const s = await still(p, r0, await film(p, async () => { for (const r of [6, 12, 18, 24, 30]) { await into(p, r, { behavior: "smooth", block: "center" }); await wait(p, 250); } }, 1500)); return { pass: s.ok, ...s }; });
    await cell(`into view · smooth, from a tap on a row · 390 ${m}`, { scene: "sheet", opts: { ...L, rows: 40 }, ...P, ...mode }, async (p, page) => {
        await show(p); const r0 = await at(p); await p.evaluate(() => w.q('[data-row="2"]').addEventListener("click", () => w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: "start" })));
        const b = await p.evaluate(() => { const r = w.q('[data-row="2"]').getBoundingClientRect(); return [r.x + 60, r.y + 20]; }); const s = await still(p, r0, await film(p, () => page.touchscreen.tap(...b), 1500)); return { pass: s.ok && (await inView(p, 30)), ...s };
    });
    for (const [n, to, more] of [["up", 0.85], ["down", 0.4], ["up to the middle of three", 0.6, { detents: [0.3, 0.6, 1], detent: 0.3 }], ["down to the middle of three", 0.6, { detents: [0.3, 0.6, 1], detent: 1 }]]) await cell(`into view · smooth, as the page sends the sheet ${n} · 390 ${m}`, { scene: "sheet", opts: { ...L, detent: to === 0.4 ? 0.85 : 0.4, rows: 40, ...more }, ...P, ...mode }, async (p) => {
        await show(p); const r0 = await at(p); const f = await film(p, () => p.evaluate((to) => { w.set("detent", to); setTimeout(() => w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: "start" }), 60); }, to), 1900); const r = await at(p), s = await st(p); const g = f.filter((x) => x.t != null), v = g.map((x) => x.t); let back = 0, step = 0; for (let i = 1; i < v.length; i++) step = Math.max(step, Math.abs(v[i] - v[i - 1]) / Math.max(1, g[i].dt / 16.7)); for (let i = 1; i < v.length; i++) back = Math.max(back, (n.startsWith("down") ? -1 : 1) * (v[i] - v[i - 1])); return { pass: Math.abs(r.t - 844 * (1 - to)) < 2 && s.log.length === 0 && back < 3 && (mode.motion || step < 130), back, step, r0: r0.t, r1: r.t, ...s };
    });
}
for (const [sd, o] of [["top", {}], ["end", {}], ["bottom, at 0.85", { detent: 0.85 }], ["bottom, three stops from the middle", { detents: [0.3, 0.6, 1], detent: 0.6 }]]) if (!OLD || sd !== "end") for (const block of ["start", "center"])
    await cell(`into view · smooth, ${block} · ${sd} · 390`, { scene: "sheet", opts: { ...L, side: sd.split(",")[0], rows: 40, ...o }, ...P }, async (p) => { await show(p); const r0 = await at(p); const f = await film(p, () => p.evaluate((b) => w.q('[data-row="30"]').scrollIntoView({ behavior: "smooth", block: b, inline: "start" }), block), 1500); const mv = (k) => { const v = f.filter((x) => x.t != null).map((x) => x[k]); return Math.max(...v) - Math.min(...v); }; const s = await st(p); return { pass: ["t", "l", "b"].every((k) => mv(k) < 1) && s.log.length === 0, moved: ["t", "l", "b"].map(mv), r0, ...s }; });
if (CR) {
    await cell("into view · smooth, under a finger that rests on the sheet · 390", { scene: "sheet", opts: { ...L, rows: 40 }, ...P }, async (p) => { await show(p); const r0 = await at(p); const t = await touch(p); const f = await film(p, async () => { await t("touchStart", 195, 700); await wait(p, 400); await into(p, 30, { behavior: "smooth", block: "start" }); await wait(p, 900); await t("touchEnd"); }, 700); const s = await still(p, r0, f); return { pass: s.ok, ...s }; });
    // The stops come back to a finger in time: a quick flick, on a page at ease and on a busy one.
    for (const ms of [30, 60, 120]) for (const busy of [0, 30]) await cell(`throw · a ${ms} ms flick from rest reaches the next stop, eight times${busy ? ", on a busy page" : ""}`, { scene: "sheet", opts: { ...L, rows: 40 }, ...P }, async (p) => {
        await show(p); if (busy) await p.evaluate((b) => { const work = () => { const t = performance.now(); while (performance.now() - t < b); setTimeout(work, 2); }; work(); }, busy);
        const got = []; for (let i = 0; i < 8; i++) { await flick(p, 195, 700, -180, ms); await wait(p, 1100); got.push((await at(p))?.d); await p.evaluate(() => w.set("detent", 0.4)); await wait(p, 900); } return { pass: got.every((d) => d === 0.85), got };
    });
}

// 3. A key typed in a field the path hides is the field's.
for (const [m, mode] of MODES) for (const kind of ["closed", "closed, delegates", "closed, in a div", "closed, delegates, tabindex on its host", "closed, delegates, a div with tabindex", "open"]) for (const [n, c, o] of [["0.4 1440", D, L], ["0.4 390", P, L], ["no detents 1440", D, {}], ["no detents 390", P, {}]])
    await cell(`type · a field in a shadow root, ${kind} · ${n} ${m}`, { scene: "sheet", opts: { ...o, rows: 2 }, ...c, ...mode }, async (p) => {
        await show(p); const r0 = await at(p);
        await p.evaluate((kind) => { const mode = kind.startsWith("closed") ? "closed" : "open"; if (!customElements.get("a-field")) customElements.define("a-field", class extends HTMLElement {}); const f = document.createElement(/a div/.test(kind) ? "div" : "a-field"); const r = f.attachShadow({ mode, delegatesFocus: kind.includes("delegates") }); if (kind.includes("tabindex")) f.tabIndex = 0; r.innerHTML = "<input style='height:36px'>"; window.field = r.firstChild; f.style.display = "block"; w.q("[data-body]").prepend(f); window.field.focus({ preventScroll: true }); }, kind);
        // The field makes the body longer, and the sheet goes up to it in a glide.
        await wait(p, 1000); const s = await still(p, { ...r0, t: (await at(p)).t }, await film(p, async () => { await p.keyboard.type("12 Main St"); await p.keyboard.press("Home"); await p.keyboard.type("x "); await p.keyboard.press("End"); await p.keyboard.press("ArrowLeft"); await p.keyboard.type("-"); await p.keyboard.press("ArrowDown"); }, 500));
        const v = await p.evaluate(() => window.field.value); return { pass: v === "12 Main Stx- " && s.ok, v, ...s };
    });
for (const [n, c, o] of [["0.4 1440", D, L], ["0.4 390", P, L], ["no detents 390", P, {}]]) for (const key of ["PageDown", " ", "ArrowDown", "End"])
    await cell(`type · ${key === " " ? "Space" : key} on a control in a closed root scrolls the list or nothing · ${n}`, { scene: "sheet", opts: { ...o, rows: 20 }, ...c }, async (p) => {
        await show(p); await p.evaluate(() => { const f = document.createElement("a-tick"); const r = f.attachShadow({ mode: "closed" }); r.innerHTML = "<span tabindex=0>Tick</span>"; w.q("[data-body]").prepend(f); r.firstChild.focus({ preventScroll: true }); }); await wait(p, 300); const r0 = await at(p);
        const s = await still(p, r0, await film(p, async () => { for (let i = 0; i < 3; i++) { await p.keyboard.down(key); await wait(p, 200); await p.keyboard.up(key); await wait(p, 100); } }, 700)); const y = await p.evaluate(() => [scrollY, w.q("[data-body]").scrollTop, w.q('[data-slot="sheet-content-region"]').scrollTop]); return { pass: s.ok && y[0] === 0, y, ...s };
    });
// A row of a site's own that takes the focus itself, in a sheet beside a live page: its key moves neither the sheet nor the page.
// What a closed root holds is left its key, so there the sheet alone is held.
for (const [n, c] of [["1440", D], ["390", P]]) for (const [k, make] of [["a div with tabindex", "div"], ["a component with tabindex", "a-row"], ["a button in a closed root", "closed"]]) for (const key of [" ", "PageDown"])
    await cell(`keys · ${key === " " ? "Space" : key} on ${k} in a live sheet moves no sheet, and a row's no page · ${n}`, { scene: "sheet", opts: { ...L, modal: false, stay: true, rows: 3 }, ...c }, async (p) => {
        await show(p); await p.evaluate((make) => { const f = document.createElement(make === "closed" ? "a-box" : make); let at = f; if (make === "closed") { f.attachShadow({ mode: "closed" }).append((at = document.createElement("button"))); } else f.tabIndex = 0; at.textContent = "Row"; f.style.display = "block"; w.q("[data-body]").prepend(f); at.focus({ preventScroll: true }); }, make); await wait(p, 200); const r0 = await at(p);
        const s = await still(p, r0, await film(p, async () => { for (let i = 0; i < 2; i++) { await p.keyboard.down(key); await wait(p, 200); await p.keyboard.up(key); await wait(p, 100); } }, 600)); const y = await p.evaluate(() => scrollY); return { pass: s.ok && (y === 0 || make === "closed"), y, ...s };
    });
// 5. A finger comes down and lifts, at each stop: every stop is let in and taken out again, and the sheet stands still for both, on every frame.
for (const [mode, m] of MODES) for (const [k, o] of [["no detents", { rows: 8 }], ...[0.4, 0.6, 0.85].map((detent) => [`${detent} of three`, { detents: [0.4, 0.6, 0.85], detent, rows: 40 }])]) for (const held of [60, 500])
    await cell(`press · a finger down for ${held} ms moves nothing · ${k} · 390 ${mode}`, { scene: "sheet", opts: o, ...P, ...m }, async (p) => {
        await show(p); const r0 = await at(p);
        const send = (kind) => p.evaluate((kind) => { const at = document.elementFromPoint(195, 800); const touches = kind === "touchstart" ? [{ identifier: 1, target: at }] : []; if (kind === "touchstart") at.dispatchEvent(new PointerEvent("pointerdown", { pointerType: "touch", pointerId: 9, bubbles: true, composed: true })); at.dispatchEvent(Object.assign(new Event(kind, { bubbles: true, composed: true, cancelable: true }), { touches, changedTouches: [{ identifier: 1, target: at }] })); }, kind);
        const s = await still(p, r0, await film(p, async () => { await wait(p, 100); await send("touchstart"); await wait(p, held); await send("touchend"); }, 900)); return { pass: s.ok, ...s };
    });
}
if (process.argv[1]?.endsWith("round4.mjs")) { const { cell, done } = await open(); await round4(cell); await done("round4"); }
