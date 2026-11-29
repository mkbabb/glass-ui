// abort-check.mjs <dist-demo> <dist-demo> ... --out <file.json>
// Does a hover on the Select trigger or the toggle tile abort the page in Playwright
// WebKit, per tree? Serves each built tree on a local port, opens the witness page
// (light and dark, plain ground), hovers the two hosts, and records a page crash.
// One browser; a new context per tree and scheme, closed in a finally; servers stopped.
import { webkit } from "playwright";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, resolve } from "node:path";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const outI = args.indexOf("--out");
const out = args[outI + 1];
const trees = args.filter((a, i) => i !== outI && i !== outI + 1);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const serve = (root) => new Promise((ok) => {
    const s = createServer(async (req, res) => {
        let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
        if (p.endsWith("/")) p += "index.html";
        let f = join(root, p);
        try { if (!(await stat(f)).isFile()) f = join(root, "index.html"); } catch { f = join(root, "index.html"); }
        res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
        res.end(await readFile(f));
    });
    s.listen(0, "127.0.0.1", () => ok(s));
});
const report = { trees: {} };
const servers = [];
const browser = await webkit.launch({ headless: true });
try {
    report.version = browser.version();
    for (const t of trees) {
        const s = await serve(resolve(t)); servers.push(s);
        const url = `http://127.0.0.1:${s.address().port}`;
        report.trees[t] = {};
        for (const m of ["light", "dark"]) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            const row = { crashed: false, at: null };
            try {
                const page = await ctx.newPage();
                page.on("crash", () => { row.crashed = true; });
                await page.goto(`${url}/?sp=1&m=${m}&g=plain`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
                for (const w of ["select", "tile"]) {
                    const b = await page.locator(`[data-w="${w}"]`).first().boundingBox();
                    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
                    await sleep(700);
                    if (row.crashed) { row.at = w; break; }
                    await page.mouse.move(2, 2); await sleep(300);
                }
            } catch (e) {
                row.error = String(e).slice(0, 160);
            } finally {
                await ctx.close().catch(() => {});
            }
            report.trees[t][m] = row;
        }
    }
} finally {
    await browser.close();
    for (const s of servers) s.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log(JSON.stringify(report));
