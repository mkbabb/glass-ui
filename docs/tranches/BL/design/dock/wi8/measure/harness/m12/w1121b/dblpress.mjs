// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// [round 3 copy] Page: trees/stack/ref-<TREE>/lpage-dist (TREE, default head), the critic's page.
// dblpress.mjs <chromium|webkit> <out.json>: the critic's round-2 read of two quick presses
// on a folded press dock (expand=press, place=end): the first opens the dock, the second
// lands where the first did, `gap` ms later, while the capsule comes in under the pointer.
// Points: 18 px inside the folded dock's trailing end (the capsule's end at T 0) and, as
// the control, 18 px inside its leading end (a run seat). Seats: trig=popover (the
// landing's page: `music` a PopoverTrigger) and trig=dropdown (`music` a DockTrigger for a
// DropdownMenu). Page: trees/critic2/cpage-dist. Each cell reads, at the second press,
// what is under the pointer, the capsule's opacity and the scalar; after, the capsule's
// and the run's click counts, and whether the popover or the menu opened. One browser per
// run, a new context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const DIST = `${process.env.W12_TREE}/ref-${process.env.TREE ?? "head"}/lpage-dist`;
const CTXS = (process.env.CTXS ?? "light-1440-full,dark-390-full").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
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

const AT = ([x, y]) => {
    const d = document.querySelector('[data-testid="dock"]');
    const cap = d.querySelector(".dock-capsule:not([data-copy])");
    const under = document.elementFromPoint(x, y);
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        t: getComputedStyle(d).getPropertyValue("--dock-expand-t").trim(),
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
        capsuleOpacity: cap ? getComputedStyle(cap).opacity : null,
    };
};

async function cell(browser, trig, ctxName, end, gap) {
    const { scheme, options } = ctxOf(ctxName);
    const ctx = await browser.newContext(options);
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(DIST, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?cell=site&place=end&expand=press&trig=${trig}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator('[data-testid="dock"]').boundingBox();
        const x = Math.round(end === "trailing" ? box.x + box.width - 18 : box.x + 18);
        const y = Math.round(box.y + box.height / 2);
        await page.mouse.move(x, y, { steps: 3 });
        await sleep(150);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(gap);
        const at = await page.evaluate(AT, [x, y]);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(700);
        const res = await page.evaluate(() => ({
            capsuleClicks: window.__presses(),
            runClicks: window.__runPresses(),
            menuOpened: window.__menuOpened(),
            popoverShown: !!document.querySelector('[data-testid="pop"]'),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            errors: window.__errors,
        }));
        return { trig, ctx: ctxName, end, gap, point: [x, y], atSecond: at, ...res };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), cells: [] };
try {
    for (const c of CTXS)
        for (const trig of ["popover", "dropdown"])
            for (const [end, gap] of [["trailing", 30], ["trailing", 90], ["trailing", 160], ["leading", 90]]) {
                const tag = `${engine} ${c} ${trig} ${end} +${gap}`;
                try {
                    const r = await cell(browser, trig, c, end, gap);
                    results.cells.push(r);
                    const a = r.atSecond;
                    console.log(`${tag}: second press at ${a.posture} T=${a.t} under ${a.under} op ${a.capsuleOpacity} | capsule clicks ${r.capsuleClicks} run clicks ${r.runClicks} popover ${r.popoverShown} menu ${r.menuOpened}`);
                } catch (e) {
                    results.cells.push({ trig, ctx: c, end, gap, error: String(e).slice(0, 300) });
                    console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
