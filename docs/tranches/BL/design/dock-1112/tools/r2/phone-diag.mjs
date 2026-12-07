// phone-diag.mjs: the layer dock of the `phone` cell at 390 with touch (Chromium), on both
// pages: the switcher's tabs' boxes, the face's box and the run's overflow style.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
try {
    for (const dist of ["page2-dist-stack", "page2-dist"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
        try {
            await ctx.route("http://page.local/**", (route) => {
                const p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
                const f = join(T, dist, p);
                return existsSync(f) ? route.fulfill({ status: 200, contentType: TYPES[extname(f)], body: readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            await page.goto("http://page.local/page/?cell=phone");
            await page.waitForFunction(() => window.__ready === true);
            await page.waitForTimeout(700);
            console.log(dist, JSON.stringify(await page.evaluate(() => {
                const d = document.querySelector("[data-testid=layers]");
                const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
                const sw = d.querySelector(".dock-layer-switcher");
                return { dock: r(d), switcher: sw && r(sw), swDir: sw && getComputedStyle(sw).flexDirection, tabs: [...d.querySelectorAll(".dock-layer-tab")].map(r), face: r(d.querySelector(".dock-face.is-active")),
                    tabsRun: getComputedStyle(document.querySelector("[data-testid=tabs] .dock-layer--full")).overflowX };
            })));
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
