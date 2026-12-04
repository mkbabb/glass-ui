// ROUND 14: this copy reads what a frame paints of an element as its opacity times the `opacity()` in its filter
// (and, for a persistent region, the one in its first child's), 0 where it is hidden (window.__k, set in each
// context by an init script), so the fade's strength reads the same whether a tree sets it on opacity (the
// release, round 12) or on a filter (round 14). Otherwise it is the probe of the same name it was copied from.
// probe-xe.mjs (round 12): probe-xh.mjs with one more RJ_SITE mode, a page's CSS animation that has ended in
// a persistent seat before the fold (daraksha's kf-fade shape):
//   ended  an unlayered stylesheet gives each persistent seat's icon `animation: crxin 144ms ease-out
//          backwards` (`@keyframes crxin { from { opacity: 0 } }`), 400 ms before the jump, so it has run
//          and ended, filling nothing after its end, when the fold copies the seat.
//   cssrun the hold cell's animation as a CSS animation: when the hold cell would start its own, an
//          unlayered stylesheet gives the trailing seat `animation: crxrun 3000ms linear both` (translate
//          0 to 6 px), and that CSS animation is the one read (`pa`).
// Each frame's row also carries `ce`: for each icon in a region copy, [the copy's left edge, the copy's
// opacity, the icon's opacity, the count of CSS animations on the icon], and `re`, the real icons' opacity.
// `ca` takes the copy's translate animation that is not a CSS animation where there is one (in hold
// cells there is only that one).
// probe-xh.mjs (round 12): the round-11 critic's probe-xb.mjs, as it stands, with READ=frame: each frame's
// row read in the sampler's animation-frame callback, registered before the change (the frame read),
// in place of the painted read (a ResizeObserver on a 1 px beacon). With READ unset it is probe-xb.mjs.
// probe-xb.mjs (the round-11 critic): tools/r11/probe-xh.mjs (the builder's) with RJ_BUSY=ms in rj8: from
// the fold's first painted frame, ms of script in every animation frame for 600 ms (as the builder's
// round-10 probe-jb.mjs burns), so the fade's frames come slower than 30 a second. With RJ_SITE=hold it
// reads the step a page's own animation makes at the hand-off on a busy page. Otherwise it is probe-xh.mjs.
// probe-xh.mjs (round 11): the round-10 critic's probe-x.mjs (tools/critic-r10, the painted read) with one more
// RJ_SITE mode and two more fields per painted frame, to read what a page's own animation in a persistent
// seat does at a change back when glass leaves it alone:
//   hold  the same Web Animation on the trailing seat (translate 0 to 6 px, fill both; RJ_DUR and
//         RJ_LEAD as in probe-x), and no write by the page after the reopen.
// Each painted frame's row also carries `ca`, for each region copy of that seat ([data-copy]), its
// left edge and the time its copy of the animation holds, and `pl`, the real seat's left edge. The
// rest is probe-x.mjs, unchanged.
// probe-x.mjs (the round-10 critic): tools/r10/painted/probe-s.mjs (the round-9 critic's site probe with the
// builder's painted read) with three more RJ_SITE modes, each a page's own write to its animation in a
// persistent seat while the fade runs after a change back. A 600 ms Web Animation on the trailing seat
// (translate 0 to 6 px, fill both), begun with the jump, as in `pause`; two frames after a reopen two
// frames into the fold the page:
//   rev      calls reverse() on it;
//   seek     sets its currentTime to 0 (a restart by seek);
//   restart  calls cancel() then play() on it (a restart, the common idiom).
// RJ_DUR=ms sets that animation's length, and RJ_LEAD=ms begins it that long before the jump.
// Each painted frame's row also carries the animation's [playState, currentTime, playbackRate] (`pa`).
// PAINTED (round 10): this copy reads each frame's row after the frame's animation-frame callbacks,
// style and layout (a ResizeObserver on a 1 px beacon the sampler's own callback resizes), not in
// an animation-frame callback that may run before another one sets an animation's time. Otherwise
// it is the probe of the same name one folder up, its trees path one level deeper.
// probe-s.mjs (the round-9 critic): probe-p.mjs with RJ_SITE=<mode> in rj8, a site's own animations in
// the dock's persistent seats through a change back, under Reduce Motion:
//   css    an unlayered stylesheet gives the trailing seat's icon a CSS loop (1000 ms, infinite) and the
//          leading seat's icon a CSS animation (3000 ms, once, both); 400 ms after the reopen the page
//          sets animation-play-state: paused on both by a class on <html>. At 700 ms after the reopen and
//          100 ms later: each one's playState and currentTime.
//   fin    a 60 ms Web Animation on the trailing seat's icon (no fill), started with the jump; the page
//          counts its finish events and its finished promises; its state in the reopen's frame.
//   pause  a 600 ms Web Animation on the trailing seat, started with the jump; the page pauses it two
//          frames after the reopen. At the end: its playState and currentTime.
// The rest is probe-p.mjs (the round-8 critic's).
// Round 10's copy adds RJ_HOLD=<ms> (default 400, the critic's): when, after the reopen, the css cell's
// page sets the play state paused (30 puts it inside the fade); the time it did is kept as at.holdBy.
// probe-p.mjs: probe.mjs with RJ_PAUSED=1 in rj8: before the jump, a site's own Web Animation on the
// trailing persistent seat (#persistent-end), paused by the page at 300 ms of 1000 ms, and a second,
// running, 600 ms long, started with the jump; at the cell's end, where each stands, and per frame the
// count of the fade's copies (when the fade ends).
// probe.mjs <engine> <out.json> <cells> <trees>: the round-8 critic's copy of round 8's probe
// (tools/r8/probe.mjs), with one cell added, rj8 (a reopen while the rim glides, read on its own):
//   every frame, every rim in the dock's box (the real one and each copy, each by a stable id), its
//   box, strength and drawn value; at each scripted change (the reopen, and with RJ_REREFOLD=m a
//   close again m frames after it) the frame it is made in is read again from a ResizeObserver on
//   the dock, which runs after that frame's style and layout, as `ro` (what that frame paints, read
//   independently of round 8's microtask `post`), with the count of the fade's copies then.
//   RJ_JUMP2=ms: a second jump, back to RJ_FROM, ms after the first (before the reopen).
// Round 8's header: round 8's copy of the round-7 critic's probe
// (tools/critic-r7/probe.mjs), with one read added: with RJ_REFOLD, the frame the reopen is made
// in is read again after the reopen's own patch and fade (eight microtask hops after the
// reopen, in the same animation-frame task, so at that frame's time), as `post`: what that
// frame paints. The rest is the round-7 critic's:
//   RJ_REFOLD=n  in the rjump cell, the dock opens again by script n animation frames after the
//                jump folds it (a change back while the rim's glide runs). Each frame, what the
//                old box draws (the copy there, then the real rim once it is back) and at what
//                strength, over 30 frames; the largest one-frame step of the old box's drawn
//                value while it shows, as a share of the jump, and the step at the reopen.
//   rimx rafv    the page writes the ring's value (not its scroll) +3 % a frame from its own
//                animation-frame loop, asking for its next frame before it writes, 15 writes.
// Round 7's header: round 7's copy of the round-6 critic's probe, with
//   RJ_FROM=f  rjump starts from a ring at f (the page scrolled there while the dock is folded),
//              and RJ_TO=g jumps to g; each frame the old box's drawn value and its step;
//   rimx raf   the page writes +3 % a frame from its own animation-frame loop, asking for its
//              next frame before it writes, 15 writes.
// The round-6 critic's header: the round-6 seat's probe (tools/r6/probe.mjs),
// with two fold variants of the round-6 critic's:
//   REFOLD=n  the fold, then n animation frames into its fade the dock opens again by script (a
//             change back to the box the fade leaves); the read runs 40 frames.
//   LONG0=ms  a scroll listener added after the dock's reads layout and burns ms of script in
//             the scroll event that folds, after the fold's patch and before its first frame.
// The rest is the seat's: the round-5 critic's probe, with round 6's
// kfade cell (keyframes' shape, open then close, every faded part's painted strength). Each tree's page is
// served from <tree>/slim-dist-r6 under http://<tree>.test/slim/. 1440 x 900 at scale 2.
//   chev  reduced motion: a Select on the dock's trigger, in an unmarked and in a marked run,
//         opened by a click and closed by Escape. Every frame: each chevron face's opacity. The
//         computed transition on the faces; the largest one-frame share of the turn.
//   rimx  motion allowed, 3000 px page, no wheel or touch:
//         jj1   a jump 20 % to 50 %, then the next frame a write on to 65 % (jj2: two frames on);
//         gap   the page writes +3 % a frame for 15 frames, skipping the 6th;
//         half  the page writes +3 % every other frame, 15 writes (a 30 Hz writer);
//         jump  one jump 20 % to 80 % (control).
//         Every frame: the value given and the fraction the stroke draws.
//   fold  reduced motion: fourier's dock shape (pdock, fold=1) opened, then a wheel notch that
//         folds it. Every frame: its time, the trailing seat's opacity and box, and the copies.
//   trig  motion allowed, light and dark: a Select and a DropdownMenu on the dock's trigger, a
//         mouse press held 160 ms, then Escape. The list's largest move; the smallest scale.
// One browser per run, a context per tree and cell; each page, context and the browser closed
// in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "chev", treeArg = "cr4-base,cr4-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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

