// ends12.mjs <chromium|webkit> <label=dist-dir,...> <out.json> [cells]: MEASURE-12 part H (RU-281 form (i), RU-309,
// RU-310, M18). m11/ends11.mjs with these readings added to every rest and nothing else changed: the root's box (`rootX`,
// `rootW`), the dock plate's and the capsule plate's boxes, the root's inline padding, the content's outer edges (the
// first and last region's margin boxes: the persistent region, the layers, the trailing region or the capsule), and from
// them the glass beside the content at each end (`glassL`, `glassR`: the plate's edge to the content's, which should be
// the root's own pad, as at the tip) and the leftover outside the glass (`shedL`, `shedR`: the root's edge to the
// plate's, form (i)'s two outer parts, equal within 0.5 px and under one pitch, two where the odd count dropped a seat).
// The judge is m12/endsjudge12.py's.
// m11's header:
// ends11.mjs <chromium|webkit> <label=dist-dir,...> <out.json> [cells: key=value,...|key=value,...]
// MEASURE-11 part H (harness-11): 11.2.2's ends.mjs (`driver/release/land-1122/tools/ends.mjs`) restated for RU-224 as
// fold-10 amends it, RU-225, RU-243 and ORCH-LINES-10 items 12 and 14, on the invitation-form page (m11/wpage, built
// by m11/wbuild11.sh over a tree's src into <dist-dir>). Changes from ends.mjs, and nothing else:
//   - labels name their dist directory (`tip=/…/.m10-tip/wdist-tip`, `v1122=/…/.m11-1122/wdist-v1122`);
//   - the phone cells: 320, 360, 390, 402, 430 and 440 px with a coarse pointer (hasTouch; isMobile in Chromium, as
//     probe.mjs), the capsule holding 2, 3 or 4 seats (`capn`), light and dark, ratios 1 and 2; the desktop cells are
//     ends.mjs's 48 with one width that is not a pitch multiple (1000 px) added;
//   - each rest also reads: the plate beside each end seat (`blankL`, `blankR`: from the `.dock-layers` content edge to
//     the first and last seat that shows, the RU-224 "blank, from source"); every seat the port cuts at rest (`cuts`,
//     ORCH 12's "no seat rests cut at rest"); the whole seats that show and where the current one stands among them;
//     the run's `data-run-whole` flag; the open dock's inset from the screen's sides (ORCH 14); the plate's corners;
//   - the verdict adds RU-224's clauses: no seat cut at rest, at most the 4 px reserve of plate beside an end seat
//     (0.5 px tolerance), and on a coarse pointer where the run scrolls an odd count of whole seats from three, two
//     where three do not fit, one where two do not (RU-243), the current one in the middle slot when centred. ends.mjs's
//     own clauses stand beside them, the cap's arms printed only (RU-225 as amended: the arms stay out).
// One browser per run, a new context per cell, each page and context closed in a finally.
// ends.mjs's header:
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
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

