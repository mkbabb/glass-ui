// film.mjs (critic round 2: TREES and QUERY from the environment) <chromium|webkit> <outdir> [scheme]: the dock at set values of T through an
// expand and a fold (the spring gated, `--dock-morph-t` written), each tree, stacked into
// one PNG per tree and direction. One browser; a context per tree, closed in a finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, outdir, scheme = "light"] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TS = [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1];
const GATE = () => {
    const raf = window.requestAnimationFrame.bind(window);
    window.__gate = false;
    window.__q = [];
    window.requestAnimationFrame = (cb) => (window.__gate ? (window.__q.push(cb), 0) : raf(cb));
    window.__open = () => {
        window.__gate = false;
        const q = window.__q;
        window.__q = [];
        raf((t) => q.forEach((cb) => cb(t)));
    };
};
function stack(bufs, out) {
    const imgs = bufs.map((b) => PNG.sync.read(b));
    const W = Math.max(...imgs.map((i) => i.width)), H = imgs.reduce((s, i) => s + i.height, 0);
    const o = new PNG({ width: W, height: H });
    let y0 = 0;
    for (const im of imgs) {
        for (let y = 0; y < im.height; y++) im.data.copy(o.data, ((y0 + y) * W) * 4, y * im.width * 4, (y + 1) * im.width * 4);
        y0 += im.height;
    }
    writeFileSync(out, PNG.sync.write(o));
}
const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
try {
    for (const tree of (process.env.TREES ?? "base,c2top").split(",")) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: "no-preference" });
        try {
            await ctx.route("http://page.local/**", async (route) => {
                const u = new URL(route.request().url());
                let p = u.pathname.replace(/^\/page\//, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `cpage-dist-${tree}`, p);
                if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
            });
            const page = await ctx.newPage();
            await page.addInitScript(GATE);
            await page.goto(`http://page.local/page/?cell=site&scheme=${scheme}${process.env.QUERY ? `&${process.env.QUERY}` : ""}`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
            await sleep(900);
            // The clip: the open pair's box, read once open.
            await page.evaluate(() => window.__dock.expand());
            await sleep(1500);
            const b = await page.evaluate(() => {
                const r = document.querySelector('[data-testid="dock"]').getBoundingClientRect();
                return { x: Math.floor(r.left - 16), y: Math.floor(r.top - 16), width: Math.ceil(r.width + 32), height: Math.ceil(r.height + 32) };
            });
            await page.evaluate(() => window.__dock.collapse());
            await sleep(1500);
            for (const dir of ["expand", "collapse"]) {
                const shots = [await page.screenshot({ clip: b })];
                await page.evaluate((dir) => {
                    window.__gate = true;
                    window.__dock[dir]();
                }, dir);
                await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
                for (const T of TS) {
                    // T runs 0 folded to 1 open; a fold's scalar is 1 - T.
                    const mt = dir === "expand" ? T : 1 - T;
                    await page.evaluate((mt) => document.querySelector('[data-testid="dock"]').style.setProperty("--dock-morph-t", String(mt)), mt);
                    shots.push(await page.screenshot({ clip: b }));
                }
                await page.evaluate(() => window.__open());
                await sleep(1500);
                shots.push(await page.screenshot({ clip: b }));
                stack(shots, join(outdir, `film-${engine}-${scheme}-${tree}-${dir}${process.env.TAG ?? ""}.png`));
            }
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
