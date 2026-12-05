// probe-c16s.mjs (the round-16 critic) <engine> <out.json> <trees>: a site's own inline box-shadow on the dock's root
// (a `style` attribute or `:style` binding on GlassDock, which the root takes through its attributes). The page sets
// SHADOW (default `0 0 0 3px rgb(0, 160, 0)`, a ring no stylesheet gives) in the root's own style with the dock open,
// then folds it under Reduce Motion. Each frame it reads the root's inline and computed box-shadow and each plate
// copy's box-shadow; the last row is about 1.2 s after the fold. One browser per run, a context per tree; each page,
// context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "cr14-base,cr16-cure"] = process.argv.slice(2);
const SHADOW = process.env.SHADOW ?? "0 0 0 3px rgb(0, 160, 0)";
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

async function cell(browser, tree) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
    try {
        await route(ctx, tree);
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.test/slim/?c=pdock`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            await page.evaluate(() => window.__pd.expand());
            await sleep(700);
            await page.evaluate((shadow) => document.querySelector("[data-testid=pd]").style.setProperty("box-shadow", shadow), SHADOW);
            await sleep(200);
            await page.evaluate(() => {
                const root = document.querySelector("[data-testid=pd]");
                const S = (window.__S = { rows: [], t0: performance.now(), on: true });
                const read = () => ({
                    t: +(performance.now() - S.t0).toFixed(1),
                    inline: root.style.getPropertyValue("box-shadow"),
                    computed: getComputedStyle(root).boxShadow,
                    copies: [...root.querySelectorAll(":scope > .dock-plate[data-copy]")].map((el) => [el.dataset.copy, getComputedStyle(el).boxShadow, getComputedStyle(el).filter]),
                });
                S.rows.push({ ...read(), n: "before" });
                const tick = () => { if (!S.on) return; S.rows.push(read()); requestAnimationFrame(tick); };
                window.__pd.collapse();
                S.rows.push({ ...read(), n: "change (task)" });
                requestAnimationFrame(tick);
            });
            await sleep(1200);
            const rows = await page.evaluate(() => { window.__S.on = false; return window.__S.rows; });
            await page.close();
            return { shadow: SHADOW, rows: rows.filter((r, i) => i < 14 || i === rows.length - 1) };
        } finally {
            if (!page.isClosed()) await page.close();
        }
    } finally {
        await ctx.close();
    }
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), cells: {} };
try {
    for (const tree of treeArg.split(",")) {
        try {
            result.cells[tree] = await cell(browser, tree);
        } catch (e) {
            result.cells[tree] = { error: String(e).slice(0, 400) };
        }
        const c = result.cells[tree];
        const last = c.rows?.[c.rows.length - 1];
        console.log(tree, "before:", JSON.stringify(c.rows?.[0]?.inline), "end:", JSON.stringify(last?.inline), JSON.stringify(last?.computed), c.error ?? "");
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
