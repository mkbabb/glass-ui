// probe-veil.mjs (round 14, after the round-13 critic's probe-c13.mjs `veil` mode) <engine> <out.json> <trees>:
// daraksha's veil on its controls dock (the witness page's pd-veil rules: the plate and both seat regions to
// opacity 0 on their own 233 ms ease-out transition, the dock's shadow off on its own) set 60 ms before the
// fold, or VEIL_AFTER=n frames after it, under Reduce Motion on fourier's dock shape (pdock, fold=1), on each
// tree's witness page (trees/<tree>/slim-dist-r6). The fold: the ring at 30 %, the dock opened, then a scroll to
// the end folds it. VEIL=0 reads the fold with no veil. Each frame is read after the frame's animation-frame
// callbacks, style and layout (a ResizeObserver on a 1 px beacon: the painted read). What a frame paints of an
// element is read as the product, from it up to the dock's root, of each element's opacity and the `opacity()`
// in its filter (0 where it is hidden): so the fade's strength reads the same whether a tree sets it on an
// element's opacity or on its filter. Per frame: the trailing seat ([data-p=end]) in the real region and in a
// copy, with each one's x; the plate and each plate copy (kind, x, width, what it paints, its box-shadow); the
// root's box-shadow. From 15:15 each row also carries `host`: the frame's animation time (the
// document timeline's, from the sampler's start), the real trailing region's own opacity and the plate's (the host's
// values, hidden or not) and the `opacity()` on the trailing seat's face (the fade's strength there).
// One browser per run, a context per tree and read; each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "b14-base,b14-r12,b14-cure"] = process.argv.slice(2);
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REPS = Number(process.env.REPS ?? 2);
const AFTER = Number(process.env.VEIL_AFTER ?? 0);
const VEIL = process.env.VEIL !== "0";
const SCHEME = process.env.SCHEME ?? "light";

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

const SAMPLER = `(src) => {
    const read = Function('return (' + src + ')')();
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1) });
    const push = () => { try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), ...read() }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); } };
    const beacon = document.createElement('div');
    beacon.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0';
    document.body.append(beacon);
    let flip = false, first = true;
    new ResizeObserver(() => { if (first) { first = false; return; } if (S.on) push(); }).observe(beacon);
    const tick = () => { if (!S.on) return; flip = !flip; beacon.style.width = flip ? '2px' : '1px'; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
}`;

const READ = `() => {
    const root = document.querySelector('[data-testid=pd]');
    const own = (e) => { const s = getComputedStyle(e); if (s.visibility === 'hidden') return 0; const m = /opacity\\(([^)]+)\\)/.exec(s.filter); return (+s.opacity) * (m ? parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1) : 1); };
    const paint = (e) => { let k = 1; for (let x = e; x && x !== root; x = x.parentElement) k *= own(x); return +k.toFixed(3); };
    const seats = [...root.querySelectorAll('[data-p=end]')].map((s) => { const g = s.closest('.dock-persistent'); return [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), paint(s)]; });
    const plate = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const pr = plate.getBoundingClientRect();
    const copies = [...root.querySelectorAll(':scope > .dock-plate[data-copy]')].map((e) => { const b = e.getBoundingClientRect(); return [e.dataset.copy, Math.round(b.x), Math.round(b.width), paint(e), getComputedStyle(e).boxShadow]; });
    const reg = root.querySelector('.dock-persistent:not([data-copy]) [data-p=end]').closest('.dock-persistent');
    const face = reg.querySelector('[data-p=end]');
    const k = (e) => { const m = /opacity\\(([^)]+)\\)/.exec(getComputedStyle(e).filter); return m ? +(parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1)).toFixed(3) : 1; };
    const host = { tl: +(document.timeline.currentTime - window.__S.t0).toFixed(1), region: +(+getComputedStyle(reg).opacity).toFixed(3), plate: +(+getComputedStyle(plate).opacity).toFixed(3), k: k(face) };
    return { collapsed: root.classList.contains('collapsed'), seats, plate: [Math.round(pr.x), Math.round(pr.width), paint(plate)], copies, shadow: getComputedStyle(root).boxShadow, host };
}`;

async function open(browser, tree) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce", colorScheme: SCHEME === "dark" ? "dark" : "light" });
    await route(ctx, tree);
    const page = await ctx.newPage();
    await page.goto(`http://${tree}.test/slim/?c=pdock&fold=1${SCHEME === "dark" ? "&scheme=dark" : ""}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}

const to = (page, f) => page.evaluate((x) => window.scrollTo({ top: Math.round(x * (document.documentElement.scrollHeight - innerHeight)), behavior: "instant" }), f);

async function cell(page) {
    await to(page, 0);
    await to(page, 0.3);
    await sleep(600);
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    await page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, READ]);
    await page.evaluate((after) => {
        const root = document.querySelector("[data-testid=pd]");
        const S = window.__S;
        const mo = new MutationObserver(() => {
            if (!root.classList.contains("collapsed")) return;
            mo.disconnect();
            S.mark("fold");
            if (after > 0) { let k = 0; const v = () => { if (++k < after) return requestAnimationFrame(v); document.querySelector(".pd-page").classList.add("pd-veil"); S.mark("veil"); }; requestAnimationFrame(v); }
        });
        mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    }, VEIL ? AFTER : 0);
    if (VEIL && !AFTER) { await page.evaluate(() => { document.querySelector(".pd-page").classList.add("pd-veil"); window.__S.mark("veil"); }); }
    await sleep(60);
    await page.evaluate(() => window.__S.mark("jump"));
    await to(page, 1);
    await sleep(700);
    const out = await page.evaluate(() => { const S = window.__S; S.on = false; return { rows: S.rows, marks: S.marks }; });
    const w = out.marks.find((m) => m.n === "jump").t;
    const ci = out.rows.findIndex((r) => r.collapsed && r.t >= w);
    if (ci < 1) return { error: "did not fold", marks: out.marks };
    const rel = (r) => ({ ...r, t: +(r.t - w).toFixed(1) });
    return { marks: out.marks.map(rel), rows: out.rows.slice(Math.max(0, ci - 4), ci + 26).map(rel) };
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), env: { VEIL, VEIL_AFTER: AFTER, SCHEME }, cells: {} };
try {
    for (const tree of trees) {
        for (let i = 1; i <= REPS; i++) {
            let h = null;
            const key = `${tree}/${i}`;
            try {
                h = await open(browser, tree);
                await sleep(300);
                result.cells[key] = await cell(h.page);
                await h.page.close();
            } catch (e) {
                result.cells[key] = { error: String(e) };
            } finally {
                if (h) await h.ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
