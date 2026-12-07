// r3/shot3.mjs [trees] (ENGINE=chromium|webkit): round 3's pictures at 390, device scale 2, words
// shown. For each tree: the `tones` mount's page ground in light and dark and its band ground in
// dark; the `edge` mount's white and page grounds in light and its page ground in dark; and six-times
// crops of the "Lamps" pill's left end on the white and page grounds in light and the page in dark.
// Written to readings/r3/shots/. One browser; a fresh context per tree and scheme; every page,
// context and the browser closed in finally.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../../trees/t");
const OUT = join(HERE, "../../readings/r3/shots");
mkdirSync(OUT, { recursive: true });
const trees = (process.argv[2] ?? "rings3,r2b,r3").split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const ENGINE = process.env.ENGINE ?? "chromium";
const sfx = ENGINE === "chromium" ? "" : `-${ENGINE}`;
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const zoom = (buf, x0, y0, w, h, k) => {
    const src = PNG.sync.read(buf), dst = new PNG({ width: w * k, height: h * k });
    for (let y = 0; y < h * k; y++) for (let x = 0; x < w * k; x++) {
        const si = ((y0 + Math.floor(y / k)) * src.width + x0 + Math.floor(x / k)) * 4, di = (y * w * k + x) * 4;
        for (let c = 0; c < 4; c++) dst.data[di + c] = src.data[si + c];
    }
    return PNG.sync.write(dst);
};
const browser = await pw[ENGINE].launch({ headless: true });
try {
    for (const tree of trees) for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `w-dist-${tree}`, p);
                return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            try {
                const go = async (mount) => {
                    await page.goto(`http://${tree}.test/w/?c=${mount}&scheme=${scheme}`);
                    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                    await new Promise((r) => setTimeout(r, 900));
                };
                await go("tones");
                for (const g of scheme === "light" ? ["page"] : ["page", "band"]) await page.locator(`[data-g="${g}"]`).screenshot({ path: join(OUT, `tones-${g}-${scheme}-390-${tree}${sfx}.png`) });
                await go("edge");
                for (const g of scheme === "light" ? ["white", "page"] : ["page"]) {
                    const buf = await page.locator(`[data-g="${g}"]`).screenshot({ path: join(OUT, `edge-${g}-${scheme}-390-${tree}${sfx}.png`) });
                    const gb = await page.locator(`[data-g="${g}"]`).boundingBox();
                    const cb = await page.locator(`[data-e="${g}:one:on"]`).boundingBox();
                    const x0 = Math.round((cb.x - gb.x - 4) * 2), y0 = Math.round((cb.y - gb.y - 4) * 2);
                    writeFileSync(join(OUT, `zoom-${g}-${scheme}-lamps-edge-${tree}${sfx}.png`), zoom(buf, Math.max(0, x0), Math.max(0, y0), 90, Math.round((cb.height + 8) * 2), 6));
                }
            } finally { await page.close(); }
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
}
console.log("shots done");
