// witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name>
//   [--cells <list>] [--schemes light,dark] [--gpu 1]
// The latch-1140 lane's witness. It serves a built tree from this process (serve.mjs,
// stopped in `finally`), opens one browser, and a context per cell, each closed in
// `finally`. Writes readings/<label>-<engine>.json; every cell records what it read and
// `ok` where the row says what it must be. A 1280 x 800 viewport under a 56 px fixed bar
// unless named. Cells:
//   foot      a 200 px card from the foot at 49, 50 and 51 px shown
//   top       the card met on the way up at 50, 63, 64 and 65 px under the bar
//   tall      a unit 2.5 viewports tall from the foot at 190, 199, 200, 201 and 210 px shown
//   out       the card leaving by the top (its foot 57, 56, 55 px down) and by the foot
//             (its top 799, 800, 801 px down)
//   first     first paint with units in view and below: each unit's first write, its
//             opacity, its animations
//   prm       Reduce Motion: states written, nothing hidden, nothing animated
//   print     print media: a unit that is out is drawn
//   forced    forced colours: the same
//   turn      a turn mid-flight each way: opacity and translate per frame
//   small     a 16 px unit stopped with 4 px of it past the foot: it comes in once and
//             its rise does not take it out again
//   kinds     the rise's animations: clocks, curves, first keyframes, the siblings'
//             delays; the way out's
//   fade      the same for v-latch="'fade'"
//   writes    a long scroll down and back: every attribute write against the flips
//   observers IntersectionObserver constructions and observe calls at 3 units and at 60
//   scroller  a 600 px scroller root: the foot and the top
//   glass     glass Cards (options): their own transition list beside an unlatched one,
//             and the transitions a theme switch runs on each
//   listeners (Chromium) scroll listeners on window, document and the scroller
//   pop-<v>   one 200 px unit in a variant (plain, dim, inline, alert, shift; see the
//             harness page): at rest out, every frame of its way in from the foot and of
//             its way out again: the largest fall of opacity on the way in, the largest
//             rise on the way out, its own translate
//   hit       what the pointer meets over a unit that is out with 40 px of it at the foot,
//             over the same unit once in, and over one out with its foot 40 px under the bar
//   tempo     the kinds cell with `--motion-tempo: 2` on the root: every clock doubled
//   tempo-fade the same for v-latch="'fade'"
//   focus     Tab (Option-Tab in WebKit) from a card in view to a button at the top of a
//             card that is out with 40 px of it at the foot
//   focus-top Shift-Tab to a button at the foot of a card that is out with its foot 40 px
//             under the bar
//   focus-below the same Tab to a card wholly below the fold
//   share-later, share-first  a v-latch figure the page also watches with
//             useScrollLatch().observe, added 400 ms after mount or before v-latch
//   throw     a page's listener that throws as its unit comes in, beside a v-latch card
//             that comes in on the same frame
//   child     a glass Timeline's mark and a button with pointer-events: auto of its own,
//             each inside a card that is out, 12 px above the foot: hit, hover and click
//   curve     two cards that come in on one frame, the first with a `--spring-present`
//             that is not a curve
//   focus-hold a button focused in a card in view; the card scrolled wholly below the fold
//             and back to 40 px at the foot, the focus still on the button
//   deep      the style a flip costs: a card holding 3,000 SVG marks, its `data-latch`
//             set out and in 40 times by hand, each followed by a read of the last mark's
//             computed pointer-events
//   snap      a unit kept visible (opacity 0.85 in `utilities`) brought in from the foot and
//             turned out under the bar after 50 ms: the largest translate step in a frame
//   trace     (Chromium, --gpu 1) a 390 px reading page scrolled down and back on the
//             GPU: frame intervals, the renderer, script and style time
//   Part 3, the hold (`which=held`: three cards, the second v-latch="{ kind, held }"):
//   held-across   held in view, then scrolled wholly below the fold, wholly above the bar
//             and back: the held card's state each time, its writes after the hold (none),
//             its siblings' (each out and in), and what the pointer meets on its button
//   held-out  held in view, scrolled wholly below the fold (in), released (read again:
//             out), then the row jumped into view: the three cards' arrivals, one frame,
//             with their delays
//   held-in   held in view and released in view: in, nothing written
//   held-take a card out with 40 px of it at the foot, then held: in where it is, the
//             largest travel of its arrival
//   Round 2: W, H, MOTION (no-preference | reduce) and GPU=1 (Chromium with the ANGLE
//   Metal flags) from the environment; HOLD=ref opens the held page with its hold as a ref
//   inside a registration object, and the cells render the host again while it is held.
//   Each held cell also asks that the site's ref is still a boolean at its end and that the
//   page logged no error.
import { mkdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const ALL = "foot,top,tall,out,first,prm,print,forced,turn,small,kinds,fade,writes,observers,scroller,glass,listeners,pop-plain,pop-dim,pop-inline,pop-alert,pop-shift,hit,tempo,tempo-fade,focus,focus-top,focus-below,share-later,share-first,throw,child,curve,snap,focus-hold,deep";
const POPS = ["plain", "dim", "inline", "alert", "shift"];
const opt = { dist: "", engine: "chromium", label: "x", cells: ALL, schemes: "light,dark", gpu: "0" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = opt.cells.split(",");
const SCHEMES = opt.schemes.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const out = { label: opt.label, engine: opt.engine, dist: opt.dist, at: new Date().toString(), cells: {} };
const put = (cell, key, value) => {
    out.cells[cell] ??= {};
    out.cells[cell][key] = value;
};

// Counts IntersectionObserver constructions and observe calls, and every attribute write
// on a unit with its frame, from before the page's own script runs.
const INIT = () => {
    const Native = window.IntersectionObserver;
    window.__io = [];
    window.IntersectionObserver = class extends Native {
        constructor(cb, options) {
            super(cb, options);
            const rec = { rootMargin: options?.rootMargin ?? "", threshold: options?.threshold ?? 0, root: options?.root ? options.root.className || options.root.tagName : null, observed: 0 };
            window.__io.push(rec);
            const observe = this.observe.bind(this);
            this.observe = (el) => {
                rec.observed++;
                observe(el);
            };
        }
    };
    window.__frame = 0;
    const tick = () => {
        window.__frame++;
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.__writes = [];
    new MutationObserver((records) => {
        for (const r of records) {
            if (!r.attributeName?.startsWith("data-latch")) continue;
            window.__writes.push({
                unit: r.target.getAttribute("data-unit"),
                name: r.attributeName,
                old: r.oldValue,
                now: r.target.getAttribute(r.attributeName),
                frame: window.__frame,
                t: performance.now(),
            });
        }
    }).observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["data-latch", "data-latch-from"] });
};

async function context(browser, { w = Number(process.env.W ?? 1280), h = Number(process.env.H ?? 800), scheme = "light", motion = "no-preference" } = {}) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: motion });
    await ctx.addInitScript(INIT);
    return ctx;
}

