// ends.mjs <chromium|webkit> <label,...> <out.json> [cells: key=value,...|key=value,...]
// The end rule's witness (the orchestrator, 23:03): a scrolling run rests its current seat
// centred wherever it can scroll to centre it, and at either end rests flush on its end seat,
// whole, with no empty plate beside it, its end's cut cap off. On the witness page in the
// invitation's form (tools/page: Home and a DockSeparator in #persistent, the page seats in the
// run as glass's 44 px squares, `compact=0`, words from 72.5rem, day and night and the song in
// #capsule, mounted open and held open as the site holds it), built over each label's src
// (trees/t/wdist-<label>), served from disk through the context's routes.
//
// Cells: light and dark; 390, 1024, 1280, 1440, 1920, 2560 px; a device pixel ratio of 1 and
// 2; the site's six pages (`site`) and twelve pages in a 640 px slot (`long`, a run that
// scrolls at every width). In each cell three loads: page 1 current, the last page current,
// and a middle page current, which then moves (the page's own `aria-current`) to page 1, to
// the last page and back to the middle, each read at rest.
//
// Each read, in the run: its offset and range; the current seat's centre from the port's; the
// empty plate at each side of the port (from its edge to the first seat's pixel inside it);
// how much of the seat at each edge shows; whether each end seat is whole; and the cut caps'
// state, the progress of the plate's two scroll-driven arms (0 is the rest corner, off).
// GREEN when: the current seat is centred where the run's range reaches its centre, and the
// run is flush at the end otherwise, with that end's seat whole, the empty plate there the
// reserve and that end's cap off; a middle seat shows a neighbour on each side; no rest shows
// more empty plate at a side than the reserve and one run gap. A run whose seats fit is GREEN
// when every seat shows whole.
// One browser per run, a new context per cell, each page and context closed in a finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";

const [, , engineName, labels, out, cellArg] = process.argv;
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/trees/t";
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

function cellsOf() {
    const list = [];
    for (const form of ["site", "long"])
        for (const scheme of ["light", "dark"])
            for (const dpr of [1, 2])
                for (const width of [390, 1024, 1280, 1440, 1920, 2560]) list.push({ form, scheme, dpr, width });
    if (!cellArg) return list;
    const alts = cellArg.split("|").map((alt) => alt.split(",").map((kv) => kv.split("=")));
    return list.filter((c) => alts.some((pairs) => pairs.every(([k, v]) => String(c[k]) === v)));
}

