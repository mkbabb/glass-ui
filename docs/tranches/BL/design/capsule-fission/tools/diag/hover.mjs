// hover.mjs: does a mouse moved onto the folded dock open it, fresh and after a fold?
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    for (const tree of ["base", "cure"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            await ctx.route("http://page.local/**", async (route) => {
                const u = new URL(route.request().url());
                let p = u.pathname.replace(/^\/page\//, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `cpage-dist-${tree}`, p);
                if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
            });
            const page = await ctx.newPage();
            await page.goto("http://page.local/page/?cell=site");
            await page.waitForFunction(() => window.__ready === true);
            await sleep(900);
            const post = () => page.evaluate(() => document.querySelector('[data-testid="dock"]').className.replace(/\s+/g, " "));
            const box = await page.locator('[data-testid="dock"]').boundingBox();
            await page.mouse.move(10, 10);
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
            await sleep(1000);
            const fresh = await post();
            await page.mouse.move(box.x + box.width / 2 + 3, box.y + box.height / 2, { steps: 2 });
            await sleep(800);
            const moved = await post();
            console.log(tree, "fresh:", fresh, "| moved:", moved);
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
