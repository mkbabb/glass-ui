// probe.mjs <chromium|webkit> <out.json> <tree,...> <set>
// One browser per run, one context per cell, each closed in a finally; pages served from
// trees/<tree>/slim-dist through page.route. Sets:
//   mark    the run-mark modes (atlas, link, composite, alone, wrap, tabs) at 390 (touch) and
//           1440 (mouse), light and dark, with motion and under Reduce Motion: a rest read,
//           every frame for 1.1 s after the change (the pager turns, the route moves, a step
//           or a tab is picked), and an end read
//   atlas   the atlas mode alone, the same matrix
//   a,b,c   the named modes alone (pagerseat, pagerlink, nested and the rest), the same matrix
//   type    a -sm Button, Badge sm, the menu label and shortcut and a caption: font-size at
//           320, 390, 767, 768 and 1440, under a mouse and under touch
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, set = "mark"] = process.argv.slice(2);
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205/trees";
const trees = treesArg.split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const ACTION = { atlas: "next", link: "about", composite: "about", alone: "step2", wrap: "about", tabs: "tab2", gregg: "tab2", tracker: "tab2", pagerseat: "next", pagerlink: "about", nested: "about" };
const MARK = ["atlas", "link", "composite", "alone", "wrap", "tabs", "gregg", "tracker", "pagerseat", "pagerlink", "nested"];

function cellsFor(which) {
    const c = [];
    if (which === "type") {
        for (const touch of [false, true]) for (const width of [320, 390, 767, 768, 1440]) c.push({ mode: "type", width, touch, scheme: "light", motion: "full" });
        return c;
    }
    const modes = which === "mark" ? MARK : which.split(",");
    for (const mode of modes)
        for (const [width, touch] of [[390, true], [1440, false]])
            for (const scheme of ["light", "dark"])
                for (const motion of ["full", "reduce"]) c.push({ mode, width, touch, scheme, motion });
    return c;
}

// Page-side reads. `frames` runs the change after the first frame and reads every frame.
const READ = `(() => {
    const cs = (el) => getComputedStyle(el);
    const box = (el) => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }; };
    const cx = (el) => { const r = el.getBoundingClientRect(); return r.x + r.width / 2; };
    const CUR = '[aria-current]:not([aria-current="false"])';
    window.__q = () => {
        const run = document.querySelector('.dock-run');
        const mark = run.querySelector(':scope > .dock-run-mark');
        const dot = document.querySelector('[data-slot="pager-dot"]' + CUR);
        const body = document.querySelector('.pager-worm-layer .goo-body');
        const seat = run.querySelector(':scope > ' + CUR + ', [data-glass-dock-seat]' + CUR + ', [data-glass-dock-seat] ' + CUR);
        const step = document.querySelector('.rm-step' + CUR);
        const link = document.querySelector('a' + CUR);
        return {
            marked: run.hasAttribute('data-marked'),
            mark: mark ? { ...box(mark), display: cs(mark).display, r: cs(mark).borderTopLeftRadius } : null,
            dot: dot ? { ...box(dot), bg: cs(dot).backgroundColor, r: cs(dot).borderTopLeftRadius, shadow: cs(dot).boxShadow } : null,
            worm: body && dot ? { dx: +(cx(body) - cx(dot)).toFixed(2), x: +cx(body).toFixed(2) } : null,
            seat: seat ? { ...box(seat), bg: cs(seat).backgroundColor, r: cs(seat).borderTopLeftRadius, text: seat.textContent.trim() } : null,
            step: step ? { ...box(step), bg: cs(step).backgroundColor, text: step.textContent.trim() } : null,
            link: link ? { ...box(link), bg: cs(link).backgroundColor, text: link.textContent.trim() } : null,
        };
    };
    window.__frames = (action, ms) => new Promise((resolve) => {
        const frames = [];
        const t0 = performance.now();
        let first = true;
        const tick = () => {
            if (first) {
                first = false;
                if (action === 'next') document.querySelector('[data-testid=next]').click();
                else if (action === 'about') window.__router.push('/about');
                else if (action === 'step2') document.querySelector('[data-testid=step-2]').click();
                else if (action === 'tab2') window.__set(2);
            }
            const q = window.__q();
            frames.push({ t: +(performance.now() - t0).toFixed(1), marked: q.marked, mx: q.mark?.x ?? null, mw: q.mark?.w ?? null, md: q.mark?.display ?? null,
                dotBg: q.dot?.bg ?? null, wx: q.worm?.x ?? null, seatBg: q.seat?.bg ?? null, stepBg: q.step?.bg ?? null, linkBg: q.link?.bg ?? null });
            if (performance.now() - t0 < ms) requestAnimationFrame(tick); else resolve(frames);
        };
        requestAnimationFrame(tick);
    });
})()`;

const TYPE_READ = `(() => {
    const out = {};
    for (const el of document.querySelectorAll('[data-pr]')) out[el.getAttribute('data-pr')] = +parseFloat(getComputedStyle(el).fontSize).toFixed(2);
    out.coarse = matchMedia('(pointer: coarse)').matches;
    out.innerWidth = innerWidth;
    return out;
})()`;

async function run(browser, tree, cell) {
    const dist = join(L, tree, "slim-dist");
    const ctx = await browser.newContext({
        viewport: { width: cell.width, height: cell.touch ? 844 : 900 },
        hasTouch: cell.touch,
        isMobile: cell.touch,
        reducedMotion: cell.motion === "reduce" ? "reduce" : "no-preference",
        colorScheme: cell.scheme,
    });
    try {
        const page = await ctx.newPage();
        await page.route("http://slim.local/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        await page.goto(`http://slim.local/slim/index.html?mode=${cell.mode}&scheme=${cell.scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
        const err = await page.evaluate(() => window.__error ?? null);
        if (err) throw new Error(err);
        const r = { tree, ...cell };
        if (cell.mode === "type") {
            r.read = await page.evaluate(TYPE_READ);
            return r;
        }
        await page.evaluate(READ);
        await page.waitForTimeout(700);
        r.rest = await page.evaluate(() => window.__q());
        r.frames = await page.evaluate(([a, ms]) => window.__frames(a, ms), [ACTION[cell.mode], 1100]);
        await page.waitForTimeout(500);
        r.end = await page.evaluate(() => window.__q());
        return r;
    } finally {
        await ctx.close();
    }
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const results = [];
try {
    results.push({ engine, version: browser.version(), set, trees, started: new Date().toISOString() });
    for (const tree of trees)
        for (const cell of cellsFor(set)) {
            try {
                results.push(await run(browser, tree, cell));
            } catch (e) {
                results.push({ tree, ...cell, error: String(e).slice(0, 400) });
            }
            process.stdout.write(".");
        }
} finally {
    await browser.close();
}
results[0].finished = new Date().toISOString();
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`\n${out}: ${results.length - 1} cells, ${results.filter((r) => r.error).length} in error`);