const FRAME = process.env.READ === "frame";
const SAMPLER = `(src) => {
    const read = Function('return (' + src + ')')();
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1) });
    S.read = read;
    const push = () => { try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), ...read() }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); } };
    // Painted: each frame's row is read by a ResizeObserver on a 1 px beacon the frame's own
    // callback resizes, so it runs after every animation-frame callback and the frame's style
    // and layout: what that frame paints, whatever the order of the callbacks.
    const beacon = document.createElement('div');
    beacon.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0';
    document.body.append(beacon);
    let flip = false, first = true;
    new ResizeObserver(() => { if (first) { first = false; return; } if (S.on) push(); }).observe(beacon);
    const tick = () => {
        if (!S.on) return;
        ${FRAME ? "push();" : "flip = !flip; beacon.style.width = flip ? '2px' : '1px';"}
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}`;
const sample = (page, src) => page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, src]);
const stop = (page) => page.evaluate(() => { window.__S.on = false; return { rows: window.__S.rows, marks: window.__S.marks, post: window.__S.post ?? null }; });
const mark = (page, n) => page.evaluate((x) => window.__S.mark(x), n);

async function open(browser, tree, query, rm, scheme) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm, colorScheme: scheme ?? "light" });
    await ctx.addInitScript({ content: "window.__k = (e) => { const s = getComputedStyle(e); if (s.visibility === 'hidden') return 0; const f = (x) => { const m = /opacity\\(([^)]+)\\)/.exec(getComputedStyle(x).filter); return m ? parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1) : 1; }; const c = e.matches('.dock-persistent') ? e.firstElementChild : null; return (+s.opacity) * f(e) * (c ? f(c) : 1); };" });
    await route(ctx, tree);
    const page = await ctx.newPage();
    await page.goto(`http://${tree}.test/slim/?${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}

// ── chev ───────────────────────────────────────────────────────────────────────────────
async function chevCell(page, id) {
    const sel = `[data-testid=${id}]`;
    const tr = await page.evaluate((s) => {
        const f = document.querySelector(`${s} [data-face="turned"]`);
        const cs = getComputedStyle(f);
        return { property: cs.transitionProperty, duration: cs.transitionDuration, rotate: getComputedStyle(f.closest("svg")).rotate };
    }, sel);
    await sample(page, `() => { const r = document.querySelector('${sel} [data-face="rest"]'); const u = document.querySelector('${sel} [data-face="turned"]'); return { rest: __k(r), turned: __k(u), rot: getComputedStyle(u.closest('svg')).rotate, open: !!document.querySelector('[role=listbox]') }; }`);
    await sleep(150);
    await mark(page, "open");
    await page.click(sel);
    await sleep(500);
    await mark(page, "close");
    await page.keyboard.press("Escape");
    await sleep(500);
    const { rows, marks } = await stop(page);
    const phase = (from, to) => rows.filter((r) => r.t >= from && r.t < to);
    const share = (rs) => {
        let most = 0, frames = 0;
        for (let i = 1; i < rs.length; i++) { const d = Math.abs(rs[i].turned - rs[i - 1].turned); if (d > 1e-3) frames++; most = Math.max(most, d); }
        return { most: +most.toFixed(3), framesMoving: frames, end: rs.at(-1)?.turned };
    };
    const o = marks.find((m) => m.n === "open").t, c = marks.find((m) => m.n === "close").t;
    return { transition: tr, open: share(phase(o - 30, c)), close: share(phase(c - 30, Infinity)), listOpened: rows.some((r) => r.open) };
}

// ── rimx ───────────────────────────────────────────────────────────────────────────────
const RIM_READ = `() => {
    const drawn = (el) => {
        const cp = getComputedStyle(el).clipPath;
        const m = /^inset\\((.*)\\)$/.exec(cp);
        if (!m) return null;
        let body = m[1];
        const ri = body.indexOf(' round ');
        if (ri >= 0) body = body.slice(0, ri);
        const toks = []; let depth = 0, cur = '';
        for (const ch of body) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ' ' && depth === 0) { if (cur) toks.push(cur); cur = ''; } else cur += ch; }
        if (cur) toks.push(cur);
        const right = toks.length === 1 ? toks[0] : toks[1];
        const w = el.getBoundingClientRect().width;
        const expr = right.replace(/calc\\(/g, '(').replace(/(-?[\\d.]+(?:e-?\\d+)?)%/g, '($1*' + w + '/100)').replace(/(-?[\\d.]+(?:e-?\\d+)?)px/g, '($1)');
        return +(1 - Function('return ' + expr)() / w).toFixed(5);
    };
    const border = document.querySelector('[data-testid=rim-border]');
    return { y: scrollY, given: +border.getAttribute('aria-valuenow'), stroke: drawn(border.querySelector('.scroll-progress-rim__stroke')) };
}`;
async function rimxCase(page, name) {
    const M = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const at = (f) => page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), Math.round(f * M));
    await at(0.2);
    await sleep(900);
    await sample(page, RIM_READ);
    await sleep(120);
    await mark(page, "go");
    const run = (src) => page.evaluate(([s, m]) => (0, eval)(s)(m), [src, M]);
    if (name === "jj1") {
        // The first write's scroll event comes in the next frame's update, before its rAF
        // callbacks: a write from that rAF scrolls again in the frame after.
        await run(`(M) => new Promise((done) => { window.scrollTo({ top: Math.round(0.5 * M), behavior: "instant" }); requestAnimationFrame(() => { window.scrollTo({ top: Math.round(0.65 * M), behavior: "instant" }); done(); }); })`);
    } else if (name === "jj2") {
        await run(`(M) => new Promise((done) => { window.scrollTo({ top: Math.round(0.5 * M), behavior: "instant" }); requestAnimationFrame(() => requestAnimationFrame(() => { window.scrollTo({ top: Math.round(0.65 * M), behavior: "instant" }); done(); })); })`);
    } else if (name === "jump") {
        await at(0.8);
    } else if (name === "raf") {
        await run(`(M) => new Promise((done) => { let n = 0, y = 0.2 * M; const loop = () => { if (n < 15) requestAnimationFrame(loop); else return done(); y += 0.03 * M; n++; window.scrollTo({ top: Math.round(y), behavior: "instant" }); }; requestAnimationFrame(loop); })`);
    } else if (name === "rafv") {
        // the round-7 critic: the page writes the ring's value (not its scroll) +3 % a frame from
        // its own animation-frame loop, asking for its next frame before it writes, 15 writes
        await run(`() => new Promise((done) => window.__crim.loop(15, 0.03, done))`);
    } else if (name === "gap" || name === "half") {
        await run(`(M) => new Promise((done) => { let n = 0, f = 0, y = 0.2 * M; const step = () => { f++; const write = ${name === "gap" ? "f !== 6" : "f % 2 === 1"}; if (write) { y += 0.03 * M; n++; window.scrollTo({ top: Math.round(y), behavior: "instant" }); } if (n < 15) requestAnimationFrame(step); else done(); }; requestAnimationFrame(step); })`);
    }
    await sleep(900);
    return stop(page);
}
function rimxFigures(raw, name) {
    const go = raw.marks.find((m) => m.n === "go").t;
    const rows = raw.rows.filter((r) => r.stroke != null);
    const before = rows.filter((r) => r.t < go).at(-1);
    const after = rows.filter((r) => r.t >= go);
    const series = [before, ...after];
    const from = before.given, to = after.at(-1).given;
    const change = Math.abs(to - from);
    let most = 0, mostAt = 0, lastGivenChange = go, lastDrawnMove = go, behind = 0, behindAfterFirst = 0, firstChange = null;
    for (let i = 1; i < series.length; i++) {
        const d = Math.abs(series[i].stroke - series[i - 1].stroke);
        if (d > most) { most = d; mostAt = series[i].t - go; }
        if (Math.abs(series[i].given - series[i - 1].given) > 1e-6) { lastGivenChange = series[i].t; if (firstChange == null) firstChange = series[i].t; }
        if (d > 5e-4) lastDrawnMove = series[i].t;
    }
    for (const r of after) {
        if (r.t > lastGivenChange) break;
        const b = Math.abs(r.given - r.stroke);
        behind = Math.max(behind, b);
        if (firstChange != null && r.t > firstChange + 1) behindAfterFirst = Math.max(behindAfterFirst, b);
    }
    return {
        change: +(change * 100).toFixed(2),
        largestFrameShare: +(most / change).toFixed(3),
        largestFrameMove: +(most * 100).toFixed(2),
        at: +mostAt.toFixed(1),
        behind: +(behind * 100).toFixed(2),
        behindAfterFirst: +(behindAfterFirst * 100).toFixed(2),
        runsOn: +Math.max(0, lastDrawnMove - lastGivenChange).toFixed(1),
        trace: series.filter((r) => r.t >= go - 20).slice(0, 40).map((r) => [+(r.t - go).toFixed(1), +r.given.toFixed(4), r.stroke]),
    };
}

// ── rjump (the round-6 critic's) ───────────────────────────────────────────────────────
// Reduce Motion, fourier's dock shape (pdock, fold=1), open at the top: the page jumps to 50 %
// with no wheel or touch (scrollTo instant), so the rim's value jumps (a glide) and the same
// scroll handler folds the dock (a fade). Every frame: the real rim's opacity, stroke and box,
// and its copy's (the fade's ghost at the old box). What the old box draws in the change's
// first frame against the frame before.
const DRAWN = RIM_READ.slice(RIM_READ.indexOf("const drawn = ") + 14, RIM_READ.indexOf("    const border"));
const RJ_READ = `() => {
    const drawn = ${DRAWN.trim().replace(/;$/, "")};
    const root = document.querySelector('[data-testid=pd]');
    const real = root.querySelector(':scope > .scroll-progress-rim:not([data-copy])');
    const ghost = root.querySelector(':scope > .scroll-progress-rim[data-copy]');
    const read = (el) => { if (!el) return null; const s = el.querySelector('.scroll-progress-rim__stroke'); const r = el.getBoundingClientRect(); return { op: +(__k(el)).toFixed(3), s: drawn(s), x: Math.round(r.x * 10) / 10, w: Math.round(r.width * 10) / 10 }; };
    return { collapsed: root.classList.contains('collapsed'), v: +real.getAttribute('aria-valuenow'), real: read(real), ghost: read(ghost) };
}`;
async function rjumpCell(page) {
    const FROM = process.env.RJ_FROM != null ? Number(process.env.RJ_FROM) : null;
    const TO = Number(process.env.RJ_TO ?? 0.5);
    const to = (f) => page.evaluate((x) => window.scrollTo({ top: Math.round(x * (document.documentElement.scrollHeight - innerHeight)), behavior: "instant" }), f);
    await to(0);
    if (FROM != null) {
        // round 7: the ring at FROM first, read while the dock is folded, so the jump starts there
        await to(FROM);
        await sleep(700);
    }
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    await sample(page, RJ_READ);
    await sleep(200);
    if (process.env.RJ_REFOLD) {
        // the round-7 critic: a reopen n frames after the jump folds the dock
        await page.evaluate((n) => {
            const root = document.querySelector('[data-testid=pd]');
            const mo = new MutationObserver(() => {
                if (!root.classList.contains('collapsed')) return;
                mo.disconnect();
                let k = 0;
                const go = () => {
                    if (++k < n) return requestAnimationFrame(go);
                    window.__S.mark('reopen');
                    window.__pd.expand();
                    // round 8: the reopen's frame, read after its patch and fade (same task)
                    let h = 0;
                    const after = () => { if (++h < 8) return Promise.resolve().then(after); const S = window.__S; S.post = { t: +(performance.now() - S.t0).toFixed(1), ...S.read() }; };
                    Promise.resolve().then(after);
                };
                requestAnimationFrame(go);
            });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        }, Number(process.env.RJ_REFOLD));
    }
    await mark(page, "jump");
    await to(TO);
    await sleep(600);
    const { rows, marks, post } = await stop(page);
    const w = marks[0].t;
    const ci = rows.findIndex((r) => r.collapsed);
    if (ci < 1) return { error: "did not fold", frames: rows.length };
    const pre = rows[ci - 1], first = rows[ci];
    const near = (a, b) => a && b && Math.abs(a.x - b.x) < 1 && Math.abs(a.w - b.w) < 1;
    // what the old box draws: the real rim if it is still there, else its copy
    const atOld = (r) => (near(r.real, pre.real) ? r.real : near(r.ghost, pre.real) ? r.ghost : null);
    const o = atOld(first);
    let realMost = 0;
    const win = rows.slice(ci - 1, ci + (process.env.RJ_REFOLD ? 30 : 20));
    for (let i = 1; i < win.length; i++) if (win[i].real && win[i - 1].real) realMost = Math.max(realMost, Math.abs(win[i].real.s - win[i - 1].real.s));
    // round 7: each frame from the one before the fold, what the old box draws (the real rim
    // while it stands there, else the copy there), its strength, and its largest step as a share
    // of the jump while it shows
    const jump = Math.abs(rows.filter((r) => r.real).at(-1).v - pre.v) || 1;
    const oldSeries = win.map((r) => { const at = atOld(r); return at ? [+(r.t - w).toFixed(1), at === r.real ? "real" : "copy", at.s, at.op] : [+(r.t - w).toFixed(1), "none", null, 0]; });
    let oldMost = 0;
    for (let i = 1; i < oldSeries.length; i++) if (oldSeries[i][2] != null && oldSeries[i - 1][2] != null && oldSeries[i][3] > 0.001) oldMost = Math.max(oldMost, Math.abs(oldSeries[i][2] - oldSeries[i - 1][2]));
    // the round-7 critic: the reopen's frame (the first frame after the reopen mark whose dock
    // is open again), and what the old box draws the frame before it and in it
    const ro = marks.find((m) => m.n === "reopen");
    let reopen = null;
    if (ro) {
        const k = oldSeries.findIndex((r, i) => i > 0 && win[i].t >= ro.t && !win[i].collapsed);
        if (k > 0) reopen = { at: +(ro.t - w).toFixed(1), frame: oldSeries[k], before: oldSeries[k - 1], step: oldSeries[k][2] != null && oldSeries[k - 1][2] != null ? +Math.abs(oldSeries[k][2] - oldSeries[k - 1][2]).toFixed(4) : null, share: oldSeries[k][2] != null && oldSeries[k - 1][2] != null ? +(Math.abs(oldSeries[k][2] - oldSeries[k - 1][2]) / jump).toFixed(3) : null };
    }
    return {
        reopen,
        post: post ? { t: +(post.t - w).toFixed(1), collapsed: post.collapsed, real: post.real, ghost: post.ghost } : null,
        jumpOf: +jump.toFixed(4),
        oldBoxLargestShare: +(oldMost / jump).toFixed(3),
        realLargestShare: +(realMost / jump).toFixed(3),
        oldBox: oldSeries.slice(0, process.env.RJ_REFOLD ? 30 : 16),
        jumpAfter: +(first.t - w).toFixed(1),
        valueChange: +(first.v - pre.v).toFixed(4),
        oldBoxBefore: { s: pre.real.s, op: pre.real.op, x: pre.real.x, w: pre.real.w },
        oldBoxFirstFrame: o ? { who: o === first.real ? "real" : "copy", s: o.s, op: o.op } : null,
        oldBoxStrokeStepInFirstFrame: o ? +Math.abs(o.s - pre.real.s).toFixed(4) : null,
        realFirstFrame: first.real,
        realLargestStrokeStep: +realMost.toFixed(4),
        trace: win.slice(0, 14).map((r) => [+(r.t - w).toFixed(1), r.collapsed ? "C" : "E", r.v, r.real, r.ghost]),
    };
}


// ── rj8 (the round-8 critic's) ─────────────────────────────────────────────────────────
const RJ8_READ = `() => {
    const drawn = ${DRAWN.trim().replace(/;$/, "")};
    const root = document.querySelector('[data-testid=pd]');
    window.__cid ??= 0;
    const rims = [...root.querySelectorAll(':scope > .scroll-progress-rim')].map((el) => {
        el.__cid ??= ++window.__cid;
        const s = el.querySelector('.scroll-progress-rim__stroke'); const r = el.getBoundingClientRect();
        return { id: el.__cid, copy: el.hasAttribute('data-copy'), op: +(__k(el)).toFixed(3), s: drawn(s), x: Math.round(r.x * 10) / 10, w: Math.round(r.width * 10) / 10,
                 lag: getComputedStyle(el).getPropertyValue('--_scroll-progress-rim-lag').trim(),
                 anims: el.getAnimations().map((a) => [a.playState, a.currentTime == null ? null : +(+a.currentTime).toFixed(1)]) };
    });
    const real = root.querySelector(':scope > .scroll-progress-rim:not([data-copy])');
    return { collapsed: root.classList.contains('collapsed'), v: +real.getAttribute('aria-valuenow'), copies: root.querySelectorAll('[data-copy]').length, rims, pa: window.__pa ? [window.__pa.playState, window.__pa.currentTime == null ? null : +(+window.__pa.currentTime).toFixed(1), window.__pa.playbackRate] : null,
             ca: [...root.querySelectorAll('.dock-persistent[data-copy] [data-p=end]')].map((el) => { const all = el.getAnimations().filter((x) => x.effect?.getKeyframes().some((k) => 'translate' in k)); const a = all.find((x) => !('animationName' in x)) ?? all[0]; return [Math.round(el.getBoundingClientRect().x * 10) / 10, a?.currentTime == null ? null : +(+a.currentTime).toFixed(1)]; }),
             ce: [...root.querySelectorAll('.dock-persistent[data-copy]')].flatMap((g) => [...g.querySelectorAll('[data-p] svg')].map((v) => [Math.round(g.getBoundingClientRect().x * 10) / 10, +(__k(g)).toFixed(3), +(__k(v)).toFixed(3), v.getAnimations().filter((a) => 'animationName' in a).length])),
             re: [...root.querySelectorAll('.dock-persistent:not([data-copy]) [data-p] svg')].map((v) => +(__k(v)).toFixed(3)),
             pl: (() => { const el = root.querySelector('.dock-persistent:not([data-copy]) [data-p=end]'); return el ? Math.round(el.getBoundingClientRect().x * 10) / 10 : null; })() };
}`;
async function rj8Cell(page) {
    const FROM = Number(process.env.RJ_FROM ?? 0.3);
    const TO = Number(process.env.RJ_TO ?? 1);
    const to = (f) => page.evaluate((x) => window.scrollTo({ top: Math.round(x * (document.documentElement.scrollHeight - innerHeight)), behavior: "instant" }), f);
    await to(0);
    await to(FROM);
    await sleep(700);
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    await sample(page, RJ8_READ);
    await sleep(200);
    await page.evaluate(([n, m, j2, from]) => {
        const root = document.querySelector('[data-testid=pd]');
        const S = window.__S;
        S.ro = [];
        const roRead = (label) => {
            const o = new ResizeObserver(() => { o.disconnect(); S.ro.push({ label, t: +(performance.now() - S.t0).toFixed(1), ...S.read() }); });
            o.observe(root);
        };
        const post = (label) => { let h = 0; const after = () => { if (++h < 8) return Promise.resolve().then(after); (S.post ??= []).push({ label, t: +(performance.now() - S.t0).toFixed(1), ...S.read() }); }; Promise.resolve().then(after); };
        const mo = new MutationObserver(() => {
            if (!root.classList.contains('collapsed')) return;
            mo.disconnect();
            if (j2 > 0) setTimeout(() => { S.mark('jump2'); window.scrollTo({ top: Math.round(from * (document.documentElement.scrollHeight - innerHeight)), behavior: 'instant' }); }, j2);
            if (!(n > 0)) return;
            let k = 0;
            const go = () => {
                if (++k < n) return requestAnimationFrame(go);
                S.mark('reopen'); window.__pd.expand(); post('reopen'); roRead('reopen');
                if (m > 0) { let q = 0; const again = () => { if (++q < m) return requestAnimationFrame(again); S.mark('reclose'); window.__pd.collapse(); post('reclose'); roRead('reclose'); }; requestAnimationFrame(again); }
            };
            requestAnimationFrame(go);
        });
        mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    }, [Number(process.env.RJ_REFOLD ?? 0), Number(process.env.RJ_REREFOLD ?? 0), Number(process.env.RJ_JUMP2 ?? 0), FROM]);
    const SITE = process.env.RJ_SITE ?? "";
    if (SITE === "css") await page.evaluate(() => {
        const st = document.createElement("style");
        st.textContent = `@keyframes cr9spin { from { rotate: 0deg } to { rotate: 360deg } }
