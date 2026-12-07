// slim-equiv.mjs <chromium|webkit> <out.json>: the slim's witness. On the cure's page
// without the slim (page2-dist) and with it (page2-dist-slim), each overflowing-run and
// capsule cell is read at three scroll positions of its run, at rest and in a held
// mid-morph (data-morphing with the scalars written inline): the plate's four computed
// corners, the capsule plate's, and the run's clip-path. The two trees must read the same.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const [engine, out] = process.argv.slice(2);
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const CELLS = ["cut-h-cap", "cut-v-cap", "cut-h-plain", "cut-v-plain", "cap-card-h-none", "cap-pill-v-999", "cap-rounded-h-999"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Reads one scroll position after two frames, so the scroll-driven cap has taken it.
const READ = async (f) => {
    const dock = document.querySelector(".glass-dock");
    const run = dock.querySelector(".dock-layer--full");
    const plate = dock.querySelector(":scope > .dock-plate");
    const capP = dock.querySelector(".dock-capsule-plate");
    const r = (el) => { if (!el) return null; const c = getComputedStyle(el); return [c.borderStartStartRadius, c.borderStartEndRadius, c.borderEndStartRadius, c.borderEndEndRadius, c.scale, c.transformOrigin, c.translate].join(" | "); };
    const vertical = dock.classList.contains("vertical");
    const max = vertical ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth;
    if (vertical) run.scrollTop = max * f; else run.scrollLeft = max * f;
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    return { max, plate: r(plate), cap: r(capP), clip: getComputedStyle(run).clipPath };
};
const readAll = async (page) => {
    const o = {};
    for (const [k, f] of [["start", 0], ["mid", 0.5], ["end", 1]]) o[k] = await page.evaluate(READ, f);
    return o;
};
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), cells: {} };
try {
    for (const cell of CELLS) {
        res.cells[cell] = {};
        for (const dist of ["page2-dist", "page2-dist-slim"]) {
            const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
            try {
                await ctx.route("http://page.local/**", (route) => {
                    const p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
                    const f = join(T, dist, p);
                    return existsSync(f) ? route.fulfill({ status: 200, contentType: TYPES[extname(f)], body: readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
                });
                const page = await ctx.newPage();
                await page.goto(`http://page.local/page/?cell=${cell}`);
                await page.waitForFunction(() => window.__ready === true);
                await sleep(700);
                const rest = await readAll(page);
                await page.evaluate(() => {
                    const d = document.querySelector(".glass-dock");
                    d.setAttribute("data-morphing", "");
                    d.style.setProperty("--dock-size-scale", "0.6");
                    d.style.setProperty("--dock-expand-t", "0.4");
                    d.style.setProperty("--dock-morph-t", "0.4");
                });
                await sleep(100);
                const morph = await readAll(page);
                res.cells[cell][dist] = { rest, morph, errors: await page.evaluate(() => window.__errors) };
            } finally { await ctx.close(); }
        }
        const a = JSON.stringify(res.cells[cell]["page2-dist"]), b = JSON.stringify(res.cells[cell]["page2-dist-slim"]);
        res.cells[cell].same = a === b;
        console.log(cell, res.cells[cell].same ? "same" : "DIFFERS", "overflow", res.cells[cell]["page2-dist"].rest.mid.max);
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 2));
