// probe.mjs <engine> <label> <port> <out.json> [webkit build: 2370]
// The critic's edges of the press step, on the build seat's witness page (tools/harness/h.ts):
// T  the words' step tweens under Reduce Motion (every frame's colour from press to release);
// N  without Reduce Motion the words and plate keep their rest or hover ink when held;
// D  a disabled and an aria-disabled destructive glass Button take no step;
// S  a site's --button-ink on the element holds while pressed;
// K  a Space press under Reduce Motion;
// M  a site whose --foreground (and --destructive) is a color-mix(), pressed under Reduce
//    Motion: does the page live, and what ink is drawn.
// One browser per run, a new context per cell, both closed in finally.
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, label, port, out, build] = process.argv.slice(2);
const CACHE = "/Users/mkbabb/Library/Caches/ms-playwright";
const pw = build === "2370" ? await import("/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs") : await import("playwright");
const type = engine === "chromium" ? pw.chromium : pw.webkit;
const launch = { headless: true, ...(build ? { executablePath: `${CACHE}/webkit-${build}/pw_run.sh` } : {}) };

const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");
const PTR = { "fine-1440": { viewport: { width: 1440, height: 900 } }, "coarse-390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const url = (q) => `http://127.0.0.1:${port}/tests-visual/h/h.html?${new URLSearchParams(q)}`;

async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { d: png.data }; }
const center = (page, sel) => page.evaluate((sel) => { const el = document.querySelector(sel); el.scrollIntoView({ block: "center" }); const b = el.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, sel);
const state = (page, sel) => page.evaluate((sel) => { const el = document.querySelector(sel); const cs = getComputedStyle(el); return { color: cs.color, bg: cs.backgroundColor, scale: cs.scale, active: el.matches(":active"), hover: el.matches(":hover"), transition: cs.transitionProperty + " / " + cs.transitionDuration }; }, sel);

// The words' highest glyph ratio over the ground, as tools/press.mjs reads it, at the current state.
async function read(page, sel) {
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); el.setAttribute("data-crit", ""); const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.ceil(b.w), height: Math.ceil(b.h) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await tag.evaluate((t) => t.remove());
    await page.evaluate(() => document.querySelector("[data-crit]")?.removeAttribute("data-crit"));
    let best = null;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    return best ? { drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c) } : { drawn: null };
}

async function held(page, sel, { hover = false } = {}) {
    const p = await center(page, sel);
    await page.waitForTimeout(200);
    const rest = await state(page, sel);
    await page.mouse.move(p.x, p.y);
    if (hover) await page.waitForTimeout(500);
    const hov = hover ? { ...(await state(page, sel)), ...(await read(page, sel)) } : null;
    await page.mouse.down();
    await page.waitForTimeout(700);
    const down = { ...(await state(page, sel)), ...(await read(page, sel)) };
    await page.mouse.move(2, 2); await page.mouse.up(); await page.waitForTimeout(300);
    return { rest, hover: hov, held: down };
}

