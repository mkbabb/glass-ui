// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// restcorner.mjs <chromium|webkit> <out.json>: a folded capsule dock at rest, and its twin
// (no capsule): the root's corners and cast against the dock plate's corners. The capsule
// critic's round-1 read, widened to the three shapes, horizontal (`site`) and vertical
// (`vert`), light and dark, 1440 x 900 and 390 x 844. Pages: trees/stack/ref-<tree>/lpage-dist
// (TREES, default r1,head). One browser per run, a new context per cell, each closed in a
// finally, the browser in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const STACK = process.env.W12_TREE;
const TREES = (process.env.TREES ?? "r1,head").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

const READ = () => {
    const corners = (cs) => [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
    const one = (id) => {
        const d = document.querySelector(`[data-testid="${id}"]`);
        const plate = d.querySelector(":scope > .dock-plate:not([data-copy])");
        const cs = getComputedStyle(d);
        const b = d.getBoundingClientRect();
        return {
            box: [+b.width.toFixed(1), +b.height.toFixed(1)],
            collapsed: d.classList.contains("collapsed"),
            morphing: d.hasAttribute("data-morphing"),
            persistent: d.hasAttribute("data-persistent"),
            rootCorner: corners(cs),
            rootCast: cs.boxShadow.slice(0, 48),
            plateCorner: plate ? corners(getComputedStyle(plate)) : null,
        };
    };
    return { dock: one("dock"), twin: one("twin") };
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), cells: [] };
try {
    for (const width of [1440, 390])
        for (const scheme of ["light", "dark"])
            for (const cell of ["site", "vert"])
                for (const shape of ["card", "rounded", "pill"])
                    for (const tree of TREES) {
                        const ctx = await browser.newContext({
                            viewport: width === 390 ? { width: 390, height: 844 } : { width: 1440, height: 900 },
                            colorScheme: scheme,
                        });
                        try {
                            await ctx.route("http://page.local/**", async (route) => {
                                const u = new URL(route.request().url());
                                let p = u.pathname.replace(/^\/page\//, "");
                                if (!p || p.endsWith("/")) p += "index.html";
                                const f = join(STACK, `ref-${tree}`, "lpage-dist", p);
                                if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                                return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
                            });
                            const page = await ctx.newPage();
                            await page.goto(`http://page.local/page/?cell=${cell}&shape=${shape}&scheme=${scheme}`);
                            await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
                            await page.waitForTimeout(400);
                            const r = await page.evaluate(READ);
                            results.cells.push({ tree, width, scheme, cell, shape, ...r });
                            const f = (x) => `root ${x.rootCorner.join(" ")} plate ${x.plateCorner?.join(" ")} ${x.collapsed ? "folded" : "open"}${x.persistent ? " persistent" : ""} box ${x.box.join("x")}`;
                            console.log(`${engine} ${width} ${scheme} ${cell} ${shape} ${tree}: dock ${f(r.dock)} | twin ${f(r.twin)}`);
                        } catch (e) {
                            results.cells.push({ tree, width, scheme, cell, shape, error: String(e).split("\n")[0] });
                            console.log(`${engine} ${width} ${scheme} ${cell} ${shape} ${tree}: ERROR ${String(e).split("\n")[0]}`);
                        } finally {
                            await ctx.close();
                        }
                    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