async function open(ctx, base, query, scheme) {
    const page = await ctx.newPage();
    page.errors = [];
    page.on("pageerror", (e) => page.errors.push(String(e).slice(0, 200)));
    page.logged = [];
    page.on("console", (m) => {
        if (m.type() === "error") page.logged.push(m.text().slice(0, 200));
    });
    await page.goto(`${base}/?c=latch&${query}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__latchReady === true, null, { timeout: 30000 });
    await sleep(150);
    return page;
}

// In-page helpers, installed per page.
const HELPERS = () => {
    window.__u = (i) => document.querySelector(`[data-unit="${i}"]`);
    window.__settle = () =>
        new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60)))));
    window.__put = async (el, y) => {
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - y, behavior: "instant" });
        await window.__settle();
    };
    // Unit i's state, opacity, box, and how much of it shows under the bar.
    window.__read = (i) => {
        const el = window.__u(i);
        const r = el.getBoundingClientRect();
        const shown = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 56));
        return { state: el.dataset.latch ?? null, opacity: getComputedStyle(el).opacity, top: Math.round(r.top), height: Math.round(r.height), shown: Math.round(shown) };
    };
    // Scrolls the window so unit i's top edge sits `y` px down the viewport, at once.
    window.__place = async (i, y) => {
        const el = window.__u(i);
        const top = el.getBoundingClientRect().top + scrollY;
        scrollTo({ top: top - y, behavior: "instant" });
        await window.__settle();
        const r = el.getBoundingClientRect();
        return { top: Math.round(r.top * 100) / 100, bottom: Math.round(r.bottom * 100) / 100, state: el.dataset.latch ?? null, from: el.dataset.latchFrom ?? null };
    };
};

async function place(page, i, y) {
    return page.evaluate(([i, y]) => window.__place(i, y), [i, y]);
}

const CELL = {
    async foot(page) {
        const vh = await page.evaluate(() => innerHeight);
        const r = {};
        for (const k of [49, 50, 51]) r[k] = await place(page, 0, vh - k);
        return { at: r, ok: r[49].state === "out" && r[50].state === "in" && r[51].state === "in" && r[50].from === "end" };
    },
    async top(page) {
        const vh = await page.evaluate(() => innerHeight);
        const pre = [await place(page, 0, vh - 100), await place(page, 0, 56 - 200 - 10)];
        const r = {};
        for (const k of [50, 63, 64, 65]) r[k] = await place(page, 0, 56 + k - 200);
        return { pre, at: r, ok: pre[1].state === "out" && pre[1].from === "start" && r[50].state === "out" && r[63].state === "out" && r[64].state === "in" && r[65].state === "in" && r[64].from === "start" };
    },
    async tall(page) {
        const vh = await page.evaluate(() => innerHeight);
        const r = {};
        for (const k of [190, 199, 200, 201, 210]) r[k] = await place(page, 0, vh - k);
        return { height: await page.evaluate(() => window.__u(0).getBoundingClientRect().height), at: r, ok: r[190].state === "out" && r[199].state === "out" && r[200].state === "in" && r[201].state === "in" && r[210].state === "in" };
    },
    async out(page) {
        const vh = await page.evaluate(() => innerHeight);
        await place(page, 0, 300);
        const byTop = {};
        for (const k of [57, 56, 55]) byTop[k] = await place(page, 0, k - 200);
        await place(page, 0, 300);
        const byFoot = {};
        for (const k of [799, 800, 801]) byFoot[k] = await place(page, 0, k);
        return {
            byTop,
            byFoot,
            ok: byTop[57].state === "in" && byTop[55].state === "out" && byTop[55].from === "start" && byFoot[799].state === "in" && byFoot[801].state === "out" && byFoot[801].from === "end",
        };
    },
    async first(page) {
        return page.evaluate(() => {
            const units = [...document.querySelectorAll("[data-unit]")];
            const rows = units.map((el) => {
                const r = el.getBoundingClientRect();
                const first = window.__writes.find((w) => w.unit === el.dataset.unit && w.name === "data-latch");
                return { unit: el.dataset.unit, top: Math.round(r.top), state: el.dataset.latch, first: first?.now, opacity: getComputedStyle(el).opacity, animations: el.getAnimations().length };
            });
            const inView = rows.filter((r) => r.top < innerHeight);
            const below = rows.filter((r) => r.top >= innerHeight);
            const ok =
                inView.length > 0 && below.length > 0 &&
                inView.every((r) => r.state === "in" && r.first === "in" && r.opacity === "1" && r.animations === 0) &&
                below.every((r) => r.state === "out" && r.opacity === "0" && r.animations === 0);
            return { rows, ok };
        });
    },
    async prm(page) {
        const vh = await page.evaluate(() => innerHeight);
        const before = await page.evaluate(() => ({ state: window.__u(1).dataset.latch, opacity: getComputedStyle(window.__u(1)).opacity }));
        const inn = await place(page, 0, vh - 100);
        const anim = await page.evaluate(() => [...document.querySelectorAll("[data-unit]")].reduce((n, el) => n + el.getAnimations().length, 0));
        const gone = await place(page, 0, vh + 10);
        const after = await page.evaluate(() => ({ state: window.__u(0).dataset.latch, opacity: getComputedStyle(window.__u(0)).opacity, animations: window.__u(0).getAnimations().length }));
        return { before, in: inn, animations: anim, out: gone, after, ok: before.state === "out" && before.opacity === "1" && inn.state === "in" && anim === 0 && after.state === "out" && after.opacity === "1" && after.animations === 0 };
    },
    async print(page) {
        const screen = await page.evaluate(() => ({ state: window.__u(4).dataset.latch, opacity: getComputedStyle(window.__u(4)).opacity }));
        await page.emulateMedia({ media: "print" });
        const print = await page.evaluate(() => ({ state: window.__u(4).dataset.latch, opacity: getComputedStyle(window.__u(4)).opacity }));
        return { screen, print, ok: screen.state === "out" && screen.opacity === "0" && print.opacity === "1" };
    },
    async forced(page) {
        const screen = await page.evaluate(() => ({ state: window.__u(4).dataset.latch, opacity: getComputedStyle(window.__u(4)).opacity }));
        try {
            await page.emulateMedia({ forcedColors: "active" });
        } catch (e) {
            return { unsupported: String(e).slice(0, 200) };
        }
        const forced = await page.evaluate(() => ({ matches: matchMedia("(forced-colors: active)").matches, opacity: getComputedStyle(window.__u(4)).opacity }));
        return { screen, forced, ok: forced.matches ? forced.opacity === "1" : null };
    },
    async turn(page) {
        const vh = await page.evaluate(() => innerHeight);
        return page.evaluate(async (vh) => {
            const el = window.__u(0);
            const top = el.getBoundingClientRect().top + scrollY;
            const to = (y) => scrollTo({ top: top - y, behavior: "instant" });
            const record = (ms) =>
                new Promise((done) => {
                    const s = [];
                    const t0 = performance.now();
                    const step = () => {
                        const cs = getComputedStyle(el);
                        s.push({ t: Math.round(performance.now() - t0), state: el.dataset.latch, opacity: Math.round(Number(cs.opacity) * 1000) / 1000, translate: cs.translate });
                        if (performance.now() - t0 < ms) requestAnimationFrame(step);
                        else done(s);
                    };
                    requestAnimationFrame(step);
                });
            const waitFor = (state) =>
                new Promise((done) => {
                    const t0 = performance.now();
                    const check = () => (el.dataset.latch === state || performance.now() - t0 > 2000 ? done(performance.now()) : requestAnimationFrame(check));
                    check();
                });
            // A: comes in, turned out 50 ms in.
            to(vh + 20);
            await window.__settle();
            const a = record(500);
            to(vh - 60);
            await waitFor("in");
            await new Promise((r) => setTimeout(r, 50));
            to(vh + 20);
            const A = await a;
            await new Promise((r) => setTimeout(r, 300));
            // B: at rest in, goes out, turned in 40 ms in.
            to(vh - 120);
            await window.__settle();
            await new Promise((r) => setTimeout(r, 300));
            const b = record(500);
            to(vh + 20);
            await waitFor("out");
            await new Promise((r) => setTimeout(r, 40));
            to(vh - 120);
            const B = await b;
            // The largest change of opacity between frames, around each turn.
            const jump = (s) => {
                let max = 0;
                for (let i = 1; i < s.length; i++) max = Math.max(max, Math.abs(s[i].opacity - s[i - 1].opacity));
                return Math.round(max * 1000) / 1000;
            };
            // 0.3: above the most a 120 ms rise lands in one 60 Hz frame (0.284), under any jump.
            return { A, B, jumpA: jump(A), jumpB: jump(B), ok: jump(A) <= 0.3 && jump(B) <= 0.3 && A.some((x) => x.opacity > 0 && x.opacity < 1) && B.some((x) => x.opacity > 0 && x.opacity < 1) };
        }, vh);
    },
    async small(page) {
        const vh = await page.evaluate(() => innerHeight);
        // The harness card's padding and border make it 34 px; this one is 16.
        await page.evaluate(() => Object.assign(window.__u(0).style, { padding: "0", border: "0", blockSize: "16px" }));
        await place(page, 0, vh + 20);
        const n0 = await page.evaluate(() => window.__writes.length);
        const at = await place(page, 0, vh - 4);
        await sleep(900);
        const writes = await page.evaluate((n0) => window.__writes.slice(n0).filter((w) => w.name === "data-latch").map((w) => w.now), n0);
        const end = await page.evaluate(() => ({ state: window.__u(0).dataset.latch, opacity: getComputedStyle(window.__u(0)).opacity }));
        const height = await page.evaluate(() => window.__u(0).getBoundingClientRect().height);
        return { height, at, writes, end, ok: height === 16 && writes.join() === "in" && end.state === "in" && end.opacity === "1" };
    },
    async kinds(page) {
        const vh = await page.evaluate(() => innerHeight);
        return page.evaluate(async (vh) => {
            const units = [...document.querySelectorAll("[data-unit]")];
            const first = units[0].getBoundingClientRect().top + scrollY;
            const read = (el) => {
                const a = el.getAnimations()[0];
                if (!a) return null;
                const t = a.effect.getTiming();
                const k = a.effect.getKeyframes()[0];
                return { delay: t.delay, duration: t.duration, easing: t.easing, fill: t.fill, from: { opacity: k.opacity, translate: k.translate ?? null }, frames: a.effect.getKeyframes().length };
            };
            // Up from the foot: every unit in one jump.
            scrollTo({ top: first - 200, behavior: "instant" });
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
            const up = units.map((el) => ({ unit: el.dataset.unit, from: el.dataset.latchFrom, motion: read(el) }));
            await new Promise((r) => setTimeout(r, 600));
            // Out by the top (every unit wholly above the bar's line), then back down.
            scrollTo({ top: first + 600, behavior: "instant" });
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
            const gone = units.map((el) => ({ unit: el.dataset.unit, state: el.dataset.latch, from: el.dataset.latchFrom, motion: read(el) }));
            await new Promise((r) => setTimeout(r, 600));
            scrollTo({ top: first - 200, behavior: "instant" });
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
            const down = units.map((el) => ({ unit: el.dataset.unit, from: el.dataset.latchFrom, motion: read(el) }));
            return { up, gone, down, tokens: { present: getComputedStyle(units[0]).getPropertyValue("--spring-present").trim(), exit: getComputedStyle(units[0]).getPropertyValue("--exit-curve").trim(), rise: getComputedStyle(units[0]).getPropertyValue("--scroll-reveal-rise").trim() } };
        }, vh);
    },
    async fade(page) {
        // The same three legs for v-latch="'fade'": 200 ms, no delay, no travel.
        return CELL.kinds(page);
    },
    async writes(page) {
        return page.evaluate(async () => {
            window.__writes.length = 0;
            const f0 = window.__frame;
            const H = document.documentElement.scrollHeight - innerHeight;
            for (const dir of [1, -1]) {
                for (;;) {
                    const y = scrollY + dir * 9;
                    scrollTo({ top: y, behavior: "instant" });
                    await new Promise((r) => requestAnimationFrame(r));
                    if ((dir > 0 && scrollY >= H) || (dir < 0 && scrollY <= 0)) break;
                }
            }
            await new Promise((r) => setTimeout(r, 200));
            const w = window.__writes;
            const frames = window.__frame - f0;
            const byFrame = new Map();
            for (const x of w) byFrame.set(x.frame, (byFrame.get(x.frame) ?? 0) + 1);
            const flips = w.filter((x) => x.name === "data-latch").length;
            const idle = w.filter((x) => x.old === x.now).length;
            const seq = {};
            for (const x of w.filter((x) => x.name === "data-latch")) (seq[x.unit] ??= []).push(x.now);
            const alternates = Object.values(seq).every((s) => s.every((v, i) => i === 0 || v !== s[i - 1]));
            return { frames, writes: w.length, flips, fromWrites: w.length - flips, idleWrites: idle, framesWithWrites: byFrame.size, maxWritesInAFrame: Math.max(0, ...byFrame.values()), sequences: seq, ok: idle === 0 && alternates && flips > 0 };
        });
    },
    async observers(page) {
        return page.evaluate(() => ({ units: document.querySelectorAll("[data-unit]").length, constructed: window.__io }));
    },
    async scroller(page) {
        return page.evaluate(async () => {
            const port = document.querySelector(".latch-port");
            const el = window.__u(0);
            const settle = window.__settle;
            const pr = port.getBoundingClientRect();
            const at = async (y) => {
                const top = el.getBoundingClientRect().top - pr.top + port.scrollTop;
                port.scrollTo({ top: top - y, behavior: "instant" });
                await settle();
                return { state: el.dataset.latch, from: el.dataset.latchFrom ?? null };
            };
            const H = pr.height;
            const foot = { 49: await at(H - 49), 50: await at(H - 50), 51: await at(H - 51) };
            await at(-300);
            const top = { 50: await at(56 + 50 - 200), 63: await at(56 + 63 - 200), 65: await at(56 + 65 - 200) };
            return { height: H, foot, top, ok: foot[49].state === "out" && foot[50].state === "in" && top[50].state === "out" && top[63].state === "out" && top[65].state === "in" && top[65].from === "start" };
        });
    },
    async glass(page) {
        const vh = await page.evaluate(() => innerHeight);
        const lists = await page.evaluate(() => {
            const pick = (el) => {
                const cs = getComputedStyle(el);
                return { property: cs.transitionProperty, duration: cs.transitionDuration };
            };
            return { latched: pick(window.__u(0)), ref: pick(document.querySelector("[data-ref]")) };
        });
        // Below the fold the latched Card is out and hidden, whatever its own layers set.
        const rest = await page.evaluate(() => ({ state: window.__u(0).dataset.latch, opacity: getComputedStyle(window.__u(0)).opacity }));
        const during = await page.evaluate(async (vh) => {
            const el = window.__u(0);
            scrollTo({ top: el.getBoundingClientRect().top + scrollY - (vh - 150), behavior: "instant" });
            const t0 = performance.now();
            while (el.dataset.latch !== "in" && performance.now() - t0 < 2000) await new Promise((r) => requestAnimationFrame(r));
            await new Promise((r) => requestAnimationFrame(r));
            return { state: el.dataset.latch, animations: el.getAnimations().map((a) => a.constructor.name) };
        }, vh);
        await sleep(500);
        await place(page, 0, 200);
        await sleep(300);
        // A theme switch, which moves each card's border colour on its own transition list:
        // the transitions the latched card runs over eight frames, beside the unlatched one.
        const theme = await page.evaluate(async () => {
            const cards = { latched: window.__u(0), ref: document.querySelector("[data-ref]") };
            const seen = { latched: new Set(), ref: new Set() };
            document.documentElement.classList.toggle("dark");
            for (let i = 0; i < 8; i++) {
                for (const [k, el] of Object.entries(cards))
                    for (const a of el.getAnimations()) seen[k].add(`${a.constructor.name}:${a.transitionProperty ?? ""}`);
                await new Promise((r) => requestAnimationFrame(r));
            }
            document.documentElement.classList.toggle("dark");
            return { latched: [...seen.latched].sort(), ref: [...seen.ref].sort() };
        });
        return {
            lists,
            during,
            theme,
            rest,
            ok:
                rest.state === "out" &&
                rest.opacity === "0" &&
                lists.latched.property === lists.ref.property &&
                lists.latched.duration === lists.ref.duration &&
                during.animations.includes("Animation") &&
                theme.latched.join() === theme.ref.join() &&
                theme.latched.some((x) => x.startsWith("CSSTransition")),
        };
    },
};

// One unit from rest out, in from the foot and out again, filmed a frame at a time.
async function pop(page, v) {
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(0);
        const read = () => {
            const cs = getComputedStyle(el);
            return { state: el.dataset.latch, opacity: cs.opacity, translate: cs.translate, pointer: cs.pointerEvents };
        };
        const film = (ms, act) =>
            new Promise((done) => {
                const s = [];
                const t0 = performance.now();
                const step = () => {
                    const cs = getComputedStyle(el);
                    s.push({ t: Math.round(performance.now() - t0), state: el.dataset.latch, opacity: Math.round(Number(cs.opacity) * 1000) / 1000, translate: cs.translate });
                    if (performance.now() - t0 < ms) requestAnimationFrame(step);
                    else done(s);
                };
                requestAnimationFrame(() => {
                    act();
                    requestAnimationFrame(step);
                });
            });
        await window.__place(0, vh + 40);
        await new Promise((r) => setTimeout(r, 400));
        const rest = read();
        const top = el.getBoundingClientRect().top + scrollY;
        const inLeg = await film(500, () => scrollTo({ top: top - (vh - 120), behavior: "instant" }));
        await new Promise((r) => setTimeout(r, 300));
        const shown = read();
        const outLeg = await film(500, () => scrollTo({ top: top - (vh + 40), behavior: "instant" }));
        await new Promise((r) => setTimeout(r, 300));
        const after = read();
        const steps = (leg) => leg.slice(1).map((f, i) => f.opacity - leg[i].opacity);
        const r3 = (x) => Math.round(x * 1000) / 1000;
        return {
            rest,
            shown,
            after,
            fallIn: r3(Math.max(0, ...steps(inLeg).map((d) => -d))),
            riseOut: r3(Math.max(0, ...steps(outLeg))),
            inLeg,
            outLeg,
        };
    });
    const x = (t) => (t === "none" ? "0px" : t.split(" ")[0]);
    const ys = r.inLeg.map((f) => (f.translate === "none" ? "0px" : f.translate.split(" ")[1] ?? "0px"));
    const moved = ys.some((y) => y !== "0px");
    const faded = r.inLeg.some((f) => f.opacity > 0 && f.opacity < 1);
    const legs = r.fallIn <= 0.01 && r.riseOut <= 0.01 && r.shown.state === "in" && r.after.state === "out" && r.rest.state === "out";
    const still = (o) => [r.rest, r.shown, r.after, ...r.inLeg, ...r.outLeg].every((f) => String(f.opacity) === o) && !moved;
    const want = {
        plain: () => r.rest.opacity === "0" && r.shown.opacity === "1" && r.after.opacity === "0" && faded && moved,
        // A unit kept visible is on screen while it is out: nothing fades it or moves it.
        dim: () => still("0.85"),
        inline: () => still("0.85"),
        alert: () => still("1"),
        shift: () => [r.rest, r.shown, r.after, ...r.inLeg, ...r.outLeg].every((f) => x(f.translate) === "-40px") && faded && moved,
    };
    return { ...r, ys: [...new Set(ys)].slice(0, 8), ok: legs && want[v]() };
}

// What the pointer meets over a unit: its state, whether the hit lands in it, whether it
// matches :hover, and its computed pointer-events.
async function pointAt(page, x, y) {
    await page.mouse.move(2, 400);
    await page.mouse.move(x, y);
    await sleep(80);
    return page.evaluate(([x, y]) => {
        const el = window.__u(0);
        const at = document.elementFromPoint(x, y);
        return { state: el.dataset.latch, hit: !!at && el.contains(at), hovered: el.matches(":hover"), pointer: getComputedStyle(el).pointerEvents, opacity: getComputedStyle(el).opacity };
    }, [x, y]);
}

CELL.hit = async (page) => {
    const vh = await page.evaluate(() => innerHeight);
    const footPlaced = await place(page, 0, vh - 40);
    const foot = await pointAt(page, 400, vh - 20);
    const inPlaced = await place(page, 0, vh - 120);
    const shown = await pointAt(page, 400, vh - 20);
    await place(page, 0, 56 - 200 - 10);
    const topPlaced = await place(page, 0, 56 + 40 - 200);
    const top = await pointAt(page, 400, 56 + 20);
    return {
        foot: { placed: footPlaced, ...foot },
        in: { placed: inPlaced, ...shown },
        top: { placed: topPlaced, ...top },
        ok: foot.state === "out" && !foot.hit && !foot.hovered && shown.state === "in" && shown.hit && shown.hovered && top.state === "out" && !top.hit && !top.hovered,
    };
};

for (const v of POPS) CELL[`pop-${v}`] = (page) => pop(page, v);

const tempo = async (page, fade) => {
    await page.evaluate(() => document.documentElement.style.setProperty("--motion-tempo", "2"));
    const r = await CELL.kinds(page);
    const m = (leg, i) => leg[i]?.motion ?? {};
    const ok = fade
        ? m(r.up, 0).duration === 400 && m(r.up, 1).delay === 0 && m(r.gone, 0).duration === 240
        : m(r.up, 0).duration === 240 && m(r.up, 1).delay === 80 && m(r.gone, 0).duration === 240 && m(r.down, 1).delay === 80;
    return { tempo: await page.evaluate(() => getComputedStyle(window.__u(0)).getPropertyValue("--motion-tempo").trim()), ...r, ok };
};
CELL.tempo = (page) => tempo(page, false);
CELL["tempo-fade"] = (page) => tempo(page, true);

// What the pointer meets over a target inside unit `unit`, its centre `above` px over the
// viewport's foot (the unit out there), and whether a click there reaches it.
async function probe(page, unit, selector, above) {
    const vh = await page.evaluate(() => innerHeight);
    const placed = await page.evaluate(
        async ({ unit, selector, above, vh }) => {
            const el = window.__u(unit);
            const t = el.querySelector(selector);
            const offset = t.getBoundingClientRect().top - el.getBoundingClientRect().top + t.getBoundingClientRect().height / 2;
            await window.__put(el, vh + 40);
            await new Promise((r) => setTimeout(r, 300));
            await window.__put(el, vh - above - offset);
            await new Promise((r) => setTimeout(r, 300));
            const b = t.getBoundingClientRect();
            return { x: Math.round(b.left + Math.min(b.width / 2, 30)), y: Math.round(b.top + b.height / 2), unit: window.__read(unit), target: getComputedStyle(t).pointerEvents };
        },
        { unit, selector, above, vh },
    );
    await page.mouse.move(2, 300);
    await page.mouse.move(placed.x, placed.y);
    await sleep(120);
    const met = await page.evaluate(
        ({ unit, selector, x, y }) => {
            const t = window.__u(unit).querySelector(selector);
            const at = document.elementFromPoint(x, y);
            return { hit: !!at && (at === t || t.contains(at)), hitTag: at ? at.tagName : null, targetHovered: t.matches(":hover"), unitHovered: window.__u(unit).matches(":hover") };
        },
        { unit, selector, x: placed.x, y: placed.y },
    );
    await page.mouse.down();
    await page.mouse.up();
    await sleep(80);
    return { ...placed, ...met, clicks: await page.evaluate(() => [...window.__clicks]) };
}

CELL.child = async (page) => {
    const mark = await probe(page, 0, "[data-tl] button", 12);
    const own = await probe(page, 1, "[data-btn]", 12);
    // The same button once its card is in: its click arrives.
    const vh = await page.evaluate(() => innerHeight);
    const shown = await page.evaluate(async (vh) => {
        const el = window.__u(1);
        await window.__put(el, vh - 300);
        await new Promise((r) => setTimeout(r, 300));
        const b = el.querySelector("[data-btn]").getBoundingClientRect();
        return { x: Math.round(b.left + 10), y: Math.round(b.top + b.height / 2), unit: window.__read(1) };
    }, vh);
    await page.mouse.click(shown.x, shown.y);
    await sleep(80);
    const clicks = await page.evaluate(() => [...window.__clicks]);
    const dead = (r) => r.unit.state === "out" && r.unit.opacity === "0" && !r.hit && !r.targetHovered && !r.unitHovered;
    return { mark, own, shown, clicks, ok: dead(mark) && dead(own) && own.clicks.length === 0 && shown.unit.state === "in" && clicks.join() === "own" };
};

const ALT = () => (opt.engine === "webkit" ? "Alt+" : "");

// Moves the keyboard focus from `from` to `to` with Tab (Shift-Tab when `back`), after
// `place` has put the cards where the cell wants them.
async function tabTo(page, place, from, to, back) {
    const pre = await page.evaluate(
        async ({ place, from }) => {
            const vh = innerHeight;
            for (const [i, y] of place) {
                await window.__put(window.__u(i), eval(y));
                await new Promise((r) => setTimeout(r, 300));
            }
            // The starting control takes the focus where it is, so the page does not move
            // before the key is pressed.
            document.querySelector(from).focus({ preventScroll: true });
            await window.__settle();
            return { y: scrollY, units: [window.__read(0), window.__read(1)] };
        },
        { place, from },
    );
    await page.keyboard.press(`${ALT()}${back ? "Shift+" : ""}Tab`);
    await sleep(500);
    const post = await page.evaluate((to) => {
        const t = document.querySelector(to);
        const r = t.getBoundingClientRect();
        return { y: scrollY, focused: document.activeElement === t, focusVisible: t.matches(":focus-visible"), box: { top: Math.round(r.top), bottom: Math.round(r.bottom) }, inViewport: r.top >= 0 && r.bottom <= innerHeight, units: [window.__read(0), window.__read(1)] };
    }, to);
    return { pre, scrolledBy: Math.round(post.y - pre.y), ...post };
}

CELL.focus = async (page) => {
    const r = await tabTo(page, [[1, "vh + 300"], [1, "vh - 40"]], "[data-a]", "[data-b]", false);
    const u = r.units[1];
    return { ...r, ok: r.focused && r.focusVisible && r.inViewport && u.state === "in" && u.opacity === "1" && r.pre.units[1].state === "out" && r.pre.units[1].shown <= 50 };
};
CELL["focus-below"] = async (page) => {
    const r = await tabTo(page, [[1, "vh + 300"], [1, "vh + 100"]], "[data-a]", "[data-b]", false);
    const u = r.units[1];
    return { ...r, ok: r.pre.units[1].state === "out" && r.pre.units[1].shown === 0 && r.scrolledBy > 0 && r.focused && r.inViewport && u.state === "in" && u.opacity === "1" };
};
CELL["focus-hold"] = async (page) => {
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const card = window.__u(1);
        const b = document.querySelector("[data-b]");
        await window.__put(card, vh - 300);
        await new Promise((r) => setTimeout(r, 300));
        b.focus();
        await window.__settle();
        const focused = window.__read(1);
        await window.__put(card, vh + 300);
        await new Promise((r) => setTimeout(r, 300));
        const away = window.__read(1);
        await window.__put(card, vh - 40);
        await new Promise((r) => setTimeout(r, 400));
        return { focused, away, back: window.__read(1), stillFocused: document.activeElement === b };
    });
    return { ...r, ok: r.focused.state === "in" && r.stillFocused && r.back.state === "in" && r.back.opacity === "1" && r.back.shown === 40 };
};
CELL.deep = async (page) =>
    page.evaluate(async () => {
        const el = window.__u(0);
        await window.__put(el, 200);
        await new Promise((r) => setTimeout(r, 400));
        const last = el.querySelector("[data-chart]").lastElementChild;
        const marks = el.querySelectorAll("circle").length;
        // The same toggle on an attribute of the page's own that sets opacity alone, one
        // that sets pointer-events alone, and one no rule reads: where the time goes.
        const sheet = document.head.appendChild(document.createElement("style"));
        sheet.textContent = '[data-probe="op"]{opacity:0} [data-probe="pe"]{pointer-events:none}';
        const time = async (name, on, off) => {
            const runs = [];
            for (let k = 0; k < 5; k++) {
                const t0 = performance.now();
                for (let i = 0; i < 40; i++) {
                    el.setAttribute(name, i % 2 ? off : on);
                    void getComputedStyle(last).pointerEvents;
                }
                runs.push((performance.now() - t0) / 40);
                await new Promise((r) => requestAnimationFrame(r));
            }
            el.removeAttribute(name);
            runs.sort((a, b) => a - b);
            return Math.round(runs[2] * 1000) / 1000;
        };
        const latch = await time("data-latch", "out", "in");
        el.setAttribute("data-latch", "in");
        const r = { marks, msPerFlip: latch, opacityAlone: await time("data-probe", "op", "x"), pointerAlone: await time("data-probe", "pe", "x"), noRule: await time("data-probe", "y", "x") };
        sheet.remove();
        return r;
    });

CELL["focus-top"] = async (page) => {
    const r = await tabTo(page, [[0, "56 - 200 - 400"], [0, "56 + 40 - 200"]], "[data-b]", "[data-a]", true);
    const u = r.units[0];
    return { ...r, ok: r.focused && r.focusVisible && r.inViewport && u.state === "in" && u.opacity === "1" && r.pre.units[0].state === "out" && r.pre.units[0].shown === 40 };
};

async function share(page) {
    await sleep(700);
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(0);
        const atRest = window.__read(0);
        await window.__put(el, 200);
        await new Promise((r) => setTimeout(r, 500));
        const shownMid = window.__read(0);
        await window.__put(el, vh + 300);
        await new Promise((r) => setTimeout(r, 300));
        const away = window.__read(0);
        await window.__put(el, 200);
        await new Promise((r) => setTimeout(r, 500));
        const shownAgain = window.__read(0);
        return { atRest, shownMid, away, shownAgain, marks: window.__marks.map((m) => `${m.state}${m.first ? "(first)" : ""}`) };
    });
    const shown = (u) => u.state === "in" && u.opacity === "1" && u.shown === u.height;
    return { ...r, ok: r.atRest.state === "out" && shown(r.shownMid) && r.away.state === "out" && shown(r.shownAgain) && r.marks.join() === "out(first),in,out,in" };
}
CELL["share-later"] = share;
CELL["share-first"] = share;

CELL.throw = async (page) => {
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const row = window.__u(0).parentElement;
        await window.__put(row, vh + 40);
        await new Promise((r) => setTimeout(r, 300));
        const before = [window.__read(0), window.__read(1)];
        await window.__put(row, vh - 160);
        await new Promise((r) => setTimeout(r, 400));
        const after = window.__read(1);
        return { before, after, marks: window.__marks.map((m) => `${m.state}${m.first ? "(first)" : ""}`) };
    });
    const errors = [...page.errors];
    return { ...r, errors, ok: r.before[1].state === "out" && r.after.state === "in" && r.after.opacity === "1" && r.marks.join() === "out(first),in" && errors.some((e) => e.includes("a page's listener that throws")) };
};

CELL.curve = async (page) => {
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const row = window.__u(0).parentElement;
        await window.__put(row, vh + 40);
        await new Promise((r) => setTimeout(r, 300));
        const top = row.getBoundingClientRect().top + scrollY;
        scrollTo({ top: top - (vh - 160), behavior: "instant" });
        let moving = [0, 0];
        for (let i = 0; i < 4; i++) {
            await new Promise((r) => requestAnimationFrame(r));
            moving = moving.map((n, k) => Math.max(n, window.__u(k).getAnimations().length));
        }
        await new Promise((r) => setTimeout(r, 400));
        return { moving, units: [window.__read(0), window.__read(1)] };
    });
    const errors = [...page.errors];
    return { ...r, errors, ok: r.units.every((u) => u.state === "in" && u.opacity === "1") && r.moving[1] > 0 && errors.length > 0 };
};

CELL.snap = async (page) => {
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(0);
        await window.__put(el, vh + 40);
        await new Promise((r) => setTimeout(r, 300));
        const top = el.getBoundingClientRect().top + scrollY;
        const frames = [];
        const t0 = performance.now();
        let turned = false;
        await new Promise((done) => {
            const step = () => {
                const t = performance.now() - t0;
                const cs = getComputedStyle(el);
                frames.push({ t: Math.round(t), state: el.dataset.latch, opacity: Math.round(Number(cs.opacity) * 1000) / 1000, translate: cs.translate });
                if (!turned && t > 50) {
                    turned = true;
                    // Its foot 30 px down: under the bar, wholly above the inset.
                    scrollTo({ top: top - (30 - 200), behavior: "instant" });
                }
                if (t < 450) requestAnimationFrame(step);
                else done();
            };
            requestAnimationFrame(() => {
                scrollTo({ top: top - (vh - 120), behavior: "instant" });
                requestAnimationFrame(step);
            });
        });
        const y = (s) => (s === "none" ? 0 : Number.parseFloat(s.split(" ")[1] ?? "0"));
        let jump = { by: 0 };
        for (let i = 1; i < frames.length; i++) {
            const by = Math.abs(y(frames[i].translate) - y(frames[i - 1].translate));
            if (by > jump.by) jump = { by: Math.round(by * 100) / 100, at: frames[i].t, from: frames[i - 1].translate, to: frames[i].translate, opacity: frames[i].opacity };
        }
        const states = frames.map((f) => f.state).filter((x, i, all) => x !== all[i - 1]);
        return { jump, states, opacities: [...new Set(frames.map((f) => f.opacity))], frames: frames.filter((_, i) => i % 2 === 0).slice(0, 30) };
    });
    return { ...r, ok: r.jump.by === 0 && r.opacities.join() === "0.85" && r.states.join() === "out,in,out" };
};

// Part 3: the hold.
const HELD = () => {
    window.__wait = (ms) => new Promise((r) => setTimeout(r, ms));
    window.__unitWrites = (from, unit) => window.__writes.slice(from).filter((x) => x.unit === unit && x.name === "data-latch").map((x) => `${x.now}@${x.frame}`);
    // HOLD=ref: the host renders again (a no-op on the boolean page).
    window.__again = async () => {
        window.__render?.();
        await window.__settle();
    };
};
// Round 2: the site's ref at the cell's end, and every error the page threw or logged.
const heldEnd = async (page, r, ok) => {
    const holdType = await page.evaluate(() => window.__holdType());
    const errors = [...page.errors, ...page.logged];
    return { ...r, holdType, errors, ok: ok && holdType === "boolean" && errors.length === 0 };
};
CELL["held-across"] = async (page) => {
    await page.evaluate(HELD);
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(1);
        await window.__put(el, vh - 300);
        await window.__wait(300);
        window.__hold(true);
        await window.__settle();
        await window.__again();
        const w0 = window.__writes.length;
        const at = {};
        for (const [k, y] of [["below", vh + 300], ["above", 56 - 200 - 300], ["back", vh - 300]]) {
            await window.__put(el, y);
            await window.__again();
            await window.__wait(300);
            at[k] = window.__read(1);
        }
        const b = document.querySelector("[data-btn]").getBoundingClientRect();
        const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest("[data-btn]") != null;
        return { at, held: window.__unitWrites(w0, "1"), siblings: [window.__unitWrites(w0, "0"), window.__unitWrites(w0, "2")], hit };
    });
    return heldEnd(page, r, ["below", "above", "back"].every((k) => r.at[k].state === "in") && r.at.back.opacity === "1" && r.held.length === 0 && r.siblings.every((w) => w.length >= 2) && r.hit);
};
CELL["held-out"] = async (page) => {
    await page.evaluate(HELD);
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(1);
        await window.__put(el, vh - 300);
        await window.__wait(300);
        window.__hold(true);
        await window.__settle();
        await window.__again();
        await window.__put(el, vh + 300);
        await window.__again();
        await window.__wait(300);
        const away = window.__read(1);
        const w0 = window.__writes.length;
        window.__hold(false);
        await window.__settle();
        await window.__wait(200);
        const released = window.__read(1);
        const onRelease = window.__unitWrites(w0, "1");
        const w1 = window.__writes.length;
        // The row jumped into view: all three arrive on one frame.
        scrollTo({ top: window.__u(0).getBoundingClientRect().top + scrollY - 120, behavior: "instant" });
        const delays = [];
        for (let i = 0; i < 6; i++) {
            await new Promise((r) => requestAnimationFrame(r));
            for (const k of [0, 1, 2]) {
                const a = window.__u(k).getAnimations()[0];
                if (a && delays[k] === undefined) delays[k] = a.effect.getTiming().delay;
            }
        }
        await window.__wait(400);
        const arrivals = [0, 1, 2].map((k) => window.__unitWrites(w1, String(k)));
        return { away, onRelease, released, arrivals, delays, back: [0, 1, 2].map((k) => window.__read(k)) };
    });
    const frames = r.arrivals.map((w) => w[0]?.split("@")[1]);
    return heldEnd(page, r, r.away.state === "in" && r.released.state === "out" && r.onRelease.length === 1 && r.onRelease[0].startsWith("out@") && r.arrivals.every((w) => w.length === 1 && w[0].startsWith("in@")) && new Set(frames).size === 1 && r.back.every((u) => u.state === "in" && u.opacity === "1"));
};
CELL["held-in"] = async (page) => {
    await page.evaluate(HELD);
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(1);
        await window.__put(el, vh - 300);
        await window.__wait(300);
        window.__hold(true);
        await window.__settle();
        await window.__again();
        const w0 = window.__writes.length;
        await window.__put(el, vh - 320);
        window.__hold(false);
        await window.__settle();
        await window.__wait(300);
        return { after: window.__read(1), writes: window.__unitWrites(w0, "1") };
    });
    return heldEnd(page, r, r.after.state === "in" && r.after.opacity === "1" && r.writes.length === 0);
};
CELL["held-take"] = async (page) => {
    await page.evaluate(HELD);
    const r = await page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(1);
        await window.__put(el, vh + 300);
        await window.__wait(300);
        await window.__put(el, vh - 40);
        await window.__wait(300);
        const before = window.__read(1);
        window.__hold(true);
        const ys = [];
        const t0 = performance.now();
        while (performance.now() - t0 < 400) {
            await new Promise((r) => requestAnimationFrame(r));
            const t = getComputedStyle(el).translate;
            ys.push(t === "none" ? 0 : Number.parseFloat(t.split(" ")[1] ?? "0"));
        }
        return { before, after: window.__read(1), travel: Math.max(0, ...ys.map(Math.abs)) };
    });
    return heldEnd(page, r, r.before.state === "out" && r.before.shown === 40 && r.after.state === "in" && r.after.opacity === "1" && r.travel === 0);
};

const LAYOUT = {
    foot: "which=cards&n=1",
    top: "which=cards&n=1",
    tall: "which=tall",
    out: "which=cards&n=1",
    first: "which=cards&n=6&lead=100",
    prm: "which=cards&n=3",
    print: "which=cards&n=6&lead=100",
    forced: "which=cards&n=6&lead=100",
    turn: "which=cards&n=1",
    small: "which=cards&n=1&h=16",
    kinds: "which=cards&n=7&h=40",
    fade: "which=cards&n=7&h=40&kind=fade",
    writes: "which=cards&n=12",
    scroller: "which=scroller&n=1",
    glass: "which=glass&n=1&lead=1200",
    hit: "which=one&v=plain",
    tempo: "which=cards&n=2&h=40",
    "tempo-fade": "which=cards&n=2&h=40&kind=fade",
    ...Object.fromEntries(POPS.map((v) => [`pop-${v}`, `which=one&v=${v}`])),
    focus: "which=focus",
    "focus-top": "which=focus",
    "focus-below": "which=focus",
    "share-later": "which=share&order=later",
    "share-first": "which=share&order=first",
    throw: "which=throw",
    child: "which=child",
    curve: "which=curve",
    snap: "which=one&v=dim",
    "focus-hold": "which=focus",
    deep: "which=deep",
    ...Object.fromEntries(["held-across", "held-out", "held-in", "held-take"].map((c) => [c, `which=held${process.env.HOLD === "ref" ? "&hold=ref" : ""}`])),
};

async function listeners(browser, base) {
    const ctx = await context(browser);
    try {
        const page = await open(ctx, base, "which=scroller&n=3", "light");
        const cdp = await ctx.newCDPSession(page);
        const types = async (expr) => {
            const { result } = await cdp.send("Runtime.evaluate", { expression: expr });
            const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId });
            return listeners.map((l) => l.type);
        };
        const r = { window: await types("window"), document: await types("document"), scroller: await types("document.querySelector('.latch-port')") };
        r.ok = !Object.values(r).flat().includes("scroll");
        return r;
    } finally {
        await ctx.close();
    }
}

async function trace(browser, base) {
    const ctx = await context(browser, { w: 390, h: 844 });
    try {
        const page = await open(ctx, base, "which=long", "light");
        const renderer = await page.evaluate(() => {
            const gl = document.createElement("canvas").getContext("webgl");
            const ext = gl?.getExtension("WEBGL_debug_renderer_info");
            return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER) ?? null;
        });
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Performance.enable");
        const metrics = async () => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
        const chunks = [];
        cdp.on("Tracing.dataCollected", (e) => chunks.push(...e.value));
        const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
        await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline.frame,blink.user_timing", transferMode: "ReportEvents" });
        const m0 = await metrics();
        const run = await page.evaluate(async () => {
            const iv = [];
            let last = performance.now();
            const H = document.documentElement.scrollHeight - innerHeight;
            const t0 = performance.now();
            for (const dir of [1, -1]) {
                for (;;) {
                    scrollTo({ top: scrollY + dir * 14, behavior: "instant" });
                    await new Promise((r) => requestAnimationFrame(r));
                    const now = performance.now();
                    iv.push(now - last);
                    last = now;
                    if ((dir > 0 && scrollY >= H) || (dir < 0 && scrollY <= 0)) break;
                }
            }
            iv.sort((a, b) => a - b);
            const q = (p) => Math.round(iv[Math.min(iv.length - 1, Math.floor(p * iv.length))] * 100) / 100;
            return { frames: iv.length, ms: Math.round(performance.now() - t0), p50: q(0.5), p95: q(0.95), p99: q(0.99), max: q(1), over17: iv.filter((x) => x > 17).length, over34: iv.filter((x) => x > 34).length, flips: window.__writes.filter((w) => w.name === "data-latch").length, units: document.querySelectorAll("[data-unit]").length };
        });
        const m1 = await metrics();
        await cdp.send("Tracing.end");
        await done;
        const d = (k) => Math.round((m1[k] - m0[k]) * 1000 * 100) / 100;
        const events = chunks.filter((e) => e.ph === "X" || e.ph === "B");
        const sum = (name) => Math.round(events.filter((e) => e.name === name).reduce((n, e) => n + (e.dur ?? 0), 0) / 10) / 100;
        const count = (name) => chunks.filter((e) => e.name === name).length;
        const file = resolve(HERE, `readings/${opt.label}-trace.json.gz`);
        writeFileSync(file, gzipSync(JSON.stringify({ traceEvents: chunks })));
        return {
            renderer,
            run,
            metrics: { scriptMs: d("ScriptDuration"), layoutMs: d("LayoutDuration"), styleMs: d("RecalcStyleDuration"), taskMs: d("TaskDuration"), layouts: m1.LayoutCount - m0.LayoutCount, styles: m1.RecalcStyleCount - m0.RecalcStyleCount },
            trace: { file, events: chunks.length, functionCallMs: sum("FunctionCall"), ioCallbacks: count("IntersectionObserverController::computeIntersections") || null, updateLayoutTreeMs: sum("UpdateLayoutTree"), layoutMs: sum("Layout"), paintMs: sum("Paint"), drawFrames: count("DrawFrame"), droppedFrames: count("DroppedFrame") },
        };
    } finally {
        await ctx.close();
    }
}

async function main() {
    const server = await serve(resolve(opt.dist));
    const base = `http://127.0.0.1:${server.address().port}`;
    const gpu = opt.gpu === "1";
    const args = gpu ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [];
    const browser = await pw[opt.engine].launch({ headless: true, args: opt.engine === "chromium" ? (process.env.GPU === "1" ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : args) : [] });
    out.browser = browser.version();
    try {
        if (gpu) {
            out.cells.trace = await trace(browser, base);
            return;
        }
        for (const cell of CELLS) {
            if (cell === "listeners") {
                if (opt.engine === "chromium") out.cells.listeners = await listeners(browser, base);
                continue;
            }
            if (cell === "observers") {
                for (const n of [3, 60]) {
                    const ctx = await context(browser);
                    try {
                        const page = await open(ctx, base, `which=cards&n=${n}&h=60`, "light");
                        put("observers", `n${n}`, await CELL.observers(page));
                    } finally {
                        await ctx.close();
                    }
                }
                continue;
            }
            for (const scheme of SCHEMES) {
                const motion = cell === "prm" ? "reduce" : (process.env.MOTION ?? "no-preference");
                const ctx = await context(browser, { scheme, motion });
                try {
                    const page = await open(ctx, base, LAYOUT[cell], scheme);
                    await page.evaluate(HELPERS);
                    put(cell, scheme, await CELL[cell](page));
                } catch (e) {
                    put(cell, scheme, { error: String(e).slice(0, 400) });
                } finally {
                    await ctx.close();
                }
            }
        }
    } finally {
        await browser.close();
        await new Promise((r) => server.close(r));
        mkdirSync(join(HERE, "readings"), { recursive: true });
        const file = join(HERE, `readings/${opt.label}-${opt.engine}${gpu ? "-gpu" : ""}.json`);
        writeFileSync(file, JSON.stringify(out, null, 1));
        const brief = Object.fromEntries(Object.entries(out.cells).map(([c, v]) => [c, v.ok ?? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x?.ok ?? (x?.error ? "error" : "-")]))]));
        console.log(file, JSON.stringify(brief));
    }
}

await main();
