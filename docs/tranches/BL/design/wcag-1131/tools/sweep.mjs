// sweep.mjs <engine> <label> <port> <out.json>
// Round 2's sweep on the harness's page=sweep: the selected pill's edge at each light share
// (the band inside the pill against the track 1.5 px outside, each side, the lowest side) and
// the destructive Button's label at each ink, primary and secondary, at rest and hovered on a
// fine pointer, on the page, a Card and an open glass Dialog. One browser for the run, a new
// context per cell, each context and the browser closed in finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine = "chromium", label = "cure", port = "4611", out, edges = "0.48,0.56,0.6,0.64,0.68,0.72", inks = "0,30,50,60,65,70", themes = "light,dark"] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");

const GROUNDS = { light: [["glass", {}], ["atlas-paper", { ground: "#fdf3ea", muted: "#6f6056" }], ["audit-tint", { ground: "#e5dbd1", muted: "#6f6056" }]], dark: [["glass", {}], ["atlas-paper", { ground: "#27201a", muted: "#a59d92" }]] };
const PTR = [["fine-1280", { viewport: { width: 1280, height: 900 } }], ["coarse-390", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]];
const cells = [];
for (const theme of themes.split(",")) for (const [g, q] of GROUNDS[theme]) for (const where of ["page", "card", "dialog"]) for (const [p, po] of PTR) cells.push({ theme, g, q, where, p, po });

const url = (c) => { const q = new URLSearchParams({ ...c.q, page: "sweep", where: c.where, edges, inks }); if (c.theme === "dark") q.set("theme", "dark"); return `http://127.0.0.1:${port}/tests-visual/wcag/wcag-harness.html?${q}`; };
async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { w: png.width, h: png.height, d: png.data, sx: png.width / clip.width }; }
const px = (img, x, y) => { x = Math.max(0, Math.min(img.w - 1, Math.round(x))); y = Math.max(0, Math.min(img.h - 1, Math.round(y))); const i = (y * img.w + x) * 4; return [img.d[i], img.d[i + 1], img.d[i + 2]]; };

async function pill(page, scope) {
    const g = await page.evaluate((scope) => {
        const ind = document.querySelector(`${scope} .segmented-indicator`), trk = document.querySelector(`${scope} .segmented-tabs`);
        if (!ind || !trk) return null;
        ind.scrollIntoView({ block: "center" });
        const a = ind.getBoundingClientRect(), b = trk.getBoundingClientRect();
        return { ind: { x: a.x, y: a.y, w: a.width, h: a.height }, trk: { x: b.x, y: b.y, w: b.width, h: b.height } };
    }, scope);
    if (!g) return { missing: true };
    await page.waitForTimeout(120);
    const g2 = await page.evaluate((scope) => { const a = document.querySelector(`${scope} .segmented-indicator`).getBoundingClientRect(), b = document.querySelector(`${scope} .segmented-tabs`).getBoundingClientRect(); return { ind: { x: a.x, y: a.y, w: a.width, h: a.height }, trk: { x: b.x, y: b.y, w: b.width, h: b.height } }; }, scope);
    const clip = { x: Math.floor(g2.trk.x - 6), y: Math.floor(g2.trk.y - 6), width: Math.ceil(g2.trk.w + 12), height: Math.ceil(g2.trk.h + 12) };
    const img = await shot(page, clip); const s = img.sx;
    const L = (g2.ind.x - clip.x) * s, T = (g2.ind.y - clip.y) * s, R = L + g2.ind.w * s, B = T + g2.ind.h * s, mx = (L + R) / 2, my = (T + B) / 2;
    const n = Math.ceil(1.5 * s);
    const side = (name, pts, o) => { const t = px(img, o[0], o[1]); let best = null; for (const [x, y] of pts) { const p = px(img, x, y); const r = ratio(p, t); if (!best || r > best.r) best = { r, p }; } return { side: name, ratio: r2(best.r), edge: hex(best.p), track: hex(t) }; };
    const sides = [
        side("left", Array.from({ length: n }, (_, k) => [L + 0.5 + k, my]), [L - 1.5 * s, my]),
        side("right", Array.from({ length: n }, (_, k) => [R - 0.5 - k, my]), [R + 1.5 * s, my]),
        side("top", Array.from({ length: n }, (_, k) => [mx, T + 0.5 + k]), [mx, T - 1.5 * s]),
        side("bottom", Array.from({ length: n }, (_, k) => [mx, B - 0.5 - k]), [mx, B + 1.5 * s]),
    ];
    const low = sides.reduce((a, b) => (b.ratio < a.ratio ? b : a));
    return { edgeMin: low.ratio, lowSide: low.side, sides };
}

