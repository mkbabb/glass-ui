// probe.mjs <engine> <out.json> <cells> <trees>: round 5's probe. Each tree's page is served
// from <tree>/slim-dist-r5 (tools/r5/slim) under http://<tree>.test/slim/. 1440 x 900 at
// scale 2. BUSY=1 reads the fold and the keyframes dock on the busy page (busy=1).
//   chev  the round-4 critic's cell: reduced motion and motion allowed, a Select on the dock's
//         trigger, in an unmarked and a marked run, opened by a click and closed by Escape.
//         Every frame each chevron face's opacity; the faces' transition; the largest
//         one-frame share of the turn.
//   rimx  the round-4 critic's cells (RIMX=jj1,jj2,gap,half,jump), 3000 px page, motion
//         allowed, no wheel or touch.
//   fold  reduced motion, REPS reads: fourier's dock shape (pdock, fold=1) opened, then one
//         120 px wheel notch folds it. Every frame (the seat's dock reader, with the faces'
//         opacity, the plate and its copies, and the posture): the overlap's lowest alpha
//         and most backdrops, the largest one-frame share outside it, what shows at each
//         persistent seat's and the rim's old and new box, each face's and each copy's
//         largest one-frame step, and the change's first frame.
//   kfade reduced motion, REPS reads: keyframes' dock shape (kdock), open then close.
// One browser per run, a context per tree and read; each page, context and the browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "chev", treeArg = "r4-base,b5-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-r5");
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
    const tick = () => {
        if (!S.on) return;
        try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), ...read() }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}`;
const sample = (page, src) => page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, src]);
const stop = (page) => page.evaluate(() => { window.__S.on = false; return { rows: window.__S.rows, marks: window.__S.marks }; });
const mark = (page, n) => page.evaluate((x) => window.__S.mark(x), n);

async function open(browser, tree, query, rm, scheme) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm, colorScheme: scheme ?? "light" });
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
    await sample(page, `() => { const r = document.querySelector('${sel} [data-face="rest"]'); const u = document.querySelector('${sel} [data-face="turned"]'); return { rest: +getComputedStyle(r).opacity, turned: +getComputedStyle(u).opacity, rot: getComputedStyle(u.closest('svg')).rotate, open: !!document.querySelector('[role=listbox]') }; }`);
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

// Every frame of a dock: its box, the overlap points' composite, the persistent seats and a
// rim in its box (each real one and any copy), the site seats' fades, the run's seats.
const DOCK_READ = (sel) => `() => {
    const root = document.querySelector('${sel}');
    const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
    const eff = (el) => { let o = 1; for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return +o.toFixed(4); };
    const alphaOf = (c) => { const m = /rgba?\\(([^)]*)\\)/.exec(c); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? +p[3] : 1; };
    const cv = (window.__cv ||= document.createElement('canvas').getContext('2d'));
    const layers = [...root.querySelectorAll(':scope > .dock-plate')].map((el) => {
        const cs = getComputedStyle(el), r = el.getBoundingClientRect();
        const k = el.offsetWidth ? r.width / el.offsetWidth : 1;
        const bf = (cs.backdropFilter || cs.webkitBackdropFilter || 'none') !== 'none';
        const m = /^path\\((?:(evenodd|nonzero),\\s*)?"(.*)"\\)$/s.exec(cs.clipPath);
        return { r, k, o: eff(el), bf, glass: bf || alphaOf(cs.backgroundColor) > 0, path: m ? new Path2D(m[2]) : null, rule: m && m[1] ? m[1] : 'nonzero', clip: cs.clipPath, copy: el.getAttribute('data-copy') || '' };
    });
    const pts = (window.__pts || []).map((p) => {
        let keep = 1, bd = 0;
        for (const L of layers) {
            if (L.o < 0.001 || !L.glass) continue;
            if (p.x < L.r.left || p.x > L.r.right || p.y < L.r.top || p.y > L.r.bottom) continue;
            if (L.path && !cv.isPointInPath(L.path, (p.x - L.r.left) / L.k, (p.y - L.r.top) / L.k, L.rule)) continue;
            keep *= 1 - L.o;
            if (L.bf) bd++;
        }
        return [+(1 - keep).toFixed(4), bd];
    });
    const real = (q) => [...root.querySelectorAll(q)].find((el) => !el.closest('[data-copy]'));
    const copies = (q) => [...root.querySelectorAll(q)].filter((el) => !!el.closest('[data-copy]')).map((el) => ({ r: R(el), o: eff(el) }));
    const box = (el) => (el ? { r: R(el), o: eff(el) } : null);
    const rimQ = '[data-testid=pd-rim] .scroll-progress-rim__stroke';
    const site = root.querySelector('[data-site-fade]'), hd = root.querySelector('.hd-name');
    const run = root.querySelector('.dock-run');
    return {
        root: R(root),
        n: layers.length,
        pts,
        ps: box(real('[data-p=start]')), psc: copies('[data-p=start]'),
        pe: box(real('[data-p=end]')), pec: copies('[data-p=end]'),
        rim: box(real(rimQ)), rimc: copies(rimQ),
        site: site ? +getComputedStyle(site).opacity : null, siteTr: site ? getComputedStyle(site).transitionProperty : null,
        hd: hd ? +getComputedStyle(hd).opacity : null, hdc: hd ? getComputedStyle(hd).color : null, hdTr: hd ? getComputedStyle(hd).transitionProperty : null,
        seats: [...root.querySelectorAll('[data-seat]')].filter((s) => !s.closest('[data-copy]')).map(R),
        marked: run && run.hasAttribute('data-marked') ? 1 : 0,
        col: root.classList.contains('collapsed') ? 1 : 0,
        panes: [...root.querySelectorAll('.dock-layer')].filter((el) => !el.closest('[data-copy]')).map((el) => +getComputedStyle(el).opacity),
        plates: [...root.querySelectorAll(':scope > .dock-plate')].map((el) => [el.getAttribute('data-copy') || 'plate', +getComputedStyle(el).opacity]),
    };
}`;


// ── fold and kfade ─────────────────────────────────────────────────────────────────────
const box = (page, sel) => page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, sel);
function points(A, B) {
    const x0 = Math.max(A[0], B[0]), y0 = Math.max(A[1], B[1]);
    const x1 = Math.min(A[0] + A[2], B[0] + B[2]), y1 = Math.min(A[1] + A[3], B[1] + B[3]);
    const pts = [];
    if (x1 - x0 > 4 && y1 - y0 > 4) {
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
        for (const [dx, dy] of [[0, 0], [-0.3, 0], [0.3, 0], [0, -0.3], [0, 0.3]]) pts.push({ x: cx + dx * w, y: cy + dy * h, o: 1 });
    }
    const inside = (p, Q) => p.x >= Q[0] && p.x <= Q[0] + Q[2] && p.y >= Q[1] && p.y <= Q[1] + Q[3];
    const big = A[2] * A[3] > B[2] * B[3] ? A : B, small = big === A ? B : A;
    const wide = big[2] >= big[3];
    for (const f of [0.12, 0.88]) {
        const p = wide ? { x: big[0] + f * big[2], y: big[1] + big[3] / 2, o: 0 } : { x: big[0] + big[2] / 2, y: big[1] + f * big[3], o: 0 };
        if (!inside(p, small)) pts.push(p);
    }
    return pts;
}
const r3 = (x) => +(+x).toFixed(3);
// The figures of one change, from the frame before it to the end of its fade.
function figures(rec, pts) {
    const rows = rec.rows.filter((r) => !r.err);
    const t0 = rec.marks[0].t;
    const before = rows.filter((r) => r.t < t0).at(-1);
    const after = rows.filter((r) => r.t >= t0);
    const ci = after.findIndex((r) => r.col !== before.col);
    if (ci < 0) return { error: "no change" };
    const w = [after[ci - 1] ?? before, ...after.slice(ci)].filter((r) => r.t <= after[ci].t + 600);
    const out = { changeFrameAfterMark: r3(after[ci].t - t0) };
    out.gaps = w.slice(0, 10).map((r, j) => (j ? +(r.t - w[j - 1].t).toFixed(1) : 0)).slice(1);
    const inO = pts.map((p, i) => (p.o ? i : -1)).filter((i) => i >= 0), outO = pts.map((p, i) => (p.o ? -1 : i)).filter((i) => i >= 0);
    if (inO.length) {
        out.overlapMin = Math.min(...w.flatMap((r) => inO.map((i) => r.pts[i][0])));
        out.overlapBackdrops = Math.max(...w.flatMap((r) => inO.map((i) => r.pts[i][1])));
    }
    let outside = 0;
    for (const i of outO) {
        const as = w.map((r) => r.pts[i][0]);
        const span = Math.max(Math.abs(as.at(-1) - as[0]), Math.max(...as) - Math.min(...as));
        if (span < 0.05) continue;
        for (let j = 1; j < w.length; j++) outside = Math.max(outside, Math.abs(as[j] - as[j - 1]) / span);
    }
    out.outside = r3(outside);
    const same = (a, b) => a && b && [0, 1, 2, 3].every((n) => Math.abs(a[n] - b[n]) < 0.6);
    for (const k of ["ps", "pe", "rim"]) {
        if (!w.some((r) => r[k])) continue;
        const A = w[0][k]?.r, B = w.at(-1)[k]?.r;
        if (same(A, B)) continue;
        const shown = (r, at) => Math.max(0, ...[r[k], ...(r[`${k}c`] ?? [])].filter((x) => x && same(x.r, at)).map((x) => x.o));
        let dOld = 0, dNew = 0, move = 0;
        for (let j = 1; j < w.length; j++) {
            dOld = Math.max(dOld, Math.abs(shown(w[j], A) - shown(w[j - 1], A)));
            dNew = Math.max(dNew, Math.abs(shown(w[j], B) - shown(w[j - 1], B)));
            const p = w[j - 1][k], q = w[j][k];
            if (p && q && Math.min(p.o, q.o) > 0.05) move = Math.max(move, ...[0, 1, 2, 3].map((n) => Math.abs(q.r[n] - p.r[n])));
        }
        out[k] = { old: r3(dOld), new: r3(dNew), moveWhileShown: +move.toFixed(1), first: [r3(shown(w[1], B)), r3(shown(w[1], A))] };
    }
    // Each face: its largest one-frame step over its whole change.
    out.faces = w[0].panes.map((_, i) => {
        const os = w.map((r) => r.panes[i] ?? 0);
        const span = Math.abs(os.at(-1) - os[0]);
        let s = 0;
        for (let j = 1; j < os.length; j++) s = Math.max(s, Math.abs(os[j] - os[j - 1]));
        return { from: r3(os[0]), to: r3(os.at(-1)), step: r3(s), share: span > 0.05 ? r3(s / span) : null };
    });
    // Each copy of the plate, by its place in the list: its first value against the start a
    // fade-in (0) or a fade-out (the plate's 1) has, and its largest step after.
    const copyRows = w.slice(1).map((r) => r.plates.filter(([kind]) => kind !== "plate"));
    const most = Math.max(0, ...copyRows.map((c) => c.length));
    out.copies = [];
    for (let i = 0; i < most; i++) {
        const series = copyRows.map((c) => c[i]).filter(Boolean);
        if (!series.length) continue;
        const os = series.map(([, o]) => o);
        const kind = series[0][0];
        const start = kind === "hold" ? os[0] : os.at(-1) >= os[0] ? 0 : 1;
        let s = Math.abs(os[0] - start);
        for (let j = 1; j < os.length; j++) s = Math.max(s, Math.abs(os[j] - os[j - 1]));
        out.copies.push({ kind, first: r3(os[0]), step: r3(s) });
    }
    out.firstFrame = { plate: w[1].plates.map(([k, o]) => `${k}:${r3(o)}`).join(" "), faces: w[1].panes.map(r3) };
    out.largest = r3(Math.max(out.outside, ...["ps", "pe", "rim"].flatMap((k) => (out[k] ? [out[k].old, out[k].new] : [])), ...out.faces.map((f) => f.step), ...out.copies.filter((c) => c.kind !== "hold").map((c) => c.step)));
    out.trace = w.slice(0, 12).map((r) => [+(r.t - t0).toFixed(1), r.col, r.pe ? [r.pe.r[0], r3(r.pe.o)] : null, (r.pec ?? []).map((c) => r3(c.o)), r.plates.map(([k, o]) => `${k[0]}${r3(o)}`).join(","), r.panes.map(r3)]);
    return out;
}

async function foldCell(page, busy) {
    const sel = "[data-testid=pd]";
    await page.mouse.move(720, 600);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.evaluate(() => window.__pd.collapse());
    await sleep(600);
    const B = await box(page, sel);
    await page.evaluate(() => window.__pd.expand());
    await sleep(700);
    const A = await box(page, sel);
    const pts = points(A, B);
    await page.evaluate((p) => (window.__pts = p), pts);
    await sample(page, DOCK_READ(sel));
    await sleep(200);
    await mark(page, "wheel");
    await page.mouse.wheel(0, 120);
    await sleep(800);
    return figures(await stop(page), pts);
}

async function kfadeCell(page) {
    const sel = "[data-testid=kd]";
    const res = {};
    await page.evaluate(() => window.__kd.expand());
    await sleep(500);
    const A = await box(page, sel);
    await page.evaluate(() => window.__kd.collapse());
    await sleep(500);
    const B = await box(page, sel);
    const pts = points(A, B);
    await page.evaluate((p) => (window.__pts = p), pts);
    for (const [name, act] of [["open", () => window.__kd.expand()], ["close", () => window.__kd.collapse()]]) {
        await sample(page, DOCK_READ(sel));
        await sleep(150);
        await mark(page, name);
        await page.evaluate(act);
        await sleep(600);
        res[name] = figures(await stop(page), pts);
    }
    return res;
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
        const busy = process.env.BUSY === "1" ? "&busy=1" : "";
        if (cells.includes("fold")) {
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/fold${busy ? "-busy" : ""}/${i}`, `c=pdock&fold=1${busy}`, "reduce", foldCell);
        }
        if (cells.includes("kfade")) {
            for (let i = 1; i <= REPS; i++) await cellRun(`${tree}/kfade${busy ? "-busy" : ""}/${i}`, `c=kdock${busy}`, "reduce", kfadeCell);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