@keyframes cr9pulse { from { opacity: 1 } to { opacity: 0.4 } }
[data-testid=pd] .dock-persistent [data-p=end] svg { animation: cr9spin 1000ms linear infinite; }
[data-testid=pd] .dock-persistent [data-p=start] svg { animation: cr9pulse 3000ms linear 1 both; }
html.cr9-hold [data-testid=pd] .dock-persistent [data-p] svg { animation-play-state: paused; }`;
        document.head.append(st);
    });
    if (SITE === "css") await sleep(300);
    if (SITE === "ended") await page.evaluate(() => {
        const st = document.createElement("style");
        st.textContent = `@keyframes crxin { from { opacity: 0 } }
[data-testid=pd] .dock-persistent [data-p] svg { animation: crxin 144ms ease-out backwards; }`;
        document.head.append(st);
    });
    if (SITE === "ended") await sleep(400);
    if (SITE === "fin") await page.evaluate(() => {
        const svg = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end] svg');
        window.__fin = { events: 0, promises: 0 };
        window.__arm = () => {
            const a = svg.animate({ opacity: [1, 0.5] }, { duration: 60 });
            a.addEventListener('finish', () => { window.__fin.events++; });
            const watch = (p) => p.then(() => { window.__fin.promises++; if (a.finished !== p) watch(a.finished); });
            watch(a.finished);
            window.__finA = a;
        };
    });
    if (process.env.RJ_DUR) await page.evaluate((d) => { window.__dur = d; }, Number(process.env.RJ_DUR));
    if (SITE === "cssrun") await page.evaluate(() => {
        window.__arm = () => {
            const st = document.createElement("style");
            st.textContent = `@keyframes crxrun { from { translate: 0px 0px } to { translate: 0px 6px } }
