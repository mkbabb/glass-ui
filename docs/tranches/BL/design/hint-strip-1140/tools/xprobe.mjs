// xprobe.mjs --engine chromium|webkit: whether a scroll timeline on the physical x axis
// runs from the left under rtl, or from the inline start as `inline` does. One headless
// browser, one context, closed in `finally`. Prints the progress (0 to 1) of each
// timeline at the scroller's rest and at its far end, ltr and rtl.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const engine = process.argv[process.argv.indexOf("--engine") + 1] ?? "chromium";
const server = await serve(join(HERE, "xprobe"));
const browser = await pw[engine].launch({ headless: true });
try {
    const ctx = await browser.newContext();
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/index.html`);
        await page.waitForTimeout(200);
        const read = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll(".s")].map((s) => [s.id, Number(getComputedStyle(s.firstElementChild).getPropertyValue("--p")).toFixed(3) + " @" + s.scrollLeft])));
        const rest = await read();
        await page.evaluate(() => document.querySelectorAll(".s").forEach((s) => (s.scrollLeft = getComputedStyle(s).direction === "rtl" ? -800 : 800)));
        await page.waitForTimeout(200);
        const far = await read();
        console.log(engine, browser.version(), JSON.stringify({ rest, far }));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
    server.close();
}
