// probe.mjs <engine> <out.json> <cells> <trees>: the critic's round 2 cells on its own
// witness page (tools/critic-r2/slim), each tree served from its slim-dist.
//   rimshort  twelve wheel notches of 100 px, 50 ms apart, on a 3000 px page (each notch
//             4.8 % of the sweep) and on the seat's 9000 px page (1.2 %); motion allowed.
//   flick     a scroll whose per-frame step rises to 6.3 % of the sweep and falls back (the
//             census's reading of atlas's ring), driven frame by frame, on a 9000 px page.
//   pdock     under reduced motion, on a centred collapsing dock with a leading and a trailing
//             persistent seat and a border rim in the dock's box: open, then close. Then a
//             site's own `transition: opacity 144ms` on a seat in the run.
//   trig      the dock trigger's paint at rest, hovered and pressed, light and dark.
// One browser per run, a context per tree and cell; every page, context and the browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "rimshort,flick,pdock,trig", treeArg = "cr2-base,cr2-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist");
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

// The fraction each rim draws, from its clip's cut along the axis.
const RIM_READ = `() => {
    const drawn = (el) => {
        const cp = getComputedStyle(el).clipPath;
        const m = /^inset\\((.*)\\)$/.exec(cp);
        if (!m) return null;
        let body = m[1];
        const ri = body.indexOf(' round ');
        if (ri >= 0) body = body.slice(0, ri);
        const toks = []; let depth = 0, cur = '';
        for (const ch of body) {
            if (ch === '(') depth++;
            if (ch === ')') depth--;
            if (ch === ' ' && depth === 0) { if (cur) toks.push(cur); cur = ''; } else cur += ch;
        }
        if (cur) toks.push(cur);
        const right = toks.length === 1 ? toks[0] : toks[1];
        const w = el.getBoundingClientRect().width;
        const expr = right.replace(/calc\\(/g, '(').replace(/(-?[\\d.]+(?:e-?\\d+)?)%/g, '($1*' + w + '/100)').replace(/(-?[\\d.]+(?:e-?\\d+)?)px/g, '($1)');
        return +(1 - Function('return ' + expr)() / w).toFixed(5);
    };
    const inset = document.querySelector('[data-testid=rim-inset]');
    const border = document.querySelector('[data-testid=rim-border]');
    return { y: scrollY, given: +inset.getAttribute('aria-valuenow'), fill: drawn(inset.querySelector('.scroll-progress-rim__fill')), stroke: drawn(border.querySelector('.scroll-progress-rim__stroke')) };
}`;

const PD_READ = `() => {
    const root = document.querySelector('[data-testid=pd]');
    const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
    const eff = (el) => { let o = 1; for (let e = el; e && e !== document.body; e = e.parentElement) o *= +getComputedStyle(e).opacity; return +o.toFixed(4); };
    const plates = [...root.querySelectorAll(':scope > .dock-plate')].map((p) => ({ r: R(p), o: eff(p), copy: p.hasAttribute('data-copy') ? 1 : 0 }));
    const ps = root.querySelector('[data-p=start]'), pe = root.querySelector('[data-p=end]');
    const stroke = root.querySelector('[data-testid=pd-rim] .scroll-progress-rim__stroke');
    const site = root.querySelector('[data-site-fade]');
    return { root: R(root), plates, ps: R(ps), pso: eff(ps), pe: R(pe), peo: eff(pe), rim: R(stroke), rimo: stroke ? eff(stroke) : null, site: +getComputedStyle(site).opacity, siteTr: getComputedStyle(site).transitionProperty };
}`;

