// probe-c13.mjs (the round-13 critic) <engine> <out.json> <modes> <trees>: what the fade's region copy does with
// a page's animations under Reduce Motion on fourier's dock shape (pdock, fold=1), on each tree's witness page
// (trees/<tree>/slim-dist-r6, served as http://<tree>.test/slim/). Each frame is read after the frame's
// animation-frame callbacks, style and layout (a ResizeObserver on a 1 px beacon, the painted read).
// The fold: the ring at 30 %, the dock opened, then a scroll to the end folds it; C13_REFOLD=n opens it again by
// script n frames into the fold. Modes:
//   pseudo   an unlayered entrance on each persistent seat's ::after (`c13in 144ms ease-out backwards`,
//            from opacity 0), 400 ms before the fold, so it has ended. Per frame: each region copy's x and
//            opacity and its seats' ::after opacity, and the count of CSS animations on the copy's subtree.
//   restyle  daraksha's kf-fade shape on each persistent seat's icon (as the builder's `ended`), ended before
//            the fold; two frames into the fold the page sets a class on <html> that changes, by
//            C13_RESTYLE: `color` the icons' colour; `dur` their animation-duration (150 ms); `state` their
//            animation-play-state to paused. Per frame: each copy icon's opacity and its CSS animations.
//   rate     on the trailing seat a page's Web Animation (translate 0 to 6 px, 3000 ms, fill both) at
//            playbackRate 2, and on its icon one (rotate 0 to 90 deg, 3000 ms, fill both) the page
//            reversed; both begun 1200 ms before the fold. Per frame: each one's time on the page and in the
//            copy, and the computed translate and rotate of the real seat and of the copy.
//   trans    on the trailing seat's icon a page's CSS transition (translate 0 to 0 6px, 400 ms linear),
//            begun 100 ms before the fold. Per frame: the real icon's and the copy icon's computed
//            translate, and the copy's animations.
//   veil     daraksha's veil (the witness page's pd-veil rules: the plate and both seat regions to opacity 0 on
//            their own 233 ms ease-out transition) set 60 ms before the fold, so it runs through the fade. Per
//            frame: each persistent region's and each copy's opacity, the plate's, and the plate copies'.
//   leak     C13_CYCLES folds and opens by script (each 450 ms apart), with a page's infinite Web Animation
//            on the trailing seat (translate, 1000 ms) and a CSS loop on its icon (rotate, 1000 ms). Each
//            animation made on an element not in the document (the copies' twins) is kept as a WeakRef.
//            At the end, 800 ms after the last change: how many the browser still holds and their play
//            states, after a forced collection in Chromium (CDP HeapProfiler.collectGarbage), and in
//            Chromium every live Animation by Runtime.queryObjects: on a detached target, running or not.
// One browser per run, a context per tree and cell; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, modeArg = "pseudo", treeArg = "cr13-r11,cr13-cure"] = process.argv.slice(2);
const modes = modeArg.split(",");
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REPS = Number(process.env.REPS ?? 1);
const REFOLD = Number(process.env.C13_REFOLD ?? 0);
// C13_VEIL_AFTER=n (veil mode): the veil is set n frames after the fold instead of 60 ms before it (a desk's click
// on the star: the dock folds on the press, the veil starts on the click).
const VEIL_AFTER = Number(process.env.C13_VEIL_AFTER ?? 0);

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

async function open(browser, tree) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce", colorScheme: "light" });
    await route(ctx, tree);
    const page = await ctx.newPage();
    await page.goto(`http://${tree}.test/slim/?c=pdock&fold=1`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}

const to = (page, f) => page.evaluate((x) => window.scrollTo({ top: Math.round(x * (document.documentElement.scrollHeight - innerHeight)), behavior: "instant" }), f);

