// firm.mjs <engine> <label> <port> <out.json> [executablePath]
// The WCAG ruling's N5: row 5's firm-plate arm, read by pixels. At 390 a menu a dock opened
// and a Select's list take the firm plate (`data-plate="firm"`). Each holds an item in the
// error red (`text-destructive`, as keyframes.js draws its "Clear all"). Light and dark,
// touch and mouse at 390, the item at rest and highlighted (moved to by the keyboard), and a
// plain item beside it. The words are read as the press witness reads them: drawn, then
// made clear; the highest ratio of a drawn pixel to the ground under it. One browser per
// run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, label, port, out, executablePath] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");
const PTR = { "coarse-390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, "fine-390": { viewport: { width: 390, height: 844 } } };
const PAGES = {
    menu: { plate: "[data-probe=menu]", red: "[data-probe=menu-destructive]", plain: "[data-probe=menu] [role=menuitem]:not([data-probe])" },
    select: { plate: "[data-probe=select]", red: "[data-probe=select-destructive]", plain: "[data-probe=select] [role=option]:not([data-probe])" },
};

async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { d: png.data }; }
async function words(page, sel) {
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.setAttribute("data-crit", ""); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { x: r.x, y: r.y, w: r.width, h: r.height, color: cs.color, highlighted: el.hasAttribute("data-highlighted") }; }, sel);
    if (!b || b.w < 1) return { missing: true };
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.ceil(b.w), height: Math.ceil(b.h) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await tag.evaluate((t) => t.remove());
    await page.evaluate(() => document.querySelector("[data-crit]")?.removeAttribute("data-crit"));
    let best = null;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    return best ? { drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c), color: b.color, highlighted: b.highlighted } : { glyphs: 0, color: b.color };
}

const results = [];
const browser = await type.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
try {
    for (const [pg, s] of Object.entries(PAGES)) for (const theme of ["light", "dark"]) for (const [p, popts] of Object.entries(PTR)) {
        const name = `${pg} ${theme} ${p}`;
        const ctx = await browser.newContext({ ...popts, deviceScaleFactor: 2, colorScheme: theme, reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            const q = new URLSearchParams({ page: pg });
            if (theme === "dark") q.set("theme", "dark");
            await page.goto(`http://127.0.0.1:${port}/tests-visual/h/h.html?${q}`, { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForSelector(s.red, { timeout: 8000 });
            await page.waitForTimeout(1200);
            const plate = await page.evaluate((sel) => { const el = document.querySelector(sel); const cs = el && getComputedStyle(el); return el ? { plate: el.getAttribute("data-plate"), red: cs.getPropertyValue("--destructive").trim() } : null; }, s.plate);
            const rec = { cell: name, engine, label, ...plate };
            rec.plainRest = await words(page, s.plain);
            rec.redRest = await words(page, s.red);
            await page.focus(s.red).catch(() => {});
            await page.waitForTimeout(400);
            rec.redHighlighted = await words(page, s.red);
            results.push(rec);
            console.log(`alive ${name}: plate ${plate?.plate}`);
        } catch (e) {
            results.push({ cell: name, engine, label, error: String(e).slice(0, 300) });
            console.log(`ERROR ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
