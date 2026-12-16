// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// [round 2 copy] Pages: trees/stack/ref-<tree>/lpage-dist (TREES, default r1,head).
// expandpress.mjs <chromium|webkit> <out.json>: a press that lands on a folded capsule
// dock's trailing end while a hover opens it. The pointer comes onto the folded dock at
// its trailing end (4 px inside it), the hover opens the dock, and a mouse press (down,
// 40 ms, up) lands at the same point:
// - `sync`: `d` ms after the root first carries `data-morphing` (d = 0, 40, 80);
// - `arrive`: `t` ms after the pointer arrived (t = 120, 200, 280).
// Env: PLACE=centre|end (the page's placement), INSET (px inside the end, default 4),
// HOLD (ms between down and up, default 40), TREES, CTXS.
// The control presses the leading end (4 px inside it) at sync 0: a run seat under a press
// that began mid-morph, which the dock's click guard defers.
// Each cell reads, at the press: what is under the pointer, the capsule's opacity and
// visibility, and the posture; after: the clicks the capsule's seats counted (people=2:
// both seats count), the run's, the click's target, and whether a popover opened.
// Pages: trees/critic/lpage-dist (head) and trees/critic/ref-base/lpage-dist (base), served
// through route on a fake host. One browser per run, a new context per cell, each closed
// in a finally.
import { chromium, firefox, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic";
const STACK = process.env.W12_TREE;
const DIST = new Proxy({}, { get: (_, t) => join(STACK, `ref-${String(t)}`, "lpage-dist") });
const TREES = (process.env.TREES ?? "r1,head").split(",");
const CTXS = (process.env.CTXS ?? "light-1440-full,dark-1440-full,light-390-full,dark-1440-reduce").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const PLACE = process.env.PLACE ?? "centre";
const INSET = Number(process.env.INSET ?? 4);
const HOLD = Number(process.env.HOLD ?? 40);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ctxOf(name) {
    const [scheme, width, motion] = name.split("-");
    return {
        scheme,
        options: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
        },
    };
}

async function open(browser, tree, query, options) {
    const dist = DIST[tree];
    const ctx = await browser.newContext(options);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

const AT_PRESS = ([x, y]) => {
    const d = document.querySelector('[data-testid="dock"]');
    const cap = d.querySelector(".dock-capsule:not([data-copy])");
    const under = document.elementFromPoint(x, y);
    const cs = cap ? getComputedStyle(cap) : null;
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        t: getComputedStyle(d).getPropertyValue("--dock-expand-t").trim(),
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
        underInCapsule: !!under?.closest(".dock-capsule"),
        capsuleOpacity: cs?.opacity ?? null,
        capsuleVisibility: cs?.visibility ?? null,
        capsuleInert: cap ? cap.hasAttribute("inert") : null,
    };
};

async function cell(browser, tree, ctxName, end, mode, wait) {
    const { scheme, options } = ctxOf(ctxName);
    const { ctx, page } = await open(browser, tree, `cell=site&people=2&place=${PLACE}&scheme=${scheme}`, options);
    try {
        await page.evaluate(() => {
            window.__clicks = [];
            window.__morphAt = null;
            document.addEventListener(
                "click",
                (e) => window.__clicks.push(e.target.closest?.("[data-testid]")?.getAttribute("data-testid") ?? e.target.nodeName),
                true,
            );
            const d = document.querySelector('[data-testid="dock"]');
            new MutationObserver(() => {
                if (window.__morphAt === null && d.hasAttribute("data-morphing")) window.__morphAt = performance.now();
            }).observe(d, { attributes: true, attributeFilter: ["data-morphing"] });
        });
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator('[data-testid="dock"]').boundingBox();
        const x = Math.round(end === "trailing" ? box.x + box.width - INSET : box.x + INSET);
        const y = Math.round(box.y + box.height / 2);
        const folded = await page.evaluate(() => document.querySelector('[data-testid="dock"]').classList.contains("collapsed"));
        await page.mouse.move(x, y - 60, { steps: 2 });
        await page.mouse.move(x, y, { steps: 3 });
        const arrived = Date.now();
        if (mode === "sync") {
            await page.waitForFunction(() => window.__morphAt !== null, null, { timeout: 3000, polling: "raf" });
            if (wait) await sleep(wait);
        } else {
            await sleep(Math.max(0, wait - (Date.now() - arrived)));
        }
        const atPress = await page.evaluate(AT_PRESS, [x, y]);
        const pressAt = Date.now();
        await page.mouse.down();
        if (HOLD) await sleep(HOLD);
        await page.mouse.up();
        await sleep(500);
        const res = await page.evaluate(() => ({
            presses: window.__presses(),
            runPresses: window.__runPresses(),
            clicks: window.__clicks,
            popover: !!document.querySelector('[data-testid="pop"]'),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            errors: window.__errors,
        }));
        return { tree, ctx: ctxName, end, mode, wait, folded, point: [x, y], pressAfterArrivalMs: pressAt - arrived, atPress, ...res };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : engine === "firefox" ? firefox : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), place: PLACE, inset: INSET, hold: HOLD, cells: [] };
try {
    const PLAN = [
        ["trailing", "sync", 0],
        ["trailing", "sync", 40],
        ["trailing", "sync", 80],
        ["trailing", "arrive", 120],
        ["trailing", "arrive", 200],
        ["trailing", "arrive", 280],
        ["leading", "sync", 0],
    ];
    for (const c of CTXS)
        for (const tree of TREES)
            for (const [end, mode, wait] of PLAN) {
                const tag = `${engine} ${c} ${tree} ${end} ${mode} ${wait}`;
                try {
                    const r = await cell(browser, tree, c, end, mode, wait);
                    results.cells.push(r);
                    const a = r.atPress;
                    console.log(
                        `${tag}: capsule clicks ${r.presses} run clicks ${r.runPresses} targets ${JSON.stringify(r.clicks)} | at press ${a.posture} T=${a.t} under ${a.under} inCapsule ${a.underInCapsule} op ${a.capsuleOpacity} vis ${a.capsuleVisibility} inert ${a.capsuleInert} (${r.pressAfterArrivalMs} ms after arrival)`,
                    );
                } catch (e) {
                    results.cells.push({ tree, ctx: c, end, mode, wait, error: String(e).slice(0, 300) });
                    console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