function cellsOf() {
    const list = [];
    for (const capn of [2, 3, 4])
        for (const scheme of ["light", "dark"])
            for (const dpr of [1, 2])
                for (const width of [320, 360, 390, 402, 430, 440]) list.push({ form: "phone", capn, scheme, dpr, width, coarse: true });
    for (const form of ["site", "long"])
        for (const scheme of ["light", "dark"])
            for (const dpr of [1, 2])
                for (const width of [390, 430, 440, 1000, 1024, 1280, 1440, 1920, 2560]) list.push({ form, capn: 2, scheme, dpr, width, coarse: false });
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
        // RU-224: the plate beside each end seat, from the layers' content edge to the first and last seat that shows.
        const layers = run.parentElement;
        const lr = layers.getBoundingClientRect();
        const ls = getComputedStyle(layers);
        const cL = lr.left + (Number.parseFloat(ls.paddingLeft) || 0) + (Number.parseFloat(ls.borderLeftWidth) || 0);
        const cR = lr.right - (Number.parseFloat(ls.paddingRight) || 0) - (Number.parseFloat(ls.borderRightWidth) || 0);
        const showing = boxes.map((b, k) => ({ b, k, s: shows[k] })).filter((x) => x.s > 0.5);
        const blankL = showing.length ? showing[0].b.left - cL : null;
        const blankR = showing.length ? cR - showing.at(-1).b.right : null;
        const cuts = showing.filter((x) => x.s < x.b.width - 0.5).map((x) => ({ seat: x.k, shows: +x.s.toFixed(2) }));
        const wholeK = showing.filter((x) => x.s >= x.b.width - 0.5).map((x) => x.k);
        const pr = plate ? plate.getBoundingClientRect() : root.getBoundingClientRect();
        const cap = root.querySelector(":scope > .dock-capsule-plate, .dock-capsule-plate");
        const cr = cap ? cap.getBoundingClientRect() : null;
        const ext = cr && cr.width > 0.5 ? { l: Math.min(pr.left, cr.left), r: Math.max(pr.right, cr.right) } : { l: pr.left, r: pr.right };
        const rr = root.getBoundingClientRect();
        const rs = getComputedStyle(root);
        const regs = [...root.querySelectorAll(":scope > .dock-controls > :is(.dock-persistent, .dock-layers)")].filter((e) => e.getBoundingClientRect().width > 0.5);
        const mbox = (e) => { const b = e.getBoundingClientRect(), c = getComputedStyle(e); return [b.left - (Number.parseFloat(c.marginLeft) || 0), b.right + (Number.parseFloat(c.marginRight) || 0)]; };
        const cl = regs.length ? Math.min(...regs.map((e) => mbox(e)[0])) : null;
        const crr = regs.length ? Math.max(...regs.map((e) => mbox(e)[1])) : null;
        const glassR = cr && cr.width > 0.5 ? cr.right : pr.right;
        const at = {
            rootX: +rr.left.toFixed(2), rootW: +rr.width.toFixed(2), padL: rs.paddingLeft, padR: rs.paddingRight,
            plateX: +pr.left.toFixed(2), plateW2: +pr.width.toFixed(2), capX: cr ? +cr.left.toFixed(2) : null,
            contentL: cl === null ? null : +cl.toFixed(2), contentR: crr === null ? null : +crr.toFixed(2),
            glassL: cl === null ? null : +(cl - pr.left).toFixed(2), glassR: crr === null ? null : +(glassR - crr).toFixed(2),
            shedL: +(pr.left - rr.left).toFixed(2), shedR: +(rr.right - glassR).toFixed(2),
            shedVar: rs.getPropertyValue("--_dock-shed").trim() || null,
            hitLeftover: (() => { const x = (rr.left + pr.left) / 2, y = pr.top + pr.height / 2; if (pr.left - rr.left < 1) return null; const e = document.elementFromPoint(x, y); return e ? (root.contains(e) ? "dock:" + (e.className?.toString().split(" ")[0] || e.tagName) : "page:" + e.tagName.toLowerCase()) : null; })(),
        };
        return {
            ...at,
            whole: run.hasAttribute("data-run-whole"),
            blankL: blankL === null ? null : +blankL.toFixed(2),
            blankR: blankR === null ? null : +blankR.toFixed(2),
            cuts,
            wholeN: wholeK.length,
            curSlot: cur >= 0 ? wholeK.indexOf(cur) : null,
            seatW: boxes.length ? +boxes[0].width.toFixed(2) : null,
            insetL: +ext.l.toFixed(2),
            insetR: +(innerWidth - ext.r).toFixed(2),
            plateW: +pr.width.toFixed(2),
            capW: cr ? +cr.width.toFixed(2) : null,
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
function judge(r, coarse) {
    if (r.error) return { green: false, why: [r.error] };
    const why = [];
    // RU-224 as amended; ORCH-LINES-10 item 12
    if (r.cuts.length) why.push(`cut at rest: ${r.cuts.map((c) => `seat ${c.seat} shows ${c.shows}`).join(", ")}`);
    if (r.blankL !== null && r.blankL > r.reserve + 0.5) why.push(`plate beside the first seat ${r.blankL}`);
    if (r.blankR !== null && r.blankR > r.reserve + 0.5) why.push(`plate beside the last seat ${r.blankR}`);
    if (coarse && r.scrolls) {
        const n = r.wholeN;
        const want = n >= 3 ? n % 2 === 1 : n >= 1;
        if (!want) why.push(`${n} whole seats, not odd`);
        if (n >= 3 && r.want > 1 && r.want < r.max - 1 && r.curSlot !== (n - 1) / 2) why.push(`current in slot ${r.curSlot} of ${n}`);
    }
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
        // RU-225 as amended: the cap's arms stay out; printed, not judged
    } else {
        kind = "end";
        if (r.pos < r.max - 1) why.push(`run at ${r.pos} of ${r.max}, not flush at its end`);
        if (!r.lastWhole) why.push("last seat cut");
        if (Math.abs(r.emptyRight - r.reserve) > 1) why.push(`empty plate at the end ${r.emptyRight}`);
        // RU-225 as amended: printed, not judged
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
    const dist = DIST[label];
    if (!existsSync(dist)) throw new Error(`no ${dist}`);
    const context = await browser.newContext({
        viewport: { width: cell.width, height: cell.width <= 440 ? 844 : 1000 },
        deviceScaleFactor: cell.dpr,
        ...(cell.coarse ? { hasTouch: true, ...(engineName === "chromium" ? { isMobile: true } : {}) } : {}),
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
        const base = `n=${n}&mount=open&compact=0&capn=${cell.capn}${cell.form === "long" ? "&cap=640" : ""}${cell.scheme === "dark" ? "&scheme=dark" : ""}`;
        const take = async (page, how, current) => {
            const r = await read(page);
            reads.push({ how, current, ...r, ...judge(r, cell.coarse) });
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
    // WebKit 2287, the build every WebKit cell of this measure reads (probe.mjs's form)
    const b = await engine.launch(engineName === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
    launched.push(b);
    return b;
};
const quiet = (p, ms) => Promise.race([p.catch(() => {}), new Promise((done) => setTimeout(done, ms))]);
let browser = await launch();
const results = [];
try {
    for (const label of Object.keys(DIST)) {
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
            const shed = (r.reads ?? []).map((x) => `${x.wholeN}w ${x.blankL}/${x.blankR} in ${x.insetL}/${x.insetR}`).join(" ");
            const kinds = (r.reads ?? []).map((x) => x.kind ?? "-").join(",");
            console.log(`${engineName} ${label} ${JSON.stringify(cell)} ${tag} [${kinds}] {${shed}}${bad.length ? " " + bad.join(" | ") : ""}`);
            writeFileSync(out, JSON.stringify(results, null, 1));
        }
    }
} finally {
    for (const b of launched) await quiet(b.close(), 10000);
}
// A wedged cell can leave a promise pending on a closed browser; the readings are written.
process.exit(0);
