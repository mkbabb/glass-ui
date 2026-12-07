// reopen-diag.mjs: how a folded collapse="open" capsule dock reopens on the cure's page
// (Chromium): a hover, then a click, each with the posture read every 100 ms.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const dist = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1/page2-dist";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
    try {
        await ctx.route("http://page.local/**", (route) => {
            let p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
            const f = join(dist, p);
            return existsSync(f) ? route.fulfill({ status: 200, contentType: TYPES[extname(f)], body: readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
        });
        const page = await ctx.newPage();
        await page.goto("http://page.local/page/?cell=cap-rounded-h-999");
        await page.waitForFunction(() => window.__ready === true);
        const post = () => page.evaluate(() => document.querySelector(".glass-dock").className.replace("glass-dock ", ""));
        await sleep(600);
        await page.click("[data-testid=away]");
        await sleep(1500);
        console.log("folded:", await post());
        const b = await page.locator(".dock-layer--summary").boundingBox();
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 });
        for (let i = 0; i < 10; i++) { await sleep(100); console.log("hover", i, await post()); }
        await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        for (let i = 0; i < 10; i++) { await sleep(100); console.log("click", i, await post()); }
    } finally { await ctx.close(); }
} finally { await browser.close(); }
