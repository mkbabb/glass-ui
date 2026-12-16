// sweep.mjs <engine> <port> <out.json>
// The press ink, measured before it lands. On the rows build (rows 1 to 8, no press step), a
// destructive glass Button is held down under Reduce Motion, on the page, a Card and an open
// Dialog, light and dark, on glass's page and atlas's paper, fine 1440 and coarse 390, once
// for each candidate ink of the pressed words, set by an unlayered rule on the held Button's
// private ink seam. Read by pixels as the critic's press probe reads them
// (wcag-1131/critic-r3/press.mjs): the words drawn, then made clear; the highest ratio of a
// drawn pixel to the ground under it. A first press on the page warms a touch context, so
// the page's own first press engages :active (the critic's N7). One browser per run, a new
// context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");
const PTR = { "fine-1440": { viewport: { width: 1440, height: 900 } }, "coarse-390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const INKS = {
    dark: [30, 50, 55, 60, 65, 70].map((n) => [`red+fg ${n}%`, `color-mix(in oklab, var(--destructive), var(--foreground) ${n}%)`]),
    light: [0, 30, 45, 60, 75, 100].map((n) => [`fg+black ${n}%`, `color-mix(in oklab, var(--foreground), black ${n}%)`]),
};
const SEL = '.button[data-tone="destructive"]:is([data-emphasis="primary"], [data-emphasis="secondary"]):active';

const cells = [];
for (const p of ["fine-1440", "coarse-390"]) {
    for (const ground of [null, "#fdf3ea"]) cells.push({ page: "main", theme: "light", p, ground });
    for (const ground of [null, "#27201a"]) cells.push({ page: "main", theme: "dark", p, ground });
    cells.push({ page: "dialog", theme: "light", p });
    cells.push({ page: "dialog", theme: "dark", p });
}
const url = (c) => {
    const q = new URLSearchParams({ page: c.page });
    if (c.theme === "dark") q.set("theme", "dark");
    if (c.ground) q.set("ground", c.ground);
    return `http://127.0.0.1:${port}/tests-visual/h/h.html?${q}`;
};
async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { w: png.width, h: png.height, d: png.data }; }

async function pressRead(page, sel) {
    const b0 = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }, sel);
    if (!b0) return { missing: true };
    await page.waitForTimeout(150);
    await page.mouse.move(b0.x + b0.w / 2, b0.y + b0.h / 2);
    await page.mouse.down();
    await page.waitForTimeout(600);
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); el.setAttribute("data-crit", ""); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { x: r.x, y: r.y, w: r.width, h: r.height, color: cs.color, active: el.matches(":active") }; }, sel);
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.max(1, Math.ceil(b.w)), height: Math.max(1, Math.ceil(b.h)) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await tag.evaluate((t) => t.remove());
    await page.evaluate(() => document.querySelector("[data-crit]")?.removeAttribute("data-crit"));
    await page.mouse.move(2, 2);
    await page.mouse.up();
    await page.evaluate(() => document.activeElement?.blur?.());
    await page.waitForTimeout(250);
    let best = null;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    return best ? { drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c), active: b.active, color: b.color } : { glyphs: 0, active: b.active };
}

const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.page} ${c.theme} ${c.p}${c.ground ? " ground " + c.ground : ""}`;
        const ctx = await browser.newContext({ ...PTR[c.p], deviceScaleFactor: 2, colorScheme: c.theme, reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1200);
            if (c.page === "main") { await page.mouse.move(4, 4); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(150); }
            const scopes = c.page === "main" ? ["page", "card"] : ["dialog"];
            for (const [inkName, ink] of INKS[c.theme]) {
                const tag = await page.addStyleTag({ content: `@media (prefers-reduced-motion: reduce) { ${SEL} { --_button-plate-ink: ${ink}; } }` });
                for (const s of scopes) for (const e of ["primary", "secondary"]) {
                    const r = await pressRead(page, `[data-probe=${s}-btn-${e}]`);
                    results.push({ engine, cell: name, theme: c.theme, ink: inkName, reading: `${s}-${e}-press`, ...r });
                }
                await tag.evaluate((t) => t.remove());
            }
            console.log(`alive ${name}`);
        } catch (e) {
            results.push({ engine, cell: name, error: String(e).slice(0, 300) });
            console.log(`ERROR ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version: browser.version?.() ?? null, results }, null, 1));
