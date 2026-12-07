// quieton.mjs <out.json>: a pressed (on) quiet Button and an off one, at rest, under the pointer and held
// down, on the lane's own base and cure builds of the press page (trees/{base,cure}/w-dist). Chromium,
// light, reduced motion (so the squish is off and the fill is the whole answer).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees";
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = {};
const browser = await pw.chromium.launch({ headless: true });
try {
    for (const tree of ["base", "cure"]) {
        const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 }, reducedMotion: "reduce" });
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREES, tree, "w-dist", p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            await page.goto(`http://${tree}.test/w/?c=press`);
            await page.waitForFunction(() => window.__ready === true || window.__error);
            const res = {};
            for (const id of ["b-quiet-on", "b-quiet-off"]) {
                const el = page.locator(`#${id}`);
                const read = () => el.evaluate((e) => `${e.getAttribute("aria-pressed")} ${getComputedStyle(e).backgroundColor}`);
                await page.mouse.move(5, 5);
                await sleep(300);
                const rest = await read();
                await el.hover();
                await sleep(300);
                const hover = await read();
                await page.mouse.down();
                await sleep(300);
                const down = await read();
                await page.mouse.move(5, 5);
                await page.mouse.up();
                await sleep(300);
                res[id] = { rest, hover, down };
            }
            out[tree] = res;
            await page.close();
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
