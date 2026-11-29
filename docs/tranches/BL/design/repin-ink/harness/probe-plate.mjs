// probe-plate.mjs <dist-demo-dir> <chromium|webkit> <label> [cells] [pages] [schemes]
// Every ink on the firm plate, read the way colour's plate-ink tool reads it: each ink's
// computed colour (through its own alpha and its opacity up to the row) against the
// median of its row's pixels with every text in the row made transparent, read off an
// element screenshot. Cells:
//   select     the narrow Select at 390: each row's description and name
//   menu       a dock's DropdownMenu at 390: the label, each row's name and shortcut,
//              and the first row again once highlighted (ArrowDown)
//   menu-wide  the same menu at 1024, where it opens on the overlay plate, not the firm
// PROBE_CONTRAST=more adds a prefers-contrast: more pass over black and white. PROBE_CSS,
// when set, is added to the page once the plate is open (a trial of a rule).
// Serves the dist in-process on 127.0.0.1 (closed in finally); one browser per run, one
// context per cell, each closed in a finally. One JSON line a cell, with every row's
// ink and ground so a candidate ink can be scored against the same grounds offline.
import { createRequire } from "node:module";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/");
const pw = req("@playwright/test");
const [DIST, ENGINE = "chromium", LABEL = "?", CELLS = "select,menu,menu-wide", PAGES = "dark,light,spec,spec-dark,black,white,blue,yellow,default", SCHEMES = "light,dark"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, "http://x").pathname);
    let file = join(DIST, p === "/" ? "index.html" : p);
    let body;
    try { body = await readFile(file); } catch { file = join(DIST, "index.html"); body = await readFile(file); }
    rs.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    rs.end(body);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const over = (ink, gr) => ink.rgb.map((v, i) => Math.round(ink.op * v + (1 - ink.op) * gr[i]));

// In the page: an element's ink, its computed colour resolved to sRGB by a canvas, with
// its alpha and the opacity of itself and its ancestors up to the row.
const INK_OF = `(el, stop) => {
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#000"; g.fillStyle = getComputedStyle(el).color; g.fillRect(0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data;
    let op = d[3] / 255;
    for (let n = el; n && n !== stop; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
    return { rgb: [d[0], d[1], d[2]], op: +op.toFixed(3), css: getComputedStyle(el).color };
}`;

async function groundOf(page, row) {
    await row.evaluate((el) => {
        el.style.setProperty("color", "transparent", "important");
        for (const k of el.querySelectorAll("*")) k.style.setProperty("color", "transparent", "important");
    });
    await wait(60);
    const b64 = (await row.screenshot()).toString("base64");
    await row.evaluate((el) => {
        el.style.removeProperty("color");
        for (const k of el.querySelectorAll("*")) k.style.removeProperty("color");
    });
    const px = await page.evaluate(async (b64) => {
        const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
        const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data; const o = [];
        for (let y = 2; y < c.height - 2; y += 2) for (let x = 2; x < c.width - 2; x += 3) { const j = (y * c.width + x) * 4; o.push([d[j], d[j + 1], d[j + 2]]); }
        return o;
    }, b64);
    px.sort((a, b) => lum(a) - lum(b));
    return px[Math.floor(px.length / 2)];
}

async function readRow(page, row, kind) {
    const inks = await row.evaluate((el, src) => {
        const inkOf = eval(src);
        const pick = (sel) => { const e = sel === ":self" ? el : el.querySelector(sel); return e ? inkOf(e, el.parentElement) : null; };
        if (el.matches(".menu__label")) return { label: pick(":self") };
        return {
            desc: pick(".ink-desc"),
            name: pick('[id^="reka-select-item-text"], .ink-name'),
            shortcut: pick(".menu__shortcut"),
            hl: el.hasAttribute("data-highlighted"),
        };
    }, INK_OF);
    const ground = await groundOf(page, row);
    const r = { kind, hl: !!inks.hl, ground };
    for (const k of ["desc", "name", "shortcut", "label"]) if (inks[k]) { r[k] = ratio(over(inks[k], ground), ground); r[`${k}Ink`] = inks[k]; }
    return r;
}

