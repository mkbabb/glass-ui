// c3probe.mjs <engine> <out.json> [schemes] [reduced]: the round 3 critic's reads over mount c3, built
// from trees/crit3 at base and at cure (w-dist-base, w-dist-cure), served by a route on a fake host,
// so no server runs. One browser per run; a fresh context per tree and scheme; every page, context
// and the browser closed in finally.
//   ha:    each Home Assistant tile's computed colour, its glyph's stroke, the ground under the glyph
//          (glyph hidden) and the glyph's ink against it; the grow light's plant edge frame by frame
//          as `data-edge` goes and comes back.
//   fs:    the FadingScroll strip's pixels across its middle line at rest, and after a keyboard focus.
//   dq:    a destructive quiet toggle that is on: its words' ink against the ground under them.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(L, "trees/crit3", `w-dist-${tree}`);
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
window.__ratio = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return Math.round(((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)) * 100) / 100; };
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
`;

const box = (page, sel) => page.evaluate((s) => { const r = window.__q(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, sel);
const shot = async (page, clip) => (await page.screenshot({ clip })).toString("base64");

async function ha(page) {
    const out = { tiles: {} };
    for (const id of ["c-lit", "c-fan", "c-off", "c-bub"]) {
        const sel = `#c-host >> #${id}`;
        const g = await page.evaluate((s) => {
            const t = window.__q(s);
            const svg = t.querySelector(".glyph");
            const r = svg.getBoundingClientRect();
            return { state: t.dataset.state, color: getComputedStyle(t).color, stroke: getComputedStyle(svg).stroke, words: t.querySelector(".tile-name") ? getComputedStyle(t.querySelector(".tile-name")).color : null, gx: r.left, gy: r.top, gw: r.width, gh: r.height };
        }, sel);
        const clip = { x: Math.floor(g.gx), y: Math.floor(g.gy), width: Math.ceil(g.gw), height: Math.ceil(g.gh) };
        const withGlyph = await shot(page, clip);
        await page.evaluate((s) => { window.__q(s).querySelector(".glyph").style.visibility = "hidden"; }, sel);
        await sleep(150);
        const ground = await shot(page, clip);
        await page.evaluate((s) => { window.__q(s).querySelector(".glyph").style.visibility = ""; }, sel);
        out.tiles[id] = await page.evaluate(async ([g, a, b]) => {
            const ink = window.__rgb(g.stroke);
            const A = await window.__px(a), B = await window.__px(b);
            let min = Infinity, best = 0, sum = [0, 0, 0], n = 0;
            for (let i = 0; i < B.d.length; i += 4) {
                const gr = [B.d[i], B.d[i + 1], B.d[i + 2]];
                min = Math.min(min, window.__ratio(ink, gr));
                best = Math.max(best, window.__ratio([A.d[i], A.d[i + 1], A.d[i + 2]], gr));
                sum[0] += gr[0]; sum[1] += gr[1]; sum[2] += gr[2]; n++;
            }
            return { state: g.state, color: g.color, stroke: g.stroke, words: g.words, ink, meanGround: sum.map((s) => Math.round(s / n)), glyphVsBrightestGround: min, glyphPainted: best };
        }, [g, withGlyph, ground]);
    }
    // The plant edge on its way out and back in.
    const sel = "#c-host >> #c-plant";
    const frames = async (act) => page.evaluate(async ([s, a]) => {
        const t = window.__q(s);
        const read = () => { const cs = getComputedStyle(t); return { a: Math.round(window.__alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, off: cs.outlineOffset, s: cs.outlineStyle }; };
        const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
        const xs = [read()];
        window.__m.edge(a);
        for (let i = 0; i < 12; i++) { await raf(); xs.push(read()); }
        return xs;
    }, [sel, act]);
    out.plantOut = await frames(false);
    await sleep(400);
    out.plantIn = await frames(true);
    return out;
}

async function fs(page) {
    const b = await box(page, "#c-fs");
    const y = Math.floor(b.y + b.h / 2);
    const xs = [0, 1, 2, 3, 6, 12, 24, Math.floor(b.w / 2), Math.floor(b.w) - 25, Math.floor(b.w) - 13, Math.floor(b.w) - 7, Math.floor(b.w) - 4, Math.floor(b.w) - 3, Math.floor(b.w) - 2, Math.floor(b.w) - 1];
    const row = async () => {
        const png = await shot(page, { x: Math.floor(b.x), y, width: Math.ceil(b.w), height: 1 });
        const top = await shot(page, { x: Math.floor(b.x + b.w / 2), y: Math.floor(b.y), width: 1, height: 3 });
        return page.evaluate(async ([p, t, xs]) => {
            const P = await window.__px(p), T = await window.__px(t);
            return { line: xs.map((x) => [x, P.d[x * 4], P.d[x * 4 + 1], P.d[x * 4 + 2]]), topEdge: [0, 1, 2].map((i) => [T.d[i * 4], T.d[i * 4 + 1], T.d[i * 4 + 2]]) };
        }, [png, top, xs]);
    };
    const rest = await row();
    const cs0 = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector("#c-fs")); return { maskSize: cs.maskSize || cs.webkitMaskSize, outline: `${cs.outlineStyle} ${cs.outlineColor}`, tp: cs.transitionProperty }; });
    await page.keyboard.press("Shift");
    await page.evaluate(() => document.querySelector("#c-fs").focus());
    await sleep(500);
    const focused = await row();
    const cs1 = await page.evaluate(() => { const el = document.querySelector("#c-fs"); const cs = getComputedStyle(el); return { fv: el.matches(":focus-visible"), maskSize: cs.maskSize || cs.webkitMaskSize, outline: `${cs.outlineStyle} ${cs.outlineColor}` }; });
    await page.evaluate(() => document.querySelector("#c-fs").blur());
    await sleep(500);
    const after = await row();
    return { rest, cs0, focused, cs1, after };
}

