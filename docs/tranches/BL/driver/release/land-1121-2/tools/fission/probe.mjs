// [landing copy] Pages: trees/stack/ref-<tree>/<page>-dist in the 11.2.1 landing's scratch tree.
// probe.mjs <chromium|webkit> <out.json> [context,...]: the capsule witness, read on rc.5's
// page (trees/c1/cpage-dist-base, RED) and the cure's (cpage-dist-cure, GREEN). A context is
// <scheme>-<width>-<pointer>-<motion>, e.g. light-1440-fine-full or dark-390-coarse-reduce.
// Served through route; no server runs. One browser per run; a new context per tree and
// context, each closed in a finally; the browser closed in a finally. TREES=base,cure
// narrows the trees; DWELL=0 skips the idle-window reads. Round 2: QUERY=<a=b&c=d> is added
// to the page's address (hold=none: a default Popover, no hold of the page's; people=N: N
// people in the capsule, with no popover to read); every run reads the open dock's fit
// against the viewport (openFit).
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const STACK = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const TREES = (process.env.TREES ?? "base,cure").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const ALL = [
    "light-1440-fine-full",
    "light-390-coarse-full",
    "light-1440-fine-reduce",
    "light-390-coarse-reduce",
    "dark-1440-fine-full",
    "dark-390-coarse-reduce",
];
const contexts = only ? only.split(",") : ALL;
const DWELL = process.env.DWELL !== "0";
const QUERY = process.env.QUERY ? `&${process.env.QUERY}` : "";
const PEOPLE = /(^|&)people=\d/.test(process.env.QUERY ?? "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: true } : {}),
        },
    };
}

async function open(browser, tree, name) {
    const o = optionsOf(name);
    const dist = join(STACK, `ref-${tree}`, "lpage-dist");
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=site&scheme=${o.scheme}${QUERY}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page, o };
}

// In the page, one frame: the root's posture and scalar, the two plates' painted boxes,
// whether the capsule's plate paints, and each capsule seat's painted box and strength
// (opacity and opacity() filters up to the dock, 0 where hidden), with the strongest copy
// of the seat the reduced-motion fade holds.
const READ = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const plate = d.querySelector(":scope > .dock-plate:not([data-copy])");
    const cp = d.querySelector(".dock-capsule-plate:not([data-copy])");
    const box = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [+b.left.toFixed(2), +b.right.toFixed(2), +b.top.toFixed(2), +b.bottom.toFixed(2)];
    };
    const shown = (el) => !!el && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const strength = (el) => {
        if (!el) return 0;
        if (getComputedStyle(el).visibility === "hidden") return 0;
        let s = 1;
        for (let e = el; e && e !== d.parentElement; e = e.parentElement) {
            const cs = getComputedStyle(e);
            s *= Number.parseFloat(cs.opacity);
            for (const m of cs.filter.matchAll(/opacity\(([\d.]+)(%?)\)/g)) s *= Number.parseFloat(m[1]) / (m[2] ? 100 : 1);
        }
        return +s.toFixed(3);
    };
    const seat = (id) => {
        const own = d.querySelector(`.dock-capsule:not([data-copy]) [data-testid="${id}"]`);
        const copies = [...d.querySelectorAll(`[data-copy] [data-testid="${id}"]`)];
        const copy = copies.map((el) => ({ el, s: strength(el) })).sort((a, b) => b.s - a.s)[0];
        return { box: box(own), s: strength(own), copy: copy ? copy.s : 0, copyBox: copy ? box(copy.el) : null };
    };
    // T, `--dock-expand-t`: the morph scalar, turned for a fold (morph.css), read from the
    // registered `--dock-morph-t` since a fold's own value is an unresolved calc().
    const morphing = d.hasAttribute("data-morphing");
    const folding = d.classList.contains("collapsed");
    const mt = Number.parseFloat(getComputedStyle(d).getPropertyValue("--dock-morph-t"));
    // The glass the reduced-motion fade paints: each copy's box and strength.
    const copies = [...d.querySelectorAll(":scope > [data-copy], :scope > .dock-controls > [data-copy]")]
        .filter((el) => el.dataset.copy !== "region")
        .map((el) => ({ k: el.dataset.copy, box: box(el), s: strength(el) }));
    return {
        t: +performance.now().toFixed(1),
        posture: morphing ? "m" : d.classList.contains("expanded") ? "e" : "c",
        T: +(morphing ? (folding ? 1 - mt : mt) : folding ? 0 : 1).toFixed(4),
        root: box(d),
        main: box(plate),
        cap: box(cp),
        capShown: shown(cp),
        capS: shown(cp) ? strength(cp) : 0,
        copies,
        theme: seat("theme"),
        music: seat("music"),
    };
};

