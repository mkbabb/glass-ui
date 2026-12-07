// restcorner.mjs <chromium|webkit> <out.json>: a folded card or rounded capsule dock at
// rest, and its twin (no capsule): the root's corner and cast against the dock plate's
// corner, and whether the root carries data-persistent. Pages as expandpress.mjs. One
// browser, a new context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic";
const DIST = { head: join(T, "lpage-dist"), base: join(T, "ref-base", "lpage-dist") };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

const READ = () => {
    const one = (id) => {
        const d = document.querySelector(`[data-testid="${id}"]`);
        const plate = d.querySelector(":scope > .dock-plate");
        const cs = getComputedStyle(d);
        const ps = plate ? getComputedStyle(plate) : null;
        const b = d.getBoundingClientRect();
        return {
            box: [Math.round(b.width), Math.round(b.height)],
            collapsed: d.classList.contains("collapsed"),
            persistent: d.hasAttribute("data-persistent"),
            rootCorner: [cs.borderTopLeftRadius, cs.borderTopRightRadius],
            rootCast: cs.boxShadow.slice(0, 60),
            plateCorner: ps ? [ps.borderTopLeftRadius, ps.borderTopRightRadius] : null,
        };
    };
    return { dock: one("dock"), twin: one("twin") };
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = { engine, version: browser.version(), cells: [] };
try {
    for (const tree of ["base", "head"])
        for (const shape of ["card", "rounded"]) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
            try {
                await ctx.route("http://page.local/**", async (route) => {
                    const u = new URL(route.request().url());
                    let p = u.pathname.replace(/^\/page\//, "");
                    if (!p || p.endsWith("/")) p += "index.html";
                    const f = join(DIST[tree], p);
                    if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                    return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
                });
                const page = await ctx.newPage();
                await page.goto(`http://page.local/page/?cell=site&shape=${shape}`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
                await page.waitForTimeout(400);
                const r = await page.evaluate(READ);
                results.cells.push({ tree, shape, ...r });
                console.log(`${engine} ${tree} ${shape}: dock ${JSON.stringify(r.dock)} | twin ${JSON.stringify(r.twin)}`);
            } finally {
                await ctx.close();
            }
        }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
