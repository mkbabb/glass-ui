// probe-idle.mjs (the round-13 critic) <out.json> <trees>: Chromium only. Does the page stay busy after the fade's
// copies are gone? Under Reduce Motion on fourier's dock shape (pdock, fold=1): a page's infinite Web Animation on
// the trailing seat (translate, 1000 ms); C13_CYCLES folds and opens by script, each 450 ms apart; 800 ms after the
// last, the page cancels its animation, so nothing of the page's runs (document.getAnimations() is read). Then,
// over 2 s with nothing on the page moving: the main thread's task time (CDP Performance.getMetrics TaskDuration
// and RecalcStyleCount, read before and after), and every live Animation by Runtime.queryObjects after a forced
// collection, with Blink's count of live DOM nodes then (Performance.getMetrics Nodes). C13_CSS=1 adds a page's
// CSS loop on the seat's icon (rotate, 1000 ms), removed with the cancel.
// The read is taken three times, at about 1, 7 and 13 s after the cancel (C13_LATER=0 takes it once).
// One browser per run, a context per tree; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [outPath, treeArg = "cr13-base,cr13-r11,cr13-cure"] = process.argv.slice(2);
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const N = Number(process.env.C13_CYCLES ?? 12);

const browser = await pw.chromium.launch({ headless: true });
const result = { engine: "chromium", version: browser.version(), when: new Date().toISOString(), cycles: N, cells: {} };
try {
    for (const tree of trees) {
        let ctx = null;
        try {
            ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
            const dist = join(TREES, tree, "slim-dist-r6");
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(dist, p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            await page.goto(`http://${tree}.test/slim/?c=pdock&fold=1`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            const cdp = await ctx.newCDPSession(page);
            try {
                await sleep(300);
                if (process.env.C13_CSS === "1") await page.evaluate(() => { const st = document.createElement("style"); st.id = "c13css"; st.textContent = "@keyframes c13spin { from { rotate: 0deg } to { rotate: 360deg } } [data-testid=pd] .dock-persistent [data-p=end] svg { animation: c13spin 1000ms linear infinite; }"; document.head.append(st); });
                await page.evaluate(() => {
                    const seat = document.querySelector('[data-testid=pd] .dock-persistent:not([data-copy]) [data-p=end]');
                    window.__loop = seat.animate({ translate: ["0px 0px", "0px 4px"] }, { duration: 1000, iterations: Infinity });
                });
                for (let i = 0; i < N; i++) {
                    await page.evaluate(() => window.__pd.expand());
                    await sleep(450);
                    await page.evaluate(() => window.__pd.collapse());
                    await sleep(450);
                }
                await sleep(800);
                await page.evaluate(() => { window.__loop.cancel(); document.getElementById("c13css")?.remove(); });
                const pageAnims = await page.evaluate(() => document.getAnimations().map((a) => [a.constructor.name, a.playState]));
                await sleep(500);
                await cdp.send("Performance.enable");
                await cdp.send("HeapProfiler.enable");
                const m = async () => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((x) => [x.name, x.value]));
                const live = async () => {
                    await cdp.send("HeapProfiler.collectGarbage");
                    await cdp.send("HeapProfiler.collectGarbage");
                    const { result: proto } = await cdp.send("Runtime.evaluate", { expression: "Animation.prototype" });
                    const { objects } = await cdp.send("Runtime.queryObjects", { prototypeObjectId: proto.objectId });
                    const { result: r } = await cdp.send("Runtime.callFunctionOn", { objectId: objects.objectId, functionDeclaration: `function () { const by = {}; for (const a of this) { try { const tg = a.effect && a.effect.target; const k = a.playState + '/' + (tg ? (tg.isConnected ? 'in' : 'out') : 'none'); by[k] = (by[k] || 0) + 1; } catch (e) {} } return JSON.stringify(by); }`, returnByValue: true });
                    await cdp.send("Runtime.releaseObject", { objectId: objects.objectId }).catch(() => {});
                    // Blink's own count of live DOM nodes and documents after the collection (a dropped JS wrapper
                    // of an unmodified Animation is not counted by queryObjects; a node held by a live one is here).
                    const g = await m();
                    return { animations: JSON.parse(r.value), nodesAfterGc: g.Nodes, documents: g.Documents };
                };
                const reads = [];
                const at0 = Date.now();
                for (const wait of process.env.C13_LATER === "0" ? [0] : [0, 4000, 4000]) {
                    await sleep(wait);
                    const a = await m();
                    await sleep(2000);
                    const b = await m();
                    reads.push({ afterCancelS: +((Date.now() - at0) / 1000 + 0.5).toFixed(1), over2s: { taskMs: +((b.TaskDuration - a.TaskDuration) * 1000).toFixed(1), recalcStyle: b.RecalcStyleCount - a.RecalcStyleCount, layout: b.LayoutCount - a.LayoutCount }, liveAnimations: await live() });
                }
                result.cells[tree] = { pageAnimationsAfterCancel: pageAnims, reads };
            } finally {
                await cdp.detach().catch(() => {});
                await page.close();
            }
        } catch (e) {
            result.cells[tree] = { error: String(e) };
        } finally {
            if (ctx) await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log("wrote", outPath);