const REST = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const twin = document.querySelector('[data-testid="twin"]');
    const theme = d.querySelector('.dock-capsule:not([data-copy]) [data-testid="theme"]');
    const w = (el) => +el.getBoundingClientRect().width.toFixed(2);
    const b = d.getBoundingClientRect();
    const a = document.activeElement;
    // The folded dock's Tab stops: focusable, not inert, in the tab order.
    const stops = [...d.querySelectorAll("button, a[href], [tabindex]")]
        .filter((el) => el.tabIndex >= 0 && !el.closest("[inert]") && el.checkVisibility())
        .map((el) => el.getAttribute("aria-label") ?? (el.classList.contains("dock-layer--summary") ? "summary" : el.tagName));
    const plate = d.querySelector(":scope > .dock-plate:not([data-copy])");
    return {
        // The dock's own plate's trailing corner, painted (the rest corner at rest).
        corner: Number.parseFloat(getComputedStyle(plate).borderTopRightRadius),
        stops,
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c",
        width: w(d),
        twin: w(twin),
        room: +(w(d) - w(twin)).toFixed(2),
        centreOff: +((b.left + b.right) / 2 - innerWidth / 2).toFixed(2),
        seatShown: theme.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
        seatInert: !!theme.closest("[inert]"),
        active: a?.getAttribute("data-testid") ?? (a?.classList.contains("dock-layer--summary") ? "summary" : (a?.getAttribute("aria-label") ?? a?.tagName ?? null)),
        coarse: matchMedia("(pointer: coarse)").matches,
        reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
    };
};

