// probe.mjs <engine> <label> <port> <out.json> [all|turn]
// The critic's cells, read by pixels: one browser for the run, a new context per cell,
// each context and the browser closed in finally.
//   dialog-table  a phone-card DataTable inside an open glass Dialog: a card label's glyphs
//   row5 / row5-page  an error line, a destructive primary and secondary Button and a Badge,
//                 in an open light glass Dialog and on the page, glass's red and a site's red
//   pill / pill-card  the selected pill's edge against the track; with turn=1 the scheme
//                 turns 600 ms after load (fg=mix: a --foreground that is a color-mix())
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, label, port, out] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");

const PTR = { "fine-1280": { viewport: { width: 1280, height: 900 } }, "coarse-390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const set = process.argv[6] ?? "all";
const cells = [];
if (set === "all") {
    for (const theme of ["light", "dark"]) for (const p of ["fine-1280", "coarse-390"]) cells.push({ page: "dialog-table", theme, p });
    for (const site of [null, "#be123c"]) for (const page of ["row5-page", "row5"]) cells.push({ page, theme: "light", p: "fine-1280", site });
    for (const theme of ["light", "dark"]) for (const p of ["fine-1280", "coarse-390"]) cells.push({ page: "pill-card", theme, p });
    for (const theme of ["light", "dark"]) for (const p of ["fine-1280", "coarse-390"]) cells.push({ page: "row5-card", theme, p });
    for (const p of ["fine-1280", "coarse-390"]) for (const page of ["row5-page", "row5"]) cells.push({ page, theme: "dark", p });
}
for (const theme of ["light", "dark"]) for (const p of ["fine-1280", "coarse-390"]) cells.push({ page: "pill", theme, p, fg: "mix", turn: true });

const url = (c) => { const q = new URLSearchParams({ page: c.page }); if (c.theme === "dark") q.set("theme", "dark"); if (c.site) q.set("sitered", c.site); if (c.fg) q.set("fg", c.fg); if (c.turn) q.set("turn", "1"); return `http://127.0.0.1:${port}/tests-visual/crit/crit-harness.html?${q}`; };
async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { w: png.width, h: png.height, d: png.data, sx: png.width / clip.width }; }
const px = (img, x, y) => { x = Math.max(0, Math.min(img.w - 1, Math.round(x))); y = Math.max(0, Math.min(img.h - 1, Math.round(y))); const i = (y * img.w + x) * 4; return [img.d[i], img.d[i + 1], img.d[i + 2]]; };