/** The run's reading at rest. */
function read(page) {
    return page.evaluate(() => {
        const root = window.__root.querySelector(".glass-dock");
        const run = root?.querySelector(".dock-run.is-active");
        if (!root || !run) return { error: "no open run" };
        const style = getComputedStyle(run);
        const reserve = Number.parseFloat(style.paddingInlineStart) || 0;
        const gap = Number.parseFloat(style.columnGap) || 0;
        const port = run.getBoundingClientRect();
        const seats = [...run.children].filter((el) => !el.classList.contains("dock-run-mark"));
        const boxes = seats.map((s) => s.getBoundingClientRect());
        const shows = boxes.map((b) => Math.max(0, Math.min(b.right, port.right) - Math.max(b.left, port.left)));
        const cur = seats.findIndex((s) => s.matches('[aria-current]:not([aria-current="false"])'));
        const max = run.scrollWidth - run.clientWidth;
        const pos = run.scrollLeft;
        const mid = port.left + port.width / 2;
        const offset = cur >= 0 ? boxes[cur].left + boxes[cur].width / 2 - mid : null;
        // Where the current seat centred asks the run to be, clamped to its range.
        const want = offset === null ? null : Math.min(Math.max(pos + offset, 0), max);
        const inside = boxes.filter((b) => b.right > port.left + 0.5 && b.left < port.right - 0.5);
        const emptyLeft = inside.length ? Math.max(0, Math.min(...inside.map((b) => b.left)) - port.left) : port.width;
        const emptyRight = inside.length ? Math.max(0, port.right - Math.max(...inside.map((b) => b.right))) : port.width;
        // The seat cut at each edge, and how much of it shows.
        const cutAt = (edge) => {
            const k = boxes.findIndex((b) => (edge === "left" ? b.left < port.left - 0.5 && b.right > port.left + 0.5 : b.right > port.right + 0.5 && b.left < port.right - 0.5));
            return k < 0 ? null : { seat: k, shows: +shows[k].toFixed(2) };
        };
        // The plate's cut cap: the progress of its two scroll-driven arms.
        const plate = root.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)");
        const arm = (el, name) => {
            const a = el?.getAnimations().find((x) => x.animationName === name);
            if (!a) return null;
            const p = a.effect.getComputedTiming().progress;
            return p === null ? null : +p.toFixed(3);
        };
        const ps = plate ? getComputedStyle(plate) : null;
        return {
            fits: root.hasAttribute("data-run-fits"),
            scrolls: max > 1,
            pos: +pos.toFixed(2),
            max,
            reserve,
            gap,
            portW: +port.width.toFixed(2),
            n: seats.length,
            cur,
            offset: offset === null ? null : +offset.toFixed(2),
            want: want === null ? null : +want.toFixed(2),
            emptyLeft: +emptyLeft.toFixed(2),
            emptyRight: +emptyRight.toFixed(2),
            firstWhole: Math.abs(shows[0] - boxes[0].width) < 0.5,
            lastWhole: Math.abs(shows[seats.length - 1] - boxes[seats.length - 1].width) < 0.5,
            allWhole: shows.every((s, k) => Math.abs(s - boxes[k].width) < 0.5),
            beside: cur >= 0 ? [cur > 0 ? +shows[cur - 1].toFixed(2) : null, cur < seats.length - 1 ? +shows[cur + 1].toFixed(2) : null] : null,
            cutLeft: cutAt("left"),
            cutRight: cutAt("right"),
            capLead: arm(plate, "gl-dock-cap-inline-start"),
            capTrail: arm(plate, "gl-dock-cap-inline-end"),
            clipLead: arm(run, "gl-dock-clip-inline-start"),
            clipTrail: arm(run, "gl-dock-clip-inline-end"),
            corners: ps ? [ps.borderStartStartRadius, ps.borderStartEndRadius] : null,
            collapsed: root.classList.contains("collapsed"),
        };
    });
}

/** A rest's verdict, and why. */
function judge(r) {
    if (r.error) return { green: false, why: [r.error] };
    const why = [];
    if (r.collapsed) why.push("folded");
    if (!r.scrolls) {
        if (!r.allWhole) why.push("a seat cut in a run that does not scroll");
        return { green: why.length === 0, why, kind: "fits" };
    }
    const slack = r.reserve + r.gap + 1;
    if (r.emptyLeft > slack) why.push(`blank left ${r.emptyLeft}`);
    if (r.emptyRight > slack) why.push(`blank right ${r.emptyRight}`);
    let kind;
    if (r.want > 1 && r.want < r.max - 1) {
        kind = "centred";
        if (Math.abs(r.offset) > 1) why.push(`current ${r.cur} off the middle by ${r.offset}`);
        if (r.beside[0] !== null && r.beside[0] <= 0) why.push("no peek before");
        if (r.beside[1] !== null && r.beside[1] <= 0) why.push("no peek after");
        if (Math.abs(r.pos - r.want) > 1) why.push(`run at ${r.pos}, wants ${r.want}`);
    } else if (r.want <= 1) {
        kind = "start";
        if (r.pos > 1) why.push(`run at ${r.pos}, not flush at its start`);
        if (!r.firstWhole) why.push("first seat cut");
        if (Math.abs(r.emptyLeft - r.reserve) > 1) why.push(`empty plate at the start ${r.emptyLeft}`);
        if (r.capLead !== null && r.capLead > 0.02) why.push(`leading cap on (${r.capLead})`);
    } else {
        kind = "end";
        if (r.pos < r.max - 1) why.push(`run at ${r.pos} of ${r.max}, not flush at its end`);
        if (!r.lastWhole) why.push("last seat cut");
        if (Math.abs(r.emptyRight - r.reserve) > 1) why.push(`empty plate at the end ${r.emptyRight}`);
        if (r.capTrail !== null && r.capTrail > 0.02) why.push(`trailing cap on (${r.capTrail})`);
    }
    return { green: why.length === 0, why, kind };
}

