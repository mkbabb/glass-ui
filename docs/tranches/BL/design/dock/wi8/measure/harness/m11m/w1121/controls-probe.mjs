// Critic, round 3: the lane's round-3 probe, with the cells in cells-r3.mjs and trees under ../../trees.
// probe.mjs <engine> <out.json> <trees> <cells> [scheme] [motion]: the controls lane's witness reads.
// The page is tools/w, built into each tree's w-dist (tools/build.sh) and served from it by a route on a
// fake host, so no server runs. Each cell opens a fresh context per tree, runs its steps and returns a
// record. One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { extraCells } from "./controls-cells-r2.mjs";
import { critic3Cells } from "./controls-cells-r3.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"; // MEASURE-11 part M: the one tree, .m10-tip // the release landing: the lane's probe, read on its assembled head
const [engine = "chromium", outPath, treeArg = "base,cure", cellArg = "sel", scheme = "light", motion = "no-preference"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { width: 1440, height: 900 };

function route(ctx, tree) {
    const dist = join(TREES, tree, "w-dist");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function load(page, tree, qs) {
    await page.goto(`http://${tree}.test/w/?${qs}${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
    await page.evaluate(SAMPLER);
}

/* The page's per-frame sampler: window.__sample(fnSource, ms) collects fn() on every animation frame
   for ms, as [t, value] pairs from the first frame. __start(fnSource) / __stop() run one across steps. */
const SAMPLER = `(() => {
    window.__run = null;
    window.__start = (src) => {
        const fn = new Function("return (" + src + ")()");
        const out = [];
        const t0 = performance.now();
        const run = { out, live: true };
        const tick = (now) => { if (!run.live) return; out.push([+(now - t0).toFixed(1), fn()]); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        window.__run = run;
    };
    window.__stop = () => { const r = window.__run; if (!r) return []; r.live = false; window.__run = null; return r.out; };
})()`;

const box = (page, sel) =>
    page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2, r: r.right, b: r.bottom };
    }, sel);

async function glide(page, from, to, steps = 12, gap = 16) {
    for (let i = 1; i <= steps; i++) {
        await page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps);
        await sleep(gap);
    }
}

const CELLS = {
    /* Row 161: a mouse drag that starts on each surface and runs across it selects nothing. */
    async sel(ctxFor, tree) {
        const out = {};
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=select");
            // [name, selector, how]: "drag" starts on the part and runs 320 px across; "pad" starts on
            // the part's own box 3 px inside its edge, off any control; "dbl" double-clicks the part.
            const starts = [
                ["dock", ".glass-dock .seat-face", "drag"],
                ["dockPad", ".glass-dock", "pad"],
                ["dockDbl", ".glass-dock .seat-face", "dbl"],
                ["tabs", "#tabs .segmented-tab:not([data-active])", "drag"],
                ["tabsPad", "#tabs", "pad"],
                ["tabsDbl", "#tabs .segmented-tab:not([data-active])", "dbl"],
                ["slider", "#slider .slider-track", "drag"],
                ["sliderDbl", "#slider .slider-thumb", "dbl"],
                ["handle", ".m-handle span", "drag"],
                ["handleDbl", ".m-handle span", "dbl"],
                ["row", ".sortable-item__content > span:last-child", "drag"],
                ["rowDbl", ".sortable-item__content > span:last-child", "dbl"],
                ["dockFieldDbl", "#dock-field", "fielddbl"],
            ];
            for (const [name, sel, how] of starts) {
                await page.evaluate(() => window.getSelection()?.removeAllRanges());
                const b = await box(page, sel);
                if (!b) { out[name] = { missing: sel }; continue; }
                const from = how === "pad" ? { x: b.x + 3, y: b.cy } : { x: b.x + Math.min(8, b.w / 2), y: b.cy };
                if (how === "fielddbl") {
                    // A field in the dock keeps its selection: a double press in it selects a word.
                    await page.mouse.dblclick(from.x + 10, from.y);
                    await sleep(80);
                    out[name] = await page.evaluate(() => { const f = document.querySelector("#dock-field"); return { selected: f.selectionEnd - f.selectionStart }; });
                    await page.mouse.click(5, 5);
                    continue;
                } else if (how === "dbl") {
                    await page.mouse.dblclick(from.x, from.y);
                } else {
                    await page.mouse.move(from.x, from.y);
                    await page.mouse.down();
                    await glide(page, from, { x: from.x + 320, y: from.y + 6 }, 10, 16);
                    await page.mouse.up();
                }
                await sleep(80);
                const text = await page.evaluate(() => window.getSelection()?.toString() ?? "");
                out[name] = { selected: text.length, text: text.slice(0, 60) };
                await page.mouse.click(5, 5);
                await sleep(30);
            }
        } finally {
            await page.close();
            await ctx.close();
        }
        return out;
    },

    /* Row 153: drag the active pill from the first tab to the second's centre and let go; the pill's
       left edge and the model are read every frame for 1200 ms. A reversal is a frame that moves the pill
       against the travel by more than 0.5 px. */
    async tabdrag(ctxFor, tree) {
        const out = {};
        for (const kind of ["slow", "fling"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabs");
                const ind = await box(page, "#drag .segmented-indicator");
                const t2 = await box(page, "#drag .segmented-tab:nth-of-type(2)");
                const from = { x: ind.cx, y: ind.cy };
                const to = kind === "slow" ? { x: t2.cx, y: t2.cy } : { x: t2.cx + 30, y: t2.cy };
                await page.mouse.move(from.x, from.y);
                await page.evaluate(() => {
                    window.__px = null;
                    window.__up = false;
                    window.addEventListener("pointermove", (e) => (window.__px = e.clientX), true);
                    window.addEventListener("pointerup", () => (window.__up = true), true);
                });
                await page.mouse.down();
                await page.evaluate(() => window.__start(`() => { const i = document.querySelector('#drag .segmented-indicator').getBoundingClientRect(); return [+i.left.toFixed(1), window.__m.model(), window.__px, +(i.left + i.width / 2).toFixed(1), window.__up]; }`));
                if (kind === "slow") await glide(page, from, to, 14, 20);
                else await glide(page, from, to, 4, 8);
                await sleep(kind === "slow" ? 120 : 0);
                await page.mouse.up();
                await sleep(1400);
                const frames = await page.evaluate(() => window.__stop());
                const xs = frames.map((f) => f[1][0]);
                let upAt = frames.length;
                const dir = Math.sign(t2.cx - ind.cx);
                let rev = 0, maxRev = 0;
                for (let i = 1; i < xs.length; i++) {
                    const d = (xs[i] - xs[i - 1]) * dir;
                    if (d < -0.5) { rev++; maxRev = Math.max(maxRev, -d); }
                }
                const endX = xs[xs.length - 1];
                const held = frames.filter((f) => !f[1][4] && f[1][2] != null);
                const trail = held.map((f) => Math.abs(f[1][2] - f[1][3]));
                const upIdx = frames.findIndex((f) => f[1][4]);
                const jumpAtUp = upIdx > 0 ? +Math.abs(frames[upIdx][1][0] - frames[upIdx - 1][1][0]).toFixed(1) : null;
                const lastHeldTrail = held.length ? +Math.abs(held[held.length - 1][1][2] - held[held.length - 1][1][3]).toFixed(1) : null;
                const t2Left = await page.evaluate(() => document.querySelector('#drag .segmented-tab:nth-of-type(2)').getBoundingClientRect().left);
                out[kind] = {
                    frames: frames.length,
                    startX: +ind.x.toFixed(1),
                    endX,
                    tab2Left: +t2Left.toFixed(1),
                    model: await page.evaluate(() => window.__m.model()),
                    commits: await page.evaluate(() => window.__m.commits()),
                    medianTrailHeld: trail.length ? +trail.sort((a, b) => a - b)[trail.length >> 1].toFixed(1) : null,
                    lastTrailHeld: lastHeldTrail,
                    moveAtReleaseFrame: jumpAtUp,
                    reversals: rev,
                    largestReversal: +maxRev.toFixed(1),
                    maxX: Math.max(...xs),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 80),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 174, LT-2: a drag toward the third tab ended by pointercancel. The model stays and the pill
       returns to its start. The cancel is dispatched on the indicator with the press's own pointer id. */
    async tabcancel(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=tabs");
            await page.evaluate(() => {
                const el = document.querySelector("#drag .segmented-indicator");
                el.addEventListener("pointerdown", (e) => (window.__pid = e.pointerId), true);
                window.addEventListener("pointermove", (e) => { window.__px = e.clientX; window.__py = e.clientY; }, true);
            });
            const ind = await box(page, "#drag .segmented-indicator");
            const t3 = await box(page, "#drag .segmented-tab:nth-of-type(3)");
            await page.mouse.move(ind.cx, ind.cy);
            await page.mouse.down();
            await glide(page, { x: ind.cx, y: ind.cy }, { x: t3.cx, y: t3.cy }, 12, 16);
            await sleep(60);
            await page.evaluate(() => window.__start(`() => +document.querySelector('#drag .segmented-indicator').getBoundingClientRect().left.toFixed(1)`));
            await page.evaluate(() => {
                const el = document.querySelector("#drag .segmented-indicator");
                el.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, pointerId: window.__pid ?? 1, pointerType: "mouse", clientX: window.__px, clientY: window.__py }));
            });
            await sleep(1200);
            await page.mouse.up();
            await sleep(300);
            const frames = await page.evaluate(() => window.__stop());
            const endX = (await box(page, "#drag .segmented-indicator")).x;
            return {
                startX: +ind.x.toFixed(1),
                endX: +endX.toFixed(1),
                model: await page.evaluate(() => window.__m.model()),
                commits: await page.evaluate(() => window.__m.commits()),
                trace: frames.map((f) => f[1]).filter((_, i) => i % 3 === 0).slice(0, 60),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 238, O-116: a fling from the first tab toward the fourth, then a newer choice 40 ms after the
       release: a model write (a consumer or the keyboard) or a click on the second tab. The newer choice
       holds after the fling would have settled, and the pill rests on it. */
    async tabinterrupt(ctxFor, tree) {
        const out = {};
        for (const how of ["write", "click"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabs");
                const ind = await box(page, "#drag .segmented-indicator");
                const t1 = await box(page, "#drag .segmented-tab:nth-of-type(2)");
                const t3 = await box(page, "#drag .segmented-tab:nth-of-type(3)");
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t3.cx, y: t3.cy }, 5, 8);
                await page.evaluate(() => window.__start(`() => +document.querySelector('#drag .segmented-indicator').getBoundingClientRect().left.toFixed(1)`));
                await page.mouse.up();
                await sleep(40);
                if (how === "write") await page.evaluate(() => window.__m.set("two"));
                else await page.mouse.click(t1.x + 6, t1.y + 4);
                await sleep(1400);
                const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const endX = (await box(page, "#drag .segmented-indicator")).x;
                out[how] = {
                    maxLeft: Math.max(...xs),
                    largestStep: +Math.max(...xs.slice(1).map((x, i) => Math.abs(x - xs[i]))).toFixed(1),
                    // Round 3: every frame's step from the release on, signed (+ toward the fling).
                    steps: xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(1)).slice(0, 30),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 40),
                    model: await page.evaluate(() => window.__m.model()),
                    commits: await page.evaluate(() => window.__m.commits()),
                    pillLeft: +endX.toFixed(1),
                    tab2Left: +t1.x.toFixed(1),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 238, R2-04-05: a press on the active pill 10 px off its centre, let go without a move. The
       pill holds still, nothing commits, and the gesture closes, so a drag after it commits. */
    async tabpress(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=tabs");
            const ind = await box(page, "#drag .segmented-indicator");
            await page.evaluate(() => window.__start(`() => +document.querySelector('#drag .segmented-indicator').getBoundingClientRect().left.toFixed(1)`));
            await page.mouse.move(ind.cx + 10, ind.cy);
            await page.mouse.down();
            await sleep(120);
            await page.mouse.up();
            await sleep(500);
            const frames = await page.evaluate(() => window.__stop());
            const xs = frames.map((f) => f[1]);
            const afterPress = await page.evaluate(() => window.__m.commits());
            const t2 = await box(page, "#drag .segmented-tab:nth-of-type(2)");
            await page.mouse.move(ind.cx, ind.cy);
            await page.mouse.down();
            await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 12, 16);
            await page.mouse.up();
            await sleep(900);
            return {
                largestMove: +Math.max(...xs.map((x) => Math.abs(x - xs[0]))).toFixed(1),
                commitsAfterPress: afterPress,
                commitsAfterDrag: await page.evaluate(() => window.__m.commits()),
                model: await page.evaluate(() => window.__m.model()),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* The tracker's ask: a primary Button whose host re-points its fill to its own --primary answers a
       hover. The settled background at rest and 400 ms into a hover, the library's own primary beside it. */
    async phover(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=button");
            const out = {};
            for (const id of ["primary", "hosted", "secondary", "hostedsec"]) {
                const b = await box(page, "#" + id);
                await page.mouse.move(5, 5);
                await sleep(400);
                const rest = await page.evaluate((id) => getComputedStyle(document.getElementById(id)).backgroundColor, id);
                await page.mouse.move(b.cx, b.cy);
                await sleep(400);
                const hover = await page.evaluate((id) => getComputedStyle(document.getElementById(id)).backgroundColor, id);
                out[id] = { rest, hover, changed: rest !== hover };
            }
            return out;
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* R-384: the strip's corners. Each option's own corner (its hover, press and focus box) against the
       pill's and the track's, which is the pill's plus the trim: on a fine pointer and a coarse one. */
    async radius(ctxFor, tree) {
        const out = {};
        for (const [name, opts] of [["fine", { viewport: DESK }], ["coarse", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: engine === "chromium" }]]) {
            const ctx = await ctxFor(opts);
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabs");
                out[name] = await page.evaluate(() => {
                    const r = (el) => { const cs = getComputedStyle(el); const b = el.getBoundingClientRect(); return { radius: cs.borderTopLeftRadius, h: +b.height.toFixed(1) }; };
                    const strip = document.querySelector("#drag");
                    return {
                        track: r(strip),
                        pill: r(strip.querySelector(".segmented-indicator")),
                        option: r(strip.querySelector(".segmented-tab:not([data-active])")),
                        activeOption: r(strip.querySelector(".segmented-tab[data-active]") ?? strip.querySelector(".segmented-tab")),
                        trim: getComputedStyle(strip).paddingTop,
                        vars: Object.fromEntries(["--radius-pill", "--radius-tab", "--bouncy-slider-radius", "--control-floor", "--radius-scale"].map((v) => [v, getComputedStyle(strip).getPropertyValue(v).trim()])),
                    };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 174, LT-3: drag the pill 300 px past the strip's far end, hold, let go. Read how far the pill's
       box leaves the strip's box while held and after, and how many times it changes direction settling. */
    async taboob(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=tabs");
            const strip = await box(page, "#drag");
            const ind = await box(page, "#drag .segmented-indicator");
            await page.mouse.move(ind.cx, ind.cy);
            await page.mouse.down();
            await page.evaluate(() => window.__start(`() => { const i = document.querySelector('#drag .segmented-indicator').getBoundingClientRect(); return [+i.left.toFixed(1), +i.right.toFixed(1)]; }`));
            await glide(page, { x: ind.cx, y: ind.cy }, { x: strip.r + 300, y: ind.cy }, 24, 16);
            await sleep(400);
            const held = await box(page, "#drag .segmented-indicator");
            await page.mouse.up();
            await sleep(1400);
            const frames = await page.evaluate(() => window.__stop());
            const rights = frames.map((f) => f[1][1]);
            let turns = 0, lastDir = 0;
            for (let i = 1; i < rights.length; i++) {
                const d = rights[i] - rights[i - 1];
                if (Math.abs(d) < 0.3) continue;
                const s = Math.sign(d);
                if (lastDir && s !== lastDir) turns++;
                lastDir = s;
            }
            return {
                stripRight: +strip.r.toFixed(1),
                heldPastStrip: +(held.r - strip.r).toFixed(1),
                maxPastStrip: +(Math.max(...rights) - strip.r).toFixed(1),
                endPastStrip: +(rights[rights.length - 1] - strip.r).toFixed(1),
                directionChanges: turns,
                model: await page.evaluate(() => window.__m.model()),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 155: a ToggleGroup item's selection. The item's background colour is read every frame from the
       click for 400 ms; a one-frame step is a first frame already at the final colour. */
    async toggle(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=toggle");
            const b = await box(page, '[data-slot="toggle-group-item"]:nth-of-type(2)');
            await page.mouse.move(b.cx, b.cy + 40);
            await sleep(300);
            await page.evaluate(() => window.__start(`() => { const e = document.querySelectorAll('[data-slot="toggle-group-item"]'); return [getComputedStyle(e[1]).backgroundColor, getComputedStyle(e[0]).backgroundColor, e[1].dataset.state]; }`));
            await sleep(50);
            await page.evaluate(() => window.__m.set("b"));
            await sleep(450);
            const frames = await page.evaluate(() => window.__stop());
            const on = frames.findIndex((f) => f[1][2] === "on");
            const after = frames.slice(on).map((f) => f[1][0]);
            const offAfter = frames.slice(on).map((f) => f[1][1]);
            const distinct = (a) => [...new Set(a)].length;
            return {
                transition: await page.evaluate(() => getComputedStyle(document.querySelectorAll('[data-slot="toggle-group-item"]')[1]).transitionProperty),
                selectFrames: distinct(after),
                leaveFrames: distinct(offAfter),
                first: after[0],
                last: after[after.length - 1],
                before: frames[0][1][0],
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 156: a primary Button pressed 500 ms and let go. Per frame: the painted scale (computed), the
       inline scale script wrote, and whether the two agree; x against y for the squash's shape. */
    async button(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=button");
            const b = await box(page, "#primary");
            await page.mouse.move(b.cx, b.cy);
            await sleep(300);
            await page.evaluate(() => window.__start(`() => { const e = document.querySelector('#primary'); return [getComputedStyle(e).scale, e.style.scale || 'none']; }`));
            await page.mouse.down();
            await sleep(500);
            await page.evaluate(() => (window.__upAt = performance.now()));
            await page.mouse.up();
            await sleep(900);
            const frames = await page.evaluate(() => window.__stop());
            const parse = (s) => (s === "none" ? [1, 1] : s.split(" ").map(Number).concat(s.split(" ").length === 1 ? [Number(s)] : []).slice(0, 2));
            let disagree = 0, nonUniform = 0, maxGap = 0, maxAniso = 0;
            for (const [, [comp, inl]] of frames) {
                const c = parse(comp), i = parse(inl);
                if (inl !== "none") {
                    const g = Math.max(Math.abs(c[0] - i[0]), Math.abs(c[1] - i[1]));
                    if (g > 0.002) disagree++;
                    maxGap = Math.max(maxGap, g);
                }
                const a = Math.abs(c[0] - c[1]);
                if (a > 0.002) nonUniform++;
                maxAniso = Math.max(maxAniso, a);
            }
            const minX = Math.min(...frames.map((f) => parse(f[1][0])[0]));
            const minY = Math.min(...frames.map((f) => parse(f[1][0])[1]));
            return {
                frames: frames.length,
                framesPaintedOffScript: disagree,
                largestGap: +maxGap.toFixed(4),
                framesNonUniform: nonUniform,
                largestXYDifference: +maxAniso.toFixed(4),
                deepest: [minX, minY],
                transition: await page.evaluate(() => getComputedStyle(document.querySelector("#primary")).transitionProperty),
                trace: frames.filter((_, i) => i % 4 === 0).map((f) => f[1][0]).slice(0, 50),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Round 2, row 156's rest: a site's own `:hover { scale: 1.05 }` on a Button, hovered and left. The
       computed scale per frame; a tween shows many values, a cut two. */
    async sitescale(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=button");
            const b = await box(page, "#sitescale");
            await page.mouse.move(b.cx, b.cy + 200);
            await sleep(300);
            await page.evaluate(() => window.__start(`() => getComputedStyle(document.querySelector('#sitescale')).scale`));
            await page.mouse.move(b.cx, b.cy);
            await sleep(700);
            await page.mouse.move(b.cx, b.cy + 200);
            await sleep(700);
            const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            return { scaleSteps: new Set(frames).size, peak: Math.max(...frames.map(Number)), trace: [...new Set(frames)].slice(0, 20) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 197: the Timeline disc's hover. The disc's computed scale per frame from the pointer's arrival. */
    async tlhover(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=timeline");
            await page.evaluate(() => document.querySelectorAll('.tl__mark .tl__disc')[3].setAttribute('data-w', ''));
            const d = await box(page, '.tl__disc[data-w]');
            if (!d) return { missing: true, marks: await page.evaluate(() => document.querySelectorAll('.tl__mark').length) };
            await page.mouse.move(d.cx, d.cy + 120);
            await sleep(300);
            await page.evaluate(() => window.__start(`() => { const e = document.querySelectorAll('.tl__mark .tl__disc')[3]; const cs = getComputedStyle(e); return [cs.scale, cs.backgroundColor]; }`));
            await sleep(40);
            await page.mouse.move(d.cx, d.cy);
            await sleep(500);
            await page.mouse.move(d.cx, d.cy + 120);
            await sleep(500);
            const frames = await page.evaluate(() => window.__stop());
            const scales = frames.map((f) => f[1][0]);
            const fills = frames.map((f) => f[1][1]);
            return { scaleSteps: [...new Set(scales)].length, fillSteps: [...new Set(fills)].length, scales: [...new Set(scales)].slice(0, 30) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 154: drag the first row by its handle to the third slot and let go. Each moved row's top is
       read every frame from the release; a jump is a frame that puts a row past its final slot. */
    async sortdrop(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sortable");
            const h = await box(page, '[data-row="a"] .m-handle');
            const c = await box(page, '[data-row="c"]');
            await page.mouse.move(h.cx, h.cy);
            await page.mouse.down();
            await glide(page, { x: h.cx, y: h.cy }, { x: h.cx, y: c.cy + 4 }, 16, 20);
            await sleep(400);
            await page.evaluate(() => window.__start(`() => ['b', 'c', 'a'].map((id) => +document.querySelector('[data-row="' + id + '"]').getBoundingClientRect().top.toFixed(1))`));
            await page.mouse.up();
            await sleep(900);
            const frames = await page.evaluate(() => window.__stop());
            const final = frames[frames.length - 1][1];
            const past = [0, 1].map((k) => Math.max(0, ...frames.map((f) => final[k] - f[1][k])));
            const moved = [0, 1].map((k) => new Set(frames.map((f) => f[1][k])).size);
            return { order: await page.evaluate(() => window.__m.order()), final, pastFinalPx: past.map((v) => +v.toFixed(1)), framesMoving: moved, first: frames[0][1], second: frames[1]?.[1] };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 159: a HandMark at rest, unscaled and under an ancestor at scale 0.5. The drawn mark's width
       against its words' width on screen; 1 is a mark as long as its words. */
    async handmark(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=handmark");
            await sleep(800);
            return await page.evaluate(() => Object.fromEntries(["plain", "scaled"].map((id) => {
                const hm = document.querySelector(`#${id} .hm`);
                const svg = hm.querySelector("svg.hm-mark");
                const range = document.createRange();
                const text = [...hm.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()) ?? hm;
                range.selectNodeContents(text);
                const words = range.getBoundingClientRect().width;
                const mark = svg ? svg.getBoundingClientRect().width : 0;
                return [id, { words: +words.toFixed(1), mark: +mark.toFixed(1), ratio: +(mark / words).toFixed(3) }];
            })));
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Round 2, row 159: the HandMark host's painted box against its layout box, per axis. */
    async hmdims(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=handmark");
            await sleep(800);
            return await page.evaluate(() => Object.fromEntries(["plain", "scaled"].map((id) => {
                const hm = document.querySelector(`#${id} .hm`);
                const r = hm.getBoundingClientRect();
                const svg = hm.querySelector("svg.hm-mark");
                return [id, { box: [+r.width.toFixed(2), +r.height.toFixed(2)], offset: [hm.offsetWidth, hm.offsetHeight], display: getComputedStyle(hm).display, rects: [...hm.getClientRects()].map((q) => [+q.width.toFixed(2), +q.height.toFixed(2)]), svgAttr: svg ? [svg.getAttribute("width"), svg.getAttribute("height")] : null }];
            })));
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 157 (i): five hops 70 ms apart across a sliding window. Each pip's painted x every frame; the
       largest one-frame move of any pip, and how often a pip moves against the travel. */
    async pagerhops(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=pager");
            await sleep(600);
            // Each pip is keyed by its button's name, since the window's members change.
            await page.evaluate(() => window.__start(`() => { const b = [...document.querySelectorAll('#pager button')]; return Object.fromEntries([...document.querySelectorAll('#pager .goo-dot')].map((d, k) => [b[k]?.getAttribute('aria-label') ?? k, +d.getBoundingClientRect().left.toFixed(1)])); }`));
            await sleep(50);
            for (let i = 0; i < 5; i++) {
                await page.evaluate((v) => window.__m.set(v), 5 + i);
                await sleep(70);
            }
            await sleep(1000);
            const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            let largest = 0;
            let against = 0;
            for (let f = 1; f < frames.length; f++) {
                for (const [k, x] of Object.entries(frames[f])) {
                    if (!(k in frames[f - 1])) continue;
                    const d = x - frames[f - 1][k];
                    largest = Math.max(largest, Math.abs(d));
                    if (d > 0.5) against++;
                }
            }
            const keys = Object.keys(frames[frames.length - 1]);
            const one = keys[3];
            return { pips: Object.keys(frames[0]).length, oneKey: one, oneTrace: frames.map((f) => f[one] ?? null).filter((_, i) => i % 2 === 0).slice(0, 60), largestMove: +largest.toFixed(1), framesAgainst: against, active: await page.evaluate(() => window.__m.active()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 157 (a): the active span's progress falls from 0.9 to 0.3. Its fill's width each frame; the
       largest one-frame drop. */
    async tlfall(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=timeline");
            await sleep(900);
            await page.evaluate(() => window.__start(`() => { const f = document.querySelectorAll('.tl__fill')[2]; return +(f.getBoundingClientRect().right - f.parentElement.getBoundingClientRect().left).toFixed(1); }`));
            await sleep(60);
            await page.evaluate(() => window.__m.progress(0.3));
            await sleep(1200);
            const xs = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            const drops = xs.slice(1).map((x, i) => xs[i] - x);
            return { from: xs[0], to: xs[xs.length - 1], largestDrop: +Math.max(...drops).toFixed(1), framesMoving: drops.filter((d) => Math.abs(d) > 0.05).length, trace: xs.filter((_, i) => i % 2 === 0).slice(0, 30) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 158 (d): the Timeline's detail pane when the current mark changes, and InfiniteScroll's end
       line when the list runs out. Per frame: how many panes show and the leaving one's opacity; the end
       line's opacity. */
    async panes(ctxFor, tree) {
        const out = {};
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=timeline");
            await page.evaluate(() => window.__start(`() => [...document.querySelectorAll('.tl__detail')].map((d) => { const cs = getComputedStyle(d); const f = /opacity\\(([\\d.]+)\\)/.exec(cs.filter); return +((+cs.opacity) * (f ? +f[1] : 1)).toFixed(2); })`));
            await sleep(60);
            await page.evaluate(() => window.__m.current("d"));
            await sleep(700);
            const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            out.timeline = { framesWithTwo: frames.filter((f) => f.length > 1).length, leavingOpacities: [...new Set(frames.filter((f) => f.length > 1).map((f) => f[0]))].slice(0, 12), arrival: frames.map((f) => f[f.length - 1]).slice(0, 14) };
        } finally {
            await page.close();
        }
        const page2 = await ctx.newPage();
        try {
            await load(page2, tree, "c=scroll");
            await page2.evaluate(() => window.__start(`() => { const e = document.getElementById('end'); return e ? +(+getComputedStyle(e.parentElement).opacity).toFixed(2) : null; }`));
            await sleep(60);
            await page2.evaluate(() => window.__m.end());
            await sleep(600);
            const frames = (await page2.evaluate(() => window.__stop())).map((f) => f[1]).filter((v) => v !== null);
            out.endLine = { steps: new Set(frames).size, first: frames[0], trace: frames.slice(0, 14) };
        } finally {
            await page2.close();
            await ctx.close();
        }
        return out;
    },

    /* The liquid-fill comment: a host's tint change at rest on a Slider's fill. The fill's background
       colour per frame from the change; the clock is the time to the last changed frame. */
    async tint(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            await page.evaluate(() => window.__start(`() => getComputedStyle(document.querySelector('#s .slider-range')).backgroundColor`));
            await sleep(60);
            await page.evaluate(() => { window.__t0 = performance.now(); document.querySelector('#s').style.setProperty('--slider-range-bg', 'oklch(0.6 0.2 25)'); });
            await sleep(700);
            const frames = await page.evaluate(() => window.__stop());
            const vals = frames.map((f) => f[1]);
            const first = vals[0];
            const iStart = vals.findIndex((v) => v !== first);
            let iEnd = iStart;
            for (let i = iStart; i < vals.length; i++) if (vals[i] !== vals[i - 1]) iEnd = i;
            return { steps: new Set(vals).size, ms: iStart >= 0 ? +(frames[iEnd][0] - frames[iStart - 1][0]).toFixed(0) : 0, from: first, to: vals[vals.length - 1] };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Row 239: a screen that both hovers and takes touch. A mouse rests away, a finger taps the slider,
       and the fill's strength and the root's :hover are read 400 ms later; then a mouse moves over it,
       which must paint the hover again. */
    async hybrid(ctxFor, tree) {
        // Chromium only: a touch context there reports `(hover: none)`, so the context is a
        // mouse one, which hovers, and the finger's tap is sent by the DevTools protocol.
        if (engine !== "chromium") return { skipped: "a touch tap on a hovering context needs the DevTools protocol" };
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            const cdp = await ctx.newCDPSession(page);
            await page.evaluate(() => { window.__types = []; document.addEventListener("pointerdown", (e) => window.__types.push(e.pointerType), true); });
            const t = await box(page, "#s .slider-track");
            const read = () => page.evaluate(() => ({
                hoverQuery: matchMedia("(hover: hover)").matches,
                hovered: document.querySelector("#s").matches(":hover"),
                strength: getComputedStyle(document.querySelector("#s .slider-range")).getPropertyValue("--liquid-fill-strength").trim(),
            }));
            await page.mouse.move(5, 5);
            await sleep(200);
            const rest = await read();
            const at = { x: Math.round(t.x + t.w * 0.3), y: Math.round(t.cy) };
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [at] });
            await sleep(60);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(400);
            const afterTap = await read();
            await page.mouse.move(t.x + t.w * 0.6, t.cy);
            await sleep(400);
            const mouseOver = await read();
            await page.mouse.move(5, 5);
            await sleep(400);
            const mouseAway = await read();
            return { rest, afterTap, mouseOver, mouseAway, types: await page.evaluate(() => window.__types), value: await page.evaluate(() => window.__m.value()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* The Slider's main press alone, beside the right-press cell: a click and a short drag. */
    async slmain(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            const t = await box(page, "#s .slider-track");
            await page.mouse.click(t.x + t.w * 0.2, t.cy);
            await sleep(300);
            const clicked = await page.evaluate(() => window.__m.value());
            await page.mouse.move(t.x + t.w * 0.2, t.cy);
            await page.mouse.down();
            await glide(page, { x: t.x + t.w * 0.2, y: t.cy }, { x: t.x + t.w * 0.7, y: t.cy }, 10, 16);
            await page.mouse.up();
            await sleep(300);
            return { clicked, dragged: await page.evaluate(() => window.__m.value()), log: await page.evaluate(() => window.__m.log()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* The Slider's right press: a press of the secondary button at 85 % of the track, held 300 ms, then
       let go (WebKit hears no release after its menu). The value and the slider's events are read. */
    async slright(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            const t = await box(page, "#s .slider-track");
            const before = await page.evaluate(() => window.__m.value());
            const at = { x: t.x + t.w * 0.85, y: t.cy };
            await page.mouse.move(at.x, at.y);
            await page.mouse.down({ button: "right" });
            await sleep(300);
            const held = await page.evaluate(() => window.__m.value());
            await page.mouse.move(at.x - 60, at.y);
            await sleep(100);
            await page.mouse.up({ button: "right" });
            await sleep(300);
            await page.keyboard.press("Escape");
            await sleep(100);
            const after = await page.evaluate(() => window.__m.value());
            // A main press after it still works. A press on the page first closes WebKit's
            // context menu, which takes the next press otherwise.
            await page.mouse.click(5, 5);
            await sleep(150);
            await page.mouse.click(t.x + t.w * 0.2, t.cy);
            await sleep(300);
            const left = await page.evaluate(() => window.__m.value());
            return { before, held, after, afterMainPress: left, log: await page.evaluate(() => window.__m.log()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Critic, row 154: a drop from the left list into the right list near its second row.
       Per frame from the release: each right-list row's top and the line under the list.
       "past" is how far a frame paints a box beyond where it ends (down the page). */
    async crossdrop(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=crossdrop");
            const h = await box(page, '[data-row="a1"] .m-handle');
            const b2 = await box(page, '[data-row="b2"]');
            await page.mouse.move(h.cx, h.cy);
            await page.mouse.down();
            await glide(page, { x: h.cx, y: h.cy }, { x: b2.x + 40, y: b2.y + 6 }, 24, 20);
            await sleep(600);
            const SRC = "() => { const o = ['b1','b2','b3','b4'].map((id) => { const e = document.querySelector('[data-row=\"' + id + '\"]'); return e ? +e.getBoundingClientRect().top.toFixed(1) : null; }); o.push(+document.getElementById('below').getBoundingClientRect().top.toFixed(1)); return o; }";
            await page.evaluate((s) => window.__start(s), SRC);
            await page.mouse.up();
            await sleep(1100);
            const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
            const final = frames[frames.length - 1];
            const past = final.map((fv, k) => +Math.max(0, ...frames.map((f) => (f[k] ?? fv) - fv)).toFixed(1));
            const short = final.map((fv, k) => +Math.max(0, ...frames.map((f) => fv - (f[k] ?? fv))).toFixed(1));
            const moving = final.map((_, k) => new Set(frames.map((f) => f[k])).size);
            return {
                a: await page.evaluate(() => window.__m.a()),
                b: await page.evaluate(() => window.__m.b()),
                labels: ["b1", "b2", "b3", "b4", "below"],
                final,
                pastFinalPx: past,
                shortOfFinalPx: short,
                distinctTops: moving,
                frames: frames.slice(0, 8),
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Critic, rows 153 and 174 on the dock's layer switcher (useDragMorph's second consumer):
       a drag of the indicator to the second tab; a press on the third tab; a drag toward the
       third tab ended by pointercancel. Per frame: the indicator's position on its axis, its
       opacity, the active layer. */
    async dockswitch(ctxFor, tree) {
        const out = {};
        // Round 2 adds "nudge" (a press on the third tab that moves 5 px before its release) and
        // "tapone" (a tap on the active tab).
        for (const kind of ["drag", "tap", "cancel", "nudge", "tapone"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=dockswitch");
                await sleep(500);
                const ind = await box(page, ".dock-layer-tab-indicator");
                const tabs = await page.evaluate(() => [...document.querySelectorAll(".dock-layer-tab")].map((t) => { const r = t.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; }));
                if (!ind || tabs.length < 3) { out[kind] = { missing: true, ind, tabs: tabs.length }; continue; }
                const vertical = Math.abs(tabs[1].cy - tabs[0].cy) > Math.abs(tabs[1].cx - tabs[0].cx);
                const pos = vertical ? "top" : "left";
                await page.evaluate(() => {
                    const l = document.querySelector(".dock-layer-tab")?.parentElement;
                    l?.addEventListener("pointerdown", (e) => (window.__pid = e.pointerId), true);
                    window.addEventListener("pointermove", (e) => { window.__px = e.clientX; window.__py = e.clientY; }, true);
                });
                const SRC = `() => { const e = document.querySelector('.dock-layer-tab-indicator'); const i = e.getBoundingClientRect(); return [+i.${pos}.toFixed(1), +(+getComputedStyle(e).opacity).toFixed(2), window.__m.layer()]; }`;
                const at = (t) => ({ x: t.cx, y: t.cy });
                await page.mouse.move(ind.cx, ind.cy);
                await page.evaluate((s) => window.__start(s), SRC);
                if (kind === "drag") {
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, at(tabs[1]), 14, 20);
                    await sleep(120);
                    await page.mouse.up();
                } else if (kind === "tap") {
                    await page.mouse.click(tabs[2].cx, tabs[2].cy);
                } else if (kind === "tapone") {
                    await page.mouse.click(tabs[0].cx, tabs[0].cy);
                } else if (kind === "nudge") {
                    await page.mouse.move(tabs[2].cx, tabs[2].cy);
                    await page.mouse.down();
                    await glide(page, at(tabs[2]), { x: tabs[2].cx + (vertical ? 0 : 5), y: tabs[2].cy + (vertical ? 5 : 0) }, 5, 16);
                    await page.mouse.up();
                } else {
                    await page.mouse.down();
                    await glide(page, { x: ind.cx, y: ind.cy }, at(tabs[2]), 12, 16);
                    await sleep(60);
                    await page.evaluate(() => {
                        const l = document.querySelector(".dock-layer-tab")?.parentElement;
                        l?.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, pointerId: window.__pid ?? 1, pointerType: "mouse", clientX: window.__px, clientY: window.__py }));
                    });
                    await sleep(1200);
                    await page.mouse.up();
                }
                await sleep(1300);
                const frames = (await page.evaluate(() => window.__stop())).map((f) => f[1]);
                const xs = frames.map((f) => f[0]);
                const dir = Math.sign((kind === "drag" ? tabs[1] : kind === "tapone" ? tabs[0] : tabs[2])[vertical ? "cy" : "cx"] - (vertical ? ind.cy : ind.cx)) || 1;
                let rev = 0, maxRev = 0, maxStep = 0;
                for (let i = 1; i < xs.length; i++) {
                    const d = (xs[i] - xs[i - 1]) * dir;
                    maxStep = Math.max(maxStep, Math.abs(xs[i] - xs[i - 1]));
                    if (d < -0.5) { rev++; maxRev = Math.max(maxRev, -d); }
                }
                out[kind] = {
                    axis: pos,
                    start: +(vertical ? ind.y : ind.x).toFixed(1),
                    tabStarts: tabs.map((t) => +(vertical ? t.y : t.x).toFixed(1)),
                    end: xs[xs.length - 1],
                    layer: await page.evaluate(() => window.__m.layer()),
                    commits: await page.evaluate(() => window.__m.commits()),
                    reversals: rev,
                    largestReversal: +maxRev.toFixed(1),
                    largestStep: +maxStep.toFixed(1),
                    minOpacity: Math.min(...frames.map((f) => f[1])),
                    trace: xs.filter((_, i) => i % 3 === 0).slice(0, 50),
                    opTrace: frames.map((f) => f[1]).slice(0, 90),
                    posTrace: xs.slice(0, 90),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 173 (glass's half): a skeleton grid slotted into InfiniteScroll's loading row, with no
       width of its own, beside the list's width; the default ring's centre beside the list's;
       then the first page lands where the skeleton was, and the first card's box is read
       against the first tile's. */
    async loadrow(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=loadrow");
            const host = await box(page, "#slotted");
            const sk = await box(page, "#sk");
            const tile = await box(page, "#sk > :first-child");
            const ringHost = await box(page, "#ringed");
            const ring = await box(page, "#ringed .glass-dot-ring");
            await page.evaluate(() => window.__m.land());
            await sleep(600);
            const card = await box(page, "#grid > :first-child");
            const r1 = (n) => +n.toFixed(1);
            return {
                hostWidth: r1(host.w),
                skeletonWidth: r1(sk.w),
                ringOffCentre: r1(ring.cx - ringHost.cx),
                tile: [r1(tile.x), r1(tile.y), r1(tile.w)],
                card: [r1(card.x), r1(card.y), r1(card.w)],
                cardFromTile: [r1(card.x - tile.x), r1(card.y - tile.y), r1(card.w - tile.w)],
            };
        } finally {
            await page.close();
            await ctx.close();
        }
    },

    /* Critic, row 153's seat: drag each strip's pill to the second tab and let go. "refuse":
       the owner never takes the choice; "late": it takes it 150 ms later. Per frame the
       pill's left; the largest one-frame step and every step over 20 px. */
    async tabsedge(ctxFor, tree) {
        const out = {};
        for (const id of ["refuse", "late"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=tabsedge");
                const ind = await box(page, `#${id} .segmented-indicator`);
                const t2 = await box(page, `#${id} .segmented-tab:nth-of-type(2)`);
                await page.mouse.move(ind.cx, ind.cy);
                await page.mouse.down();
                await page.evaluate((s) => window.__start(s), `() => +document.querySelector('#${id} .segmented-indicator').getBoundingClientRect().left.toFixed(1)`);
                await glide(page, { x: ind.cx, y: ind.cy }, { x: t2.cx, y: t2.cy }, 14, 20);
                await sleep(120);
                await page.evaluate(() => (window.__upAt = performance.now()));
                await page.mouse.up();
                await sleep(1400);
                const frames = await page.evaluate(() => window.__stop());
                const xs = frames.map((f) => f[1]);
                const steps = xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(1));
                out[id] = {
                    start: +ind.x.toFixed(1),
                    tab2: +t2.x.toFixed(1),
                    end: xs[xs.length - 1],
                    largestStep: Math.max(...steps.map(Math.abs)),
                    jumps: steps.filter((d) => Math.abs(d) > 20),
                    asks: await page.evaluate(() => window.__m.asks()),
                    trace: xs.filter((_, i) => i % 2 === 0).slice(0, 70),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },

    /* Critic, the right press: a secondary press on a point of the slider whose target is
       the slider's root itself (not its track or thumb), held, moved and let go. */
    async slroot(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=slider");
            const pt = await page.evaluate(() => {
                const root = document.querySelector("#s");
                const r = root.getBoundingClientRect();
                let best = null;
                for (let y = r.top + 0.5; y < r.bottom; y += 1) {
                    for (let x = r.left + 0.5; x < r.right; x += 2) {
                        if (document.elementFromPoint(x, y) === root && (!best || x > best.x)) best = { x, y };
                    }
                }
                const t = document.querySelector("#s .slider-track").getBoundingClientRect();
                return { pt: best, root: [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(1)), track: [t.left, t.top, t.width, t.height].map((v) => +v.toFixed(1)) };
            });
            if (!pt.pt) return { noRootPoint: true, ...pt };
            const before = await page.evaluate(() => window.__m.value());
            await page.mouse.move(pt.pt.x, pt.pt.y);
            await page.mouse.down({ button: "right" });
            await sleep(300);
            const held = await page.evaluate(() => window.__m.value());
            await page.mouse.move(pt.pt.x - 80, pt.pt.y);
            await sleep(100);
            const moved = await page.evaluate(() => window.__m.value());
            await page.mouse.up({ button: "right" });
            await sleep(300);
            await page.keyboard.press("Escape");
            await sleep(100);
            return { ...pt, before, held, moved, after: await page.evaluate(() => window.__m.value()), log: await page.evaluate(() => window.__m.log()) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
};

Object.assign(CELLS, extraCells({ load, box, glide, sleep, DESK }), critic3Cells({ load, box, glide, sleep, DESK }));
const browser = await pw[engine].launch({ headless: true });
const results = { engine, scheme, motion, version: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    const ctxFor = async (opts) => {
        const ctx = await browser.newContext({ ...opts, colorScheme: scheme === "dark" ? "dark" : "light", reducedMotion: motion === "reduce" ? "reduce" : "no-preference" });
        return ctx;
    };
    for (const cell of cellArg.split(",")) {
        results.cells[cell] = {};
        for (const tree of treeArg.split(",")) {
            const ctxFor2 = async (opts) => {
                const c = await ctxFor(opts);
                await route(c, tree);
                return c;
            };
            try {
                results.cells[cell][tree] = await CELLS[cell](ctxFor2, tree);
            } catch (e) {
                results.cells[cell][tree] = { error: String(e).slice(0, 400) };
            }
        }
    }
} finally {
    await browser.close();
}
const json = JSON.stringify(results, null, 1);
if (outPath) writeFileSync(outPath, json);
console.log(json.slice(0, 6000));
