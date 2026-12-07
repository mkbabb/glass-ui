// shot.mjs [trees] (ENGINE=chromium|webkit): the edge mount's white and page grounds in light at 390, words shown, one picture
// per tree and ground into critic-r2/readings/shots/. One browser; a fresh context per tree; every
// page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../trees/c1");
const OUT = join(HERE, "readings/shots");
const [treeArg = "rings4,row2"] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
mkdirSync(OUT, { recursive: true });
const ENGINE = process.env.ENGINE ?? "chromium";
const browser = await pw[ENGINE].launch({ headless: true });
try {
    for (const tree of treeArg.split(",")) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: "light" });
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `w-dist-${tree}`, p);
                return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=edge&scheme=light`);
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                await new Promise((r) => setTimeout(r, 900));
                for (const g of ["white", "page"]) {
                    await page.locator(`[data-g="${g}"]`).screenshot({ path: join(OUT, `edge-${g}-light-390-${tree}${ENGINE === "chromium" ? "" : "-" + ENGINE}.png`) });
                }
            } finally { await page.close(); }
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
}
console.log("shots written");
