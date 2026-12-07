// r3/probe.mjs <engine> <out.json> [schemes] [reduced] [cells]: round 3's reads over each tree's build of
// tools/w (trees/<tree>/w-dist), served by a route on a fake host, so no server runs. One browser per
// run; a fresh context per tree and scheme; every page, context and the browser closed in finally.
//   inks  (mount k3): each selected Chip's words and a destructive quiet Button's (at rest and hovered)
//         against the ground under them, read from pixels as Home Assistant reads its tiles: the words
//         are made see-through, the box is pictured, and every ground pixel is read against the words'
//         computed ink (the lowest ratio); beside it the pixel 7 px inside the left edge, and the
//         painted ink (the text pixel farthest from its ground) against its ground.
//   tint  (mount k3): the painted plate of a toned static Chip and a toned selectable Chip at rest.
//   rows  (mount r2): a Select opened by a pointer, then Shift (a key that moves nothing) and,
//         opened again, ArrowDown: the outline of the row that had focus and of the row that takes it,
//         frame by frame.
//   ha    (mount ha): Home Assistant's tiles in a shadow root: each tile's words as in `inks`, its
//         plate's paint, and the lit and the unlit tile's ring frame by frame on focus and on blur.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0", cellArg = "inks,tint,rows,ha"] = process.argv.slice(2);
// R3_PAIR=1 loads the Home Assistant mount with glass's reduced-motion gate paired with `:host`.
const PAIR = process.env.R3_PAIR === "1" ? "&pair=1" : "";
const CELLS = cellArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, "crit3", "w-dist-" + tree);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const HELPERS = `
window.__q = (sel) => {
    const [a, b] = sel.split(" >> ");
    return b ? document.querySelector(a).shadowRoot.querySelector(b) : document.querySelector(a);
};
window.__lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
window.__ratio = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
window.__rgb = (css) => { const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d"); g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
window.__px = async (png) => { const im = new Image(); await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + png; }); const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; };
window.__alpha = (c, s) => {
    if (s === "none" || !c || c === "transparent") return 0;
    let m = c.match(/\\/\\s*([\\d.]+%?)\\s*\\)$/);
    if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    m = c.match(/^rgba\\(([^)]*)\\)$/);
    if (m) return parseFloat(m[1].split(",")[3]);
    return 1;
};
window.__wordsBox = (sel, wsel) => {
    const el = window.__q(sel);
    const w = wsel ? el.querySelector(wsel) : null;
    if (w) { const r = w.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }
    const rg = document.createRange();
    const texts = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    rg.setStartBefore(texts[0]); rg.setEndAfter(texts[texts.length - 1]);
    const r = rg.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
};
`;

