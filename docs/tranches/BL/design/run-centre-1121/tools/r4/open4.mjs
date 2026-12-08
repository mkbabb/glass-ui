// open4.mjs <chromium|webkit> <out.json> [context,...]: round 4's reading of the run at a morph's
// end. The critic's page (tools/critic-r3/page, built by build.sh into trees/c1/c4page-dist-<ref>)
// mounted folded with page k current (the first, the middle, the last), then opened with
// `__dock.expand()`, as round 1's `open` cell (tools/probe.mjs) did. Each frame for 1.4 s reads the
// run's offset, the current seat's centre from the port's and whether the dock is morphing. A
// FLIP is a frame whose offset moves and whose next frame puts it back. One browser per run, a
// context per cell, each closed in a finally; the browser closed in a finally. Served through route.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const TREES = (process.env.TREES ?? "r4-1,r4f-1").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "dark-390-coarse-full,light-390-fine-full,dark-1440-fine-full").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REPEAT = Number(process.env.REPEAT ?? 2);

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

async function cell(browser, tree, name, k, n) {
    const o = optionsOf(name);
    const dist = join(TREE, `c4page-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?scheme=${o.scheme}&cell=site&n=${n}&cur=${k}&mount=closed`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.evaluate(() => window.__dock.keepOpen());
        await sleep(400);
        const frames = await page.evaluate(
            () =>
                new Promise((resolve) => {
                    const d = document.querySelector('[data-testid="dock"]');
                    const run = d.querySelector(".dock-run");
                    const read = () => {
                        const rb = run.getBoundingClientRect();
                        const cur = run.querySelector('[aria-current="true"]');
                        const b = cur?.getBoundingClientRect();
                        return [
                            +performance.now().toFixed(1),
                            +run.scrollLeft.toFixed(2),
                            b ? +(b.left + b.width / 2 - (rb.left + rb.width / 2)).toFixed(2) : null,
                            d.hasAttribute("data-morphing") ? 1 : 0,
                        ];
                    };
                    const frames = [];
                    const t0 = performance.now();
                    const step = () => {
                        frames.push(read());
                        if (performance.now() - t0 < 1400) requestAnimationFrame(step);
                        else resolve(frames);
                    };
                    requestAnimationFrame(step);
                    window.__dock.expand();
                }),
        );
        const errors = await page.evaluate(() => window.__errors);
        const flips = [];
        for (let i = 1; i < frames.length - 1; i++) {
            const [a, b, c] = [frames[i - 1][1], frames[i][1], frames[i + 1][1]];
            if (b !== a && c === a) flips.push({ i, from: a, to: b, morph: frames[i][3] });
        }
        const last = frames.at(-1);
        return { tree, cell: `open-${k}`, pos: last[1], end: last[2], flips, errors, frames };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
try {
    for (const name of contexts) {
        const n = name.includes("-1440-") ? 12 : 10;
        const rows = [];
        for (let rep = 0; rep < REPEAT; rep++)
            for (const tree of TREES)
                for (const k of [1, Math.ceil(n / 2), 5, n].filter((v, i, a) => a.indexOf(v) === i)) {
                    try {
                        rows.push({ rep, ...(await cell(browser, tree, name, k, n)) });
                    } catch (e) {
                        rows.push({ rep, tree, cell: `open-${k}`, error: String(e).slice(0, 300) });
                    }
                }
        result.cells[name] = rows;
        process.stdout.write(`${name} done\n`);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result));
for (const [name, rows] of Object.entries(result.cells))
    for (const r of rows)
        console.log(`${name} ${r.tree} ${r.cell} rep${r.rep}: ${r.error ?? `end ${r.end} pos ${r.pos} flips ${r.flips.map((f) => `${f.from}->${f.to}@${f.i}${f.morph ? "m" : ""}`).join(" ") || "none"} errors ${r.errors.length}`}`);
