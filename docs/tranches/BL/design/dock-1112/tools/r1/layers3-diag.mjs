// layers3-diag.mjs <chromium|webkit> <cure|stack>: what a mouse click on the switcher's third
// tab hits and does: the element at its centre, then active after one click and a second.
import { chromium, webkit } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const [engine, tree] = process.argv.slice(2);
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const dist = join(T, { stack: "page-dist-stack", fold: "page-dist-fold" }[tree] ?? "page-dist");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
    try {
        await ctx.route("http://page.local/**", (route) => {
            let p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
            const f = join(dist, p);
            return existsSync(f) ? route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
        });
        const page = await ctx.newPage();
        await page.goto("http://page.local/page/?cell=layers3");
        await page.waitForFunction(() => window.__ready === true);
        await page.waitForTimeout(400);
        const tabs = page.locator(".dock-layer-tab");
        const boxes = [];
        for (let i = 0; i < 3; i++) boxes.push(await tabs.nth(i).boundingBox());
        const b = boxes[2];
        const hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? `${e.tagName}.${e.className}`.slice(0, 120) : null; }, [b.x + b.width / 2, b.y + b.height / 2]);
        const events = [];
        await page.exposeFunction("__ev", (s) => events.push(s));
        await page.evaluate(() => { for (const t of ["pointerdown", "pointerup", "click", "lostpointercapture", "gotpointercapture"]) document.addEventListener(t, (e) => window.__ev(`${t}:${e.target.className?.toString().slice(0, 40)}`), true); });
        await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(500);
        const a1 = await page.locator("[data-testid=active]").textContent();
        await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(500);
        const a2 = await page.locator("[data-testid=active]").textContent();
        console.log(JSON.stringify({ engine, tree, boxes: boxes.map((x) => [Math.round(x.x), Math.round(x.width)]), hit, a1, a2, events }));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