// The per-frame read, by mode.
const READ = {
    pseudo: `() => {
        const root = document.querySelector('[data-testid=pd]');
        const after = (el) => +(+getComputedStyle(el, '::after').opacity).toFixed(3);
        const regs = [...root.querySelectorAll('.dock-persistent')].map((g) => [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), +(+getComputedStyle(g).opacity).toFixed(3), [...g.querySelectorAll('[data-p]')].map(after), g.getAnimations({ subtree: true }).filter((a) => 'animationName' in a).map((a) => [a.animationName, a.effect?.pseudoElement ?? null, a.playState])]);
        return { collapsed: root.classList.contains('collapsed'), regs };
    }`,
    restyle: `() => {
        const root = document.querySelector('[data-testid=pd]');
        const regs = [...root.querySelectorAll('.dock-persistent')].map((g) => [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), +(+getComputedStyle(g).opacity).toFixed(3), [...g.querySelectorAll('[data-p] svg')].map((v) => +(+getComputedStyle(v).opacity).toFixed(3)), g.getAnimations({ subtree: true }).filter((a) => 'animationName' in a).map((a) => [a.animationName, a.playState, a.currentTime == null ? null : +(+a.currentTime).toFixed(1)])]);
        return { collapsed: root.classList.contains('collapsed'), regs };
    }`,
    rate: `() => {
        const root = document.querySelector('[data-testid=pd]');
        const t = (a) => (a && a.currentTime != null ? +(+a.currentTime).toFixed(1) : null);
        const seat = (g) => g.querySelector('[data-p=end]');
        const regs = [...root.querySelectorAll('.dock-persistent-end')].map((g) => {
            const s = seat(g); const v = s.querySelector('svg');
            const tw = (el, key) => el.getAnimations().find((a) => !('animationName' in a) && !('transitionProperty' in a) && a.effect?.getKeyframes().some((k) => key in k));
            return [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), +(+getComputedStyle(g).opacity).toFixed(3), getComputedStyle(s).translate, getComputedStyle(v).rotate, t(tw(s, 'translate')), t(tw(v, 'rotate')), tw(s, 'translate')?.playbackRate ?? null, tw(v, 'rotate')?.playbackRate ?? null];
        });
        return { collapsed: root.classList.contains('collapsed'), page: [t(window.__ra), t(window.__rb)], regs };
    }`,
    veil: `() => {
        const root = document.querySelector('[data-testid=pd]');
        const op = (e) => +(+getComputedStyle(e).opacity).toFixed(3);
        const regs = [...root.querySelectorAll('.dock-persistent')].map((g) => [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), op(g)]);
        const plate = root.querySelector(':scope > .dock-plate:not([data-copy])');
        const copies = [...root.querySelectorAll(':scope > .dock-plate[data-copy]')].map((e) => [e.dataset.copy, op(e)]);
        return { collapsed: root.classList.contains('collapsed'), regs, plate: op(plate), copies };
    }`,
    trans: `() => {
        const root = document.querySelector('[data-testid=pd]');
        const regs = [...root.querySelectorAll('.dock-persistent-end')].map((g) => {
            const v = g.querySelector('[data-p=end] svg');
            return [g.hasAttribute('data-copy') ? 'copy' : 'real', Math.round(g.getBoundingClientRect().x), +(+getComputedStyle(g).opacity).toFixed(3), getComputedStyle(v).translate, v.getAnimations().map((a) => ['transitionProperty' in a ? 'T' : 'animationName' in a ? 'A' : 'W', a.playState, a.currentTime == null ? null : +(+a.currentTime).toFixed(1)])];
        });
        return { collapsed: root.classList.contains('collapsed'), regs };
    }`,
};

const STYLE = {
    pseudo: `@keyframes c13in { from { opacity: 0 } }
[data-testid=pd] .dock-persistent [data-p] { position: relative; }
[data-testid=pd] .dock-persistent [data-p]::after { content: ""; position: absolute; inset: 3px; border-radius: 999px; background: rgb(20 40 160 / 0.35); pointer-events: none; animation: c13in 144ms ease-out backwards; }`,
    restyle: `@keyframes c13in { from { opacity: 0 } }
[data-testid=pd] .dock-persistent [data-p] svg { animation: c13in 144ms ease-out backwards; }
html.c13-color [data-testid=pd] .dock-persistent [data-p] svg { color: rgb(200 30 30); }
html.c13-dur [data-testid=pd] .dock-persistent [data-p] svg { animation-duration: 150ms; }
html.c13-state [data-testid=pd] .dock-persistent [data-p] svg { animation-play-state: paused; }`,
    trans: `[data-testid=pd] .dock-persistent [data-p=end] svg { transition: translate 400ms linear; }
html.c13-move [data-testid=pd] .dock-persistent [data-p=end] svg { translate: 0px 6px; }`,
    leak: `@keyframes c13spin { from { rotate: 0deg } to { rotate: 360deg } }
[data-testid=pd] .dock-persistent [data-p=end] svg { animation: c13spin 1000ms linear infinite; }`,
};

