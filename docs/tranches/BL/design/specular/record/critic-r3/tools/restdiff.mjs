// restdiff.mjs (round 2's harness/r2/restdiff.mjs with the page as a flag) --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--sp 1|3] [--grounds ...]
// The whole witness page at rest, base against cure, pixel by pixel (a pixel differs when
// any channel differs by more than 2 levels), with the differing pixels counted per
// measured host. One browser; one context per ground and tree, closed in a finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const sp = flag("--sp", "1");
const out = flag("--out");
const grounds = flag("--grounds", "dark-busy,dark-plain,light-busy,light-plain").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const report = { engine, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        const shots = {}; let rects = [];
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            try {
                const page = await ctx.newPage();
                await page.goto(`${urls[tree]}/?sp=${sp}&m=${m}&g=${g}`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
                await page.mouse.move(2, 2);
                await sleep(1200);
                shots[tree] = PNG.sync.read(await page.screenshot({ animations: "allow" }));
                if (tree === "base") rects = await page.evaluate(() => [...document.querySelectorAll("[data-w]")].map((e) => { const b = e.getBoundingClientRect(); return [e.dataset.w, b.x, b.y, b.width, b.height]; }));
            } finally {
                await ctx.close();
            }
        }
        const a = shots.base; const b = shots.cure; let changed = 0; const perW = {};
        for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
            const i = (y * a.width + x) * 4;
            if (Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2])) > 2) {
                changed++;
                const hit = rects.find(([, rx, ry, rw, rh]) => x / 2 >= rx && x / 2 <= rx + rw && y / 2 >= ry && y / 2 <= ry + rh);
                const k = hit ? hit[0] : "(page)"; perW[k] = (perW[k] ?? 0) + 1;
            }
        }
        report.grounds[key] = { changed, pixels: a.width * a.height, perW };
        console.log(key, changed);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
