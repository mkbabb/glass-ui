// probe-c17v.mjs (the round-17 critic) <engine> <out.json> <trees> <cells>: a site's own `style` on the dock and on a
// persistent seat through Vue bindings, the way a site writes `<GlassDock style="box-shadow: …">` (the round-16
// critic's probe-c16s.mjs wrote the root's style from script, after Vue's render). The page is tools/critic-r17/slim
// (built into each tree's slim-dist-c17). Each cell names its params: vs (the dock's `box-shadow`), vf (the trailing
// persistent seat's `filter`), dark. With the dock open, the page folds it under Reduce Motion, reads each frame for
// 1.2 s, then opens it again and reads 1.2 s more. Each row: the root's own `box-shadow` and its priority, its computed
// `box-shadow`, each plate copy's part, `box-shadow` and filter; the seat's own `filter` and its priority, and its
// computed filter. One browser per run, a context per tree and cell; each page, context and the browser closed in
// finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "cr17-base,cr17-r16,cr17-cure", cellArg = "ring"] = process.argv.slice(2);
const RING = "0 0 0 3px rgb(0, 160, 0)";
const CELLS = {
    ring: { vs: RING },
    "ring-dark": { vs: RING, scheme: "dark" },
    "ring-imp": { vs: `${RING} !important` },
    seat: { vf: "brightness(0.5)" },
    "seat-imp": { vf: "brightness(0.5) !important" },
};
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-c17");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function cell(browser, tree, name) {
    const spec = CELLS[name];
    const qs = new URLSearchParams({ c: "pdock" });
    if (spec.vs) qs.set("vs", spec.vs);
    if (spec.vf) qs.set("vf", spec.vf);
    if (spec.scheme) qs.set("scheme", spec.scheme);
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
    try {
        await route(ctx, tree);
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.test/slim/?${qs}`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            const err = await page.evaluate(() => window.__error ?? null);
            if (err) return { error: err };
            await page.evaluate(() => window.__pd.expand());
            await sleep(800);
            const run = (what) =>
                page.evaluate((what) => {
                    const root = document.querySelector("[data-testid=pd]");
                    const seat = root.querySelector(".dock-persistent:not([data-copy]) [data-p=end]");
                    const S = (window.__S = { rows: [], t0: performance.now(), on: true });
                    const read = () => ({
                        t: +(performance.now() - S.t0).toFixed(1),
                        cls: root.classList.contains("expanded") ? "open" : "folded",
                        own: root.style.getPropertyValue("box-shadow"),
                        pri: root.style.getPropertyPriority("box-shadow"),
                        computed: getComputedStyle(root).boxShadow,
                        copies: [...root.querySelectorAll(":scope > .dock-plate[data-copy]")].map((el) => [el.dataset.copy, getComputedStyle(el).boxShadow, getComputedStyle(el).filter]),
                        seatOwn: seat?.style.getPropertyValue("filter") ?? null,
                        seatPri: seat?.style.getPropertyPriority("filter") ?? null,
                        seatComputed: seat ? getComputedStyle(seat).filter : null,
                    });
                    S.rows.push({ ...read(), n: "before" });
                    const tick = () => {
                        if (!S.on) return;
                        S.rows.push(read());
                        requestAnimationFrame(tick);
                    };
                    if (what === "fold") window.__pd.collapse();
                    else window.__pd.expand();
                    S.rows.push({ ...read(), n: "change (task)" });
                    queueMicrotask(() => S.rows.push({ ...read(), n: "change (microtask)" }));
                    setTimeout(() => S.rows.push({ ...read(), n: "change (next task)" }), 0);
                    requestAnimationFrame(tick);
                }, what);
            const collect = () =>
                page.evaluate(() => {
                    window.__S.on = false;
                    return window.__S.rows;
                });
            await run("fold");
            await sleep(1200);
            const fold = await collect();
            await run("open");
            await sleep(1200);
            const open = await collect();
            await page.close();
            const trim = (rows) => rows.filter((r, i) => i < 18 || i === rows.length - 1);
            return { spec, fold: trim(fold), open: trim(open) };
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
    for (const name of cellArg.split(",")) {
        for (const tree of treeArg.split(",")) {
            const key = `${tree}/${name}`;
            try {
                result.cells[key] = await cell(browser, tree, name);
            } catch (e) {
                result.cells[key] = { error: String(e).slice(0, 400) };
            }
            const c = result.cells[key];
            const lf = c.fold?.[c.fold.length - 1];
            const lo = c.open?.[c.open.length - 1];
            console.log(key, c.error ?? "", "fold end:", JSON.stringify([lf?.own, lf?.pri, lf?.seatOwn, lf?.seatPri]), "open end:", JSON.stringify([lo?.own, lo?.pri, lo?.seatOwn, lo?.seatPri]));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
