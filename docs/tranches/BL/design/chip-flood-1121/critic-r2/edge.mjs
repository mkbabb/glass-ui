// edge.mjs <engine> <out.json> [trees] [schemes] [widths]
// The critic's edge read over trees/c1/w-dist-<tree>, mount `edge`, words hidden. For each Chip on the
// centre line: its fill 5 to 8 px inside each end (`end`), at its centre (`mid`), and the ground 4 to 7
// px outside each end (`out`), each a three-row mean. Reports the WCAG ratio and the worst sRGB channel
// step of end against out and of mid against out. One browser per run; a fresh context per tree,
// scheme and width; every page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../trees/c1");
const [engine, outPath, treeArg = "h2,rings4,row2", schemeArg = "light,dark", widthArg = "390,1440"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (v) => Math.round(v * 100) / 100;
const mean = (a) => a[0].map((_, i) => a.reduce((s, c) => s + c[i], 0) / a.length);
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const Y = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const ratio = (a, b) => (Math.max(Y(a), Y(b)) + 0.05) / (Math.min(Y(a), Y(b)) + 0.05);
const step = (a, b) => Math.max(...[0, 1, 2].map((i) => Math.abs(a[i] - b[i])));

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), rows: [] };
try {
    for (const tree of treeArg.split(",")) for (const scheme of schemeArg.split(",")) for (const width of widthArg.split(",").map(Number)) {
        const dpr = width <= 500 ? 2 : 1;
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: dpr, colorScheme: scheme });
        try {
            const dist = join(TREE, `w-dist-${tree}`);
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(dist, p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=edge&scheme=${scheme}`);
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                const err = await page.evaluate(() => window.__error);
                if (err) throw new Error(err);
                await page.evaluate(() => document.documentElement.setAttribute("data-blank", ""));
                await sleep(900);
                const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-e]")].map((el) => { const r = el.getBoundingClientRect(); return { e: el.getAttribute("data-e"), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; }));
                const png = PNG.sync.read(await page.screenshot({ fullPage: true }));
                const px = (x, y) => { const i = (Math.round(y) * png.width + Math.round(x)) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
                for (const b of boxes) {
                    const cy = (b.y + b.h / 2) * dpr;
                    const at = (xs) => mean(xs.flatMap((x) => [-1, 0, 1].map((d) => px(x * dpr, cy + d))));
                    const end = at([5, 6, 7, 8].flatMap((o) => [b.x + o, b.x + b.w - o]));
                    const out = at([4, 5, 6, 7].flatMap((o) => [b.x - o, b.x + b.w + o]));
                    const mid = at([-2, 0, 2].map((o) => b.x + b.w / 2 + o));
                    result.rows.push({ tree, scheme, width, e: b.e, end: end.map(Math.round), mid: mid.map(Math.round), out: out.map(Math.round), endOut: { cr: r2(ratio(end, out)), d: r2(step(end, out)) }, midOut: { cr: r2(ratio(mid, out)), d: r2(step(mid, out)) } });
                }
            } finally { await page.close(); }
        } finally { await ctx.close(); }
        console.log(`${engine} edge ${tree} ${scheme} ${width} done`);
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(`wrote ${outPath}`);