[data-testid=pd] .dock-persistent [data-p=end] { animation: crxrun 3000ms linear both; }`;
            document.head.append(st);
            const seat = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end]');
            window.__pa = seat.getAnimations().find((a) => a.animationName === 'crxrun');
        };
    });
    if (["pause", "rev", "seek", "restart", "hold"].includes(SITE)) await page.evaluate(() => {
        window.__arm = () => {
            const seat = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end]');
            window.__pa = seat.animate({ translate: ['0px 0px', '0px 6px'] }, { duration: window.__dur ?? 600, fill: 'both' });
        };
    });
    if (SITE) await page.evaluate(([mode, holdAt]) => {
        const root = document.querySelector('[data-testid=pd]');
        const real = (p) => document.querySelector(`[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=${p}]`);
        const state = (a) => a ? [a.playState, a.currentTime == null ? null : +(+a.currentTime).toFixed(1)] : null;
        window.__site = { mode, at: {} };
        const mo = new MutationObserver(() => {
            if (root.classList.contains('collapsed')) return;
            mo.disconnect();
            // the reopen (the dock no longer folded): read in this task, then later
            const t0 = performance.now();
            if (mode === 'fin') window.__site.at.reopen = state(window.__finA);
            if (['rev', 'seek', 'restart'].includes(mode)) { let f = 0; const g = () => { if (++f < 2) return requestAnimationFrame(g); const a = window.__pa; window.__site.at.before = state(a); if (mode === 'rev') a.reverse(); else if (mode === 'seek') a.currentTime = 0; else { a.cancel(); a.play(); } window.__S.mark('act'); window.__site.at.actBy = +(performance.now() - t0).toFixed(1); window.__site.at.after = state(a); }; requestAnimationFrame(g); }
            if (mode === 'pause') { let f = 0; const g = () => { if (++f < 2) return requestAnimationFrame(g); window.__pa.pause(); window.__site.at.pausedBy = +(performance.now() - t0).toFixed(1); window.__site.at.pauseCalled = state(window.__pa); }; requestAnimationFrame(g); }
            if (mode === 'css') {
                setTimeout(() => { document.documentElement.classList.add('cr9-hold'); window.__site.at.holdBy = +(performance.now() - t0).toFixed(1); }, holdAt);
                const read = () => ['end', 'start'].map((p) => real(p).querySelector('svg').getAnimations().map(state));
                setTimeout(() => { window.__site.at.r700 = read(); }, 700);
                setTimeout(() => { window.__site.at.r800 = read(); }, 800);
            }
        });
        // armed after the fold has been seen, so it catches the reopen
        const fo = new MutationObserver(() => { if (!root.classList.contains('collapsed')) return; fo.disconnect(); mo.observe(root, { attributes: true, attributeFilter: ['class'] }); });
        fo.observe(root, { attributes: true, attributeFilter: ['class'] });
        if (window.__arm) window.__arm();
    }, [SITE, Number(process.env.RJ_HOLD ?? 400)]);
    const BUSY = Number(process.env.RJ_BUSY ?? 0);
    if (BUSY > 0) await page.evaluate((busy) => {
        const root = document.querySelector('[data-testid=pd]');
        const fo = new MutationObserver(() => {
            if (!root.classList.contains('collapsed')) return;
            fo.disconnect();
            const t = performance.now();
            const burn = () => { const until = performance.now() + busy; while (performance.now() < until); if (performance.now() - t < 600) requestAnimationFrame(burn); };
            requestAnimationFrame(burn);
        });
        fo.observe(root, { attributes: true, attributeFilter: ['class'] });
    }, BUSY);
    if (process.env.RJ_LEAD) await sleep(Number(process.env.RJ_LEAD));
    await mark(page, "jump");
    await to(TO);
    await sleep(SITE ? 1600 : 700);
    const site = SITE ? await page.evaluate(() => { const st = (a) => a ? [a.playState, a.currentTime == null ? null : +(+a.currentTime).toFixed(1)] : null; return { ...window.__site, fin: window.__fin ?? null, finEnd: st(window.__finA), pauseEnd: st(window.__pa), cssEnd: window.__site.mode === 'css' ? ['end', 'start'].map((p) => document.querySelector(`[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=${p}] svg`).getAnimations().map(st)) : null }; }) : null;
    const out = await page.evaluate(() => { const S = window.__S; S.on = false; return { rows: S.rows, marks: S.marks, ro: S.ro ?? [], post: S.post ?? [] }; });
    const w = out.marks[0].t;
    const ci = out.rows.findIndex((r) => r.collapsed && r.t >= w);
    if (ci < 1) return { error: "did not fold", frames: out.rows.length };
    const rel = (r) => ({ ...r, t: +(r.t - w).toFixed(1) });
    const lastCopy = out.rows.filter((r) => r.copies > 0).at(-1);
    return { site, copiesUntil: lastCopy ? +(lastCopy.t - w).toFixed(1) : null, marks: out.marks.map(rel), rows: out.rows.slice(ci - 2, ci + 90).map(rel), ro: out.ro.map(rel), post: out.post.map(rel) };
}

// ── fold ───────────────────────────────────────────────────────────────────────────────
async function foldCell(page) {
    if (process.env.BUSY === "1") {
        // The round-5 critic's busy page: 1600 painted tiles behind the dock, 16 ms of script in
        // every scroll event and 6 ms in every animation frame.
        await page.evaluate(() => {
            const wall = document.createElement("div");
            wall.style.cssText = "position:fixed;inset:0;z-index:0;display:grid;grid-template-columns:repeat(40,1fr);pointer-events:none";
            for (let i = 0; i < 1600; i++) { const t = document.createElement("i"); t.style.cssText = `display:block;margin:2px;border-radius:6px;background:hsl(${(i * 37) % 360} 60% 70%);box-shadow:0 1px 3px #0003`; wall.appendChild(t); }
            document.body.prepend(wall);
            const burn = (ms) => { const e = performance.now() + ms; while (performance.now() < e); };
            addEventListener("scroll", () => burn(16), { passive: true });
            const spin = () => { burn(6); requestAnimationFrame(spin); };
            requestAnimationFrame(spin);
        });
        await sleep(300);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    await sample(page, `() => {
        const root = document.querySelector('[data-testid=pd]');
        const end = root.querySelector(':scope > .dock-controls > .dock-persistent-end:not([data-copy])');
        const ghost = root.querySelector(':scope > .dock-controls > .dock-persistent-end[data-copy]');
        const enter = [...root.querySelectorAll(':scope > .dock-plate[data-copy="glass"]')];
        const r = end.getBoundingClientRect();
        const op = (e) => (e ? __k(e) : null);
        const rim = root.querySelector(':scope > .scroll-progress-rim:not([data-copy])');
        const rimGhost = root.querySelector(':scope > .scroll-progress-rim[data-copy]');
        const leave = root.querySelectorAll(':scope > .dock-plate[data-copy="glass"]');
        const hold = root.querySelector(':scope > .dock-plate[data-copy="hold"]');
        const plate = root.querySelector(':scope > .dock-plate:not([data-copy])');
        const layers = [...root.querySelectorAll(':scope > .dock-controls > .dock-layers > .dock-layer')];
        const edges = [...root.querySelectorAll(':scope > .dock-plate[data-copy="edge"]')];
        const regs = [...root.querySelectorAll(':scope > .dock-controls > .dock-persistent-end')].map((e) => [Math.round(e.getBoundingClientRect().x), op(e)]);
        return { x: Math.round(r.x * 10) / 10, op: op(end), gop: op(ghost), glass: enter.map((e) => __k(e)), edge: edges.map(op), hold: op(hold), plate: op(plate), rim: op(rim), rimg: op(rimGhost), faces: layers.map((e) => (getComputedStyle(e).visibility === 'hidden' ? 0 : op(e))), vis: layers.map((e) => getComputedStyle(e).visibility[0]), copies: root.querySelectorAll('[data-copy]').length, collapsed: root.classList.contains('collapsed'), regs };
    }`);
    await sleep(200);
    if (process.env.LONG) {
        // One long frame: the first animation frame after the fold burns LONG ms of script.
        await page.evaluate((ms) => {
            const root = document.querySelector('[data-testid=pd]');
            const mo = new MutationObserver(() => {
                if (!root.classList.contains('collapsed')) return;
                mo.disconnect();
                requestAnimationFrame(() => requestAnimationFrame(() => { const e = performance.now() + ms; while (performance.now() < e); }));
            });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        }, Number(process.env.LONG));
    }
    if (process.env.REFOLD) {
        await page.evaluate((n) => {
            const root = document.querySelector('[data-testid=pd]');
            const mo = new MutationObserver(() => {
                if (!root.classList.contains('collapsed')) return;
                mo.disconnect();
                let k = 0;
                const go = () => { if (++k >= n) { window.__S.mark('reopen'); window.__pd.expand(); } else requestAnimationFrame(go); };
                requestAnimationFrame(go);
            });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        }, Number(process.env.REFOLD));
    }
    if (process.env.LONG0) {
        await page.evaluate((ms) => {
            const root = document.querySelector('[data-testid=pd]');
            let done = false;
            addEventListener('scroll', () => {
                if (done || !root.classList.contains('collapsed')) return;
                done = true;
                root.getBoundingClientRect();
                getComputedStyle(root.querySelector('.dock-layer')).visibility;
                const e = performance.now() + ms; while (performance.now() < e);
            }, { passive: true });
        }, Number(process.env.LONG0));
    }
    await mark(page, "wheel");
    await page.mouse.move(720, 600);
    await page.mouse.wheel(0, 120);
    await sleep(700);
    const { rows, marks } = await stop(page);
    const w = marks[0].t;
    const ci = rows.findIndex((r) => r.collapsed);
    if (ci < 0) return { error: "did not fold", frames: rows.length };
    const win = rows.slice(Math.max(1, ci - 1), ci + (process.env.REFOLD ? 40 : 25));
    const gaps = [];
    for (let i = Math.max(1, ci - 3); i < Math.min(rows.length, ci + 12); i++) gaps.push(+(rows[i].t - rows[i - 1].t).toFixed(1));
    let opMost = 0, opMostGap = 0, xMoveShown = 0;
    for (let i = 1; i < win.length; i++) {
        const d = Math.abs(win[i].op - win[i - 1].op);
        if (d > opMost) { opMost = d; opMostGap = win[i].t - win[i - 1].t; }
        if (win[i].op > 0.5 && win[i - 1].op > 0.5) xMoveShown = Math.max(xMoveShown, Math.abs(win[i].x - win[i - 1].x));
    }
    const xJump = Math.max(...win.slice(1).map((r, i) => Math.abs(r.x - win[i].x)));
    // every faded part: the largest step between two frames where both read a value
    const parts = {};
    const put = (k, a, b, gap) => { if (a == null || b == null) return; const d = Math.abs(a - b); if (!parts[k] || d > parts[k][0]) parts[k] = [+d.toFixed(3), +gap.toFixed(1)]; };
    for (let i = 1; i < win.length; i++) {
        const a = win[i - 1], b = win[i], gap = b.t - a.t;
        put("seat", a.op, b.op, gap); put("seatCopy", a.gop, b.gop, gap); put("rim", a.rim, b.rim, gap); put("rimCopy", a.rimg, b.rimg, gap); put("plate", a.plate, b.plate, gap); put("hold", a.hold, b.hold, gap);
        (b.glass ?? []).forEach((v, j) => put("glass" + j, a.glass?.[j], v, gap));
        (b.edge ?? []).forEach((v, j) => put("edge" + j, a.edge?.[j], v, gap));
        (b.faces ?? []).forEach((v, j) => put("face" + j, a.faces?.[j], v, gap));
    }
    const first = rows[ci];
    // per place (the round-6 critic's): the trailing seat region's strength at each x where it or
    // a copy of it stands, composited over every one there (1 - prod(1 - opacity)), each frame;
    // the largest one-frame step at each place
    const placeX = [...new Set(win.flatMap((r) => (r.regs ?? []).map(([x]) => x)))];
    const at = (r, x) => 1 - (r.regs ?? []).filter(([px]) => Math.abs(px - x) <= 1).reduce((p, [, o]) => p * (1 - (o ?? 0)), 1);
    const places = {};
    for (const x of placeX) {
        let most = 0;
        for (let i = 1; i < win.length; i++) most = Math.max(most, Math.abs(at(win[i], x) - at(win[i - 1], x)));
        places[x] = { most: +most.toFixed(3), lowest: +Math.min(...win.slice(1).map((r) => at(r, x))).toFixed(3) };
    }
    return { places, foldFrameAfterWheel: +(rows[ci].t - w).toFixed(1), frameGapsAroundFold: gaps, seatOpacityLargestFrameShare: +opMost.toFixed(3), inFrameOf: +opMostGap.toFixed(1), seatLargestOneFrameMove: +xJump.toFixed(1), seatMoveWhileShown: +xMoveShown.toFixed(1), copiesMost: Math.max(...rows.map((r) => r.copies)), parts, firstFrame: { seat: first.op, seatCopy: first.gop, glass: first.glass, edge: first.edge, hold: first.hold, plate: first.plate, rim: first.rim, rimCopy: first.rimg, faces: first.faces }, reopenAt: marks.find((m) => m.n === "reopen") ? +(marks.find((m) => m.n === "reopen").t - w).toFixed(1) : null, holdLowest: Math.min(...win.map((r) => r.hold ?? 1)), trace: win.slice(0, process.env.REFOLD ? 34 : 16).map((r) => [+(r.t - w).toFixed(1), r.x, r.op, r.gop, r.glass, r.rim, r.rimg, r.faces, r.vis, r.hold, r.edge, r.collapsed ? "C" : "E", r.regs]) };
}