async function sample(page, action, ms) {
    await page.evaluate((src) => {
        const read = new Function(`return (${src})()`);
        window.__frames = [];
        window.__sampling = true;
        const tick = () => {
            window.__frames.push(read());
            if (window.__sampling) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(50);
    await action();
    await sleep(ms);
    return page.evaluate(() => {
        window.__sampling = false;
        return window.__frames;
    });
}

// A reversal: the first call, then the second once the scalar has come `at` of the way.
async function reverse(page, first, second, at) {
    await page.evaluate(
        ([first, second, at]) =>
            new Promise((done) => {
                const d = document.querySelector('[data-testid="dock"]');
                const mtOf = () => Number.parseFloat(getComputedStyle(d).getPropertyValue("--dock-morph-t"));
                const start = mtOf();
                window.__dock[first]();
                const t0 = performance.now();
                const tick = () => {
                    // The morph scalar runs 0 to 1 in either direction.
                    const came = mtOf();
                    const T = first === "expand" ? came : 1 - came;
                    if ((d.hasAttribute("data-morphing") && came >= at) || performance.now() - t0 > 400) {
                        window.__dock[second]();
                        window.__reversedAt = { T, ms: +(performance.now() - t0).toFixed(1), start };
                        done();
                    } else requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }),
        [first, second, at],
    );
}

// Series and their steps. The silhouette is the dock's own plate's leading edge to the
// trailing edge of whichever plate paints last; the bud is the capsule's painted length.
const near = (a, b) => !!a && !!b && a.every((v, i) => Math.abs(v - b[i]) <= 1.5);
function series(frames, openCap) {
    return frames.map((f) => {
        const L = f.main?.[0];
        const R = f.capShown && f.cap ? Math.max(f.cap[1], f.main[1]) : f.main?.[1];
        return {
            posture: f.posture,
            T: f.T,
            L,
            R,
            centre: L != null && R != null ? (L + R) / 2 : null,
            mainR: f.main?.[1],
            gap: f.capShown && f.cap ? f.cap[0] - f.main[1] : null,
            bud: f.capShown && f.cap ? f.cap[1] - f.cap[0] : null,
            seatOff: f.theme.s > 0 && f.theme.box && R != null ? R - f.theme.box[1] : null,
            seat: Math.max(f.theme.s, f.theme.copy),
            seatX: f.theme.s > 0 && f.theme.box ? f.theme.box[0] : f.theme.copy > 0 && f.theme.copyBox ? f.theme.copyBox[0] : null,
            // The capsule's glass at its open place: its own plate there, or a copy there.
            capGlass: Math.max(
                near(f.cap, openCap) ? f.capS : 0,
                ...f.copies.filter((c) => near(c.box, openCap)).map((c) => c.s),
            ),
        };
    });
}
function stepOf(rows, key) {
    let step = 0, jerk = 0, stepAt = null, jerkAt = null;
    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1][key], b = rows[i][key];
        if (a == null || b == null) continue;
        const d = Math.abs(b - a);
        if (d > step) { step = d; stepAt = i; }
        if (i >= 2 && rows[i - 2][key] != null) {
            const j = Math.abs(b - 2 * a + rows[i - 2][key]);
            if (j > jerk) { jerk = j; jerkAt = i; }
        }
    }
    const at = (i) => (i == null ? null : `${i}:${rows[i - 1].posture}${(+rows[i - 1][key]).toFixed(1)}->${rows[i].posture}${(+rows[i][key]).toFixed(1)}`);
    return { step: +step.toFixed(2), jerk: +jerk.toFixed(2), stepAt: at(stepAt), jerkAt: at(jerkAt) };
}
// The scalar's law for the pair (horizontal, left to right): the silhouette's two ends
// linear in T between the folded rest and the open rest, the bud r + (K - r) T with r the
// folded plate's rest corner, the gap G part. Max residual over the morph's frames.
function lawOf(frames, ref) {
    const e = { L: 0, R: 0, bud: 0, gap: 0 };
    if (!ref) return e;
    for (const f of frames.filter((f) => f.posture === "m")) {
        const T = f.T;
        const R = f.capShown && f.cap ? Math.max(f.cap[1], f.main[1]) : f.main[1];
        const part = Math.min(1, Math.max(0, 1 - (1 - T) / 0.55));
        const got = {
            L: f.main[0] - (ref.Lc + (ref.Lo - ref.Lc) * T),
            R: R - (ref.Rc + (ref.Ro - ref.Rc) * T),
            bud: f.capShown && f.cap ? f.cap[1] - f.cap[0] - (ref.r0 + (ref.K - ref.r0) * T) : 0,
            gap: f.capShown && f.cap ? f.cap[0] - f.main[1] - ref.G * part : 0,
        };
        for (const k in got) if (Math.abs(got[k]) > Math.abs(e[k])) e[k] = +got[k].toFixed(2);
    }
    return e;
}
function summarize(frames, openCap, ref) {
    const rows = series(frames, openCap);
    const morph = rows.filter((r) => r.posture === "m");
    const firstShown = rows.find((r) => r.bud != null);
    const centres = rows.map((r) => r.centre).filter((c) => c != null);
    const seatXs = rows.filter((r) => r.seat > 0.01).map((r) => r.seatX).filter((x) => x != null);
    return {
        frames: rows.length,
        morphFrames: morph.length,
        L: stepOf(rows, "L"),
        R: stepOf(rows, "R"),
        gap: stepOf(rows, "gap"),
        bud: stepOf(rows, "bud"),
        seatOff: stepOf(rows, "seatOff"),
        seat: stepOf(rows, "seat"),
        capGlass: stepOf(rows, "capGlass"),
        capGlassEnds: rows.length ? [rows[0].capGlass, rows.at(-1).capGlass] : null,
        centreDrift: centres.length ? +(Math.max(...centres) - Math.min(...centres)).toFixed(2) : null,
        firstBud: firstShown ? +firstShown.bud.toFixed(2) : null,
        seatTravel: seatXs.length ? +(Math.max(...seatXs) - Math.min(...seatXs)).toFixed(2) : null,
        // The seats' strength on the first and last frame of the morph.
        seatEnds: morph.length ? [morph[0].seat, morph.at(-1).seat] : null,
        law: lawOf(frames, ref),
    };
}

async function press(page, o, selector) {
    if (o.coarse) await page.tap(selector);
    else await page.click(selector);
}

async function run(browser, tree, name) {
    const { ctx, page, o } = await open(browser, tree, name);
    const r = { tree, context: name };
    try {
        await sleep(900);
        r.folded = await page.evaluate(REST);
        r.foldedAria = await page.locator('[data-testid="dock"]').ariaSnapshot();

        // Tab from the page into the folded dock: where focus lands, and whether it opens.
        await page.focus('[data-testid="before"]');
        await page.keyboard.press("Tab");
        await sleep(700);
        r.tabIn = await page.evaluate(REST);
        await page.evaluate(() => {
            document.querySelector('[data-testid="away"]').focus();
            window.__dock.collapse();
        });
        await sleep(1200);

        // The expand, read per frame, and the open rest.
        r.expandFrames = await sample(page, () => page.evaluate(() => window.__dock.expand()), 1100);
        r.open = await page.evaluate(REST);
        r.openAria = await page.locator('[data-testid="dock"]').ariaSnapshot();
        r.openGeom = await page.evaluate(READ);
        // The open dock against the viewport: the root, the run's port against its seats,
        // the capsule's region and plate, and how many capsule seats stand wholly inside
        // the viewport and inside the capsule's plate.
        r.openFit = await page.evaluate(() => {
            const d = document.querySelector('[data-testid="dock"]');
            const run = d.querySelector(".dock-run");
            const cap = d.querySelector(".dock-capsule:not([data-copy])");
            const plate = d.querySelector(".dock-capsule-plate:not([data-copy])");
            const b = (el) => el.getBoundingClientRect();
            const rb = b(d), pb = b(plate);
            const seats = [...cap.querySelectorAll("button")];
            const within = (s, l, r) => b(s).left >= l - 0.5 && b(s).right <= r + 0.5;
            return {
                vw: innerWidth,
                root: [+rb.left.toFixed(2), +rb.right.toFixed(2)],
                runPort: +run.clientWidth.toFixed(0),
                runContent: run.scrollWidth,
                runSeatsInPort: [...run.querySelectorAll("button")].filter((s) => within(s, b(run).left, b(run).right)).length,
                capsule: [+b(cap).left.toFixed(2), +b(cap).right.toFixed(2)],
                capSeats: seats.length,
                capSeatsInView: seats.filter((s) => within(s, 0, innerWidth)).length,
                capSeatsOnPlate: seats.filter((s) => within(s, pb.left, pb.right)).length,
                docScroll: document.documentElement.scrollWidth > innerWidth,
            };
        });
        const openCap = r.openGeom.cap;
        // The law's two ends: the folded rest (the expand's first frame) and the open rest.
        const f0 = r.expandFrames[0], og = r.openGeom;
        const K = og.cap[1] - og.cap[0];
        const ref = { Lc: f0.main[0], Rc: f0.main[1], Lo: og.main[0], Ro: og.cap[1], K, G: og.cap[0] - og.main[1], r0: Math.min(r.folded.corner, K) };
        r.lawRef = ref;
        r.expand = summarize(r.expandFrames, openCap, ref);

        // A press on a capsule seat: the seat's act, and the dock stays open and still.
        const before = await page.evaluate(() => [window.__presses(), document.querySelector('[data-testid="dock"]').getBoundingClientRect().left]);
        await press(page, o, '[data-testid="theme"]');
        await sleep(600);
        const after = await page.evaluate(() => [window.__presses(), document.querySelector('[data-testid="dock"]').getBoundingClientRect().left]);
        r.seatPress = { presses: after[0] - before[0], moved: +(after[1] - before[1]).toFixed(2), posture: (await page.evaluate(REST)).posture };

        // A popover anchored on a capsule seat: where it stands against its trigger, and
        // the dock held open while it is open (past the idle window where DWELL). With
        // hold=none the page holds nothing: on a fine pointer the idle window folds the
        // dock, and the fold closes the popover. No popover with people=N.
        if (!PEOPLE) {
        await press(page, o, '[data-testid="music"]');
        await sleep(500);
        const anchor = () =>
            page.evaluate(() => {
                const pop = document.querySelector('[data-testid="pop"]');
                const m = document.querySelector('[data-testid="music"]').getBoundingClientRect();
                if (!pop) return { open: false };
                const p = pop.getBoundingClientRect();
                return { open: true, dx: +((p.left + p.right) / 2 - (m.left + m.right) / 2).toFixed(2), gapY: +(m.top - p.bottom).toFixed(2) };
            });
        r.popover = { at: await anchor() };
        if (!o.coarse) await page.mouse.move(10, 10);
        await sleep(DWELL && !o.coarse ? 7000 : 600);
        r.popover.held = { ...(await anchor()), posture: (await page.evaluate(REST)).posture };
        await page.keyboard.press("Escape");
        await sleep(500);
        r.popover.closed = { ...(await anchor()), ...(await page.evaluate(REST)) };
        }

        // The fold, read per frame, from an open dock with focus on the capsule's trigger.
        await page.evaluate(() => window.__dock.expand());
        await sleep(1200);
        await page.evaluate(() => (document.querySelector('[data-testid="music"]') ?? document.querySelector('[data-testid="theme"]')).focus());
        await sleep(200);
        r.foldFrom = await page.evaluate(REST);
        r.foldFrames = await sample(page, () => page.evaluate(() => window.__dock.collapse()), 1100);
        r.fold = summarize(r.foldFrames, openCap, ref);
        r.refolded = await page.evaluate(REST);

        // Reversals: an expand turned back past 45 %, and a fold turned back past 45 %.
        r.revExpandFrames = await sample(page, () => reverse(page, "expand", "collapse", 0.45), 1300);
        r.revExpandAt = await page.evaluate(() => window.__reversedAt);
        r.revExpand = summarize(r.revExpandFrames, openCap, ref);
        await sleep(400);
        await page.evaluate(() => window.__dock.expand());
        await sleep(1200);
        r.revFoldFrames = await sample(page, () => reverse(page, "collapse", "expand", 0.45), 1300);
        r.revFoldAt = await page.evaluate(() => window.__reversedAt);
        r.revFold = summarize(r.revFoldFrames, openCap, ref);
        await sleep(400);

        // Escape on a focused capsule seat folds the dock: where focus goes.
        await page.evaluate(() => document.querySelector('[data-testid="theme"]').focus());
        await page.keyboard.press("Escape");
        await sleep(1200);
        r.escape = await page.evaluate(REST);

        // The dwell rules. Fine: hover opens; a press on a capsule seat and a leave keep the
        // idle window; then it folds. Coarse: a press on the face opens; a press away folds.
        if (DWELL) {
            await page.evaluate(() => document.querySelector('[data-testid="away"]').focus());
            await sleep(300);
            const box = await page.locator('[data-testid="dock"]').boundingBox();
            if (o.coarse) {
                await page.tap('[data-testid="dock"] .dock-layer--summary');
                await sleep(1000);
                const opened = (await page.evaluate(REST)).posture;
                await page.tap('[data-testid="away"]');
                await sleep(1200);
                r.dwell = { opened, afterAway: (await page.evaluate(REST)).posture };
            } else {
                // Onto the folded face (the summary), from above it, in two moves.
                const face = await page.locator('[data-testid="dock"] .dock-layer--summary').boundingBox();
                const fx = face.x + face.width / 2, fy = face.y + face.height / 2;
                await page.mouse.move(fx, fy - 80);
                await page.mouse.move(fx, fy, { steps: 3 });
                await page.mouse.move(fx + 2, fy);
                await sleep(1000);
                const opened = (await page.evaluate(REST)).posture;
                await page.click('[data-testid="theme"]', { timeout: 3000 });
                await sleep(200);
                await page.mouse.move(10, 10, { steps: 4 });
                await sleep(500);
                const soon = (await page.evaluate(REST)).posture;
                await sleep(6500);
                r.dwell = { opened, afterLeave500: soon, afterIdle: (await page.evaluate(REST)).posture };
            }
        }
        r.errors = await page.evaluate(() => window.__errors);
    } catch (e) {
        r.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    return r;
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const version = browser.version();
const results = [];
try {
    for (const name of contexts) {
        for (const tree of TREES) {
            const r = await run(browser, tree, name);
            results.push(r);
            const brief = (s) => (s ? `law ${JSON.stringify(s.law)} drift${s.centreDrift} first${s.firstBud} seat${s.seat.step}` : "-");
            console.log(
                `${engine} ${name} ${tree}: room ${r.folded?.room} shown ${r.folded?.seatShown} inert ${r.folded?.seatInert} tab ${r.tabIn?.active}/${r.tabIn?.posture} | expand ${brief(r.expand)} | fold ${brief(r.fold)} | escape ${r.escape?.posture}/${r.escape?.active}${r.error ? ` ERROR ${r.error}` : ""}`,
            );
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, results }, null, 1));
