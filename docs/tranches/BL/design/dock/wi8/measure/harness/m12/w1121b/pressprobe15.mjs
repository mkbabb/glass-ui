// pressprobe15.mjs: the fifteenth pass, H.2 (RU-479). pressprobe.mjs with its `wait` cells' six timeouts printed as their reading:
// the press stays down past the idle window, and a held press holds the dock, so no fold comes. pressprobe.mjs's header follows.
// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// [round 2 copy] Adds the read at the press (what is under the pointer, the dock's box, the
// run's port) and the fold's time from the press, for the 390 wait row.
// pressprobe.mjs <chromium|webkit> <out.json> [ctx,...]: the press a fold lands under.
// A mouse press goes down on a seat of an open dock (a capsule seat, `theme`, or a run
// seat, `card5`, the control), the dock folds while it is down, and the press comes up
// `after` ms past the fold's start. Two folds:
// - `collapse`: the host's `collapse()`, 120 ms after the press (mount=open, a hover dock);
// - `wait`: the dock's own idle window (mount=open, expand=press; 6 s), which the press
//   restarts, so it lapses 6 s into the press. A press dock is used because a resting
//   mouse holds a hover dock open, so the wait never folds one under a mouse press.
// Each cell reads the clicks the seat's own handler counted, the target a capture
// listener on the document saw for the click, and, at the release, what is under the
// pointer, whether the seat is inert or hidden, and the dock's posture.
// Pages: trees/stack/ref-<tree>/lpage-dist (TREES, default v1120,head). Served through
// route; one browser per run, a new context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const STACK = process.env.W12_TREE;
const TREES = (process.env.TREES ?? "r1,head").split(",");
const CTXS = (only ?? "light-1440-full,dark-390-reduce").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, tree, query, ctxOptions) {
    const dist = join(STACK, `ref-${tree}`, "lpage-dist");
    const ctx = await browser.newContext(ctxOptions);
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

const AT_RELEASE = (seat) => {
    const d = document.querySelector('[data-testid="dock"]');
    const s = d.querySelector(`[data-testid="${seat}"]`);
    const b = s.getBoundingClientRect();
    const x = window.__px, y = window.__py;
    const under = document.elementFromPoint(x, y);
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        seatInert: !!s.closest("[inert]"),
        seatVisibility: getComputedStyle(s).visibility,
        seatBox: [+b.left.toFixed(1), +b.right.toFixed(1), +b.top.toFixed(1), +b.bottom.toFixed(1)],
        pointer: [x, y],
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? under.className?.toString().slice(0, 40)) : null,
        underIsSeat: !!under && s.contains(under),
    };
};

async function cell(browser, tree, ctxName, path, place, seat, after) {
    const { scheme, options } = ctxOf(ctxName);
    const query =
        path === "collapse"
            ? `cell=site&mount=open&hold=none&place=${place}&scheme=${scheme}`
            : `cell=site&mount=open&hold=none&expand=press&place=${place}&scheme=${scheme}`;
    const { ctx, page } = await open(browser, tree, query, options);
    try {
        await page.evaluate(() => {
            window.__clicks = [];
            document.addEventListener(
                "click",
                (e) => window.__clicks.push(e.target.closest?.("[data-testid]")?.getAttribute("data-testid") ?? e.target.nodeName),
                true,
            );
        });
        await sleep(400);
        const box = await page.locator(`[data-testid="dock"] [data-testid="${seat}"]`).boundingBox();
        const x = Math.round(box.x + box.width / 2), y = Math.round(box.y + box.height / 2);
        await page.evaluate(([x, y]) => { window.__px = x; window.__py = y; }, [x, y]);
        await page.mouse.move(x, y, { steps: 4 });
        await sleep(250);
        const before = await page.evaluate(() => [window.__presses(), window.__runPresses()]);
        const atPress = await page.evaluate(([x, y, seat]) => {
            const d = document.querySelector('[data-testid="dock"]');
            const port = d.querySelector(".dock-layer--full");
            const under = document.elementFromPoint(x, y);
            const r = (el) => { const b = el.getBoundingClientRect(); return [+b.left.toFixed(1), +b.right.toFixed(1)]; };
            return {
                under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
                inDock: !!under && d.contains(under),
                dockX: r(d),
                portX: port ? r(port) : null,
                portScroll: port ? [port.scrollLeft, port.scrollWidth, port.clientWidth] : null,
                viewport: [innerWidth, innerHeight],
            };
        }, [x, y, seat]);
        const downAt = Date.now();
        await page.mouse.down();
        let foldAt;
        if (path === "collapse") {
            await sleep(120);
            foldAt = Date.now();
            await page.evaluate(() => window.__dock.collapse());
        } else {
            await page.waitForFunction(() => document.querySelector('[data-testid="dock"]').classList.contains("collapsed"), null, { timeout: 9000, polling: 10 });
            foldAt = Date.now();
        }
        const foldMs = foldAt - downAt;
        await sleep(after);
        const atRelease = await page.evaluate(AT_RELEASE, seat);
        await page.mouse.up();
        await sleep(300);
        const after2 = await page.evaluate(() => [window.__presses(), window.__runPresses(), window.__clicks, window.__errors]);
        const counted = seat === "theme" ? after2[0] - before[0] : after2[1] - before[1];
        return { tree, ctx: ctxName, path, place, seat, after, foldMs, atPress, heldMs: Date.now() - foldAt, clicked: counted, clickTargets: after2[2], atRelease, errors: after2[3] };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), cells: [] };
try {
    // [path, place, seat, after ms]: the capsule seat at both placements, the run seat
    // (kept alive through a fold) as the control.
    const PLAN = [
        ...["centre", "end"].flatMap((place) => [0, 40, 900].map((a) => ["collapse", place, "theme", a])),
        ["collapse", "centre", "card5", 0],
        ["collapse", "centre", "card5", 40],
        ["wait", "end", "theme", 40],
        ["wait", "end", "theme", 900],
        ["wait", "end", "card5", 40],
    ];
    for (const c of CTXS)
        for (const tree of TREES)
            for (const [path, place, seat, after] of PLAN) {
                const tag = `${engine} ${c} ${tree} ${path} ${place} ${seat} +${after}`;
                try {
                    const r = await cell(browser, tree, c, path, place, seat, after);
                    results.cells.push(r);
                    const a = r.atRelease;
                    console.log(`${tag}: fold at ${r.foldMs} ms; at press ${JSON.stringify(r.atPress)}; clicked ${r.clicked} targets ${JSON.stringify(r.clickTargets)} posture ${a.posture} inert ${a.seatInert} vis ${a.seatVisibility} underIsSeat ${a.underIsSeat} (${a.under})`);
                } catch (e) {
                    results.cells.push({ tree, ctx: c, path, place, seat, after, error: String(e).slice(0, 300) });
                    console.log(/Timeout 9000ms/.test(String(e)) && path === "wait" ? `${tag}: a held press holds the dock` : `${tag}: ERROR ${String(e).slice(0, 160)}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
