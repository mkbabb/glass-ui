// probe-c16w.mjs (the round-16 critic): probe-c16.mjs with the page writing the dot's own inline filter while the
// fade runs, as a site's `:style` binding does: WRITE_AT=n writes `filter: WRITE` (default brightness(0.5)) into the
// real dot's style n animation frames after the fold (n=0: in the fold's own task, after the fade has started), and
// the run reads on to 1500 ms after the fold, so the last rows are long after the fade's end.
// What follows is probe-c16.mjs's header.
// probe-c16.mjs (the round-16 critic): the round-15 critic's probe-c15.mjs with two more modes and a second change
// made earlier. Modes: tbright (the site gives the dot `filter: brightness(0.9)` in its stylesheet and
// `transition: filter 200ms ease-out`), tinline (the dot's own inline `filter: brightness(0.9)`, the same transition).
// AT=task reopens the dock in the fold's own task (the MutationObserver's callback, after the fade has started);
// AT=timeout reopens it in a task of its own (setTimeout 0), before the fold's first frame where the engine allows.
// What follows is probe-c15.mjs's header.
// probe-c15.mjs (the round-15 critic) <engine> <out.json> <trees> <modes>: the round-14 critic's probe-c14rt.mjs
// (the page's own clock, the painted read, the model), with a change back: REFOLD=n opens the dock again n animation
// frames after the fold (a MutationObserver on the root's class, as tools/r14/painted/probe.mjs's REFOLD), and
// RECLOSE=m folds it once more m frames after that. Each row reads every dot (the real region's and each copy's):
// its x, its model, its computed filter, its inline filter, and the animations on it (kind, state, time).
// Extra modes: tlong (`transition: filter 600ms linear`), tdelay (`transition: filter 200ms ease-out 60ms`), rfilter
// (the dot as `direct`, and the persistent region itself, so its copy too, with `transition: filter 200ms ease-out`).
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
    if (mode === 'tlong') style.textContent = '.c14-dot { transition: filter 600ms linear; }';
    if (mode === 'tdelay') style.textContent = '.c14-dot { transition: filter 200ms ease-out 60ms; }';
    if (mode === 'rfilter') style.textContent = '.glass-dock .dock-persistent-end { transition: filter 200ms ease-out; }';
    if (mode === 'tbright') style.textContent = '.c14-dot { filter: brightness(0.9); transition: filter 200ms ease-out; }';
    if (mode === 'tinline') { dot.style.filter = 'brightness(0.9)'; style.textContent = '.c14-dot { transition: filter 200ms ease-out; }'; }
}`;

// Where the dot is, in the real region and in each copy, and what the model says it paints.
const READ = `(mode) => {
    const root = document.querySelector('[data-testid=pd]');
    const k = (s) => { let v = 1; for (const m of s.filter.matchAll(/opacity\\(([^)]+)\\)/g)) v *= parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1); return v; };
    const own = (s) => s.display === 'contents' ? 1 : s.visibility === 'hidden' ? 0 : (+s.opacity) * k(s);
    const up = (e) => { let v = 1; for (let x = e; x && x !== root; x = x.parentElement) v *= own(getComputedStyle(x)); return +v.toFixed(3); };
    return [...root.querySelectorAll('.c14-dot')].map((dot) => {
        const copy = !!dot.closest('[data-copy]');
        const r = dot.getBoundingClientRect();
        const anims = dot.getAnimations().map((a) => [a.constructor.name, a.playState, a.currentTime == null ? null : Math.round(a.currentTime)]);
        return { copy, x: Math.round(r.left), model: up(dot), filter: getComputedStyle(dot).filter, inline: dot.style.getPropertyValue('filter'), anims };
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
    const push = () => { try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), dots: read(mode) }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); } };
    const beacon = document.createElement('div');
    beacon.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0';
    document.body.append(beacon);
    let flip = false, first = true;
    new ResizeObserver(() => { if (first) { first = false; return; } if (S.on) push(); }).observe(beacon);
    const tick = () => { if (!S.on) return; flip = !flip; beacon.style.width = flip ? '2px' : '1px'; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
}`;

const REFOLD = Number(process.env.REFOLD ?? 0);
const RECLOSE = Number(process.env.RECLOSE ?? 0);
const AT = process.env.AT ?? "";
const WRITE_AT = process.env.WRITE_AT ?? "";
const WRITE = process.env.WRITE ?? "brightness(0.5)";
async function run(page, mode) {
    await page.evaluate(([f, m]) => (0, eval)(f)(m), [SETUP, mode]);
    await sleep(400);
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    const out = {};
    await page.evaluate(([f, a]) => (0, eval)(f)(a), [SAMPLER, [READ, mode]]);
    await sleep(100);
    await page.evaluate(([w, value]) => {
        if (w === '') return;
        const root = document.querySelector('[data-testid=pd]');
        const mo = new MutationObserver(() => {
            if (!root.classList.contains('collapsed')) return;
            mo.disconnect();
            const write = () => {
                const dot = root.querySelector('.dock-persistent-end:not([data-copy]) .c14-dot');
                window.__S.mark('write');
                dot.style.setProperty('filter', value);
            };
            const n = Number(w);
            if (n === 0) return write();
            let k = 0;
            const go = () => (++k < n ? requestAnimationFrame(go) : write());
            requestAnimationFrame(go);
        });
        mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    }, [WRITE_AT, WRITE]);
    await page.evaluate(([n, m, at]) => {
        const root = document.querySelector('[data-testid=pd]');
        if (at) {
            const mo = new MutationObserver(() => {
                if (!root.classList.contains('collapsed')) return;
                mo.disconnect();
                const go = () => { window.__S.mark('reopen'); window.__pd.expand(); };
                if (at === 'task') go();
                else setTimeout(go, 0);
            });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        } else if (n) {
            const mo = new MutationObserver(() => {
                if (!root.classList.contains('collapsed')) return;
                mo.disconnect();
                let k = 0;
                const go = () => {
                    if (++k < n) return requestAnimationFrame(go);
                    window.__S.mark('reopen');
                    window.__pd.expand();
                    if (!m) return;
                    let j = 0;
                    const again = () => { if (++j < m) return requestAnimationFrame(again); window.__S.mark('reclose'); window.__pd.collapse(); };
                    requestAnimationFrame(again);
                };
                requestAnimationFrame(go);
            });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        }
        window.__S.mark('change');
        window.__pd.collapse();
    }, [REFOLD, RECLOSE, AT]);
    await sleep(WRITE_AT === '' ? 900 : 1500);
    const got = await page.evaluate(() => { const S = window.__S; S.on = false; return { rows: S.rows, marks: S.marks }; });
    const w = got.marks.find((m) => m.n === 'change').t;
    out.marks = got.marks.map((m) => ({ n: m.n, t: +(m.t - w).toFixed(1) }));
    const kept = got.rows.filter((r) => r.t >= w - 40);
    out.rows = (WRITE_AT === '' ? kept.slice(0, 45) : [...kept.slice(0, 45), ...kept.slice(45).filter((r, i, a) => i === a.length - 1 || i % 10 === 0)]).map((r) => ({ ...r, t: +(r.t - w).toFixed(1) }));
    return out;
}

const browser = await pw[engine].launch({ headless: true });
const result = { refold: REFOLD, reclose: RECLOSE, at: AT, writeAt: WRITE_AT, write: WRITE, engine, version: browser.version(), when: new Date().toISOString(), scheme: SCHEME, cells: {} };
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
