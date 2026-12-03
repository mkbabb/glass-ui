// probe-embed.mjs (repin-leave round 7) <dist/gh-pages dir> <label> <out.jsonl>: keyframes'
// embed-weight reading (test/e2e/embed-weight.spec.mjs on its kf62g line), taken the same way:
// the embed at 390x390 (dpr 2, touch), `#/cube?skin=daraksha`, the die drawn, 500 ms, then the
// decoded bytes of every stylesheet the page fetched and the count of inlined font faces. The
// spec's bound is under 400,000 bytes. One headless Chromium, one context; both and the static
// server closed in finally.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { appendFileSync } from "node:fs";

const [dist, label, out] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".wasm": "application/wasm" };
const server = http.createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = path.join(dist, url);
    if (!file.startsWith(dist)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
    browser = await chromium.launch({ headless: true });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    try {
        const page = await ctx.newPage();
        await page.goto(`${base}/embed/index.html#/cube?skin=daraksha`);
        await page.waitForSelector(".cube", { timeout: 20000 });
        await page.waitForTimeout(500);
        const r = await page.evaluate(() => {
            let inlined = 0;
            for (const sheet of document.styleSheets) {
                let rules;
                try { rules = sheet.cssRules; } catch { continue; }
                const walk = (list) => {
                    for (const rule of list) {
                        if (rule instanceof CSSFontFaceRule && /data:/.test(rule.style.getPropertyValue("src"))) inlined++;
                        if (rule.cssRules) walk(rule.cssRules);
                    }
                };
                walk(rules);
            }
            const sheets = performance.getEntriesByType("resource").filter((e) => /\.css(\?|$)/.test(e.name)).map((e) => ({ name: e.name.replace(location.origin, ""), bytes: e.decodedBodySize }));
            return { inlined, css: sheets.reduce((n, s) => n + s.bytes, 0), sheets };
        });
        appendFileSync(out, JSON.stringify({ label, ...r, bound: 400000, under: r.css < 400000 }) + "\n");
        console.log(label, r.css, r.inlined);
    } finally {
        await ctx.close();
    }
} finally {
    await browser?.close();
    server.close();
}
