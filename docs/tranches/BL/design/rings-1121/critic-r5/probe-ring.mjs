// critic-r5/probe-ring.mjs <engine> <out.json>: a secondary Button's keyboard ring under Reduce Motion and
// with motion on, base5 and cure5, light and dark. No pointer is used: focus moves by Alt+Tab (WebKit's Tab
// skips buttons) or Tab, until #sec has it; each frame's outline colour and style is read as it comes and,
// on the next key, goes. One browser; a context per cell; all closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit3";
const [engine = "webkit", outPath] = process.argv.slice(2);
const KEY = engine === "webkit" ? "Alt+Tab" : "Tab";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function rec(page, act) {
    await page.evaluate(() => { const t = document.getElementById("sec"); window.__rec = []; const t0 = performance.now(); const loop = () => { const cs = getComputedStyle(t); window.__rec.push([Math.round(performance.now() - t0), cs.outlineColor, cs.outlineStyle]); if (performance.now() - t0 < 500) requestAnimationFrame(loop); }; requestAnimationFrame(loop); });
    await act();
    await sleep(650);
    const xs = await page.evaluate(() => window.__rec);
    const v = xs.map((x) => x[1]); const first = v[0], last = v[v.length - 1];
    return { frames: xs.length, mid: v.filter((x) => x !== first && x !== last).length, first, last, style: [xs[0][2], xs[xs.length - 1][2]] };
}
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
                await sleep(300);
                let n = 0;
                while (n < 12 && (await page.evaluate(() => document.activeElement?.nextElementSibling?.id !== "sec" && document.activeElement?.id !== "dq-tog"))) { await page.keyboard.press(KEY); n++; await sleep(150); }
                const before = await page.evaluate(() => document.activeElement?.id ?? "");
                const cell = { before, keys: n };
                cell.in = await rec(page, () => page.keyboard.press(KEY));
                cell.focused = await page.evaluate(() => [document.activeElement?.id ?? "", document.getElementById("sec").matches(":focus-visible")]);
                cell.out = await rec(page, () => page.keyboard.press(KEY));
                cell.after = await page.evaluate(() => document.activeElement?.id ?? "");
                out[`${tree}-${scheme}-${rm}`] = cell;
            } finally { await page.close(); }
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); writeFileSync(outPath, JSON.stringify(out, null, 1)); }
