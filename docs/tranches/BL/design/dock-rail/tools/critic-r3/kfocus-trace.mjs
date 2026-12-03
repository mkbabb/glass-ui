// kfocus-trace.mjs <tree>: keyframes' dock shape under reduced motion in Chromium, opened, Back
// focused, then Escape; in the frame after, the first `.dock-persistent` focusable the
// collapse hands focus to, whether it sits in a fade's copy, and where focus stands. One
// browser, one context, both closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const tree = process.argv[2];
const dist = join("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/trees", tree, "slim-dist2");
const T = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
const browser = await pw.chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    try {
        await ctx.route(`http://${tree}.test/**`, (rt) => {
            let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": T[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
        });
        const page = await ctx.newPage();
        await page.goto(`http://${tree}.test/slim/?c=kdock`);
        await page.waitForFunction(() => window.__ready === true);
        await page.evaluate(() => window.__kd.expand());
        await page.waitForTimeout(500);
        await page.focus("[data-testid=kd] [aria-label=Back]");
        await page.keyboard.press("Escape");
        const r = await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => {
            const root = document.querySelector("[data-testid=kd]");
            const first = root.querySelector(".dock-persistent :is(button, [href], [tabindex])");
            done({
                firstInCopy: !!first?.closest("[data-copy]"),
                firstInert: !!first?.closest("[inert]"),
                firstHasInertAttr: !!first?.hasAttribute("inert"),
                persistentOrder: [...root.querySelectorAll(".dock-persistent")].map((el) => el.getAttribute("data-copy") || "real"),
                active: document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.tagName,
            });
        })));
        console.log(tree, JSON.stringify(r));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
