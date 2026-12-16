// press.mjs <engine> <label> <port> <out.json>
// Round 3 critic: a destructive glass Button's words under Reduce Motion, at rest, hovered
// (fine) and pressed (held down), on the page, a Card and an open Dialog, light and dark, on
// glass's page and atlas's paper, fine 1280 and coarse 390. Under Reduce Motion a press is a
// fill step past the hover (button/styles.css), darker in light and lighter in dark. Read by
// pixels: the words drawn, then made clear; the highest ratio of a drawn pixel to the ground
// under it. One browser per run, a new context per cell, each closed in finally.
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

// SET=dialog reads the open Dialog alone (a re-run after the first run's Escape closed it).
const only = process.env.SET ?? "all";
const cells = [];
for (const p of ["fine-1280", "coarse-390"]) {
    if (only !== "dialog") {
        for (const ground of [null, "#fdf3ea"]) cells.push({ page: "main", theme: "light", p, ground });
        for (const ground of [null, "#27201a"]) cells.push({ page: "main", theme: "dark", p, ground });
    }
    cells.push({ page: "dialog", theme: "light", p });
    cells.push({ page: "dialog", theme: "dark", p });
}
const url = (c) => {
    const q = new URLSearchParams({ page: c.page });
    if (c.theme === "dark") q.set("theme", "dark");
    if (c.ground) q.set("ground", c.ground);
    return `http://127.0.0.1:${port}/tests-visual/crit/c2-harness.html?${q}`;
};
async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { w: png.width, h: png.height, d: png.data }; }
const box = (page, sel) => page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }, sel);

async function glyphs(page, sel, state) {
    const b0 = await box(page, sel);
    if (!b0) return { missing: true };
    await page.waitForTimeout(200);
    if (state === "hover") await page.mouse.move(b0.x + b0.w / 2, b0.y + b0.h / 2);
    if (state === "press") { await page.mouse.move(b0.x + b0.w / 2, b0.y + b0.h / 2); await page.mouse.down(); }
    await page.waitForTimeout(state === "rest" ? 200 : 800);
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.setAttribute("data-crit", ""); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { x: r.x, y: r.y, w: r.width, h: r.height, color: cs.color, bg: cs.backgroundColor, hover: el.matches(":hover"), active: el.matches(":active"), rm: matchMedia("(prefers-reduced-motion: reduce)").matches }; }, sel);
    if (!b) { if (state === "press") await page.mouse.up().catch(() => {}); return { missing: true, state }; }
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.max(1, Math.ceil(b.w)), height: Math.max(1, Math.ceil(b.h)) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await tag.evaluate((t) => t.remove());
    await page.evaluate(() => { document.querySelector("[data-crit]")?.removeAttribute("data-crit"); });
    if (state === "press") { await page.mouse.move(2, 2); await page.mouse.up(); }
    if (state === "hover") await page.mouse.move(2, 2);
    await page.evaluate(() => document.activeElement?.blur?.());
    let best = null, n = 0;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; n++; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    const meta = { color: b.color, bg: b.bg, hover: b.hover, active: b.active, rm: b.rm };
    return best ? { glyphs: n, drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c), ...meta } : { glyphs: 0, ...meta };
}

const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.page} ${c.theme} ${c.p}${c.ground ? " ground " + c.ground : ""}`;
        const ctx = await browser.newContext({ ...PTR[c.p], deviceScaleFactor: 2, colorScheme: c.theme, reducedMotion: "reduce" });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1500);
            const fine = c.p.startsWith("fine");
            const rec = { cell: name, engine, label };
            const scopes = c.page === "main" ? ["page", "card"] : ["dialog"];
            for (const s of scopes) for (const e of ["primary", "secondary"]) {
                const sel = `[data-probe=${s}-btn-${e}]`;
                rec[`${s}-${e}-rest`] = await glyphs(page, sel, "rest");
                if (fine) rec[`${s}-${e}-hover`] = await glyphs(page, sel, "hover");
                rec[`${s}-${e}-press`] = await glyphs(page, sel, "press");
            }
            rec.crashed = crashed;
            results.push(rec);
            console.log(`alive ${name}`);
        } catch (e) {
            results.push({ cell: name, engine, label, crashed, error: String(e).slice(0, 300) });
            console.log(`${crashed ? "CRASH" : "ERROR"} ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