// ── kfade (round 6) ────────────────────────────────────────────────────────────────────
// keyframes' shape (kdock), Reduce Motion: open, then close. Every frame each face's painted
// strength (0 when hidden, else its opacity), each persistent seat and its copy, each plate copy
// and the plate. Per change: the largest one-frame step of each part, the first frame.
const KREAD = `() => {
    const root = document.querySelector('[data-testid=kd]');
    const op = (e) => (e ? __k(e) : null);
    const painted = (e) => (__k(e));
    const q = (s) => [...root.querySelectorAll(s)];
    return {
        faces: q(':scope > .dock-controls > .dock-layers > .dock-layer').map(painted),
        seat: q(':scope > .dock-controls > :is(.dock-persistent-start, .dock-persistent-end):not([data-copy])').map(op),
        seatCopy: q(':scope > .dock-controls > [data-copy]').map(op),
        glass: q(':scope > .dock-plate[data-copy=glass]').map(op),
        edge: q(':scope > .dock-plate[data-copy=edge]').map(op),
        hold: op(root.querySelector(':scope > .dock-plate[data-copy=hold]')),
        plate: op(root.querySelector(':scope > .dock-plate:not([data-copy])')),
        w: Math.round(root.getBoundingClientRect().width * 10) / 10,
        copies: root.querySelectorAll('[data-copy]').length,
    };
}`;
function kfigures({ rows, marks }) {
    const t = marks[0].t;
    let i0 = rows.findIndex((r) => r.t >= t);
    if (i0 < 0) return { error: "no frame after the change" };
    const win = rows.slice(Math.max(0, i0 - 1), i0 + 30);
    const parts = {};
    const put = (k, a, b, gap) => { if (a == null || b == null) return; const d = Math.abs(a - b); if (!parts[k] || d > parts[k][0]) parts[k] = [+d.toFixed(3), +gap.toFixed(1)]; };
    for (let i = 1; i < win.length; i++) {
        const a = win[i - 1], b = win[i], gap = b.t - a.t;
        put("hold", a.hold, b.hold, gap); put("plate", a.plate, b.plate, gap);
        for (const k of ["faces", "seat", "seatCopy", "glass", "edge"]) (b[k] ?? []).forEach((v, j) => put(k + j, a[k]?.[j], v, gap));
    }
    const first = win[1] ?? {};
    // the plate stands down while its copies carry it, and a real seat is 0 at its new place from
    // the first frame while its copy is 1 at the old, so those two are not counted in `worst`
    const worst = Math.max(0, ...Object.entries(parts).filter(([k]) => k !== "plate" && !/^seat\d/.test(k)).map(([, [d]]) => d));
    let widthMost = 0;
    for (let i = 1; i < win.length; i++) widthMost = Math.max(widthMost, Math.abs(win[i].w - win[i - 1].w));
    return { worst, parts, widthOneFrame: +widthMost.toFixed(1), widthChange: +(win[win.length - 1].w - win[0].w).toFixed(1), holdLowest: Math.min(...win.map((r) => r.hold ?? 1)), copiesMost: Math.max(...win.map((r) => r.copies)), first: { faces: first.faces, seat: first.seat, seatCopy: first.seatCopy, glass: first.glass, edge: first.edge, hold: first.hold }, gaps: win.slice(1, 10).map((r, i) => +(r.t - win[i].t).toFixed(1)), trace: win.slice(0, 14).map((r) => [+(r.t - t).toFixed(1), r.faces, r.seat, r.seatCopy, r.glass, r.edge, r.hold, r.w]) };
}
async function kfadeCell(page) {
    const res = {};
    await page.evaluate(() => window.__kd.collapse());
    await sleep(500);
    for (const [name, act] of [["open", () => window.__kd.expand()], ["close", () => window.__kd.collapse()]]) {
        await sample(page, KREAD);
        await sleep(150);
        await mark(page, name);
        await page.evaluate(act);
        await sleep(600);
        res[name] = kfigures(await stop(page));
    }
    return res;
}