async function dq(page) {
    const out = {};
    for (const g of ["page", "card"]) {
        const sel = `#c-dq-on-${g}`;
        const r = await page.evaluate((s) => {
            const t = document.querySelector(s);
            const rg = document.createRange();
            const texts = [];
            const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3 && c.textContent.trim()) texts.push(c); else if (c.nodeType === 1) walk(c); } };
            walk(t);
            rg.setStartBefore(texts[0]); rg.setEndAfter(texts[texts.length - 1]);
            const b = rg.getBoundingClientRect();
            return { x: b.left, y: b.top, w: b.width, h: b.height, color: getComputedStyle(t).color, bg: getComputedStyle(t).backgroundColor };
        }, sel);
        const clip = { x: Math.floor(r.x), y: Math.floor(r.y), width: Math.ceil(r.w), height: Math.ceil(r.h) };
        const a = await shot(page, clip);
        await page.evaluate((s) => { const t = document.querySelector(s); t.style.transition = "none"; t.style.color = "transparent"; }, sel);
        await sleep(150);
        const bg = await shot(page, clip);
        await page.evaluate((s) => { const t = document.querySelector(s); t.style.color = ""; t.style.transition = ""; }, sel);
        out[g] = await page.evaluate(async ([r, a, b]) => {
            const ink = window.__rgb(r.color);
            const A = await window.__px(a), B = await window.__px(b);
            let min = Infinity, best = 0;
            for (let i = 0; i < B.d.length; i += 4) {
                const gr = [B.d[i], B.d[i + 1], B.d[i + 2]];
                min = Math.min(min, window.__ratio(ink, gr));
                best = Math.max(best, window.__ratio([A.d[i], A.d[i + 1], A.d[i + 2]], gr));
            }
            return { color: r.color, bg: r.bg, ink, min, painted: best };
        }, [r, a, bg]);
    }
    return out;
}

/* The on toggle at rest, hovered and held: the ground under its words, its ink against it, and
   the same ground against the destructive ink drawn 30 to 50 % toward the page's ink. */
async function dqx(page) {
    const out = {};
    for (const g of ["page", "card"]) {
        const sel = `#c-dq-on-${g}`;
        const el = await page.$(sel);
        const bb = await el.boundingBox();
        for (const st of ["rest", "hover", "held"]) {
            if (st === "hover") { await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2); await sleep(500); }
            if (st === "held") { await page.mouse.down(); await sleep(600); }
            const r = await page.evaluate((s) => {
                const t = document.querySelector(s);
                const texts = [];
                const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3 && c.textContent.trim()) texts.push(c); else if (c.nodeType === 1) walk(c); } };
                walk(t);
                const rg = document.createRange();
                rg.setStartBefore(texts[0]); rg.setEndAfter(texts[texts.length - 1]);
                const b = rg.getBoundingClientRect();
                const mixes = {};
                for (const p of [30, 35, 40, 45, 50]) {
                    const sp = document.createElement("span");
                    sp.style.color = `color-mix(in oklab, var(--destructive), var(--foreground) ${p}%)`;
                    t.append(sp);
                    mixes[p] = getComputedStyle(sp).color;
                    sp.remove();
                }
                const cs = getComputedStyle(t);
                return { x: b.left, y: b.top, w: b.width, h: b.height, color: cs.color, bg: cs.backgroundColor, scale: cs.scale, mixes };
            }, sel);
            const clip = { x: Math.floor(r.x), y: Math.floor(r.y), width: Math.ceil(r.w), height: Math.ceil(r.h) };
            await page.evaluate((s) => { const t = document.querySelector(s); t.style.setProperty("transition", "none", "important"); t.style.setProperty("color", "transparent", "important"); }, sel);
            await sleep(150);
            const bg = await shot(page, clip);
            await page.evaluate((s) => { const t = document.querySelector(s); t.style.removeProperty("color"); t.style.removeProperty("transition"); }, sel);
            out[`${g}-${st}`] = await page.evaluate(async ([r, b]) => {
                const B = await window.__px(b);
                const worst = (ink) => { let m = Infinity; for (let i = 0; i < B.d.length; i += 4) m = Math.min(m, window.__ratio(ink, [B.d[i], B.d[i + 1], B.d[i + 2]])); return m; };
                const at = {};
                for (const [p, c] of Object.entries(r.mixes)) at[p] = worst(window.__rgb(c));
                return { color: r.color, bg: r.bg, scale: r.scale, words: worst(window.__rgb(r.color)), at };
            }, [r, bg]);
            if (st === "held") { await page.mouse.up(); await page.mouse.move(2, 2); await sleep(500); }
        }
    }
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
                const page = await ctx.newPage();
                try {
                    await page.goto(`http://${tree}.test/w/?c=c3${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                    const err = await page.evaluate(() => window.__error);
                    if (err) throw new Error(err);
                    await page.mouse.move(2, 2);
                    await sleep(700);
                    for (const [k, f] of Object.entries({ ha, fs, dq, dqx })) {
                        try { cell[k] = await f(page); } catch (e) { cell[k] = { error: String(e).slice(0, 300) }; }
                    }
                } finally {
                    await page.close();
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