async function tween(page, sel) {
    const p = await center(page, sel);
    await page.waitForTimeout(300);
    await page.evaluate((sel) => {
        const el = document.querySelector(sel); const w = window; w.__s = []; const t0 = performance.now();
        const tick = () => { const t = performance.now() - t0; w.__s.push([Math.round(t), getComputedStyle(el).color, el.matches(":active")]); if (t < 1100) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
    }, sel);
    await page.waitForTimeout(100);
    await page.mouse.move(p.x, p.y); await page.mouse.down();
    await page.waitForTimeout(450);
    await page.mouse.move(2, 2); await page.mouse.up();
    await page.waitForTimeout(600);
    const s = await page.evaluate(() => window.__s);
    // Runs of one colour, with the time each began and whether the press was engaged.
    const runs = [];
    for (const [t, c, a] of s) { const last = runs[runs.length - 1]; if (!last || last.color !== c) runs.push({ t, color: c, active: a, frames: 1 }); else last.frames++; }
    return { frames: s.length, runs };
}

const cells = [
    { id: "T dark coarse page-secondary", theme: "dark", p: "coarse-390", rm: true, q: { page: "main", theme: "dark" }, run: (pg) => tween(pg, "[data-probe=page-btn-secondary]") },
    { id: "T light coarse card-primary", theme: "light", p: "coarse-390", rm: true, q: { page: "main" }, run: (pg) => tween(pg, "[data-probe=card-btn-primary]") },
    { id: "N dark coarse no-RM", theme: "dark", p: "coarse-390", rm: false, q: { page: "main", theme: "dark" }, run: async (pg) => ({ page2: await held(pg, "[data-probe=page-btn-secondary]"), card1: await held(pg, "[data-probe=card-btn-primary]") }) },
    { id: "N light coarse no-RM", theme: "light", p: "coarse-390", rm: false, q: { page: "main" }, run: async (pg) => ({ page2: await held(pg, "[data-probe=page-btn-secondary]"), card1: await held(pg, "[data-probe=card-btn-primary]") }) },
    { id: "N light fine no-RM", theme: "light", p: "fine-1440", rm: false, q: { page: "main" }, run: async (pg) => ({ card1: await held(pg, "[data-probe=card-btn-primary]", { hover: true }) }) },
    { id: "N dark fine no-RM", theme: "dark", p: "fine-1440", rm: false, q: { page: "main", theme: "dark" }, run: async (pg) => ({ page2: await held(pg, "[data-probe=page-btn-secondary]", { hover: true }) }) },
    { id: "D dark coarse RM disabled", theme: "dark", p: "coarse-390", rm: true, q: { page: "main", theme: "dark" }, run: async (pg) => {
        await pg.evaluate(() => { document.querySelector("[data-probe=page-btn-secondary]").setAttribute("disabled", ""); document.querySelector("[data-probe=page-btn-primary]").setAttribute("aria-disabled", "true"); });
        return { disabled: await held(pg, "[data-probe=page-btn-secondary]"), ariaDisabled: await held(pg, "[data-probe=page-btn-primary]") };
    } },
    { id: "D light coarse RM disabled", theme: "light", p: "coarse-390", rm: true, q: { page: "main" }, run: async (pg) => {
        await pg.evaluate(() => { document.querySelector("[data-probe=card-btn-secondary]").setAttribute("disabled", ""); document.querySelector("[data-probe=card-btn-primary]").setAttribute("aria-disabled", "true"); });
        return { disabled: await held(pg, "[data-probe=card-btn-secondary]"), ariaDisabled: await held(pg, "[data-probe=card-btn-primary]") };
    } },
    { id: "S light coarse RM site ink", theme: "light", p: "coarse-390", rm: true, q: { page: "main" }, run: async (pg) => {
        await pg.evaluate(() => document.querySelector("[data-probe=card-btn-primary]").style.setProperty("--button-ink", "rgb(0, 90, 0)"));
        return { card1: await held(pg, "[data-probe=card-btn-primary]") };
    } },
    { id: "S dark coarse RM site ink", theme: "dark", p: "coarse-390", rm: true, q: { page: "main", theme: "dark" }, run: async (pg) => {
        await pg.evaluate(() => document.querySelector("[data-probe=page-btn-secondary]").style.setProperty("--button-ink", "rgb(255, 240, 0)"));
        return { page2: await held(pg, "[data-probe=page-btn-secondary]") };
    } },
    { id: "K dark fine RM Space", theme: "dark", p: "fine-1440", rm: true, q: { page: "main", theme: "dark" }, run: async (pg) => {
        const sel = "[data-probe=page-btn-secondary]";
        await center(pg, sel); await pg.focus(sel); await pg.waitForTimeout(300);
        const rest = await state(pg, sel);
        await pg.keyboard.down("Space"); await pg.waitForTimeout(500);
        const down = { ...(await state(pg, sel)), ...(await read(pg, sel)) };
        await pg.keyboard.up("Space"); await pg.waitForTimeout(300);
        return { rest, held: down };
    } },
];
// The pages whose ink and red are both mixes crash build 2311 on load (v11.3.0 too), so they go last.
for (const red of [false, true]) for (const theme of ["light", "dark"]) {
    const q = { page: "mixsite", fg: "mix", ...(red ? { red: "mix" } : {}), ...(theme === "dark" ? { theme: "dark" } : {}) };
    cells.push({ id: `M ${theme} coarse RM fg-mix${red ? " red-mix" : ""}`, theme, p: "coarse-390", rm: true, q, mix: true, run: async (pg) => ({ page2: await held(pg, "[data-probe=page-btn-secondary]"), card1: await held(pg, "[data-probe=card-btn-primary]") }) });
}

const results = [];
let stuck = false;
const closeIn = (p, ms) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(() => r("timeout"), ms))]);
const browser = await type.launch(launch);
try {
    for (const c of cells) {
        const ctx = await browser.newContext({ ...PTR[c.p], deviceScaleFactor: 2, colorScheme: c.theme, reducedMotion: c.rm ? "reduce" : "no-preference" });
        let crashed = false;
        const rec = { cell: c.id, engine, label, build: build ?? null };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c.q), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1200);
            rec.loaded = true;
            await page.mouse.move(4, 4); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(150);
            const res = await Promise.race([c.run(page).then((o) => ({ o })), new Promise((r) => setTimeout(() => r({ hung: true }), 25000))]);
            if (res.hung) { rec.hung = true; stuck = true; throw new Error("the cell did not finish in 25 s (a page that dies mid-read leaves the read pending)"); }
            rec.out = res.o;
            rec.crashed = crashed;
            console.log(`alive ${c.id}`);
        } catch (e) {
            rec.crashed = crashed; rec.error = String(e).slice(0, 300);
            console.log(`${crashed ? "CRASH" : "ERROR"} ${c.id}: ${String(e).slice(0, 160)}`);
        } finally {
            results.push(rec);
            if (!stuck && (await closeIn(ctx.close(), 8000)) === "timeout") { rec.closeTimeout = true; stuck = true; }
            writeFileSync(out, JSON.stringify({ engine, label, build: build ?? null, version: browser.version?.() ?? null, stuck, partial: true, results }, null, 1));
        }
        if (stuck) { console.log(`STOP at ${c.id}: ${rec.hung ? "its read hung" : "its context did not close in 8 s"}; the cells after it are unread`); break; }
    }
} finally {
    await closeIn(browser.close(), 8000);
}
writeFileSync(out, JSON.stringify({ engine, label, build: build ?? null, version: browser.version?.() ?? null, stuck, results }, null, 1));
process.exit(0);