const browser = await pw[ENGINE].launch();
try {
    const passes = [];
    for (const cell of CELLS.split(","))
        for (const scheme of SCHEMES.split(","))
            for (const bg of cell === "menu-wide" ? ["dark", "light", "black", "white"] : PAGES.split(",")) passes.push({ cell, scheme, bg, contrast: "no-preference" });
    if (process.env.PROBE_CONTRAST === "more")
        for (const cell of CELLS.split(",").filter((c) => c !== "menu-wide"))
            for (const scheme of SCHEMES.split(",")) for (const bg of ["black", "white"]) passes.push({ cell, scheme, bg, contrast: "more" });
    for (const { cell, scheme, bg, contrast } of passes) {
        const wide = cell === "menu-wide";
        const ctx = await browser.newContext({
            viewport: wide ? { width: 1024, height: 800 } : { width: 390, height: 844 }, deviceScaleFactor: 2,
            hasTouch: !wide, isMobile: !wide && ENGINE === "chromium", colorScheme: scheme, contrast,
        });
        const errors = [];
        try {
            const page = await ctx.newPage();
            page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
            const q = new URLSearchParams({ ink: "1", s: wide ? "menu" : cell, scheme, ...(bg === "default" ? {} : { bg }) });
            await page.goto(`${BASE}/?${q}`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__inkReady === true, null, { timeout: 30_000 });
            await wait(300);
            const trigger = page.locator(cell === "select" ? '[data-testid="trigger"]' : '[data-testid="menu-trigger"]');
            if (wide) await trigger.click(); else await trigger.tap();
            const plate = page.locator(cell === "select" ? '[data-slot="select-content"]' : '[role="menu"]').last();
            await plate.waitFor({ state: "visible" });
            if (process.env.PROBE_CSS) await page.addStyleTag({ content: process.env.PROBE_CSS });
            await wait(900);
            const attrs = await plate.evaluate((el) => {
                const p = el.closest("[data-plate]") ?? el.querySelector("[data-plate]");
                return { plate: p?.getAttribute("data-plate") ?? null };
            });
            // colour's mobile/space-sheet census, by its numbers, read before any text is
            // hidden: each line's ground is its ancestors' background colours composited over
            // oklch(L 0 0), L the page's ambient (0.35 for the spec's light colour, 0.90 for
            // its dark one), the ink through its alpha and opacity chain, WCAG 2.x, floor 4.5.
            const AMBIENT = { spec: 0.35, "spec-dark": 0.9 };
            const census = cell !== "select" || AMBIENT[bg] == null ? null : await plate.evaluate((root, L) => {
                const cv = document.createElement("canvas"); cv.width = cv.height = 1;
                const g = cv.getContext("2d");
                const resolve = (css) => {
                    const draw = (ground) => { g.fillStyle = ground; g.fillRect(0, 0, 1, 1); g.fillStyle = "#000"; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return g.getImageData(0, 0, 1, 1).data; };
                    const [r0, g0, b0] = draw("#000"); const [r1] = draw("#fff");
                    const a = 1 - (r1 - r0) / 255;
                    return a <= 0 ? [0, 0, 0, 0] : [r0 / a, g0 / a, b0 / a, a];
                };
                const over = (t, u) => [0, 1, 2].map((i) => t[3] * t[i] + (1 - t[3]) * u[i]);
                const lum = (c) => c.map((v) => v / 255).map((s) => (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
                const pg = resolve(`oklch(${L} 0 0)`);
                return Array.from(root.querySelectorAll('[role="option"] .ink-desc, [role="option"] [id^="reka-select-item-text"]')).map((el) => {
                    const layers = [];
                    for (let n = el; n && n !== document.body; n = n.parentElement) { const c = resolve(getComputedStyle(n).backgroundColor); if (c[3] > 0) layers.unshift(c); }
                    const ground = layers.reduce((gr, l) => over(l, gr), [pg[0], pg[1], pg[2]]);
                    const raw = resolve(getComputedStyle(el).color);
                    let op = 1; for (let n = el; n; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
                    const ink = over([raw[0], raw[1], raw[2], raw[3] * op], ground);
                    const [hi, lo] = [lum(ink), lum(ground)].sort((a, b) => b - a);
                    return { desc: el.classList.contains("ink-desc"), ratio: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100 };
                });
            }, AMBIENT[bg]);
            const censusOut = census ? {
                censusDescMin: Math.min(...census.filter((c) => c.desc).map((c) => c.ratio)),
                censusNameMin: Math.min(...census.filter((c) => !c.desc).map((c) => c.ratio)),
                censusUnder: census.filter((c) => c.ratio < 4.5).length, censusLines: census.length,
            } : {};
            const rows = [];
            if (cell === "select") {
                const opts = plate.locator('[role="option"]');
                for (let i = 0, n = await opts.count(); i < n; i++) rows.push(await readRow(page, opts.nth(i), "row"));
            } else {
                rows.push(await readRow(page, plate.locator(".menu__label").first(), "label"));
                const items = plate.locator('[role="menuitem"]');
                for (let i = 0, n = await items.count(); i < n; i++) rows.push(await readRow(page, items.nth(i), "row"));
                await page.keyboard.press("ArrowDown");
                await wait(400);
                const hl = plate.locator('[role="menuitem"][data-highlighted]').first();
                if (await hl.count()) rows.push(await readRow(page, hl, "row"));
            }
            const min = (k, kind) => { const v = rows.filter((r) => r[k] != null && (!kind || r.kind === kind)).map((r) => r[k]); return v.length ? Math.min(...v) : null; };
            console.log(JSON.stringify({
                label: LABEL, engine: ENGINE, cell, scheme, contrast, page: bg, ...attrs,
                descMin: min("desc"), labelMin: min("label"), shortcutMin: min("shortcut"), nameMin: min("name"),
                hlSeen: rows.some((r) => r.hl), ...censusOut, rows, errors,
            }));
        } catch (e) {
            console.log(JSON.stringify({ label: LABEL, engine: ENGINE, cell, scheme, contrast, page: bg, error: String(e).slice(0, 240), errors }));
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    server.close();
}
