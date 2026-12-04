// probe-c14rt.mjs (the round-14 critic) <engine> <out.json> <trees> <modes>: probe-c14.mjs's setup and model, read on the
// page's own clock instead of the held one: each frame after its animation-frame callbacks, style and layout (a
// ResizeObserver on a 1 px beacon, the painted read), the model's strength of the dot where the real region puts it
// and in the copy, with the frame's time. No screenshots. probe-c14.mjs's notes follow.
//
// Under Reduce Motion, on fourier's dock shape (pdock, no fold, the dock opened and folded by script), a red
// 20 px dot is placed in the trailing persistent region (`.dock-persistent-end`), and the dock is opened, then
// folded, on Playwright's held page clock (one 16 ms step a frame, which steps the reduced-motion fade: it runs on
// the dock's own frame clock). Every step is read twice:
//   pixels  a screenshot of the dot's box where the real region now puts it (`now`) and where it was before the
//           change (`was`): the mean of R − G over the clip, as a share of the dot's own at rest (1 = the dot at
//           full strength, 0 = none of it);
//   model   the product, from the dot up to the dock's root, of each element's opacity and every `opacity()` in
//           its filter, an element with `display: contents` counting 1 (it has no box, so neither applies).
// Modes (what the region holds):
//   direct    the dot, a direct child of the region (a seat whose root is the seat);
//   contents  the dot inside a `display: contents` wrapper (daraksha's SiteDock: `<div id="dock-persistent-end"
//             class="contents">`, into which its Motion page teleports Play and Throw);
//   pseudo    the region's own `::before` painted as the dot (a divider a site draws on the region);
//   tfilter   the dot as `direct`, with a site's unlayered `transition: filter 200ms ease-out`;
//   tall      the dot as `direct`, with a site's unlayered `transition: all 150ms ease`.
// The host's CSS transitions run on the engine's own clock, which the held clock does not hold.
// One browser per run, a context per tree and cell; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "cr14-base,cr14-r12,cr14-cure", modeArg = "direct,contents,pseudo,tfilter,tall"] = process.argv.slice(2);
const trees = treeArg.split(",");
const modes = modeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SCHEME = process.env.SCHEME ?? "light";
const STEPS = Number(process.env.STEPS ?? 16);

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-r6");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

// A small PNG reader (8-bit RGB/RGBA, not interlaced): the mean of R − G over a clip.
function redness(buf) {
    let i = 8, w = 0, h = 0, ct = 0;
    const idat = [];
    while (i < buf.length) {
        const len = buf.readUInt32BE(i);
        const type = buf.toString("ascii", i + 4, i + 8);
        const data = buf.subarray(i + 8, i + 8 + len);
        if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
        if (type === "IDAT") idat.push(data);
        i += 12 + len;
    }
    const bpp = ct === 6 ? 4 : 3;
    const raw = inflateSync(Buffer.concat(idat));
    const out = Buffer.alloc(w * h * bpp);
    const stride = w * bpp;
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)];
        const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
        for (let x = 0; x < stride; x++) {
            const a = x >= bpp ? out[y * stride + x - bpp] : 0;
            const b = y > 0 ? out[(y - 1) * stride + x] : 0;
            const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
            let v = row[x];
            if (f === 1) v += a;
            else if (f === 2) v += b;
            else if (f === 3) v += (a + b) >> 1;
            else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
            out[y * stride + x] = v & 255;
        }
    }
    let s = 0;
    for (let p = 0; p < w * h; p++) s += out[p * bpp] - out[p * bpp + 1];
    return s / (w * h);
}

const DOT = "display:block;width:20px;height:20px;border-radius:4px;background:rgb(230,20,20);flex:none";
const SETUP = `(mode) => {
    const region = document.querySelector('[data-testid=pd] .dock-persistent-end:not([data-copy])');
    const style = document.createElement('style');
    document.head.append(style);
    if (mode === 'pseudo') {
        style.textContent = '.glass-dock .dock-persistent-end::before { content: ""; ${DOT} }';
        return;
    }
    const dot = document.createElement('span');
    dot.className = 'c14-dot';
    dot.style.cssText = '${DOT}';
    if (mode === 'contents') {
        const wrap = document.createElement('div');
        wrap.className = 'c14-wrap';
        wrap.style.display = 'contents';
        wrap.append(dot);
        region.append(wrap);
    } else region.append(dot);
    if (mode === 'tfilter') style.textContent = '.c14-dot { transition: filter 200ms ease-out; }';
    if (mode === 'tall') style.textContent = '.c14-dot { transition: all 150ms ease; }';
}`;

