// witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name> [--cells fade,quiet,bar,sites,rules,strip]
//   [--schemes light,dark] [--widths 390,1440]
// The scroll-1200 lane's witness. It serves one built tree from this process (tools/serve.mjs), opens one
// browser and one context a cell, each closed in a `finally`, judges each cell and writes
// readings/<label>-<engine>.json. Exit 1 when a cell is red.
//   fade     by pixels and by layout, both axes, ltr and rtl: content at rest at each end is whole and stands
//            where it stands with no feather; midway both ends fade; one side alone; a port that fits; a width
//            of 100% and a cap; a margin of 0
//   quiet    a scrolled port: no scroll listener on it, no attribute or style write, no running animation and
//            one mask on every scroll frame. `noTimeline` answers `CSS.supports` as a browser with no scroll
//            timelines does, where the base's script writes
//   bar      the bar's attribute written once a turn, no style write; every change sampled frame by frame:
//            the bar's scale and its shadow's opacity alone, one curve and one clock, no frame past two fifths of its
//            travel, a turn part way through going back from where it is; under Reduce Motion a fade of
//            150 ms or less and nothing that travels
//            and a scroll that rocks across the top writing once each way
//   sites    each site's port under the rule its letter gives (the cure alone), and a Command list with padding of
//            its own: whole at rest at both ends, the feathered edge drawn inside whatever clips it
//   rules    the rows for a margin or `space-y` on the scroll axis, a set size with padding on the other axis, and a
//            tile, a year or a fold placed by measuring: each as it breaks and as the row says to write it
//   strip    tabs chosen by a press and by the arrow keys at a width that fits and one that overflows; a pull
//            on the mark chooses nothing; each tab's offset and the strip's scrollWidth at six widths, and the
//            solid strip's pixels at its start, middle and end, kept for versus.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const opt = { dist: "", engine: "chromium", label: "x", cells: "fade,quiet,bar,sites,rules,strip", schemes: "light,dark", widths: "390,1440" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = opt.cells.split(","), SCHEMES = opt.schemes.split(","), WIDTHS = opt.widths.split(",").map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };
let red = 0;
const rule = (key, checks, reading) => {
    const fails = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
    if (fails.length) red++;
    out.cells[key] = { green: !fails.length, fails, reading };
    console.log(`${fails.length ? "RED  " : "green"} ${key}${fails.length ? "  " + fails.join("; ") : ""}`);
};