/* The words of `sel` (or of its child `wsel`) against the ground under them. */
async function words(page, sel, wsel) {
    const box = await page.evaluate(([s, w]) => window.__wordsBox(s, w), [sel, wsel]);
    const elBox = await page.evaluate((s) => { const r = window.__q(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, sel);
    const clip = { x: Math.floor(box.x), y: Math.floor(box.y), width: Math.max(1, Math.ceil(box.w)), height: Math.max(1, Math.ceil(box.h)) };
    const edge = { x: Math.floor(elBox.x + 7), y: Math.floor(elBox.y + elBox.h / 2), width: 1, height: 1 };
    const withWords = (await page.screenshot({ clip })).toString("base64");
    const ink = await page.evaluate(([s, w]) => {
        const t = w ? window.__q(s).querySelector(w) : window.__q(s);
        const cs = getComputedStyle(t);
        const out = { color: cs.color };
        t.style.transition = "none";
        t.style.color = "transparent";
        return out;
    }, [sel, wsel]);
    await sleep(120);
    const ground = (await page.screenshot({ clip })).toString("base64");
    const edgePx = (await page.screenshot({ clip: edge })).toString("base64");
    await page.evaluate(([s, w]) => { const t = w ? window.__q(s).querySelector(w) : window.__q(s); t.style.color = ""; t.style.transition = ""; }, [sel, wsel]);
    await sleep(80);
    return page.evaluate(async ([color, a, b, e]) => {
        const inkRgb = window.__rgb(color);
        const A = await window.__px(a), B = await window.__px(b), E = await window.__px(e);
        let min = Infinity, minPx = null, sum = [0, 0, 0], n = 0, best = 0, bestPx = null;
        for (let i = 0; i < B.d.length; i += 4) {
            const g = [B.d[i], B.d[i + 1], B.d[i + 2]];
            const r = window.__ratio(inkRgb, g);
            if (r < min) { min = r; minPx = g; }
            sum[0] += g[0]; sum[1] += g[1]; sum[2] += g[2]; n++;
            const t = [A.d[i], A.d[i + 1], A.d[i + 2]];
            const rt = window.__ratio(t, g);
            if (rt > best) { best = rt; bestPx = t; }
        }
        const eg = [E.d[0], E.d[1], E.d[2]];
        const r2 = (x) => Math.round(x * 100) / 100;
        return { color, ink: inkRgb, min: r2(min), minGround: minPx, meanGround: sum.map((s) => Math.round(s / n)), edge: r2(window.__ratio(inkRgb, eg)), edgeGround: eg, painted: r2(best), paintedInk: bestPx };
    }, [ink.color, withWords, ground, edgePx]);
}

async function inks(page) {
    const out = {};
    for (const id of ["green", "amber", "var", "plain"]) for (const g of ["page", "card"]) out[`${id}-${g}`] = await words(page, `#k-${id}-${g}`);
    for (const g of ["page", "card"]) {
        out[`dq-${g}`] = await words(page, `#k-dq-${g}`);
        const b = await page.$(`#k-dq-${g}`);
        const bb = await b.boundingBox();
        await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2);
        await sleep(500);
        out[`dq-${g}-hover`] = await words(page, `#k-dq-${g}`);
        await page.mouse.move(2, 2);
        await sleep(500);
    }
    return out;
}

async function tint(page) {
    const out = {};
    for (const id of ["static", "rest"]) for (const g of ["page", "card"]) {
        const sel = `#k-${id}-${g}`;
        const el = await page.$(sel);
        const b = await el.boundingBox();
        const px = (await page.screenshot({ clip: { x: Math.floor(b.x + 7), y: Math.floor(b.y + b.height / 2), width: 1, height: 1 } })).toString("base64");
        out[`${id}-${g}`] = await page.evaluate(async ([s, png]) => {
            const P = await window.__px(png);
            const cs = getComputedStyle(document.querySelector(s));
            return { plate: [P.d[0], P.d[1], P.d[2]], image: cs.backgroundImage.slice(0, 140), words: window.__ratio(window.__rgb(cs.color), [P.d[0], P.d[1], P.d[2]]).toFixed(2) };
        }, [sel, px]);
    }
    return out;
}

const FRAMES = `window.__frames = async (n) => {
    const out = [];
    for (let i = 0; i < n; i++) {
        await new Promise((r) => requestAnimationFrame(() => r()));
        const el = document.activeElement;
        const cs = getComputedStyle(el);
        const row = { el: (el.textContent || "").trim().slice(0, 14), a: Math.round(window.__alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, s: cs.outlineStyle, c: cs.outlineColor };
        if (window.__prev && window.__prev !== el) { const p = getComputedStyle(window.__prev); row.prev = { el: (window.__prev.textContent || "").trim().slice(0, 14), a: Math.round(window.__alpha(p.outlineColor, p.outlineStyle) * 100) / 100, s: p.outlineStyle, c: p.outlineColor }; }
        out.push(row);
    }
    return out;
};`;

async function rows(page) {
    const out = {};
    for (const key of ["Shift", "ArrowDown"]) {
        await page.mouse.move(2, 2);
        await page.click("#r-select");
        await sleep(600);
        await page.evaluate(() => { window.__prev = document.activeElement; });
        const before = await page.evaluate(() => { const cs = getComputedStyle(document.activeElement); return { el: (document.activeElement.textContent || "").trim().slice(0, 14), s: cs.outlineStyle, c: cs.outlineColor }; });
        const p = page.evaluate(() => window.__frames(24));
        await page.keyboard.press(key);
        out[key] = { before, frames: await p };
        await page.keyboard.press("Escape");
        await sleep(600);
    }
    return out;
}

/* A ring in the shadow root, frame by frame on focus and on blur. */
async function ring(page, sel) {
    await page.keyboard.press("Shift");
    return page.evaluate(async (s) => {
        const f = window.__q(s);
        f.scrollIntoView({ block: "center" });
        const read = () => { const cs = getComputedStyle(f); return Math.round(window.__alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100; };
        const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
        const run = async (act) => { const out = [read()]; act(); for (let i = 0; i < 14; i++) { await raf(); out.push(read()); } return out; };
        const on = await run(() => f.focus());
        const fv = f.matches(":focus-visible");
        await new Promise((res) => setTimeout(res, 350));
        const cs = getComputedStyle(f);
        const focused = `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`;
        const off = await run(() => f.blur());
        const mids = (xs) => xs.filter((a) => a > 0.02 && a < Math.max(...xs) - 0.02).length;
        return { fv, on, off, midsOn: mids(on), midsOff: mids(off), focused, tp: cs.transitionProperty.slice(0, 160), td: cs.transitionDuration.slice(0, 80) };
    }, sel);
}

async function ha(page) {
    const out = { tiles: {}, rings: {} };
    for (let i = 0; i < 6; i++) {
        const sel = `#ha-host >> #ha-${i}`;
        const plate = await page.evaluate((s) => {
            const t = window.__q(s);
            const cs = getComputedStyle(t);
            return { state: t.dataset.state, image: cs.backgroundImage.slice(0, 120), bg: cs.backgroundColor, shadow: cs.boxShadow.slice(0, 600), veilTier: cs.getPropertyValue("--glass-veil-tier").trim().slice(0, 60), words: getComputedStyle(t.querySelector(".tile-name")).color };
        }, sel);
        out.tiles[i] = { plate, words: await words(page, sel, ".tile-name") };
    }
    for (const i of [6, 7]) {
        const sel = `#ha-host >> #ha-${i}`;
        const el = await page.evaluate((s) => { const r = window.__q(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, sel);
        const px = async (dx, dy) => { const png = (await page.screenshot({ clip: { x: Math.floor(el.x + dx), y: Math.floor(el.y + dy), width: 1, height: 1 } })).toString("base64"); return page.evaluate(async (p) => { const P = await window.__px(p); return [P.d[0], P.d[1], P.d[2]]; }, png); };
        out.tiles[i] = { bubble: { centre: await px(el.w / 2, el.h / 2), edge: await px(7, el.h / 2) } };
    }
    out.rings.lit = await ring(page, "#ha-host >> #ha-0");
    out.rings.off = await ring(page, "#ha-host >> #ha-5");
    return out;
}

const out = { engine, reduced, schemes: schemeArg, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: reduced === "1" ? "reduce" : "no-preference" });
            const cell = (out.cells[`${tree}-${scheme}`] = {});
            try {
                await route(ctx, tree);
                await ctx.addInitScript(HELPERS);
                await ctx.addInitScript(FRAMES);
                const go = async (mount) => {
                    const page = await ctx.newPage();
                    await page.goto(`http://${tree}.test/w/?c=${mount}${scheme === "dark" ? "&scheme=dark" : ""}${mount === "ha" ? PAIR : ""}`, { timeout: 20000 });
                    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                    const err = await page.evaluate(() => window.__error);
                    if (err) throw new Error(err);
                    await page.mouse.move(2, 2);
                    await sleep(700);
                    return page;
                };
                for (const c of CELLS) {
                    const page = await go({ inks: "k3", tint: "k3", rows: "r2", ha: "ha" }[c]);
                    try {
                        cell[c] = await { inks, tint, rows, ha }[c](page);
                    } catch (e) {
                        cell[c] = { error: String(e).slice(0, 300) };
                    } finally {
                        await page.close();
                    }
                }
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote", outPath);
