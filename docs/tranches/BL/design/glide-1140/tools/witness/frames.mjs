// frames.mjs <state> <writerHz> <hz> [reduced]: prints one stream run's frames and glides
// from the witness page, for reading a cell's frames one by one. Run through the guard.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { chromium } from "playwright";

const trees = new URL("../../trees", import.meta.url).pathname;
const [state, hzW, hz, reduced] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = createServer(async (req, res) => {
    const u = new URL(req.url, "http://x");
    const [, st, ...rest] = u.pathname.split("/");
    try {
        const b = await readFile(join(trees, `harness-${st}`, rest.join("/") || "harness.html"));
        res.writeHead(200, { "content-type": TYPES[extname(u.pathname)] ?? "application/octet-stream" });
        res.end(b);
    } catch {
        res.writeHead(404);
        res.end();
    }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/${state}/harness.html?v=20`);
        await page.waitForSelector("body[data-ready]");
        const iv = 1000 / Number(hzW);
        const writes = [];
        for (let k = 0; k * iv <= 600; k++) writes.push([k * iv, 20 + 0.05 * (k + 1) * iv]);
        const r = await page.evaluate((s) => window.__run(s), { writes, hz: Number(hz), until: 600 });
        const x0 = await page.evaluate(() => [window.__x(0), window.__x(100), window.__x(20)]);
        console.log("X0 X100 X20", x0);
        for (const [t, x] of r.frames) console.log(t.toFixed(2), x.toFixed(2));
        for (const g of r.glides) console.log("glide", g.t.toFixed(2), g.v.toFixed(3), g.ms, g.easing, g.pace);
        const parts = await page.evaluate(() =>
            [...document.querySelector(".glass-slider").querySelectorAll("*")]
                .filter((e) => getComputedStyle(e).transitionProperty.includes("translate"))
                .map((e) => `${e.className} | ${getComputedStyle(e).transitionProperty} | ${getComputedStyle(e).transitionDuration}`),
        );
        console.log(parts.join("\n"));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
    server.close();
}
