// Copied for the 11.2.1 landing's third part from the rings lane; pages are this seat's scratch
// tree's builds (rw-dist-<tree>): base (63f2dc716) and head. VW sets the viewport's width.
// r4/probe.mjs <engine> <out.json> [schemes] [reduced] [cells]: round 4's reads over each tree's build of
// tools/w (trees/<tree>/w-dist), mount r4, served by a route on a fake host, so no server runs. One
// browser per run; a fresh context per tree, scheme and pointer; every page, context and the browser
// closed in finally.
//   q     a quiet toggle, destructive and neutral, off and on, on the page and on a light card, at rest,
//         hovered and held (a fine pointer): the words' computed ink against every ground pixel under
//         them (the words made clear, transitions off), the lowest ratio, with the fill. The disabled
//         toggles that are on: their ink and fill.
//   qc    the same toggles at rest and held on a coarse pointer (Chromium's mobile emulation: no hover
//         rule applies). Chromium only.
//   ha    Home Assistant's capsules: each lead glyph's stroke against the brightest ground pixel under
//         it; the grow light's plant edge frame by frame as `data-edge` goes and comes back, without and
//         with the site's line.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0", cellArg = "q,qc,ha"] = process.argv.slice(2);
const CELLS = cellArg.split(",").filter((c) => c !== "qc" || engine === "chromium");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, `rw-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const HELPERS = `
window.__q = (sel) => { const [a, b] = sel.split(" >> "); return b ? document.querySelector(a).shadowRoot.querySelector(b) : document.querySelector(a); };
window.__lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
window.__ratio = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
window.__rgb = (css) => { const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d"); g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
window.__px = async (png) => { const im = new Image(); await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + png; }); const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; };
// An alpha near 0 is written in exponent form (5.2e-7); the pattern takes that form too.
window.__alpha = (c, s) => {
    if (s === "none" || !c || c === "transparent") return 0;
    let m = c.match(/\\/\\s*([\\d.eE+-]+%?)\\s*\\)$/);
    if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    m = c.match(/^rgba\\(([^)]*)\\)$/);
    if (m) return parseFloat(m[1].split(",")[3]);
    return 1;
};
`;
const r2 = (x) => Math.round(x * 100) / 100;

/* The words of a Button against the ground under them: the lowest ratio over the ground's pixels. */
async function words(page, sel) {
    const r = await page.evaluate((s) => {
        const t = document.querySelector(s);
        const texts = [];
        const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3 && c.textContent.trim()) texts.push(c); else if (c.nodeType === 1) walk(c); } };
        walk(t);
        const rg = document.createRange();
        rg.setStartBefore(texts[0]); rg.setEndAfter(texts[texts.length - 1]);
        const b = rg.getBoundingClientRect();
        const cs = getComputedStyle(t);
        return { x: b.left, y: b.top, w: b.width, h: b.height, color: cs.color, bg: cs.backgroundColor, active: t.matches(":active"), hover: t.matches(":hover") };
    }, sel);
    const clip = { x: Math.floor(r.x), y: Math.floor(r.y), width: Math.ceil(r.w), height: Math.ceil(r.h) };
    await page.evaluate((s) => { const t = document.querySelector(s); t.style.setProperty("transition", "none", "important"); t.style.setProperty("color", "transparent", "important"); }, sel);
    await sleep(150);
    const ground = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate((s) => { const t = document.querySelector(s); t.style.removeProperty("color"); t.style.removeProperty("transition"); }, sel);
    return page.evaluate(async ([r, b]) => {
        const ink = window.__rgb(r.color);
        const B = await window.__px(b);
        let min = Infinity, minPx = null;
        for (let i = 0; i < B.d.length; i += 4) {
            const g = [B.d[i], B.d[i + 1], B.d[i + 2]];
            const x = window.__ratio(ink, g);
            if (x < min) { min = x; minPx = g; }
        }
        return { color: r.color, ink, bg: r.bg, active: r.active, hover: r.hover, min: Math.round(min * 100) / 100, ground: minPx };
    }, [r, ground]);
}

const KINDS = ["dq-off", "dq-on", "nq-off", "nq-on"];

async function q(page) {
    const out = {};
    for (const g of ["page", "card"]) for (const k of KINDS) {
        const sel = `#q-${k}-${g}`;
        const bb = await page.locator(sel).boundingBox();
        const row = {};
        await page.mouse.move(2, 2);
        await sleep(600);
        row.rest = await words(page, sel);
        await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2);
        await sleep(600);
        row.hover = await words(page, sel);
        await page.mouse.down();
        await sleep(600);
        row.held = await words(page, sel);
        await page.mouse.up();
        await page.mouse.move(2, 2);
        await sleep(600);
        out[`${k}-${g}`] = row;
    }
    for (const g of ["page", "card"]) for (const k of ["dq-dis", "nq-dis"]) out[`${k}-${g}`] = await words(page, `#q-${k}-${g}`);
    return out;
}