async function foldCell(page, mode) {
    await to(page, 0);
    await to(page, 0.3);
    await sleep(600);
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    if (STYLE[mode]) await page.evaluate((css) => { const st = document.createElement("style"); st.textContent = css; document.head.append(st); }, STYLE[mode]);
    if (mode === "rate") await page.evaluate(() => {
        const seat = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end]');
        window.__ra = seat.animate({ translate: ["0px 0px", "0px 6px"] }, { duration: 3000, fill: "both" });
        window.__ra.playbackRate = 2;
        window.__rb = seat.querySelector("svg").animate({ rotate: ["0deg", "90deg"] }, { duration: 3000, fill: "both" });
        window.__rb.currentTime = 2400;
        window.__rb.reverse();
    });
    await page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, READ[mode]]);
    // the reopen, and the restyle, armed on the fold
    await page.evaluate(([n, mode, restyle, after]) => {
        const root = document.querySelector("[data-testid=pd]");
        const S = window.__S;
        const mo = new MutationObserver(() => {
            if (!root.classList.contains("collapsed")) return;
            mo.disconnect();
            S.mark("fold");
            if (mode === "restyle") { let k = 0; const g = () => { if (++k < 2) return requestAnimationFrame(g); document.documentElement.classList.add("c13-" + restyle); S.mark("restyle"); }; requestAnimationFrame(g); }
            if (n > 0) { let k = 0; const go = () => { if (++k < n) return requestAnimationFrame(go); S.mark("reopen"); window.__pd.expand(); }; requestAnimationFrame(go); }
            if (mode === "veil" && after > 0) { let k = 0; const v = () => { if (++k < after) return requestAnimationFrame(v); document.querySelector(".pd-page").classList.add("pd-veil"); S.mark("veil"); }; requestAnimationFrame(v); }
        });
        mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    }, [REFOLD, mode, process.env.C13_RESTYLE ?? "color", VEIL_AFTER]);
    if (mode === "pseudo" || mode === "restyle") await sleep(400);
    if (mode === "rate") await sleep(1200);
    if (mode === "trans") { await page.evaluate(() => document.documentElement.classList.add("c13-move")); await sleep(100); }
    if (mode === "veil" && !VEIL_AFTER) { await page.evaluate(() => { document.querySelector(".pd-page").classList.add("pd-veil"); window.__S.mark("veil"); }); await sleep(60); }
    if (mode === "veil" && VEIL_AFTER) await sleep(60); // frames before the jump to read from
    await page.evaluate(() => window.__S.mark("jump"));
    await to(page, 1);
    await sleep(700);
    const out = await page.evaluate(() => { const S = window.__S; S.on = false; return { rows: S.rows, marks: S.marks }; });
    const w = out.marks.find((m) => m.n === "jump").t;
    const ci = out.rows.findIndex((r) => r.collapsed && r.t >= w);
    if (ci < 1) return { error: "did not fold", frames: out.rows.length, marks: out.marks, sample: out.rows.filter((r) => r.t >= w).slice(0, 3).map((r) => ({ t: r.t, collapsed: r.collapsed, err: r.err })), last: out.rows.slice(-1).map((r) => ({ t: r.t, collapsed: r.collapsed, err: r.err })) };
    const rel = (r) => ({ ...r, t: +(r.t - w).toFixed(1) });
    return { marks: out.marks.map(rel), rows: out.rows.slice(ci - 2, ci + 24).map(rel) };
}

