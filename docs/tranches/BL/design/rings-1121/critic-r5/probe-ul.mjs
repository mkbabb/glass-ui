// critic-r5/probe-ul.mjs <engine> <out.json>: a destructive text Button's hover underline, each frame's
// text-decoration line and colour for 500 ms as the pointer enters, on w-dist-base5 and w-dist-cure5,
// motion on and Reduce Motion, light and dark. One browser; a context per cell; all closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit3";
const [engine = "chromium", outPath] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = {};
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) for (const tree of ["base5", "cure5"]) for (const rm of ["reduce", "no-preference"]) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 700 }, colorScheme: scheme, reducedMotion: rm });
        try {
            const dist = join(T, `w-dist-${tree}`);
            await ctx.route(`http://${tree}.test/**`, (rt) => { let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, ""); if (!p || p.endsWith("/")) p += "index.html"; const f = join(dist, p); return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" }); });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=c5${scheme === "dark" ? "&scheme=dark" : ""}`);
                await page.waitForFunction(() => window.__ready === true || window.__error);
                await page.mouse.move(2, 2); await sleep(500);
                const bb = await page.locator("#dt").boundingBox();
                await page.evaluate(() => { const t = document.getElementById("dt"); window.__rec = []; const t0 = performance.now(); const loop = () => { const cs = getComputedStyle(t); window.__rec.push([Math.round(performance.now() - t0), cs.textDecorationLine, cs.textDecorationColor, cs.color]); if (performance.now() - t0 < 500) requestAnimationFrame(loop); }; requestAnimationFrame(loop); });
                await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2);
                await sleep(650);
                const xs = await page.evaluate(() => window.__rec);
                const seq = (k) => xs.map((x) => x[k]).filter((v, i, a) => i === 0 || v !== a[i - 1]);
                out[`${tree}-${scheme}-${rm}`] = { frames: xs.length, line: seq(1), lineAt: xs.filter((x, i) => i && x[1] !== xs[i - 1][1]).map((x) => x[0]), decoColor: seq(2).length, color: seq(3).length };
            } finally { await page.close(); }
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); writeFileSync(outPath, JSON.stringify(out, null, 1)); }