async function qc(page) {
    const out = {};
    for (const g of ["page", "card"]) for (const k of KINDS) {
        const sel = `#q-${k}-${g}`;
        const bb = await page.locator(sel).boundingBox();
        const row = {};
        row.rest = await words(page, sel);
        await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2);
        await page.mouse.down();
        await sleep(600);
        row.held = await words(page, sel);
        await page.mouse.up();
        await page.mouse.move(2, 2);
        await sleep(600);
        out[`${k}-${g}`] = row;
    }
    return out;
}

async function ha(page) {
    const out = { tiles: {} };
    for (const id of ["h-lit", "h-fan", "h-off", "h-bub"]) {
        const sel = `#h-host >> #${id}`;
        const g = await page.evaluate((s) => {
            const t = window.__q(s);
            const svg = t.querySelector(".glyph");
            // At a narrow viewport the house's tiles lie past its edge; bring each into view.
            t.scrollIntoView({ block: "center", inline: "center" });
            const r = svg.getBoundingClientRect();
            return { state: t.dataset.state, color: getComputedStyle(t).color, stroke: getComputedStyle(svg).stroke, words: t.querySelector(".tile-name") ? getComputedStyle(t.querySelector(".tile-name")).color : null, x: r.left, y: r.top, w: r.width, h: r.height };
        }, sel);
        const clip = { x: Math.floor(g.x), y: Math.floor(g.y), width: Math.ceil(g.w), height: Math.ceil(g.h) };
        await page.evaluate((s) => { window.__q(s).querySelector(".glyph").style.visibility = "hidden"; }, sel);
        await sleep(150);
        const ground = (await page.screenshot({ clip })).toString("base64");
        await page.evaluate((s) => { window.__q(s).querySelector(".glyph").style.visibility = ""; }, sel);
        out.tiles[id] = await page.evaluate(async ([g, b]) => {
            const ink = window.__rgb(g.stroke);
            const B = await window.__px(b);
            let min = Infinity;
            for (let i = 0; i < B.d.length; i += 4) min = Math.min(min, window.__ratio(ink, [B.d[i], B.d[i + 1], B.d[i + 2]]));
            return { state: g.state, color: g.color, stroke: g.stroke, words: g.words, glyphVsBrightest: Math.round(min * 100) / 100 };
        }, [g, ground]);
    }
    const frames = async (id, on) => page.evaluate(async ([id, on]) => {
        const t = window.__q(`#h-host >> #${id}`);
        const read = () => { const cs = getComputedStyle(t); return { a: Math.round(window.__alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, off: cs.outlineOffset, s: cs.outlineStyle, c: cs.outlineColor }; };
        const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
        const xs = [read()];
        window.__m.edge(id, on);
        for (let i = 0; i < 14; i++) { await raf(); xs.push(read()); }
        return xs;
    }, [id, on]);
    for (const id of ["h-plant", "h-plant-fix"]) {
        out[`${id}-out`] = await frames(id, false);
        await sleep(400);
        out[`${id}-in`] = await frames(id, true);
        await sleep(400);
    }
    return out;
}

const out = { engine, reduced, schemes: schemeArg, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of (process.env.TREES ?? "base,head").split(",")) {
            const cell = (out.cells[`${tree}-${scheme}`] = {});
            for (const c of CELLS) {
                const coarse = c === "qc";
                const ctx = await browser.newContext({ viewport: { width: Number(process.env.VW ?? 1280), height: 1000 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: reduced === "1" ? "reduce" : "no-preference", ...(coarse ? { isMobile: true, hasTouch: true } : {}) });
                try {
                    await route(ctx, tree);
                    await ctx.addInitScript(HELPERS);
                    const page = await ctx.newPage();
                    try {
                        await page.goto(`http://${tree}.test/w/?c=r4${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                        await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                        const err = await page.evaluate(() => window.__error);
                        if (err) throw new Error(err);
                        const media = await page.evaluate(() => ({ hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches }));
                        await page.mouse.move(2, 2);
                        await sleep(700);
                        cell[c] = { media, ...(await { q, qc, ha }[c](page)) };
                    } catch (e) {
                        cell[c] = { error: String(e).slice(0, 300) };
                    } finally {
                        await page.close();
                    }
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote", outPath);