// Where the dot is, in the real region and in each copy, and what the model says it paints.
const READ = `(mode) => {
    const root = document.querySelector('[data-testid=pd]');
    const k = (s) => { let v = 1; for (const m of s.filter.matchAll(/opacity\\(([^)]+)\\)/g)) v *= parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1); return v; };
    const own = (s) => s.display === 'contents' ? 1 : s.visibility === 'hidden' ? 0 : (+s.opacity) * k(s);
    const up = (e) => { let v = 1; for (let x = e; x && x !== root; x = x.parentElement) v *= own(getComputedStyle(x)); return +v.toFixed(3); };
    const regions = [...root.querySelectorAll('.dock-persistent-end')];
    return regions.map((g) => {
        const copy = g.hasAttribute('data-copy');
        if (mode === 'pseudo') {
            const r = g.getBoundingClientRect();
            const ps = getComputedStyle(g, '::before');
            const box = { x: r.left, y: r.top + (r.height - 20) / 2, width: 20, height: 20 };
            return { copy, box, model: +(own(ps) * up(g)).toFixed(3), filter: ps.filter + ' | ' + getComputedStyle(g).filter };
        }
        const dot = g.querySelector('.c14-dot');
        if (!dot) return { copy, box: null };
        const r = dot.getBoundingClientRect();
        return { copy, box: { x: r.left, y: r.top, width: r.width, height: r.height }, model: up(dot), filter: getComputedStyle(dot).filter, wrapFilter: dot.parentElement !== g ? getComputedStyle(dot.parentElement).filter : null };
    });
}`;

async function open(browser, tree) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce", colorScheme: SCHEME === "dark" ? "dark" : "light" });
    await route(ctx, tree);
    const page = await ctx.newPage();
    await page.goto(`http://${tree}.test/slim/?c=pdock${SCHEME === "dark" ? "&scheme=dark" : ""}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}


const SAMPLER = `(args) => {
    const [src, mode] = args;
    const read = (0, eval)(src);
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1) });
    const push = () => { try { const at = read(mode); const r = at.find((x) => !x.copy); const c = at.find((x) => x.copy); S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), x: Math.round(r.box.x), now: r.model, copy: c ? c.model : null, filter: r.filter }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); } };
    const beacon = document.createElement('div');
    beacon.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0';
    document.body.append(beacon);
    let flip = false, first = true;
    new ResizeObserver(() => { if (first) { first = false; return; } if (S.on) push(); }).observe(beacon);
    const tick = () => { if (!S.on) return; flip = !flip; beacon.style.width = flip ? '2px' : '1px'; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
}`;

async function run(page, mode) {
    await page.evaluate(([f, m]) => (0, eval)(f)(m), [SETUP, mode]);
    await sleep(500);
    const out = {};
    for (const act of ["expand", "collapse"]) {
        await page.evaluate(([f, a]) => (0, eval)(f)(a), [SAMPLER, [READ, mode]]);
        await sleep(100);
        await page.evaluate((a) => { window.__S.mark("change"); window.__pd[a](); }, act);
        await sleep(600);
        const got = await page.evaluate(() => { const S = window.__S; S.on = false; return { rows: S.rows, marks: S.marks }; });
        const w = got.marks.find((m) => m.n === "change").t;
        const x0 = got.rows.filter((r) => r.t < w).at(-1)?.x;
        const rows = got.rows.filter((r) => r.t >= w - 40).slice(0, 30).map((r) => ({ ...r, t: +(r.t - w).toFixed(1) }));
        out[act] = { x0, rows };
        await sleep(300);
    }
    return out;
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), scheme: SCHEME, cells: {} };
try {
    for (const mode of modes) {
        for (const tree of trees) {
            const key = `${mode}/${tree}`;
            let h = null;
            try {
                h = await open(browser, tree);
                result.cells[key] = await run(h.page, mode);
                await h.page.close();
            } catch (e) {
                result.cells[key] = { error: String(e).slice(0, 400) };
            } finally {
                if (h) await h.ctx.close();
            }
            console.log(key, JSON.stringify(result.cells[key]).slice(0, 300));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
