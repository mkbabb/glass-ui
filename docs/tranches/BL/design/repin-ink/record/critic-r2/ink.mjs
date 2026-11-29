// ink.mjs <dist> <chromium|webkit> <label> [cells] [pages] [schemes]
// The round-2 critic's ink probe, colour's plate-ink method: each text's computed colour
// (through its own alpha and the opacity of itself and its ancestors up to the row)
// against the median of its row's pixels with every text in the row transparent, read
// off an element screenshot. Cells:
//   select     the narrow Select at 390 (rows, descriptions, the group label, a disabled row)
//   menu       a dock's DropdownMenu at 390 (label, names, shortcuts; a checkbox row)
//   menu-free  a DropdownMenu outside a dock at 390 (the floating plate, not firm)
//   menu-wide  the dock's menu at 1024 (the overlay plate, not firm)
// The first row is read again once highlighted (ArrowDown). Serves the dist in-process;
// one browser per run, one context per cell, each closed in a finally.
import { createRequire } from "node:module";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/")("@playwright/test");
const [DIST, ENGINE = "chromium", LABEL = "?", CELLS = "select,menu,menu-free,menu-wide",
    PAGES = "dark,light,black,white,checker,ramp,rampdown,red,default", SCHEMES = "light,dark"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, "http://x").pathname);
    let file = join(DIST, p === "/" ? "index.html" : p), body;
    try { body = await readFile(file); } catch { file = join(DIST, "index.html"); body = await readFile(file); }
    rs.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }); rs.end(body);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const over = (ink, gr) => ink.rgb.map((v, i) => Math.round(ink.op * v + (1 - ink.op) * gr[i]));
const INK = `(el, stop) => {
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#000"; g.fillStyle = getComputedStyle(el).color; g.fillRect(0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data; let op = d[3] / 255;
    for (let n = el; n && n !== stop; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
    return { rgb: [d[0], d[1], d[2]], op: +op.toFixed(3) };
}`;
async function ground(page, row) {
    await row.evaluate((el) => { for (const k of [el, ...el.querySelectorAll("*")]) k.style.setProperty("color", "transparent", "important"); });
    await wait(60);
    const b64 = (await row.screenshot()).toString("base64");
    await row.evaluate((el) => { for (const k of [el, ...el.querySelectorAll("*")]) k.style.removeProperty("color"); });
    const px = await page.evaluate(async (b64) => {
        const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
        const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data, o = [];
        for (let y = 2; y < c.height - 2; y += 2) for (let x = 2; x < c.width - 2; x += 3) { const j = (y * c.width + x) * 4; o.push([d[j], d[j + 1], d[j + 2]]); }
        return o;
    }, b64);
    px.sort((a, b) => lum(a) - lum(b));
    return px[Math.floor(px.length / 2)];
}
async function readRow(page, row) {
    const inks = await row.evaluate((el, src) => {
        const inkOf = eval(src), out = {};
        const one = (k, sel) => { const e = sel ? el.querySelector(sel) : el; if (e) out[k] = inkOf(e, el.parentElement); };
        if (el.matches(".menu__label, [role='group'] > :first-child:not([role='option'])")) one("label");
        else {
            one("desc", ".cr-desc"); one("descDisabled", ".cr-desc-disabled");
            one("name", '[id^="reka-select-item-text"], .cr-name'); one("shortcut", ".menu__shortcut");
        }
        return { out, hl: el.hasAttribute("data-highlighted"), disabled: el.hasAttribute("data-disabled") };
    }, INK);
    const gr = await ground(page, row), r = { hl: inks.hl, disabled: inks.disabled, ground: gr };
    for (const [k, ink] of Object.entries(inks.out)) r[k] = ratio(over(ink, gr), gr);
    return r;
}
const browser = await pw[ENGINE].launch();
try {
    for (const cell of CELLS.split(","))
        for (const scheme of SCHEMES.split(","))
            for (const bg of cell === "menu-wide" ? ["light", "white", "dark", "black"] : PAGES.split(",")) {
                const wide = cell === "menu-wide";
                const ctx = await browser.newContext({ viewport: wide ? { width: 1024, height: 800 } : { width: 390, height: 844 },
                    deviceScaleFactor: 2, hasTouch: !wide, isMobile: !wide && ENGINE === "chromium", colorScheme: scheme });
                try {
                    const page = await ctx.newPage(), errors = [];
                    page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
                    const q = new URLSearchParams({ critic: "1", s: wide ? "menu" : cell, scheme, ...(bg === "default" ? {} : { bg }) });
                    await page.goto(`${BASE}/?${q}`, { waitUntil: "load" });
                    await page.waitForFunction(() => window.__crReady === true, null, { timeout: 30_000 });
                    await wait(300);
                    const trig = page.locator(cell === "select" ? '[data-testid="trigger"]' : '[data-testid="menu-trigger"]');
                    if (wide) await trig.click(); else await trig.tap();
                    const plate = page.locator(cell === "select" ? '[data-slot="select-content"]' : '[role="menu"]').last();
                    await plate.waitFor({ state: "visible" }); await wait(900);
                    const plateAttr = await plate.evaluate((el) => (el.closest("[data-plate]") ?? el.querySelector("[data-plate]"))?.getAttribute("data-plate") ?? null);
                    const rows = [];
                    if (cell === "select") {
                        const lab = plate.locator('[role="group"] > :first-child').first();
                        if (await lab.count()) rows.push({ kind: "label", ...(await readRow(page, lab)) });
                        const o = plate.locator('[role="option"]');
                        for (let i = 0, n = await o.count(); i < n; i++) rows.push({ kind: "row", ...(await readRow(page, o.nth(i))) });
                    } else {
                        rows.push({ kind: "label", ...(await readRow(page, plate.locator(".menu__label").first())) });
                        const it = plate.locator('[role="menuitem"], [role="menuitemcheckbox"]');
                        for (let i = 0, n = await it.count(); i < n; i++) rows.push({ kind: "row", ...(await readRow(page, it.nth(i))) });
                    }
                    await page.keyboard.press("ArrowDown"); await wait(400);
                    const hl = plate.locator("[data-highlighted]").first();
                    if (await hl.count()) rows.push({ kind: "row", ...(await readRow(page, hl)) });
                    const min = (k) => { const v = rows.filter((r) => r[k] != null && !r.disabled).map((r) => r[k]); return v.length ? Math.min(...v) : null; };
                    console.log(JSON.stringify({ label: LABEL, engine: ENGINE, cell, scheme, page: bg, plate: plateAttr,
                        desc: min("desc"), label_: min("label"), shortcut: min("shortcut"), name: min("name"),
                        hlSeen: rows.some((r) => r.hl), rows, errors }));
                } catch (e) {
                    console.log(JSON.stringify({ label: LABEL, engine: ENGINE, cell, scheme, page: bg, error: String(e).slice(0, 240) }));
                } finally { await ctx.close(); }
            }
} finally { await browser.close(); server.close(); }
