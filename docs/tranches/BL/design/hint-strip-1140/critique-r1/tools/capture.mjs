// capture.mjs --engine chromium|webkit
// The critic's round-1 capture: the solid strip under dir="rtl" at rest (scrolled to its
// start), on the stack and on the cure, light scheme. One headless browser, a context per
// build, each closed in `finally`; the servers stopped on exit. Writes
// critique-r1/readings/rtl-rest-<build>-<engine>.png.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const LANE = resolve(HERE, "../..");
const { serve } = await import(join(LANE, "tools/serve.mjs"));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const engine = process.argv[process.argv.indexOf("--engine") + 1] ?? "chromium";

const servers = {};
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    for (const b of ["stack", "cure"]) {
        servers[b] = await serve(join(LANE, `trees/crit-dist-${b}`));
        const ctx = await browser.newContext({ viewport: { width: 900, height: 640 }, deviceScaleFactor: 2, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${servers[b].address().port}/?c=crit&which=paint-rtl`);
            await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
            await new Promise((r) => setTimeout(r, 500));
            const r = await page.evaluate(() => {
                const q = document.querySelector(".segmented-tabs").getBoundingClientRect();
                return { x: q.x, y: q.y, w: q.width, h: q.height };
            });
            const png = await page.screenshot({ clip: { x: r.x - 8, y: r.y - 8, width: r.w + 16, height: r.h + 16 } });
            writeFileSync(join(LANE, `critique-r1/readings/rtl-rest-${b}-${engine}.png`), png);
        } finally {
            await ctx.close();
        }
    }
} finally {
    if (browser) await browser.close();
    for (const s of Object.values(servers)) s.close();
}
console.log("captured");