async function leakCell(page, cdp) {
    // C13_LEAK: inf (a page's infinite Web Animation on the trailing seat and a CSS loop on its icon),
    // fin (a page's 3000 ms Web Animation, fill both, begun on the trailing seat 100 ms before each change),
    // glide (no page animation: before each fold the page jumps its scroll, so the ring glides as the
    // scroll folds the dock, and jumps back before each open).
    const N = Number(process.env.C13_CYCLES ?? 6);
    const KIND = process.env.C13_LEAK ?? "inf";
    await to(page, 0);
    await sleep(300);
    if (KIND === "inf") await page.evaluate((css) => { const st = document.createElement("style"); st.textContent = css; document.head.append(st); }, STYLE.leak);
    await page.evaluate((kind) => {
        window.__twins = [];
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (...args) {
            const a = animate.apply(this, args);
            if (!this.isConnected) window.__twins.push(new WeakRef(a));
            return a;
        };
        const seat = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end]');
        if (kind === "inf") window.__loop = seat.animate({ translate: ["0px 0px", "0px 4px"] }, { duration: 1000, iterations: Infinity });
        window.__fin = () => { seat.animate({ translate: ["0px 0px", "0px 4px"] }, { duration: 3000, fill: "both" }); };
    }, KIND);
    for (let i = 0; i < N; i++) {
        if (KIND === "fin") { await page.evaluate(() => window.__fin()); await sleep(100); }
        await page.evaluate(() => window.__pd.expand());
        await sleep(450);
        if (KIND === "fin") { await page.evaluate(() => window.__fin()); await sleep(100); }
        if (KIND === "glide") { await to(page, 0.6); }
        else await page.evaluate(() => window.__pd.collapse());
        await sleep(450);
        if (KIND === "glide") { await to(page, 0); await sleep(450); }
    }
    await sleep(KIND === "fin" ? 3400 : 800);
    const gc = async () => {
        if (cdp) { await cdp.send("HeapProfiler.enable"); await cdp.send("HeapProfiler.collectGarbage"); await cdp.send("HeapProfiler.collectGarbage"); }
        else await page.evaluate(() => { let keep = 0; for (let i = 0; i < 60; i++) { const junk = new Array(200000).fill(i); keep += junk.length; } return keep; });
    };
    await gc();
    await sleep(300);
    await gc();
    const twins = await page.evaluate(() => {
        const alive = window.__twins.map((w) => w.deref()).filter(Boolean);
        const by = {};
        for (const a of alive) { const k = `${a.playState}/${a.effect?.target?.isConnected ? "in" : "out"}`; by[k] = (by[k] ?? 0) + 1; }
        return { made: window.__twins.length, alive: alive.length, by, copiesNow: document.querySelectorAll("[data-copy]").length, collapsed: document.querySelector("[data-testid=pd]").classList.contains("collapsed") };
    });
    let heap = null, copies = null;
    if (cdp) {
        const query = async (expr, fn) => {
            const { result: proto } = await cdp.send("Runtime.evaluate", { expression: expr });
            const { objects } = await cdp.send("Runtime.queryObjects", { prototypeObjectId: proto.objectId });
            const { result } = await cdp.send("Runtime.callFunctionOn", { objectId: objects.objectId, functionDeclaration: fn, returnByValue: true });
            return result.value ? JSON.parse(result.value) : { raw: result };
        };
        heap = await query("Animation.prototype", `function () { const by = {}; let errs = 0; for (const a of this) { try { const tg = a.effect && a.effect.target; const k = a.playState + '/' + (tg ? (tg.isConnected ? 'in' : 'out') : 'none') + '/' + (a.effect && a.effect.getTiming().iterations === Infinity ? 'inf' : 'fin'); by[k] = (by[k] || 0) + 1; } catch (e) { errs++; } } return JSON.stringify({ total: this.length, by, notAnimations: errs }); }`);
        copies = await query("HTMLElement.prototype", `function () { let out = 0, nodes = 0; for (const e of this) { try { if (e.isConnected) continue; const c = e.closest('[data-copy]'); if (!c) continue; nodes++; if (e === c) out++; } catch (x) {} } return JSON.stringify({ detachedCopies: out, detachedCopyNodes: nodes }); }`);
    }
    return { kind: KIND, cycles: N, twins, heap, copies };
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), env: { C13_REFOLD: REFOLD, C13_RESTYLE: process.env.C13_RESTYLE ?? null, C13_CYCLES: process.env.C13_CYCLES ?? null }, cells: {} };
try {
    for (const tree of trees) {
        for (const mode of modes) {
            for (let i = 1; i <= REPS; i++) {
                let h = null;
                const key = `${tree}/${mode}${mode === "restyle" ? "-" + (process.env.C13_RESTYLE ?? "color") : ""}${mode === "leak" ? "-" + (process.env.C13_LEAK ?? "inf") : ""}${REFOLD ? "-refold" + REFOLD : ""}/${i}`;
                try {
                    h = await open(browser, tree);
                    await sleep(300);
                    if (mode === "leak") {
                        const cdp = engine === "chromium" ? await h.ctx.newCDPSession(h.page) : null;
                        try { result.cells[key] = await leakCell(h.page, cdp); } finally { if (cdp) await cdp.detach().catch(() => {}); }
                    } else {
                        result.cells[key] = await foldCell(h.page, mode);
                    }
                    await h.page.close();
                } catch (e) {
                    result.cells[key] = { error: String(e) };
                } finally {
                    if (h) await h.ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
