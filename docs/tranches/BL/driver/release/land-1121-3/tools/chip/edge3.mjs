// Copied for the 11.2.1 landing's third part from the Chip flood's round-3 critic; pages are this
// seat's scratch tree's builds (cw-dist-<tree>): base (63f2dc716), chiprow (the rings rows and the
// lane's row as cut) and head.
// critic-r3/edge3.mjs <engine> <out.json> [trees] [schemes] [widths]
// The critic's round 3 read of what the flood's 1px inset leaves at a selected Chip's edge.
// Mount `tones` (critic-r3/w), words and glyphs hidden. For every selected Chip ([data-k]) and its
// resting partner ([data-r]):
//   h: on the middle device row, the mean channel of each device pixel from the left edge inward
//      (12 CSS px) and from the right edge inward;
//   v: on the centre device column, the same from the top edge down and the bottom edge up;
//   diag (cells and icons): along the 45-degree line from the top-left corner of the box inward;
//   seam: per side, the fill 4-6 CSS px inside, the darkest and lightest device pixel in the outer
//         2 CSS px, and the step fill - darkest (a dark seam) in mean-channel levels.
// Also writes a 6x nearest-neighbour crop of each tree's left end of the `band:plant:wide` pill and
// of the `page:none:cell` cell's top-left corner, per scheme and width, to readings/shots/.
// One browser per run; a fresh context per tree, scheme and width; every page, context and the
// browser closed in finally. Served by a route on a fake host from trees/c1/w-dist-<tree>.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const SHOTS = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/readings/chip/shots";
mkdirSync(SHOTS, { recursive: true });
const [engine, outPath, treeArg = "rings5,row3", schemeArg = "dark,light", widthArg = "390,1440"] = process.argv.slice(2);
// MOUNT: the mount read (default `tones`; `house` reads Home Assistant's pills, [data-w]).
const MOUNT = process.env.MOUNT ?? "tones";
// INJECT: a rule added to the page before the read (a trial, never a cure in the tree).
const INJECT = process.env.INJECT ?? "";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r1 = (v) => Math.round(v * 10) / 10;

function route(ctx, tree) {
    const dist = join(TREE, `cw-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

function crop(png, x0, y0, w, h, k, file) {
    const out = new PNG({ width: w * k, height: h * k });
    for (let y = 0; y < h * k; y++) for (let x = 0; x < w * k; x++) {
        const sx = Math.min(png.width - 1, Math.max(0, x0 + Math.floor(x / k))), sy = Math.min(png.height - 1, Math.max(0, y0 + Math.floor(y / k)));
        const i = (sy * png.width + sx) * 4, o = (y * w * k + x) * 4;
        out.data[o] = png.data[i]; out.data[o + 1] = png.data[i + 1]; out.data[o + 2] = png.data[i + 2]; out.data[o + 3] = 255;
    }
    writeFileSync(file, PNG.sync.write(out));
}

const result = { engine, when: new Date().toISOString(), rows: [] };
const browser = await pw[engine].launch({ headless: true });
result.version = browser.version();
try {
    for (const tree of treeArg.split(",")) for (const scheme of schemeArg.split(",")) for (const width of widthArg.split(",").map(Number)) {
        const dpr = width <= 500 ? 2 : 1;
        const ctx = await browser.newContext({ viewport: { width, height: 3000 }, deviceScaleFactor: dpr, colorScheme: scheme });
        try {
            await route(ctx, tree);
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=${MOUNT}&scheme=${scheme}`);
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                if (INJECT) await page.addStyleTag({ content: INJECT });
                await page.evaluate(() => { document.documentElement.setAttribute("data-hide", ""); document.documentElement.setAttribute("data-blank", ""); });
                await sleep(900);
                const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-k], [data-r], [data-w]")].map((el) => { const r = el.getBoundingClientRect(); return { k: el.getAttribute("data-k") ?? el.getAttribute("data-r") ?? el.getAttribute("data-w"), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; }));
                const png = PNG.sync.read(await page.screenshot());
                const m = (x, y) => { const i = (Math.round(y) * png.width + Math.round(x)) * 4; return (png.data[i] + png.data[i + 1] + png.data[i + 2]) / 3; };
                for (const b of boxes) {
                    const X0 = Math.round(b.x * dpr), X1 = Math.round((b.x + b.w) * dpr) - 1, Y0 = Math.round(b.y * dpr), Y1 = Math.round((b.y + b.h) * dpr) - 1;
                    const cy = Math.round((b.y + b.h / 2) * dpr), cx = Math.round((b.x + b.w / 2) * dpr);
                    const N = 12 * dpr;
                    const h = { L: [], R: [] }, v = { T: [], B: [] };
                    for (let i = 0; i < N; i++) { h.L.push(r1(m(X0 + i, cy))); h.R.push(r1(m(X1 - i, cy))); v.T.push(r1(m(cx, Y0 + i))); v.B.push(r1(m(cx, Y1 - i))); }
                    const seam = {};
                    for (const [s, arr] of Object.entries({ ...h, ...v })) {
                        const fill = (arr[4 * dpr] + arr[5 * dpr] + arr[6 * dpr - 1]) / 3, outer = arr.slice(0, 2 * dpr);
                        seam[s] = { fill: r1(fill), lo: Math.min(...outer), hi: Math.max(...outer), dip: r1(fill - Math.min(...outer.slice(Math.max(0, dpr - 1)))) };
                    }
                    const diag = [];
                    if (/:(cell|icon|easing)$/.test(b.k)) for (let i = 0; i < 16 * dpr; i++) diag.push(r1(m(X0 + i, Y0 + i)));
                    result.rows.push({ tree, scheme, width, k: b.k, size: [r1(b.w), r1(b.h)], seam, h, v, diag });
                    const tag = `${MOUNT}-${tree}-${scheme}-${width}-${engine}${process.env.TAG ?? ""}`;
                    if (b.k === "band:plant:wide") crop(png, X0 - 4 * dpr, cy - 10 * dpr, 24 * dpr, 20 * dpr, dpr === 2 ? 6 : 12, join(SHOTS, `end-band-plant-${tag}.png`));
                    if (b.k === "page:none:cell") crop(png, X0 - 2 * dpr, Y0 - 2 * dpr, 20 * dpr, 20 * dpr, dpr === 2 ? 6 : 12, join(SHOTS, `corner-page-cell-${tag}.png`));
                    if (b.k === "band:none:pill") crop(png, X0 - 4 * dpr, Y0 - 4 * dpr, X1 - X0 + 1 + 8 * dpr, Y1 - Y0 + 1 + 8 * dpr, dpr === 2 ? 4 : 8, join(SHOTS, `pill-band-none-${tag}.png`));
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
