// critic-r3/probe-c3.mjs <engine> <out.json> <trees> <cells> <schemes> <motions>: the round-3 critic's two cells,
// from each tree's slim-dist-c3 (tools/critic-r3/slim), served by a route on a fake host, so no server runs.
// - c3-strip: screenshots of a named header's glass and of a named wrapper's overlap before a glass route, at its
//   first frame and its last (its animations held), and after it; each shot's mean colour and spread.
// - c3-overlap: the mount samples itself.
// One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg, cellArg = "c3-strip,c3-overlap", schemeArg = "light,dark", motionArg = "reduce,no-preference"] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STATS = `async (b64) => {
    const blob = await (await fetch("data:image/png;base64," + b64)).blob();
    const bmp = await createImageBitmap(blob);
    const c = new OffscreenCanvas(bmp.width, bmp.height); const x = c.getContext("2d"); x.drawImage(bmp, 0, 0);
    const d = x.getImageData(0, 0, bmp.width, bmp.height).data; let n = 0, r = 0, g = 0, b = 0, l = 0, l2 = 0;
    for (let i = 0; i < d.length; i += 4) { n++; r += d[i]; g += d[i+1]; b += d[i+2]; const y = 0.2126*d[i] + 0.7152*d[i+1] + 0.0722*d[i+2]; l += y; l2 += y*y; }
    const m = l / n; return { rgb: [r/n, g/n, b/n].map((v) => +v.toFixed(1)), spread: +Math.sqrt(Math.max(0, l2/n - m*m)).toFixed(1) };
}`;
async function cell(browser, tree, name, scheme, motion) {
    const qs = new URLSearchParams({ c: name });
    if (scheme === "dark") qs.set("scheme", "dark");
    const ctx = await browser.newContext({ viewport: { width: 900, height: 600 }, deviceScaleFactor: 1, reducedMotion: motion, colorScheme: scheme });
    try {
        await ctx.route(`http://${tree}.test/**`, (rt) => {
            let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(TREES, tree, "slim-dist-c3", p);
            if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
            return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
        });
        const page = await ctx.newPage();
        try {
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
            await page.goto(`http://${tree}.test/slim/?${qs}`, { timeout: 15000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            await sleep(300);
            if (name !== "c3-strip") return { run: await page.evaluate(() => window.__m.run()), errors };
            const clips = await page.evaluate(() => {
                const box = (el, inset) => { const r = el.getBoundingClientRect(); return { x: r.x + inset, y: r.y + inset, width: r.width - 2 * inset, height: r.height - 2 * inset }; };
                const c = document.querySelector(".c3-child").getBoundingClientRect(); const s = document.querySelector(".c3-sib").getBoundingClientRect();
                const x = Math.max(c.x, s.x), y = Math.max(c.y, s.y);
                return { glass: box(document.querySelector(".c3-glass"), 8), overlap: { x: x + 4, y: y + 4, width: Math.min(c.right, s.right) - x - 8, height: Math.min(c.bottom, s.bottom) - y - 8 } };
            });
            const shoot = async () => ({ glass: await page.screenshot({ clip: clips.glass }), overlap: await page.screenshot({ clip: clips.overlap }) });
            const shots = {};
            const steps = {};
            shots.before = await shoot();
            steps.start = await page.evaluate(() => window.__m.start());
            shots.first = await shoot();
            steps.toEnd = await page.evaluate(() => window.__m.toEnd());
            shots.last = await shoot();
            steps.finish = await page.evaluate(() => window.__m.finish());
            shots.after = await shoot();
            const out = { clips, steps, stats: {}, equal: {}, errors };
            for (const [k, v] of Object.entries(shots)) out.stats[k] = { glass: await page.evaluate(`(${STATS})(${JSON.stringify(v.glass.toString("base64"))})`), overlap: await page.evaluate(`(${STATS})(${JSON.stringify(v.overlap.toString("base64"))})`) };
            for (const part of ["glass", "overlap"]) out.equal[part] = { beforeFirst: shots.before[part].equals(shots.first[part]), firstLast: shots.first[part].equals(shots.last[part]), lastAfter: shots.last[part].equals(shots.after[part]), beforeAfter: shots.before[part].equals(shots.after[part]) };
            return out;
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}
const deadline = (p, ms, what) => Promise.race([p, new Promise((_, reject) => setTimeout(() => reject(new Error(`${what} over ${ms} ms`)), ms))]);
let browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), started: new Date().toISOString(), cells: {}, relaunched: [] };
try {
    for (const name of cellArg.split(","))
        for (const tree of treeArg.split(","))
            for (const scheme of schemeArg.split(","))
                for (const motion of motionArg.split(",")) {
                    const id = `${name}|${tree}|${scheme}|${motion}`;
                    try {
                        result.cells[id] = await deadline(cell(browser, tree, name, scheme, motion), 25000, "the cell");
                    } catch (e) {
                        result.cells[id] = { error: String(e).slice(0, 300) };
                        await deadline(browser.close(), 10000, "the close").catch(() => {});
                        browser = await pw[engine].launch({ headless: true });
                        result.relaunched.push(id);
                    }
                    console.log(`${new Date().toISOString().slice(11, 19)} ${id}${result.cells[id].error ? " ERROR " + result.cells[id].error : ""}`);
                }
} finally {
    await browser.close();
    result.finished = new Date().toISOString();
    writeFileSync(outPath, JSON.stringify(result));
}
