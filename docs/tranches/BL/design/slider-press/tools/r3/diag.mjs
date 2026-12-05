// diag.mjs <engine> <port> <out.json> <label>: the painted seam on v held, under reduced motion,
// with one style injected per variant, to find which compositing path rounds differently. One
// browser, a context per variant and scheme, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const [engineName, port, out, label] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const painted = (buf) => { const p = PNG.sync.read(buf); const s = [0, 0, 0]; let n = 0; for (let i = 0; i < p.data.length; i += 4) { s[0] += p.data[i]; s[1] += p.data[i + 1]; s[2] += p.data[i + 2]; n++; } return s.map((v) => +(v / n).toFixed(2)); };
const variants = {
    asBuilt: "",
    fillMaskOpaque: `.glass-slider .slider-range::before { mask-image: linear-gradient(#000, #000); }`,
    fillMaskThumbColour: `.glass-slider .slider-range::before { mask-image: linear-gradient(var(--slider-thumb-bg, #000), var(--slider-thumb-bg, #000)); }`,
};
const results = [];
const browser = await engine.launch({ headless: true });
try {
    for (const [name, css] of Object.entries(variants)) for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`);
            await page.waitForFunction(() => window.__crReady === true);
            await page.evaluate((css) => { const st = document.createElement("style"); st.textContent = css; document.head.append(st); document.querySelector('[data-name="v"]').scrollIntoView({ block: "center" }); }, css);
            await sleep(200);
            const tb = await page.locator('[data-name="v"] .slider-thumb').boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
            await sleep(300);
            await page.mouse.down();
            await sleep(400);
            const box = await page.evaluate(() => { const r = document.querySelector('[data-name="v"] .glass-slider'); const f = r.querySelector(".slider-range").getBoundingClientRect(); const t = r.querySelector(".slider-thumb").getBoundingClientRect(); return { f: { x: Math.max(f.x + f.height, t.x - 40), y: f.y + f.height / 2 - 3, width: 16, height: 6 }, t: { x: t.x + t.width / 2 - 3, y: t.y + t.height / 2 - 3, width: 6, height: 6 } }; });
            const fill = painted(await page.screenshot({ clip: box.f })), thumb = painted(await page.screenshot({ clip: box.t }));
            await page.mouse.up();
            const row = { variant: name, scheme, fill, thumb, seam: +Math.hypot(fill[0] - thumb[0], fill[1] - thumb[1], fill[2] - thumb[2]).toFixed(2) };
            results.push(row); console.log(JSON.stringify(row));
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(results, null, 1));