async function onPage(context, label, query, body) {
    const page = await context.newPage();
    try {
        await page.goto(`http://w.test/index.html?${query}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        // The site holds its dock open from mount (`keepOpen()`); the witness does the same, so
        // no idle window folds it mid-read.
        await page.evaluate(() => window.__dock?.keepOpen());
        await page.waitForTimeout(700);
        return await body(page);
    } finally {
        await page.close();
    }
}

async function cellRun(browser, label, cell) {
    const dist = join(T, `wdist-${label}`);
    if (!existsSync(dist)) throw new Error(`no ${dist}`);
    const context = await browser.newContext({
        viewport: { width: cell.width, height: cell.width <= 390 ? 844 : 1000 },
        deviceScaleFactor: cell.dpr,
        colorScheme: cell.scheme === "dark" ? "dark" : "light",
        reducedMotion: "no-preference",
    });
    const reads = [];
    try {
        await context.route("http://w.test/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        const n = cell.form === "long" ? 12 : 6;
        const middle = cell.form === "long" ? 6 : 3;
        const base = `n=${n}&mount=open&compact=0${cell.form === "long" ? "&cap=640" : ""}${cell.scheme === "dark" ? "&scheme=dark" : ""}`;
        const take = async (page, how, current) => {
            const r = await read(page);
            reads.push({ how, current, ...r, ...judge(r) });
        };
        await onPage(context, label, `${base}&cur=1`, async (page) => {
            await page.mouse.move(2, 2);
            await take(page, "open", 1);
        });
        await onPage(context, label, `${base}&cur=${n}`, async (page) => {
            await page.mouse.move(2, 2);
            await take(page, "open", n);
        });
        await onPage(context, label, `${base}&cur=${middle}`, async (page) => {
            await page.mouse.move(2, 2);
            await take(page, "open", middle);
            for (const to of [1, n, middle]) {
                await page.evaluate((k) => window.__setCur(k), to);
                await page.waitForTimeout(1400);
                await take(page, "moved", to);
            }
        });
    } finally {
        await context.close();
    }
    return { reads, green: reads.every((r) => r.green) };
}

// A cell that times out or wedges the engine (WebKit, 2026-12-08 00:00: a load that timed out
// left the next cell's context hung) is an ERROR, and the run goes on in a new browser, the old
// one closed first: still one browser at a time.
const CELL_MS = 150000;
const launched = [];
const launch = async () => {
    const b = await engine.launch();
    launched.push(b);
    return b;
};
const quiet = (p, ms) => Promise.race([p.catch(() => {}), new Promise((done) => setTimeout(done, ms))]);
let browser = await launch();
const results = [];
try {
    for (const label of labels.split(",")) {
        for (const cell of cellsOf()) {
            const t0 = Date.now();
            let r;
            let timer;
            try {
                r = await Promise.race([
                    cellRun(browser, label, cell),
                    new Promise((_, fail) => {
                        timer = setTimeout(() => fail(new Error(`cell over ${CELL_MS} ms`)), CELL_MS);
                    }),
                ]);
            } catch (e) {
                r = { error: String(e).slice(0, 300) };
                await quiet(browser.close(), 10000);
                browser = await launch();
            } finally {
                clearTimeout(timer);
            }
            results.push({ engine: engineName, label, cell, ms: Date.now() - t0, ...r });
            const tag = r.error ? `ERROR ${r.error.slice(0, 80)}` : r.green ? "GREEN" : "RED";
            const bad = (r.reads ?? []).filter((x) => !x.green).map((x) => `${x.how}:${x.current} ${x.why.join("; ")}`);
            const kinds = (r.reads ?? []).map((x) => x.kind ?? "-").join(",");
            console.log(`${engineName} ${label} ${JSON.stringify(cell)} ${tag} [${kinds}]${bad.length ? " " + bad.join(" | ") : ""}`);
            writeFileSync(out, JSON.stringify(results, null, 1));
        }
    }
} finally {
    for (const b of launched) await quiet(b.close(), 10000);
}
// A wedged cell can leave a promise pending on a closed browser; the readings are written.
process.exit(0);