async function glyphs(page, sel, hover) {
    const box = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); el.setAttribute("data-sw", ""); return true; }, sel);
    if (!box) return { sel, missing: true };
    await page.waitForTimeout(120);
    const b = await page.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
    const still = await page.addStyleTag({ content: "[data-sw], [data-sw] * { transition: none !important; }" });
    if (hover) { await page.mouse.move(b.x + b.w - 6, b.y + b.h / 2); await page.waitForTimeout(400); }
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.max(1, Math.ceil(b.w)), height: Math.max(1, Math.ceil(b.h)) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-sw], [data-sw] * { color: transparent !important; -webkit-text-fill-color: transparent !important; }" });
    await page.waitForTimeout(80);
    const Bi = await shot(page, clip);
    await page.evaluate(([t, u]) => { t.remove(); u.remove(); document.querySelector("[data-sw]")?.removeAttribute("data-sw"); }, [tag, still]);
    if (hover) { await page.mouse.move(2, 2); await page.waitForTimeout(250); }
    let best = null, n = 0;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [Bi.d[i], Bi.d[i + 1], Bi.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; n++; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    return best ? { glyphs: n, drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c) } : { glyphs: 0 };
}

const EDGE = edges.split(",").map((x) => String(Number(x)));
const INK = inks.split(",").map((x) => String(Number(x)));
const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.theme} ${c.g} ${c.where} ${c.p}`;
        const ctx = await browser.newContext({ ...c.po, deviceScaleFactor: 2, colorScheme: c.theme });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1500);
            const rec = { cell: name, theme: c.theme, ground: c.g, where: c.where, pointer: c.p, edge: {}, ink: {} };
            for (const a of EDGE) rec.edge[a] = await pill(page, `[data-sweep-pill="${a}"]`);
            const hover = c.p === "fine-1280";
            for (const p of INK) {
                const s = `[data-sweep-ink="${p}"]`;
                rec.ink[p] = {
                    primary: await glyphs(page, `${s} [data-probe=btn-primary]`),
                    secondary: await glyphs(page, `${s} [data-probe=btn-secondary]`),
                    ...(hover ? { primaryHover: await glyphs(page, `${s} [data-probe=btn-primary]`, true), secondaryHover: await glyphs(page, `${s} [data-probe=btn-secondary]`, true) } : {}),
                };
            }
            rec.crashed = crashed;
            results.push(rec);
            const e = EDGE.map((a) => `${a}:${rec.edge[a].edgeMin ?? "-"}`).join(" ");
            const k = INK.map((p) => `${p}:${rec.ink[p].primary.drawn ?? "-"}/${rec.ink[p].secondary.drawn ?? "-"}${hover ? `/${rec.ink[p].primaryHover.drawn ?? "-"}/${rec.ink[p].secondaryHover.drawn ?? "-"}` : ""}`).join(" ");
            console.log(`alive ${name} | edge ${e} | ink ${k}`);
        } catch (e) {
            results.push({ cell: name, crashed, error: String(e).slice(0, 300) });
            console.log(`${crashed ? "CRASH" : "ERROR"} ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
if (out) writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
