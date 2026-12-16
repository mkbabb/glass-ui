// static.mjs --dist <dir> --label <name> --engine chromium|webkit
// The critic's round-2 still reads. One headless browser, a context per page, closed in
// `finally`. For the solid strip at rest in a 320 px box, by `dir="ltr"`, `dir="rtl"` and
// CSS `direction: rtl` with no `dir` (cssdir), light and dark: the columns where the red
// reaches half its strength, from each physical edge, and how many columns show it; and
// whether the strip matches `:dir(rtl)` and its computed direction.
// Writes critique-r2/readings/static-<label>-<engine>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const DIST = resolve(arg("dist"));
const LABEL = arg("label", "x");
const ENGINE = arg("engine", "chromium");
const OUT = resolve(HERE, `../readings/static-${LABEL}-${ENGINE}.json`);
const cover = (d, i) => Math.max(0, Math.min(1, (d[i] - d[i + 1]) / 170));
const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[ENGINE].launch({ headless: true });
const out = { label: LABEL, engine: ENGINE, version: browser.version(), cells: [] };
try {
    for (const which of ["glide-ltr", "glide-rtl", "cssdir"]) {
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1, colorScheme: scheme });
            try {
                const page = await ctx.newPage();
                await page.goto(`${base}/?c=crit2&which=${which}${scheme === "dark" ? "&scheme=dark" : ""}`);
                await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
                await page.waitForTimeout(300);
                const g = await page.evaluate(() => window.__crit.read());
                const png = PNG.sync.read(await page.screenshot());
                const s = g.strip;
                const y = Math.round(s.y + s.h / 2);
                const row = [];
                for (let x = Math.round(s.x); x < Math.round(s.x + s.w); x++) row.push(cover(png.data, (png.width * y + x) * 4));
                const lit = row.filter((c) => c >= 0.5).length;
                const first = row.findIndex((c) => c >= 0.5);
                const last = row.length - 1 - [...row].reverse().findIndex((c) => c >= 0.5);
                const cell = { which, scheme, overflow: g.overflow, dirMatch: g.dirMatch, direction: g.direction, scrollLeft: s.sl, width: s.w,
                    fadeStart: g.fadeStart, fadeEnd: g.fadeEnd, lit, fromLeft: first, fromRight: first < 0 ? -1 : row.length - 1 - last };
                out.cells.push(cell);
                console.log(`${ENGINE} ${which} ${scheme}: :dir(rtl)=${g.dirMatch} direction=${g.direction} overflow=${g.overflow} scroll=${s.sl} fade(start,end)=${g.fadeStart},${g.fadeEnd} lit ${lit}/${row.length} from left ${first} from right ${cell.fromRight}`);
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
    server.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
    console.log("wrote", OUT);
}