// glyph contrast: the text drawn and made clear; the highest ratio of a drawn pixel to the ground under it
async function glyphs(page, sel) {
    const box = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); el.setAttribute("data-crit", ""); const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, color: getComputedStyle(el).color }; }, sel);
    if (!box) return { sel, missing: true };
    await page.waitForTimeout(150);
    const clip = { x: Math.max(0, Math.floor(box.x)), y: Math.max(0, Math.floor(box.y)), width: Math.max(1, Math.ceil(box.w)), height: Math.max(1, Math.ceil(box.h)) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await page.evaluate((t) => { t.remove(); document.querySelector("[data-crit]")?.removeAttribute("data-crit"); }, tag);
    let best = null, n = 0;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], b = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9) continue; n++; const r = ratio(a, b); if (!best || r > best.r) best = { r, a, b }; }
    return best ? { sel, glyphs: n, drawn: r2(best.r), ink: hex(best.a), ground: hex(best.b), color: box.color } : { sel, glyphs: 0, color: box.color };
}
// a plate's fill off its label: a pixel 5 px in from its inline start, at mid height
async function fill(page, sel) {
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
    if (!b) return { sel, missing: true };
    const img = await shot(page, { x: Math.floor(b.x), y: Math.floor(b.y), width: Math.ceil(b.w), height: Math.ceil(b.h) });
    return { sel, fill: hex(px(img, 5 * img.sx, (b.h / 2) * img.sx)) };
}
async function pill(page) {
    const g = await page.evaluate(() => { const ind = document.querySelector(".segmented-indicator"), trk = document.querySelector(".segmented-tabs"); if (!ind || !trk) return null; const a = ind.getBoundingClientRect(), b = trk.getBoundingClientRect(); return { ind: { x: a.x, y: a.y, w: a.width, h: a.height }, trk: { x: b.x, y: b.y, w: b.width, h: b.height }, dark: document.documentElement.classList.contains("dark"), shadow: getComputedStyle(ind).boxShadow.slice(0, 120) }; });
    if (!g) return { missing: true };
    const clip = { x: Math.floor(g.trk.x - 6), y: Math.floor(g.trk.y - 6), width: Math.ceil(g.trk.w + 12), height: Math.ceil(g.trk.h + 12) };
    const img = await shot(page, clip); const s = img.sx;
    const L = (g.ind.x - clip.x) * s, T = (g.ind.y - clip.y) * s, R = L + g.ind.w * s, B = T + g.ind.h * s, mx = (L + R) / 2, my = (T + B) / 2;
    const side = (pts, o) => { const t = px(img, o[0], o[1]); let best = 0; for (const [x, y] of pts) best = Math.max(best, ratio(px(img, x, y), t)); return r2(best); };
    const n = Math.ceil(1.5 * s);
    const sides = [side(Array.from({ length: n }, (_, k) => [L + 0.5 + k, my]), [L - 1.5 * s, my]), side(Array.from({ length: n }, (_, k) => [R - 0.5 - k, my]), [R + 1.5 * s, my]), side(Array.from({ length: n }, (_, k) => [mx, T + 0.5 + k]), [mx, T - 1.5 * s]), side(Array.from({ length: n }, (_, k) => [mx, B - 0.5 - k]), [mx, B + 1.5 * s])];
    return { edgeMin: Math.min(...sides), sides, dark: g.dark, shadow: g.shadow };
}

const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.page} ${c.theme} ${c.p}${c.site ? " site-red " + c.site : ""}${c.fg ? " fg-mix" : ""}${c.turn ? " turn" : ""}`;
        const ctx = await browser.newContext({ ...PTR[c.p], deviceScaleFactor: 2, colorScheme: c.theme });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(c.turn ? 2200 : 1500);
            const rec = { cell: name, engine };
            if (c.page === "dialog-table") {
                rec.cards = await page.evaluate(() => document.querySelectorAll("[data-probe=overlay] .data-table-card").length);
                rec.label = await glyphs(page, "[data-probe=overlay] .data-table-card-label");
                rec.title = await glyphs(page, "[data-probe=overlay] .data-table-card-title");
            } else if (c.page.startsWith("row5")) {
                const scope = c.page === "row5" ? "[data-probe=overlay]" : c.page === "row5-card" ? "[data-cell=card]" : "[data-cell=page]";
                rec.error = await glyphs(page, `${scope} .labeled-field-error`);
                rec.primary = { ...(await fill(page, `${scope} [data-probe=btn-primary]`)), label: await glyphs(page, `${scope} [data-probe=btn-primary]`) };
                rec.secondary = { ...(await fill(page, `${scope} [data-probe=btn-secondary]`)), label: await glyphs(page, `${scope} [data-probe=btn-secondary]`) };
                rec.badge = { ...(await fill(page, `${scope} [data-probe=badge]`)), label: await glyphs(page, `${scope} [data-probe=badge]`) };
            } else {
                rec.pill = await pill(page);
            }
            rec.crashed = crashed; results.push(rec);
            console.log(`alive ${name} ${JSON.stringify(rec).slice(0, 600)}`);
        } catch (e) {
            results.push({ cell: name, engine, crashed, error: String(e).slice(0, 300) });
            console.log(`${crashed ? "CRASH" : "ERROR"} ${name}: ${String(e).slice(0, 200)}`);
        } finally { await ctx.close().catch(() => {}); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
