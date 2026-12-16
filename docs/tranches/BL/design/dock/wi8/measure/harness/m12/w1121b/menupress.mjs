// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// menupress.mjs <chromium|webkit> <out.json>: round 3's read of the critic's round-2 cells
// (critic/r2/menupress.mjs) on two trees, with one cell added. The page is the critic's
// (`trig=dropdown`: the capsule's last seat `music` is a DockTrigger for a DropdownMenu,
// which opens on pointerdown; `trig=select`: a DockTrigger for a Select; `trig=popover`:
// a PopoverTrigger, which opens on click), built over each tree's src at
// trees/stack/ref-<tree>/lpage-dist (TREES, default r2,head: round 2's head and this
// round's). The pointer comes onto the folded dock 18 px inside its trailing end
// (place=end), the hover opens the dock, and a mouse press (down, up at once) lands there
// `d` ms after the root first carries data-morphing (sync) or `t` ms after the pointer
// arrived (arrive). The added cell, `reaim`: 110 ms after data-morphing, the pointer moves
// 20 px up, then in one step onto the centre of `music` where it is drawn then, and presses, so
// the press is aimed at a seat already showing. Each cell reads at the press what is under
// the pointer, the capsule's opacity, the scalar and the root's `data-press-race`; after,
// whether the menu or popover opened and the capsule's click count. Reduce Motion has no
// morph, so its contexts read the arrive cells only. One browser per run, a new context
// per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const STACK = process.env.W12_TREE;
const TREES = (process.env.TREES ?? "r2,head").split(",");
const CTXS = (process.env.CTXS ?? "light-1440-full,dark-1440-full,light-390-full,dark-390-full,light-1440-reduce,dark-390-reduce").split(",");
const TRIGS = (process.env.TRIGS ?? "dropdown,select,popover").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const INSET = Number(process.env.INSET ?? 18);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ctxOf(name) {
    const [scheme, width, motion] = name.split("-");
    return {
        scheme,
        reduce: motion === "reduce",
        options: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
        },
    };
}

const AT_PRESS = ([x, y]) => {
    const d = document.querySelector('[data-testid="dock"]');
    const cap = d.querySelector(".dock-capsule:not([data-copy])");
    const under = document.elementFromPoint(x, y);
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        race: d.hasAttribute("data-press-race"),
        t: getComputedStyle(d).getPropertyValue("--dock-expand-t").trim(),
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
        underInCapsule: !!under?.closest(".dock-capsule"),
        capsuleOpacity: cap ? getComputedStyle(cap).opacity : null,
        capsuleInert: cap ? cap.hasAttribute("inert") : null,
    };
};

async function cell(browser, tree, trig, ctxName, mode, wait) {
    const { scheme, options } = ctxOf(ctxName);
    const dist = join(STACK, `ref-${tree}`, "lpage-dist");
    const ctx = await browser.newContext(options);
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
        await page.goto(`http://page.local/page/?cell=site&place=end&trig=${trig}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.evaluate(() => {
            window.__morphAt = null;
            const d = document.querySelector('[data-testid="dock"]');
            new MutationObserver(() => {
                if (window.__morphAt === null && d.hasAttribute("data-morphing")) window.__morphAt = performance.now();
            }).observe(d, { attributes: true, attributeFilter: ["data-morphing"] });
        });
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator('[data-testid="dock"]').boundingBox();
        const x = Math.round(box.x + box.width - INSET);
        const y = Math.round(box.y + box.height / 2);
        await page.mouse.move(x, y - 60, { steps: 2 });
        await page.mouse.move(x, y, { steps: 3 });
        const arrived = Date.now();
        let px = x;
        let py = y;
        if (mode === "sync" || mode === "reaim") {
            await page.waitForFunction(() => window.__morphAt !== null, null, { timeout: 3000, polling: "raf" });
            if (wait) await sleep(wait);
        } else {
            await sleep(Math.max(0, wait - (Date.now() - arrived)));
        }
        if (mode === "reaim") {
            await page.mouse.move(x, y - 20, { steps: 2 });
            const m = await page.locator('[data-testid="music"]').boundingBox();
            px = Math.round(m.x + m.width / 2);
            py = Math.round(m.y + m.height / 2);
            await page.mouse.move(px, py);
        }
        const atPress = await page.evaluate(AT_PRESS, [px, py]);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(700);
        const res = await page.evaluate(() => ({
            menuOpened: window.__menuOpened(),
            menuShown: !!document.querySelector('[data-testid="menu"], [role="listbox"]'),
            popoverShown: !!document.querySelector('[data-testid="pop"]'),
            capsuleClicks: window.__presses(),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            errors: window.__errors,
        }));
        return { tree, trig, ctx: ctxName, mode, wait, flip: [x, y], point: [px, py], dist: Math.round(Math.hypot(px - x, py - y)), atPress, ...res };
    } finally {
        await ctx.close();
    }
}

// A cell that has not ended in 60 s has wedged its browser (WebKit, 09:05 on 2026-12-07: a
// page.goto timeout, then a new context that never came): the cell reads as an error, and the
// browser is closed and a new one launched in its place, so one browser is open at a time.
const launch = () => (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
let browser = await launch();
const results = { engine, version: browser.version(), inset: INSET, cells: [] };
const WATCH = 60000;
async function guarded(fn) {
    let timer;
    const stuck = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`cell over ${WATCH} ms`)), WATCH); });
    try {
        return await Promise.race([fn(browser), stuck]);
    } catch (e) {
        if (String(e).includes(`cell over ${WATCH} ms`)) {
            await Promise.race([browser.close().catch(() => {}), new Promise((r) => setTimeout(r, 10000))]);
            browser = await launch();
        }
        throw e;
    } finally {
        clearTimeout(timer);
    }
}
try {
    const FULL = [["sync", 0], ["sync", 40], ["arrive", 120], ["arrive", 200], ["reaim", 110]];
    const REDUCE = [["arrive", 120], ["arrive", 200]];
    for (const c of CTXS)
        for (const tree of TREES)
            for (const trig of TRIGS)
                for (const [mode, wait] of ctxOf(c).reduce ? REDUCE : FULL) {
                    const tag = `${engine} ${c} ${tree} ${trig} ${mode} ${wait}`;
                    try {
                        const r = await guarded((b) => cell(b, tree, trig, c, mode, wait));
                        results.cells.push(r);
                        const a = r.atPress;
                        console.log(`${tag}: at press ${a.posture} race ${a.race} T=${a.t} under ${a.under} op ${a.capsuleOpacity} d ${r.dist} | menu ${r.menuOpened} shown ${r.menuShown} popover ${r.popoverShown} clicks ${r.capsuleClicks}`);
                    } catch (e) {
                        results.cells.push({ tree, trig, ctx: c, mode, wait, error: String(e).slice(0, 300) });
                        console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                    }
                }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
