// probe-edge.mjs <engine> <out.json> <trees>: the round-3 critic's `edge` cell (tools/r4/probe-c.mjs,
// copied whole below) run in light and dark, plain and on stripes: reduced motion, fourier's dock
// shape (pdock). The moment the fade's copies are placed every animation is paused at its start and
// the page captured; then at its end; then let go and the rest captured; for an open and a close.
// Each capture compared with the rest it should equal. Pages from <tree>/slim-dist-cr4. PNGs to
// $PIXDIR when set. One browser per run, a context per tree and cell, all closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "cr4-cure"] = process.argv.slice(2);
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-cr4");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}
let TAG = "";
// ── edge: paused captures of the fade's first and last frames against the two rests ────
function decode(buf) {
    return PNG.sync.read(buf);
}
function diff(a, b, box) {
    // box in CSS px within the clip; the PNG is at the device scale.
    const k = a.width / box.cw;
    let maxd = 0, sum = 0, n = 0, at = null, over8 = 0;
    const x0 = Math.round(box.x * k), x1 = Math.round((box.x + box.w) * k), y0 = Math.round(box.y * k), y1 = Math.round((box.y + box.h) * k);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const i = (y * a.width + x) * 4;
        const d = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
        if (d > maxd) { maxd = d; at = [+(x / k).toFixed(1), +(y / k).toFixed(1)]; }
        if (d > 8) over8++;
        sum += d; n++;
    }
    // `at` is in CSS px within the capture; `over8` counts device pixels off by more than 8.
    return { max: maxd, mean: +(sum / Math.max(1, n)).toFixed(3), at, over8 };
}

async function edgeCell(page) {
    const box = () => page.evaluate(() => { const r = document.querySelector("[data-testid=pd]").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    const shadow = () => page.evaluate(() => {
        const root = document.querySelector("[data-testid=pd]");
        return { root: getComputedStyle(root).boxShadow, copies: [...root.querySelectorAll(":scope > .dock-plate")].map((el) => ({ copy: el.getAttribute("data-copy") || "", shadow: getComputedStyle(el).boxShadow, opacity: getComputedStyle(el).opacity })) };
    });
    // Learn both rest boxes.
    await page.evaluate(() => window.__pd.expand()); await sleep(500);
    const open = await box();
    const restShadow = await shadow();
    await page.evaluate(() => window.__pd.collapse()); await sleep(500);
    const closed = await box();
    const ux0 = Math.min(open.x, closed.x) - 24, uy0 = Math.min(open.y, closed.y) - 24;
    const ux1 = Math.max(open.x + open.w, closed.x + closed.w) + 24, uy1 = Math.max(open.y + open.h, closed.y + closed.h) + 24;
    const clip = { x: Math.floor(ux0), y: Math.floor(uy0), width: Math.ceil(ux1 - ux0), height: Math.ceil(uy1 - uy0) };
    const ov = { x: Math.max(open.x, closed.x), y: Math.max(open.y, closed.y) };
    ov.w = Math.min(open.x + open.w, closed.x + closed.w) - ov.x; ov.h = Math.min(open.y + open.h, closed.y + closed.h) - ov.y;
    const inClip = (b) => ({ x: b.x - clip.x, y: b.y - clip.y, w: b.w, h: b.h, cw: clip.width });
    // The overlap less its corners (the corner radius), its top and bottom bands, and the
    // whole captured region.
    const rad = Math.min(ov.h, ov.w) / 2;
    const regions = {
        overlapCore: inClip({ x: ov.x + rad, y: ov.y + 4, w: Math.max(1, ov.w - 2 * rad), h: Math.max(1, ov.h - 8) }),
        overlapTopBand: inClip({ x: ov.x + rad, y: ov.y, w: Math.max(1, ov.w - 2 * rad), h: 3 }),
        overlapBottomBand: inClip({ x: ov.x + rad, y: ov.y + ov.h - 3, w: Math.max(1, ov.w - 2 * rad), h: 3 }),
        all: { x: 0, y: 0, w: clip.width, h: clip.height, cw: clip.width },
    };
    const shot = async () => decode(await page.screenshot({ clip, animations: "allow" }));
    const arm = () => page.evaluate(() => new Promise((resolve) => {
        const root = document.querySelector("[data-testid=pd]");
        const mo = new MutationObserver(() => {
            if (!root.querySelector(":scope > .dock-plate[data-copy]")) return;
            mo.disconnect();
            for (const a of document.getAnimations()) { a.pause(); a.currentTime = 0; }
            resolve(document.getAnimations().length);
        });
        mo.observe(root, { childList: true });
        setTimeout(() => { mo.disconnect(); resolve(-1); }, 2000);
    }));
    const toEnd = () => page.evaluate(() => { for (const a of document.getAnimations()) { const e = a.effect?.getComputedTiming?.(); if (e && Number.isFinite(e.endTime)) a.currentTime = e.endTime - 0.01; } });
    const letGo = () => page.evaluate(() => { for (const a of document.getAnimations()) a.play(); });
    const out = { open, closed, overlap: ov, clip, restShadow };
    for (const [dir, go] of [["open", "expand"], ["close", "collapse"]]) {
        const restA = await shot();
        const armed = arm();
        await page.evaluate((g) => window.__pd[g](), go);
        const n = await armed;
        await sleep(60);
        const t0 = await shot();
        const s0 = await shadow();
        await toEnd();
        await sleep(60);
        const t1 = await shot();
        await letGo();
        await sleep(500);
        const restB = await shot();
        const left = await page.evaluate(() => document.querySelectorAll("[data-copy]").length);
        if (process.env.PIXDIR) {
            const { mkdirSync } = await import("node:fs");
            mkdirSync(process.env.PIXDIR, { recursive: true });
            for (const [nm, img] of [["rest-before", restA], ["first", t0], ["last", t1], ["rest-after", restB]]) writeFileSync(join(process.env.PIXDIR, `${engine}-${TAG}-${dir}-${nm}.png`), PNG.sync.write(img));
        }
        const cmp = (x, y) => Object.fromEntries(Object.entries(regions).map(([k, b]) => [k, diff(x, y, b)]));
        out[dir] = { animations: n, copiesLeft: left, firstVsRest: cmp(t0, restA), lastVsRest: cmp(t1, restB), restVsRest: cmp(restA, restB), shadowAtFirst: s0 };
    }
    return out;
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), cells: {} };
try {
    for (const tree of trees) for (const scheme of ["light", "dark"]) for (const stripes of [false, true]) {
        TAG = `${tree}-${scheme}${stripes ? "-stripes" : ""}`;
        let ctx = null;
        try {
            ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce", colorScheme: scheme });
            await route(ctx, tree);
            const page = await ctx.newPage();
            await page.goto(`http://${tree}.test/slim/?c=pdock${stripes ? "&stripes=1" : ""}${scheme === "dark" ? "&scheme=dark" : ""}`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            await sleep(400);
            result.cells[TAG] = await edgeCell(page);
            await page.close();
        } catch (e) {
            result.cells[TAG] = { error: String(e) };
        } finally {
            if (ctx) await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
