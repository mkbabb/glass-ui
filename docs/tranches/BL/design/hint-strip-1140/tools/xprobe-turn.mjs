// xprobe-turn.mjs --engine chromium|webkit: whether turning an ancestor's direction, by a
// `dir` attribute (section a) or by a CSS `direction` (section b), starts a transition on
// `left` for an unpositioned box that sets `left: 0` then `inset-inline-start: 1px`, and
// whether the box moves. One headless browser, one context, closed in `finally`.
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
        await page.goto(`http://127.0.0.1:${server.address().port}/turn.html`);
        await page.waitForTimeout(200);
        const pad = () => page.evaluate(() => ["pa", "pb"].map((id) => { const el = document.getElementById(id); return getComputedStyle(el).left + "@" + el.getBoundingClientRect().left; }).join(","));
        const before = await pad();
        await page.evaluate(() => { document.getElementById("a").dir = "rtl"; document.getElementById("b").classList.add("rtl"); });
        await page.waitForTimeout(200);
        const after = await pad();
        await page.evaluate(() => { document.getElementById("a").dir = "ltr"; document.getElementById("b").classList.remove("rtl"); });
        await page.waitForTimeout(200);
        console.log(engine, browser.version(), JSON.stringify({ before, after, back: await pad(), log: await page.evaluate(() => window.log) }));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
    server.close();
}