async function open(browser, base, q, { w, scheme, motion = "no-preference", init } = {}) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: motion });
    const page = await ctx.newPage();
    if (init) await page.addInitScript(init);
    await page.goto(`${base}/?${q}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
    return { ctx, page };
}
const cell = async (args, fn) => {
    const { ctx, page } = await open(...args);
    try { return await fn(page); } finally { await ctx.close(); }
};
const frames = (page, n = 2) => page.evaluate((n) => new Promise((r) => { const f = () => (n-- ? requestAnimationFrame(f) : r()); f(); }), n);

// One line of grey values across the port, in the host's own px, 24 past each side.
const HOST = { x: 40, y: 60, w: 300, h: 240 };
async function line(page, axis) {
    const pad = 24, x = axis === "x";
    const clip = x ? { x: HOST.x - pad, y: HOST.y + 30, width: HOST.w + 2 * pad, height: 1 } : { x: HOST.x + 150, y: HOST.y - pad, width: 1, height: HOST.h + 2 * pad };
    const png = PNG.sync.read(await page.screenshot({ clip }));
    return Array.from({ length: x ? png.width : png.height }, (_, i) => png.data[i * 4]);
}
const at = (l, px) => l[px + 24];
const scrollTo = (page, axis, frac) =>
    page.evaluate(([axis, f]) => {
        const p = document.querySelector("[data-testid=port]");
        const sign = getComputedStyle(p).direction === "rtl" ? -1 : 1;
        if (axis === "x") p.scrollLeft = sign * (p.scrollWidth - p.clientWidth) * f;
        else p.scrollTop = (p.scrollHeight - p.clientHeight) * f;
    }, [axis, frac]);
const INK = 40; // the chips' grey is 20; under the feather it goes toward the ground

async function fade(browser, base, scheme, w) {
    for (const [which, axis, dirs] of [["x", "x", ["ltr", "rtl"]], ["y", "y", ["ltr"]], ["block", "x", ["ltr", "rtl"]], ["full", "x", ["ltr"]], ["ycap", "y", ["ltr"]], ["fits", "x", ["ltr", "rtl"]], ["xstart", "x", ["ltr", "rtl"]], ["xend", "x", ["ltr", "rtl"]], ["flush", "x", ["ltr"]]]) {
        for (const dir of dirs) {
            const key = `fade ${which} ${dir} ${scheme} ${w}`;
            await cell([browser, base, `c=fade&which=${which}&dir=${dir}`, { w, scheme }], async (page) => {
                const len = axis === "x" ? HOST.w : which === "ycap" ? 150 : HOST.h;
                const L = {};
                for (const [n, f] of [["start", 0], ["mid", 0.5], ["end", 1]]) {
                    await scrollTo(page, axis, f);
                    await frames(page);
                    L[n] = await line(page, axis);
                }
                // Place on the page, the start first: under rtl the start is the right.
                const S = (l, px) => at(l, dir === "rtl" ? len - 1 - px : px);
                const E = (l, px) => at(l, dir === "rtl" ? px : len - 1 - px);
                const r = {
                    startAtRest: [0, 1, 8, 15].map((p) => S(L.start, p)), endAtEnd: [0, 1, 8, 15].map((p) => E(L.end, p)),
                    midStart: [-15, -8, -1, 0, 8].map((p) => S(L.mid, p)), midEnd: [-15, -8, -1, 0, 8].map((p) => E(L.mid, p)),
                    overPage: await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
                };
                const whole = (a) => a.every((v) => v <= INK);
                const ramps = (a) => a[0] > a[2] && a[0] > 180 && a[3] <= INK;
                const ground = S(L.start, -20);
                if (which === "fits") rule(key, { "content whole at rest": whole(r.startAtRest), "nothing past it": S(L.start, -4) === ground }, r);
                else if (which === "flush") rule(key, { "nothing drawn outside its place": S(L.mid, -2) === ground && E(L.mid, -2) === ground, "content rests a feather in": S(L.start, 15) > 200 && S(L.start, 17) <= INK, "content ends a feather in": E(L.end, 15) > 200 && E(L.end, 17) <= INK }, { ...r, in: [14, 15, 16, 17].map((p) => S(L.start, p)) });
                else rule(key, {
                    "content whole at the start": whole(r.startAtRest),
                    "content whole at the end": whole(r.endAtEnd),
                    "the start fades midway": which === "xend" ? S(L.mid, -2) === ground && S(L.mid, 0) <= INK : ramps(r.midStart),
                    "the end fades midway": which === "xstart" ? E(L.mid, -2) === ground && E(L.mid, 0) <= INK : ramps(r.midEnd),
                    "the page gains no sideways scroll": r.overPage <= 0,
                }, r);
            });
        }
    }
}

const SPY = () => {
    window.__listen = [];
    const add = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, ...rest) {
        if (type === "scroll" && this instanceof Element) window.__listen.push(this);
        return add.call(this, type, ...rest);
    };
};
const NO_TIMELINE = `(${SPY})(); { const s = CSS.supports.bind(CSS); CSS.supports = (...a) => (/animation-timeline/.test(a.join(" ")) ? false : s(...a)); }`;

async function quiet(browser, base, scheme, w) {
    for (const [mode, init] of [["", SPY], [" noTimeline", NO_TIMELINE]])
        for (const axis of ["x", "y"]) {
            await cell([browser, base, `c=fade&which=${axis}`, { w, scheme, init }], async (page) => {
                const r = await page.evaluate(async (axis) => {
                    const p = document.querySelector("[data-testid=port]");
                    let writes = 0;
                    const watch = new MutationObserver((l) => (writes += l.length));
                    watch.observe(p, { attributes: true, subtree: true });
                    const masks = new Set(), widths = new Set();
                    for (let i = 0; i <= 40; i++) {
                        const m = axis === "x" ? p.scrollWidth - p.clientWidth : p.scrollHeight - p.clientHeight;
                        if (axis === "x") p.scrollLeft = (m * i) / 40;
                        else p.scrollTop = (m * i) / 40;
                        await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
                        const cs = getComputedStyle(p);
                        masks.add(cs.maskImage);
                        widths.add(cs.getPropertyValue("--fade-start") + "|" + cs.getPropertyValue("--fade-end"));
                    }
                    watch.disconnect();
                    return { listeners: window.__listen.filter((e) => e === p).length, writes, masks: masks.size, widths: [...widths].slice(0, 4), animations: p.getAnimations().length };
                }, axis);
                rule(`quiet ${axis}${mode} ${scheme} ${w}`, { "no scroll listener": r.listeners === 0, "no write": r.writes === 0, "no animation": r.animations === 0, "one mask": r.masks === 1 && r.widths.length === 1 }, r);
            });
        }
}

async function bar(browser, base, scheme, w) {
    for (const motion of ["no-preference", "reduce"]) {
        const key = `bar ${motion === "reduce" ? "reduced " : ""}${scheme} ${w}`;
        await cell([browser, base, "c=bar", { w, scheme, motion }], async (page) => {
            const r = await page.evaluate(async () => {
                const port = document.querySelector("[data-testid=port]"), bar = document.querySelector("[data-testid=bar]");
                const frame = () => new Promise((q) => requestAnimationFrame(q));
                const log = [];
                new MutationObserver((l) => l.forEach((m) => log.push(m.attributeName))).observe(bar, { attributes: true });
                const n = (v, d) => (v === "none" ? d : parseFloat(v));
                const read = (t) => {
                    const cs = getComputedStyle(bar), after = getComputedStyle(bar, "::after");
                    return { t, scale: n(cs.scale, 1), rise: cs.translate === "none" ? 0 : parseFloat(cs.translate.split(" ")[1] ?? 0), opacity: +cs.opacity, lift: +after.opacity, transform: cs.transform };
                };
                // One wheel of 24 px a frame for `steps` frames, sampling the bar on each.
                const run = async (steps, by, tail) => {
                    const from = log.length, s = [read(performance.now())], kinds = new Set();
                    for (let i = 0; i < steps + tail; i++) {
                        if (i < steps) port.scrollTop += by;
                        const t = await frame();
                        s.push(read(t));
                        for (const a of bar.getAnimations({ subtree: true })) {
                            const e = a.effect.getComputedTiming();
                            kinds.add(`${a.transitionProperty ?? a.animationName} ${Math.round(e.duration)} ${e.easing} ${a.effect.getTiming().easing}`);
                        }
                    }
                    return { writes: log.slice(from), samples: s, kinds: [...kinds] };
                };
                const down = await run(40, 24, 40);
                const more = await run(20, 24, 5);
                const up = await run(20, -24, 60);
                // A turn part way: down for a few frames past the flip, then back.
                const part = await run(6, 24, 0);
                const back = await run(6, -24, 40);
                // The scroll rocks across the top, never 8 px down again.
                const walks = [];
                for (const walk of [[4, 13, 7, 9, 7, 9, 7, 9], [4, 13, 6, 12, 6, 12]]) {
                    port.scrollTop = 0;
                    await frame(); await frame();
                    const from = log.length;
                    for (const y of walk) { port.scrollTop = y; await frame(); await frame(); }
                    walks.push({ walk, writes: log.length - from, collapsed: bar.hasAttribute("data-collapsed") });
                }
                return { down, more, up, part, back, walks };
            });
            const changes = (s, k) => {
                const v = s.map((x) => x[k]), travel = Math.max(...v) - Math.min(...v);
                if (travel < 1e-3) return null;
                let worst = 0, moving = 0;
                for (let i = 1; i < s.length; i++) {
                    const d = Math.abs(v[i] - v[i - 1]) / travel;
                    if (d > 1e-3) moving++;
                    worst = Math.max(worst, d / Math.max(1, (s[i].t - s[i - 1].t) / 16.7));
                }
                return { travel: +travel.toFixed(3), worst: +worst.toFixed(3), moving };
            };
            const legs = Object.fromEntries(["scale", "rise", "opacity", "lift"].map((k) => [k, { down: changes(r.down.samples, k), up: changes(r.up.samples, k) }]));
            const kinds = [...new Set([...r.down.kinds, ...r.up.kinds])];
            const last = r.down.samples.at(-1);
            const reading = { writes: { down: r.down.writes, more: r.more.writes, up: r.up.writes, part: r.part.writes, back: r.back.writes }, walks: r.walks, legs, kinds, collapsed: last, jump: changes([r.part.samples.at(-1), ...r.back.samples.slice(1, 3)], "opacity") };
            const step = Math.abs(r.back.samples[1].lift - r.part.samples.at(-1).lift);
            const one = (a) => a.length === 1 && a[0] === "data-collapsed";
            const smooth = (l) => l && l.worst <= 0.4 && l.moving >= 5;
            const props = new Set(kinds.map((k) => k.split(" ")[0])), clocks = new Set(kinds.map((k) => k.replace(/^\S+ /, ""))), longest = Math.max(0, ...kinds.map((k) => +k.split(" ")[1]));
            const common = {
                "one write a turn, down": one(r.down.writes), "none while it goes on": r.more.writes.length === 0, "one write a turn, up": one(r.up.writes), "a short turn writes once each way": one(r.part.writes) && one(r.back.writes),
                "a scroll that rocks across the top writes once each way": r.walks.every((k) => k.writes === 2 && !k.collapsed),
                "one curve and one clock": clocks.size === 1,
                "a turn part way goes back from where it is": step <= 0.4,
                "the bar's words keep their ink": !legs.opacity.down && last.opacity === 1, "the lift plays": smooth(legs.lift.down) && smooth(legs.lift.up),
            };
            if (motion === "reduce") rule(key, { ...common, "a fade alone": [...props].every((p) => p === "opacity") && props.size === 1, "150 ms or less": longest <= 150, "nothing travels": !legs.scale.down && !legs.rise.down && last.transform === "none" }, reading);
            else rule(key, { ...common, "two properties, scale and the lift's opacity": ["scale", "opacity"].every((p) => props.has(p)) && props.size === 2, "scale plays": smooth(legs.scale.down) && smooth(legs.scale.up), "it hangs from its edge": !legs.rise.down }, reading);
        });
    }
}

// Each site's port under its letter's rule: content clear of the feather at rest at both ends, by layout.
async function sites(browser, base, scheme, w) {
    for (const [which, axis] of [["pane", "y"], ["code", "x"], ["katex", "x"], ["series", "x"], ["legend", "y"], ["survey", "y"], ["layer", "y"], ["coeff", "y"], ["list", "y"], ["bare", "y"], ["land", "y"]])
        await cell([browser, base, `c=sites&which=${which}`, { w, scheme }], async (page) => {
            const r = await page.evaluate(async ([which, axis]) => {
                const x = axis === "x", port = document.querySelector("[data-testid=port]"), host = document.querySelector("[data-testid=host]").getBoundingClientRect();
                const items = [...port.querySelectorAll("[data-item]")], cs = getComputedStyle(port);
                const len = (n) => parseFloat(cs.getPropertyValue(n)) * (/rem/.test(cs.getPropertyValue(n)) ? 16 : 1);
                const span = (el) => { const b = el.getBoundingClientRect(); return x ? [b.left, b.right] : [b.top, b.bottom]; };
                const go = async (v) => { if (x) port.scrollLeft = v; else port.scrollTop = v; await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); };
                const out = { feather: [len("--fade-start"), len("--fade-end")], pad: cs.padding, margin: cs.margin };
                const h0 = span(document.querySelector("[data-testid=host]"));
                await go(0); out.start = +(span(items[0])[0] - span(port)[0]).toFixed(2); out.at = +(span(items[0])[0] - h0[0]).toFixed(2);
                await go(1e6); out.end = +(span(port)[1] - span(items.at(-1))[1]).toFixed(2);
                out.past = +(span(port)[1] - h0[1]).toFixed(2);
                out.animations = port.getAnimations().length;
                // The foot of what the reader sees, content running past it: the last px inside the port and its host.
                const b = port.getBoundingClientRect(), h = document.querySelector("[data-testid=host]").getBoundingClientRect();
                out.foot = [Math.round(b.left + b.width / 2), Math.round(Math.min(b.bottom, h.bottom))];
                out.head = [out.foot[0], Math.round(Math.max(b.top, h.top))];
                out.padEnd = parseFloat(x ? cs.paddingInlineEnd : cs.paddingBlockEnd); out.padStart = parseFloat(x ? cs.paddingInlineStart : cs.paddingBlockStart);
                await go(120);
                const stick = document.querySelector("[data-testid=stick]");
                if (stick) out.stick = +(span(stick)[0] - span(port)[0]).toFixed(2);
                if (which === "land") { await go(0); const was = port.offsetHeight; port.style.maxBlockSize = was - 30 + "px"; out.landed = [was - 30, port.offsetHeight]; }
                return out;
            }, [which, axis]);
            // Grey down the port's middle: at rest at each end, and midway at the edge a clip would cut.
            const grey = async (y, n) => { const g = PNG.sync.read(await page.screenshot({ clip: { x: r.foot[0], y, width: 1, height: n } })); return Array.from({ length: n }, (_, i) => g.data[i * 4]); };
            const to = async (v) => { await page.evaluate((v) => { document.querySelector("[data-testid=port]").scrollTop = v; }, v); await frames(page); };
            if (axis === "y" && which !== "land") {
                await to(0); r.atHead = (await grey(r.head[1], 40)).slice(which === "survey" ? 0 : Math.ceil(r.padStart));
                await to(1e6); r.atFoot = (await grey(r.foot[1] - 40, 40)).slice(0, 40 - Math.ceil(r.padEnd));
                await to(130); r.mid = (await grey(r.foot[1] - 26, 26));
            }
            const own = which === "list" || which === "bare"; // padding of the list's own, less than its feather
            const drawn = !r.mid || r.padEnd === 0 || (r.mid.at(-1) >= (which === "list" ? 150 : 200) && r.mid[0] <= INK);
            rule(`sites ${which} ${scheme} ${w}`, {
                "it feathers its end": r.feather[1] > 0,
                "content rests clear of the start": own || (r.start >= r.feather[0] - 0.1 && r.start >= 0),
                "content rests clear of the end": own || r.end >= r.feather[1] - 0.1,
                "content at rest is whole by its pixels": !r.atHead || (which === "survey" || r.atHead.every((v) => v <= INK)) && r.atFoot.every((v) => v <= INK),
                "its foot fades where the reader sees it": drawn,
                "no animation": r.animations === 0,
                "the port stays in its plate": ["land", "katex"].includes(which) || r.past <= 0.1,
                "the pinned header stands at a hard edge": which !== "survey" || (r.feather[0] === 0 && r.stick === 0),
                "a written cap is the box": which !== "land" || r.landed[0] === r.landed[1],
            }, r);
        });
}

// The rows for margins, sizes and scrolls measured by hand.
async function rules(browser, base, scheme, w) {
    const c = (which, fn) => cell([browser, base, `c=rules&which=${which}`, { w, scheme }], fn);
    const boxes = (page) => page.evaluate(() => {
        const q = (n) => document.querySelector(`[data-testid=${n}]`)?.getBoundingClientRect(), h = q("host"), p = q("port"), n = q("next"), i = document.querySelector("[data-item]").getBoundingClientRect();
        return { content: +(i.top - h.top).toFixed(2), next: n && +(n.top - h.top).toFixed(2), width: +p.width.toFixed(2), height: +p.height.toFixed(2) };
    });
    const got = {};
    for (const k of ["space", "space-gap", "space-div", "margin", "margin-calc", "wide", "wide-auto", "wide-border", "tall", "tall-border"]) got[k] = await c(k, boxes);
    const { space, margin, wide, tall } = got;
    rule(`rules boxes ${scheme} ${w}`, {
        "space-y moves the content by a feather, and what follows by two": space.content === 16 && space.next === 168,
        "gap keeps both": got["space-gap"].content === 0 && got["space-gap"].next === 136,
        "a div around the port keeps both": got["space-div"].content === 0 && got["space-div"].next === 136,
        "a margin of its own moves the content; less the feather it does not": margin.content === 40 && got["margin-calc"].content === 24,
        "w-full with side padding is wider than its host": wide.width === 332,
        "no width, or border-box, fills it": got["wide-auto"].width === 300 && got["wide-border"].width === 300,
        "a set height with block padding is taller": tall.height === 64 && got["tall-border"].height === 48,
    }, got);

    // Grey across an item, every 6px and its last six px.
    const across = async (page, r) => { const g = PNG.sync.read(await page.screenshot({ clip: { x: Math.round(r.left), y: r.y, width: Math.round(r.right - r.left), height: 1 } })); return Array.from({ length: g.width }, (_, i) => g.data[i * 4]); };
    for (const pick of ["last", "first"])
        for (const how of ["raw", "clear", "inset"])
            await c(how === "inset" ? "reveal-inset" : "reveal", async (page) => {
                const r = await page.evaluate(async ([pick, how]) => {
                    const port = document.querySelector("[data-testid=port]"), items = [...port.querySelectorAll("[data-item]")], el = pick === "last" ? items.at(-1) : items[0];
                    if (pick === "first") port.scrollLeft = 1e5;
                    await new Promise((q) => setTimeout(q, 100));
                    const pr = port.getBoundingClientRect(), er = el.getBoundingClientRect(), s = getComputedStyle(port), k = how === "raw" ? 0 : 1, hb = document.querySelector("[data-testid=host]").getBoundingClientRect();
                    const start = pr.left + k * parseFloat(s.paddingInlineStart), end = pr.right - k * parseFloat(s.paddingInlineEnd);
                    port.scrollBy({ left: er.left < start ? er.left - start : er.right > end ? er.right - end : 0 });
                    await new Promise((q) => setTimeout(q, 150));
                    const e = el.getBoundingClientRect();
                    return { past: [hb.left - pr.left, pr.right - hb.right], left: e.left, right: e.right, y: e.top + 30, scroll: port.scrollLeft, max: port.scrollWidth - port.clientWidth };
                }, [pick, how]);
                r.grey = await across(page, r);
                const whole = r.grey.every((v) => v <= INK);
                rule(`rules reveal ${pick} ${how} ${scheme} ${w}`, how !== "raw" ? { "the tile rests whole": whole, "the port reaches its feather and no further": r.past.every((v) => Math.abs(v - (how === "inset" ? 10 : 16)) <= 0.1), "at the port's own end": r.scroll === (pick === "last" ? r.max : 0) } : { "measured to the port's box it rests under the feather": !whole }, r);
            });
    for (const how of ["raw", "clear"])
        await c("year", async (page) => {
            const r = await page.evaluate(async (how) => {
                const port = document.querySelector("[data-testid=port]"), seats = [...port.querySelectorAll("[data-item]")], s = getComputedStyle(port);
                const clear = port.clientWidth - (how === "clear" ? parseFloat(s.paddingInlineStart) + parseFloat(s.paddingInlineEnd) : 0);
                const pb = port.getBoundingClientRect(), a = pb.left + parseFloat(s.paddingInlineStart), b = pb.right - parseFloat(s.paddingInlineEnd);
                const centre = (n) => Math.max(0, n.offsetLeft + n.offsetWidth / 2 - clear / 2);
                // Every scroll position: does the site's test call a seat in view that is not whole and clear?
                let wrong = 0, cut = 0;
                for (let x = 0; x <= port.scrollWidth - port.clientWidth; x += 7) {
                    port.scrollLeft = x;
                    for (const n of seats) {
                        if (!(n.offsetLeft >= port.scrollLeft && n.offsetLeft + n.offsetWidth <= port.scrollLeft + clear)) continue;
                        const e = n.getBoundingClientRect(), over = Math.max(a - e.left, e.right - b);
                        if (over > 0.5) { wrong++; cut = Math.max(cut, over); }
                    }
                }
                port.scrollLeft = centre(seats[6]);
                await new Promise((q) => setTimeout(q, 80));
                const e = seats[6].getBoundingClientRect();
                return { wrong, cut: +cut.toFixed(1), off: +((e.left + e.right) / 2 - (a + b) / 2).toFixed(1) };
            }, how);
            rule(`rules year ${how} ${scheme} ${w}`, how === "clear" ? { "a year called in view is clear": r.wrong === 0, "a centred year is centred": Math.abs(r.off) <= 0.5 } : { "clientWidth calls a hidden year in view, and centres it off": r.wrong > 0 && r.off > 1 }, r);
        });
    await c("drawer", async (page) => {
        const r = await page.evaluate(async () => {
            const q = (n) => document.querySelector(`[data-testid=${n}]`), port = q("port"), host = q("host").getBoundingClientRect(), items = [...port.querySelectorAll("[data-item]")];
            const rest = () => new Promise((f) => setTimeout(f, 80)), out = { top: port.getBoundingClientRect().top - q("rule").getBoundingClientRect().bottom, first: items[0].getBoundingClientRect().top - q("rule").getBoundingClientRect().bottom, foot: port.getBoundingClientRect().bottom - host.top };
            // landDrawer's arithmetic: the row the fold cuts shows its 12px peek.
            const fold = port.clientHeight, o = port.getBoundingClientRect().top, cut = items.map((n) => n.getBoundingClientRect()).find((b) => b.top - o < fold && b.bottom - o > fold);
            if (cut) port.style.maxBlockSize = `${Math.ceil(cut.top - o + 12) + port.offsetHeight - fold}px`;
            await rest();
            out.peek = cut ? +(port.getBoundingClientRect().bottom - cut.top).toFixed(2) : null;
            port.style.maxBlockSize = "";
            port.scrollTop = 1e6; await rest();
            out.last = +(port.getBoundingClientRect().bottom - items.at(-1).getBoundingClientRect().bottom).toFixed(2);
            return out;
        });
        rule(`rules drawer ${scheme} ${w}`, { "its top meets the rule": Math.abs(r.top) <= 0.1, "its first row starts 4px lower than its gap put it": Math.abs(r.first - 16) <= 0.1, "it ends where its place ends": Math.abs(r.foot - 300) <= 0.1, "the fold shows its peek": r.peek === null || Math.abs(r.peek - 12) <= 1, "the last row rests 1rem over the foot": Math.abs(r.last - 16) <= 0.1 }, r);
    });
}

const setBox = async (page, px) => {
    await page.evaluate((px) => (document.querySelector("[data-testid=box]").style.width = `${px}px`), px);
    await sleep(260);
};
const readStrip = (page) =>
    page.evaluate(() => {
        const s = document.querySelector(".segmented-tabs"), i = s.querySelector(".segmented-indicator").getBoundingClientRect(), o = s.getBoundingClientRect();
        return { scrollWidth: s.scrollWidth, width: +o.width.toFixed(2), height: +o.height.toFixed(2), overflow: s.hasAttribute("data-overflow"), scroll: s.scrollLeft, tabs: [...s.querySelectorAll(".segmented-tab")].map((t) => [t.offsetLeft, t.offsetTop, t.offsetWidth, t.offsetHeight]), mark: [i.left - o.left, i.top - o.top, i.width, i.height].map((v) => +v.toFixed(2)) };
    });
const model = (page) => page.locator("[data-testid=model]").innerText();

async function strip(browser, base, scheme, w) {
    const dir = resolve(HERE, "../readings/strip", `${opt.label}-${opt.engine}`);
    mkdirSync(dir, { recursive: true });
    const widths = w === 390 ? [340, 300, 240] : [900, 700, 640, 560, 420, 320];
    for (const which of ["flip", "underline", "vertical"])
        await cell([browser, base, `c=strip&which=${which}`, { w, scheme, motion: "reduce" }], async (page) => {
            const offsets = {};
            for (const px of which === "vertical" ? [320] : widths) { await setBox(page, px); offsets[px] = await readStrip(page); }
            // A site that turns the strip into a Select once its one row is wider than its host.
            const turns = Object.entries(offsets).map(([px, o]) => [+px, o.scrollWidth, o.scrollWidth <= +px, !o.overflow]);
            rule(`strip offsets ${which} ${scheme} ${w}`, { "a site's scrollWidth measure turns where the strip does": which === "vertical" || turns.every(([, , fits, no]) => fits === no) }, { offsets, turns });
        });
    for (const [which, px, next, prev] of [["flip", w === 390 ? 340 : 900, "ArrowRight", "ArrowLeft"], ["flip", 240, "ArrowRight", "ArrowLeft"], ["vertical", 320, "ArrowDown", "ArrowUp"]])
        await cell([browser, base, `c=strip&which=${which}`, { w, scheme }], async (page) => {
            await setBox(page, px);
            const tab = (n) => page.locator(".segmented-tab").nth(n);
            const got = {};
            await tab(3).click(); await sleep(450); got.press = await model(page);
            await page.keyboard.press(next); await sleep(450); got.next = await model(page);
            await page.keyboard.press(prev); await sleep(450); got.prev = await model(page);
            await page.keyboard.press("Home"); await sleep(600); got.home = await model(page);
            await page.keyboard.press("End"); await sleep(600); got.end = await model(page);
            await page.keyboard.press("Home"); await sleep(600);
            got.seen = await page.evaluate(() => { const s = document.querySelector(".segmented-tabs").getBoundingClientRect(), t = document.activeElement.getBoundingClientRect(); return t.left >= s.left - 1 && t.right <= s.right + 1; });
            const a = await tab(0).boundingBox(), c = await tab(1).boundingBox();
            await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
            await page.mouse.down();
            for (let i = 1; i <= 12; i++) { await page.mouse.move(a.x + a.width / 2 + ((c.x - a.x) * i) / 12, a.y + a.height / 2 + ((c.y - a.y) * i) / 12); await sleep(16); }
            got.cursor = await page.evaluate(() => getComputedStyle(document.querySelector(".segmented-indicator")).cursor);
            await page.mouse.up(); await sleep(700);
            got.pull = await model(page);
            const n = which === "vertical" ? "t4" : "t7";
            rule(`strip choose ${which} ${px} ${scheme} ${w}`, { "a press chooses": got.press === "t3", "the arrows choose": got.next === "t4" && got.prev === "t3", "Home and End choose": got.home === "t0" && got.end === n, "the chosen tab is in view": got.seen, "a pull chooses nothing": got.pull === "t0", "no grab cursor": !/grab/.test(got.cursor) }, got);
        });
    await cell([browser, base, "c=strip&which=paint", { w, scheme, motion: "reduce" }], async (page) => {
        await setBox(page, 320);
        const b = await page.locator("[data-testid=box]").boundingBox();
        const ends = {};
        for (const [n, f] of [["start", 0], ["mid", 0.5], ["end", 1]]) {
            await page.evaluate((f) => { const s = document.querySelector(".segmented-tabs"); s.scrollTo({ left: (s.scrollWidth - s.clientWidth) * f, behavior: "instant" }); }, f);
            await sleep(300);
            await page.screenshot({ path: join(dir, `paint-${n}-${scheme}-${w}.png`), clip: { x: b.x - 4, y: b.y - 4, width: 328, height: b.height + 8 } });
            ends[n] = await page.evaluate(() => { const p = document.querySelector(".segmented-tabs__port"); return [p.hasAttribute("data-fade-start"), p.hasAttribute("data-fade-end")]; });
        }
        rule(`strip paint ${scheme} ${w}`, { "each end feathers where it hides tabs": JSON.stringify(ends) === '{"start":[false,true],"mid":[true,true],"end":[true,false]}' }, ends);
    });
}

const server = await serve(opt.dist);
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
    browser = await pw[opt.engine].launch({ headless: true });
    out.version = browser.version();
    const run = { fade, quiet, bar, sites, rules, strip };
    for (const c of CELLS) for (const scheme of SCHEMES) for (const w of WIDTHS) {
        try { await run[c](browser, base, scheme, w); } catch (e) { rule(`${c} ${scheme} ${w} (threw)`, { [String(e).slice(0, 300)]: false }, null); }
    }
} finally {
    await browser?.close();
    server.close();
}
mkdirSync(resolve(HERE, "../readings"), { recursive: true });
writeFileSync(resolve(HERE, "../readings", `${opt.label}-${opt.engine}.json`), JSON.stringify(out, null, 1));
const n = Object.keys(out.cells).length;
console.log(`${opt.label} ${opt.engine} ${out.version}: ${n - red} green, ${red} red`);
process.exitCode = red ? 1 : 0;
