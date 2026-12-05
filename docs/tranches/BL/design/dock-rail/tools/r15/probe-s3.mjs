// probe-s3.mjs (round 15) <engine> <out.json> <trees>: a change made during a fade that is not a change back.
// Under Reduce Motion, on fourier's dock shape (pdock, no fold), on Playwright's held page clock (one 16 ms step a
// frame, which steps the fade: it runs on the dock's own frame clock): the dock is opened, then folded; three frames
// into the fold's fade the page gives the dock `min-inline-size: 640px` and opens it again in the same task, so the
// new open box (640 px wide, where the open box the fold left was 434) is one no copy painted: not a change back.
// (The dock's own measure keeps an open box it has measured until its observers read the content again, so a wider
// run alone opens at the old box first, a change back.) Each frame from the fold on reads the
// copy that holds the overlap (`[data-copy="hold"]`): its computed `--dock-t` (the veil's tier it shows),
// `background-color` and `backdrop-filter`, and its strength (its opacity times the `opacity()` in its filter).
// Reads only the model (computed styles), no pixels. One browser per run, a context per tree and read; each page,
// context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "cr14-cure,b15-cure"] = process.argv.slice(2);
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SCHEME = process.env.SCHEME ?? "light";
const REPS = Number(process.env.REPS ?? 2);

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

const READ = `() => {
    const root = document.querySelector('[data-testid=pd]');
    const k = (s) => { let v = 1; for (const m of s.filter.matchAll(/opacity\\(([^)]+)\\)/g)) v *= parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1); return v; };
    const plate = root.querySelector(':scope > .dock-plate:not([data-copy])').getBoundingClientRect();
    const holds = [...root.querySelectorAll('[data-copy="hold"]')].map((h) => {
        const s = getComputedStyle(h);
        return { t: s.getPropertyValue('--dock-t').trim(), bg: s.backgroundColor, bf: s.backdropFilter, k: +((+s.opacity) * k(s)).toFixed(3), anims: h.getAnimations().length };
    });
    return { plate: [Math.round(plate.left), Math.round(plate.width)], copies: root.querySelectorAll('[data-copy]').length, holds };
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

async function run(page) {
    await page.clock.install({ time: new Date("2026-12-04T12:00:00.000Z") });
    await page.clock.pauseAt(new Date("2026-12-04T12:00:01.000Z"));
    await sleep(80);
    const read = () => page.evaluate((f) => (0, eval)(f)(), READ);
    const step = async () => { await page.clock.runFor(16); await sleep(40); return read(); };
    await page.evaluate(() => window.__pd.expand());
    await page.clock.runFor(400);
    await sleep(300);
    const rows = [{ f: "open", ...(await read()) }];
    await page.evaluate(() => window.__pd.collapse());
    for (let i = 0; i < 3; i++) rows.push({ f: `fold ${i}`, ...(await step()) });
    await page.evaluate(() => {
        document.querySelector("[data-testid=pd]").style.setProperty("min-inline-size", "640px");
        window.__pd.expand();
    });
    rows.push({ f: "change (task)", ...(await read()) });
    for (let i = 0; i < 12; i++) rows.push({ f: `open ${i}`, ...(await step()) });
    return rows;
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), scheme: SCHEME, cells: {} };
try {
    for (let rep = 1; rep <= REPS; rep++) {
        for (const tree of trees) {
            const key = `${tree}/${rep}`;
            let h = null;
            try {
                h = await open(browser, tree);
                result.cells[key] = await run(h.page);
                await h.page.close();
            } catch (e) {
                result.cells[key] = { error: String(e).slice(0, 400) };
            } finally {
                if (h) await h.ctx.close();
            }
            console.log(key, JSON.stringify(result.cells[key]).slice(0, 400));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