async function open(ctx, tree, q) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(`http://${tree}.test/slim/?${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) errs.push(err);
    await sleep(400);
    return { page, errs };
}

async function rimshort(ctx, tree) {
    const out = {};
    for (const h of (process.env.RIM_H ?? "3000,9000").split(",").map(Number)) {
        const { page, errs } = await open(ctx, tree, `c=crim&h=${h}`);
        try {
            await page.mouse.move(720, 450);
            await sample(page, RIM_READ);
            await mark(page, "notches");
            for (let k = 0; k < 12; k++) {
                await page.mouse.wheel(0, 100);
                await sleep(50);
            }
            await mark(page, "notches-end");
            await sleep(900);
            out[`h${h}`] = { errs, ...(await stop(page)) };
        } finally {
            await page.close();
        }
    }
    return out;
}

// Per-frame steps in % of the sweep: a flick that rises to 6.3 and falls back.
const FLICK = [0.5, 1.5, 3, 4.5, 6, 6.3, 5.5, 4.5, 3.5, 2.5, 1.8, 1.2, 0.8, 0.5, 0.3, 0.2];
async function flick(ctx, tree) {
    const { page, errs } = await open(ctx, tree, "c=crim&h=9000");
    try {
        await sample(page, RIM_READ);
        await sleep(200);
        await page.evaluate((steps) => new Promise((done) => {
            const max = document.documentElement.scrollHeight - innerHeight;
            let i = 0;
            window.__S.mark("flick");
            const go = () => {
                if (i >= steps.length) { window.__S.mark("flick-end"); return done(); }
                scrollBy({ top: (steps[i++] / 100) * max, behavior: "instant" });
                requestAnimationFrame(go);
            };
            requestAnimationFrame(go);
        }), FLICK);
        await sleep(900);
        return { errs, ...(await stop(page)) };
    } finally {
        await page.close();
    }
}

async function pdock(ctx, tree) {
    const { page, errs } = await open(ctx, tree, "c=pdock");
    try {
        await sample(page, PD_READ);
        await sleep(150);
        await mark(page, "open");
        await page.evaluate(() => window.__pd.expand());
        await sleep(600);
        await mark(page, "fade");
        await page.evaluate(() => window.__pd.fade(true));
        await sleep(500);
        await mark(page, "close");
        await page.evaluate(() => window.__pd.collapse());
        await sleep(600);
        return { errs, ...(await stop(page)) };
    } finally {
        await page.close();
    }
}

async function trig(ctx, tree) {
    const { page, errs } = await open(ctx, tree, "c=trig");
    try {
        const read = () => page.evaluate(() => {
            const t = document.querySelector("[data-testid=trig-select]");
            const cs = getComputedStyle(t);
            return { bg: cs.backgroundColor, scale: cs.scale, active: t.matches(":active") };
        });
        const box = await page.locator("[data-testid=trig-select]").boundingBox();
        const rest = await read();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await sleep(400);
        const hover = await read();
        await page.mouse.down();
        await sleep(400);
        const press = await read();
        await page.mouse.up();
        await page.keyboard.press("Escape");
        return { errs, rest, hover, press };
    } finally {
        await page.close();
    }
}

const browser = await pw[engine].launch({ headless: true, args: engine === "chromium" ? ["--use-angle=metal"] : [] });
const res = { engine, version: browser.version(), out: {} };
try {
    for (const cell of cells) {
        for (const tree of trees) {
            const schemes = cell === "trig" ? ["light", "dark"] : ["light"];
            for (const scheme of schemes) {
                const reduce = cell === "pdock";
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: reduce ? "reduce" : "no-preference", colorScheme: scheme });
                try {
                    await route(ctx, tree);
                    if (scheme === "dark") await ctx.addInitScript(() => { const u = new URL(location.href); if (!u.searchParams.has("scheme")) { u.searchParams.set("scheme", "dark"); history.replaceState(null, "", u); } });
                    const key = `${cell}/${tree}/${scheme}`;
                    if (cell === "rimshort") res.out[key] = await rimshort(ctx, tree);
                    else if (cell === "flick") res.out[key] = await flick(ctx, tree);
                    else if (cell === "pdock") res.out[key] = await pdock(ctx, tree);
                    else if (cell === "trig") res.out[key] = await trig(ctx, tree);
                    console.log("done", key);
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(outPath, JSON.stringify(res));
}