// ── trig ───────────────────────────────────────────────────────────────────────────────
async function trigCell(page) {
    const out = {};
    for (const [name, sel, list] of [["select", "[data-testid=trig-select]", "[role=listbox]"], ["dropdown", "[data-testid=trig-dropdown]", "[role=menu]"]]) {
        await sample(page, `() => { const l = document.querySelector('${list}'); const t = document.querySelector('${sel}'); const r = l ? l.getBoundingClientRect() : null; return { l: r ? [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100) : null, s: +getComputedStyle(t).scale.split(' ')[0] || 1 }; }`);
        const b = await page.locator(sel).boundingBox();
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.mouse.down();
        await sleep(160);
        await page.mouse.up();
        await sleep(400);
        await page.keyboard.press("Escape");
        await sleep(500);
        const { rows } = await stop(page);
        const shown = rows.filter((r) => r.l && r.l[2] > 0);
        let moves = 0;
        if (shown.length) { const [x0, y0] = shown[0].l; for (const r of shown) moves = Math.max(moves, Math.hypot(r.l[0] - x0, r.l[1] - y0)); }
        out[name] = { frames: shown.length, moves: +moves.toFixed(2), minScale: Math.min(...rows.map((r) => r.s)) };
        await page.mouse.move(5, 5);
        await sleep(300);
    }
    return out;
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), cells: {} };
const REPS = Number(process.env.REPS ?? 1);
try {
    for (const tree of trees) {
        const cellRun = async (key, query, rm, fn, scheme) => {
            let h = null;
            try {
                h = await open(browser, tree, query, rm, scheme);
                await new Promise((r) => setTimeout(r, 300));
                result.cells[key] = await fn(h.page);
                await h.page.close();
            } catch (e) {
                result.cells[key] = { error: String(e) };
            } finally {
                if (h) await h.ctx.close();
            }
        };
        if (cells.includes("chev")) {
            for (const rm of ["reduce", "no-preference"]) for (const id of ["chev-u", "chev-m"]) await cellRun(`${tree}/chev/${id}/${rm}`, "c=chev", rm, (p) => chevCell(p, id));
        }
        if (cells.includes("rimx")) {
            for (const name of (process.env.RIMX ?? "jj1,jj2,gap,half,jump").split(",")) await cellRun(`${tree}/rimx/${name}`, "c=crim&h=3000", "no-preference", async (p) => {
                const M = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
                for (const f of [0.25, 0.5, 0.75, 1, 0]) { await p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), Math.round(f * M)); await sleep(150); }
                return rimxFigures(await rimxCase(p, name), name);
            });
        }
        // SCHEME=dark reads the fold and keyframes' shape in dark (the round-6 critic's).
        const dark = process.env.SCHEME === "dark";
        const sq = dark ? "&scheme=dark" : "";
        const sk = dark ? "-dark" : "";
        if (cells.includes("fold")) {
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/fold${process.env.BUSY === "1" ? "-busy" : ""}${process.env.LONG ? "-long" : ""}${process.env.REFOLD ? "-refold" + process.env.REFOLD : ""}${process.env.LONG0 ? "-long0" : ""}${sk}/${i}`, `c=pdock&fold=1${sq}`, "reduce", foldCell, dark ? "dark" : "light");
        }
        if (cells.includes("kfade")) {
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/kfade${sk}/${i}`, `c=kdock${sq}`, "reduce", kfadeCell, dark ? "dark" : "light");
        }
        if (cells.includes("rjump")) {
            const rk = (process.env.RJ_FROM != null ? `rjump-${process.env.RJ_FROM}-${process.env.RJ_TO ?? 0.5}` : "rjump") + (process.env.RJ_REFOLD ? `-refold${process.env.RJ_REFOLD}` : "") + (process.env.SCHEME === "dark" ? "-dark" : "");
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/${rk}/${i}`, `c=pdock&fold=1${sq}`, process.env.RM ?? "reduce", rjumpCell, dark ? "dark" : "light");
        }
        if (cells.includes("rj8")) {
            const rk = `rj8-${process.env.RJ_FROM ?? 0.3}-${process.env.RJ_TO ?? 1}` + (process.env.RJ_REFOLD ? `-refold${process.env.RJ_REFOLD}` : "") + (process.env.RJ_REREFOLD ? `-reclose${process.env.RJ_REREFOLD}` : "") + (process.env.RJ_JUMP2 ? `-jump2-${process.env.RJ_JUMP2}` : "") + (process.env.RJ_SITE ? `-site-${process.env.RJ_SITE}` : "") + (process.env.SCHEME === "dark" ? "-dark" : "");
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/${rk}/${i}`, `c=pdock&fold=1${sq}`, process.env.RM ?? "reduce", rj8Cell, dark ? "dark" : "light");
        }
        if (cells.includes("trig")) {
            for (const scheme of ["light", "dark"]) await cellRun(`${tree}/trig/${scheme}`, `c=trig${scheme === "dark" ? "&scheme=dark" : ""}`, "no-preference", trigCell, scheme);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
