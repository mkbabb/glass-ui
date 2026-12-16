// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// Copied for the 11.2.1 landing's third part from the part-two critic's round-3 probe; the
// trees are this seat's scratch tree's page builds (cpage-<tree>-dist): base (63f2dc716) and head.
// holdpress.mjs <chromium|webkit> <out.json>: the critic's round-3 read. The dock sits in a
// wrapper sized to its content at the end of its row (place=hold, the README's form for a
// dock held at an edge), so the open capsule lands where the folded dock's trailing end
// stood. The pointer comes onto the folded dock 18 px inside its trailing end, the hover
// opens it, and a mouse press (down, up at once) lands there `d` ms after the root first
// carries `.expanded` (flip), or `t` ms after the pointer arrived (arrive). Reads at the
// press: what is under the pointer, the capsule's opacity and filter, the root's race mark
// and morph; after: whether the capsule's menu, list or popover opened and its clicks.
// Trees r2 (round 2's head) and head (round 3's), each page built in trees/critic3. One
// browser per run, a new context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const T = process.env.W12_TREE;
const TREES = (process.env.TREES ?? "base,head").split(",");
const CTXS = (process.env.CTXS ?? "light-1440-full,dark-1440-full,light-390-full,dark-390-full,light-1440-reduce,dark-1440-reduce,light-390-reduce,dark-390-reduce").split(",");
const TRIGS = (process.env.TRIGS ?? "dropdown,select,popover").split(",");
const PLACE = process.env.PLACE ?? "hold";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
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
    const music = d.querySelector('[data-testid="music"]');
    const under = document.elementFromPoint(x, y);
    const cs = (el) => (el ? getComputedStyle(el) : null);
    return {
        sinceFlip: window.__flipAt == null ? null : Math.round(performance.now() - window.__flipAt),
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        race: d.hasAttribute("data-press-race"),
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
        underInCapsule: !!under?.closest(".dock-capsule"),
        capsuleOpacity: cap ? cs(cap).opacity : null,
        capsuleFilter: cap ? cs(cap).filter : null,
        musicFilter: music ? cs(music).filter : null,
        musicOpacity: music ? cs(music).opacity : null,
        capsulePE: cap ? cs(cap).pointerEvents : null,
        anims: document.getAnimations().filter((a) => a.playState === "running").length,
    };
};

async function cell(browser, tree, trig, ctxName, mode, wait) {
    const { scheme, options } = ctxOf(ctxName);
    const dist = join(T, `cpage-${tree}-dist`);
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
        await page.goto(`http://page.local/page/?cell=site&place=${PLACE}&trig=${trig}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.evaluate(() => {
            window.__flipAt = null;
            window.__settleAt = null;
            const d = document.querySelector('[data-testid="dock"]');
            new MutationObserver(() => {
                if (window.__flipAt === null && d.classList.contains("expanded")) window.__flipAt = performance.now();
                if (window.__flipAt !== null && window.__settleAt === null && !d.hasAttribute("data-morphing") && d.classList.contains("expanded")) window.__settleAt = performance.now();
            }).observe(d, { attributes: true, attributeFilter: ["class", "data-morphing"] });
        });
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator('[data-testid="dock"]').boundingBox();
        const x = Math.round(box.x + box.width - 18);
        const y = Math.round(box.y + box.height / 2);
        await page.mouse.move(x, y - 60, { steps: 2 });
        await page.mouse.move(x, y, { steps: 3 });
        const arrived = Date.now();
        if (mode === "flip") {
            await page.waitForFunction(() => window.__flipAt !== null, null, { timeout: 3000, polling: "raf" });
            if (wait) await sleep(wait);
        } else {
            await sleep(Math.max(0, wait - (Date.now() - arrived)));
        }
        const atPress = await page.evaluate(AT_PRESS, [x, y]);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(700);
        const res = await page.evaluate(() => ({
            menuOpened: window.__menuOpened(),
            menuShown: !!document.querySelector('[data-testid="menu"], [role="listbox"]'),
            popoverShown: !!document.querySelector('[data-testid="pop"]'),
            capsuleClicks: window.__presses(),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            morphMs: window.__settleAt && window.__flipAt ? Math.round(window.__settleAt - window.__flipAt) : null,
            errors: window.__errors,
        }));
        const folded = { x: box.x, w: box.width };
        const openBox = await page.locator('[data-testid="dock"]').boundingBox();
        return { tree, trig, ctx: ctxName, mode, wait, point: [x, y], folded, open: { x: openBox.x, w: openBox.width }, atPress, ...res };
    } finally {
        await ctx.close();
    }
}

const launch = () => (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
let browser = await launch();
const results = { engine, version: browser.version(), place: PLACE, cells: [] };
const WATCH = 60000;
async function guardedCell(fn) {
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
    const CELLS = (process.env.CELLS ?? "flip:0,flip:40,flip:80,flip:120,arrive:120").split(",").map((s) => { const [m, w] = s.split(":"); return [m, Number(w)]; });
    for (const c of CTXS)
        for (const tree of TREES)
            for (const trig of TRIGS)
                for (const [mode, wait] of CELLS) {
                    const tag = `${engine} ${c} ${tree} ${trig} ${mode} ${wait}`;
                    try {
                        const r = await guardedCell((b) => cell(b, tree, trig, c, mode, wait));
                        results.cells.push(r);
                        const a = r.atPress;
                        console.log(`${tag}: +${a.sinceFlip} ${a.posture} race ${a.race} under ${a.under} inCap ${a.underInCapsule} op ${a.capsuleOpacity} filt ${a.capsuleFilter}/${a.musicFilter} pe ${a.capsulePE} | menu ${r.menuOpened} shown ${r.menuShown} pop ${r.popoverShown} clicks ${r.capsuleClicks} morph ${r.morphMs} folded ${Math.round(r.folded.x)}+${Math.round(r.folded.w)} open ${Math.round(r.open.x)}+${Math.round(r.open.w)}`);
                    } catch (e) {
                        results.cells.push({ tree, trig, ctx: c, mode, wait, error: String(e).slice(0, 300) });
                        console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                    }
                }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
