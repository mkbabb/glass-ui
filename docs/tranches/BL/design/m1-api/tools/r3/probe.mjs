// probe.mjs <engine> <out.json> <scheme> [cells]: the round-2 critic's cells (readings/critic-r2/probe.mjs), pointed at
// trees/r1: w-stack (v11.2.1) and w-cure (round 3's rows over it), plus plate3 (a Dialog and two Sheets under each scrim).
// The witness page is served by a route on a fake host; no server runs. One browser per run, a context per
// cell, each page and context closed in finally, the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../../trees/r1");
const [engine = "chromium", outPath, scheme = "light", only = ""] = process.argv.slice(2);
const ONLY = only ? new Set(only.split(",")) : null;
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1440, height: 900 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const dark = scheme === "dark" ? "&scheme=dark" : "";
const LABELS = (process.env.LABELS ?? "stack,cure").split(",");

async function load(page, label, qs) {
    await page.goto(`http://${label}.test/w/?${qs}${dark}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

async function withPage(browser, label, opts, fn) {
    const ctx = await browser.newContext({ colorScheme: scheme === "dark" ? "dark" : "light", reducedMotion: process.env.RM ? "reduce" : "no-preference", ...opts });
    await ctx.route(`http://${label}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(TREE, `w-${label}`, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
    const page = await ctx.newPage();
    try {
        return await fn(page);
    } catch (e) {
        return { error: String(e).slice(0, 300) };
    } finally {
        await page.close();
        await ctx.close();
    }
}

/* Per-frame samples of `read()` for `frames` animation frames. */
const FRAMES = `window.__frames = (read, frames) => new Promise((done) => { const out = []; const tick = () => { out.push(read()); if (out.length >= frames) done(out); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); });`;

const CELLS = {
    /* M-19: the chip against a header's title, on each surface, at a phone and a desk. */
    async chip(browser, label) {
        const out = {};
        for (const [vpName, vp] of [["phone", PHONE], ["desk", DESK]]) {
            for (const kind of ["dialog", "bottom", "top", "left", "right"]) {
                out[`${vpName}-${kind}`] = await withPage(browser, label, vp, async (page) => {
                    await load(page, label, `c=cdlg&kind=${kind}`);
                    await sleep(1200);
                    return page.evaluate(() => {
                        const plate = document.querySelector("[data-w-plate]");
                        const chip = document.querySelector('[data-slot="dialog-close"]');
                        const title = plate?.querySelector('[data-slot="dialog-title"], h2');
                        if (!plate || !chip || !title) return { plate: !!plate, chip: !!chip, title: !!title };
                        const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
                        let node = walker.nextNode();
                        while (node && !node.textContent.trim()) node = walker.nextNode();
                        const at0 = node.textContent.search(/\S/);
                        const first = document.createRange();
                        first.setStart(node, at0);
                        first.setEnd(node, at0 + 1);
                        const g = first.getBoundingClientRect();
                        const whole = document.createRange();
                        whole.selectNodeContents(title);
                        const t = whole.getBoundingClientRect();
                        const c = chip.getBoundingClientRect();
                        const p = plate.getBoundingClientRect();
                        const cx = (c.left + c.right) / 2, cy = (c.top + c.bottom) / 2, r = c.width / 2;
                        const nx = Math.max(g.left, Math.min(cx, g.right)), ny = Math.max(g.top, Math.min(cy, g.bottom));
                        const discOnGlyph = Math.hypot(nx - cx, ny - cy) < r;
                        const at = document.elementFromPoint((g.left + g.right) / 2, (g.top + g.bottom) / 2);
                        const r1 = (v) => +v.toFixed(1);
                        return {
                            chip: [r1(c.left), r1(c.top), r1(c.width)],
                            plate: [r1(p.left), r1(p.top), r1(p.right), r1(p.bottom)],
                            glyph: [r1(g.left), r1(g.top), r1(g.right), r1(g.bottom)],
                            titleLine: [r1(t.left), r1(t.top), r1(t.right), r1(t.bottom)],
                            discOnFirstGlyph: discOnGlyph,
                            pressOnFirstGlyphHitsClose: !!at && (at === chip || chip.contains(at)),
                            chipOnScreen: c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight,
                            coarse: matchMedia("(pointer: coarse)").matches,
                        };
                    });
                });
            }
        }
        return out;
    },
    /* O-336: 18 dots in a 200 px box, the rail allowed to shrink (max-inline-size 100%). */
    async pagerShrink(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cpager&mode=shrink");
            await sleep(500);
            return page.evaluate(() => {
                const box = document.querySelector("[data-w-box]").getBoundingClientRect();
                const rail = document.querySelector("[data-w-pager]").getBoundingClientRect();
                const dots = [...document.querySelectorAll('[data-slot="pager-dot"]')].map((e) => e.getBoundingClientRect());
                const pips = [...document.querySelectorAll(".goo-dot")].map((e) => e.getBoundingClientRect());
                const last = dots[dots.length - 1], lastPip = pips[pips.length - 1];
                return {
                    box: [box.left, box.right], rail: [rail.left, rail.right],
                    dotWidth: +dots[0].width.toFixed(2),
                    lastDotRightPastBox: +(last.right - box.right).toFixed(1),
                    lastDotRightPastRail: +(last.right - rail.right).toFixed(1),
                    lastPipToDot: +((lastPip.left + lastPip.right) / 2 - (last.left + last.right) / 2).toFixed(2),
                };
            });
        });
    },
    /* O-336: the rail's width across the step from 9/18 to 10/18, per frame. */
    async pagerCount(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cpager&mode=count&at=8");
            await sleep(500);
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const rail = document.querySelector("[data-w-pager]");
                const count = document.querySelector(".pager-count-now") ?? document.querySelector('[data-slot="pager-count"]');
                const before = { width: +rail.getBoundingClientRect().width.toFixed(2), text: count?.textContent };
                window.__m.step();
                const widths = await window.__frames(() => +rail.getBoundingClientRect().width.toFixed(2), 24);
                return { before, after: count?.textContent, widths, distinct: [...new Set(widths)] };
            });
        });
    },
    /* G-CH-1/G-CH-2: one keystroke in a 400-row palette: the time to the next frame and the frames after. */
    async listPerf(browser, label) {
        const out = {};
        for (const key of ["k", "w"]) {
            out[key] = await withPage(browser, label, DESK, async (page) => {
                await load(page, label, `c=clist&n=${process.env.ROWS ?? 400}`);
                await sleep(400);
                await page.evaluate(FRAMES);
                await page.focus('[data-slot="command-input"], input');
                return page.evaluate(async (k) => {
                    const input = document.querySelector('[data-w-cmd] input');
                    const t0 = performance.now();
                    input.value = k;
                    input.dispatchEvent(new Event("input", { bubbles: true }));
                    await new Promise((r) => requestAnimationFrame(() => r()));
                    const t1 = performance.now();
                    let last = performance.now();
                    const gaps = await window.__frames(() => { const n = performance.now(); const d = n - last; last = n; return +d.toFixed(1); }, 40);
                    const shown = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true").length;
                    return { toNextFrameMs: +(t1 - t0).toFixed(1), maxFrameGapMs: Math.max(...gaps), framesOver50: gaps.filter((g) => g > 50).length, shown };
                }, key);
            });
        }
        return out;
    },
    /* Round 2: one keystroke at 400 rows split into its script (to a zero timer, which runs after Vue's
       flush), a forced layout read after it, and the rest to the next frame. */
    async listSplit(browser, label) {
        const out = {};
        for (const key of ["k", "w"]) {
            out[key] = await withPage(browser, label, DESK, async (page) => {
                await load(page, label, `c=clist&n=${process.env.ROWS ?? 400}`);
                await sleep(400);
                return page.evaluate(async (k) => {
                    const input = document.querySelector('[data-w-cmd] input');
                    input.focus();
                    const t0 = performance.now();
                    input.value = k;
                    input.dispatchEvent(new Event("input", { bubbles: true }));
                    await new Promise((r) => setTimeout(r, 0));
                    const t1 = performance.now();
                    void document.body.offsetHeight;
                    const t2 = performance.now();
                    await new Promise((r) => requestAnimationFrame(() => r()));
                    const t3 = performance.now();
                    return { scriptMs: +(t1 - t0).toFixed(1), layoutMs: +(t2 - t1).toFixed(1), toFrameMs: +(t3 - t2).toFixed(1) };
                }, key);
            });
        }
        return out;
    },
    /* Round 2: the layout reads and the DOM calls one keystroke at 400 rows makes, counted and timed. */
    async listCalls(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            if (process.env.NO_MARKS) await page.addInitScript(() => { delete window.Highlight; });
            await page.addInitScript(() => {
                const stats = (window.__calls = {});
                const wrap = (proto, name) => {
                    const real = proto[name];
                    if (typeof real !== "function") return;
                    proto[name] = function (...a) {
                        if (!window.__count) return real.apply(this, a);
                        const t = performance.now();
                        try { return real.apply(this, a); } finally {
                            const s = (stats[name] ??= { n: 0, ms: 0 });
                            s.n++; s.ms += performance.now() - t;
                        }
                    };
                };
                wrap(Element.prototype, "getBoundingClientRect");
                wrap(Element.prototype, "scrollIntoView");
                wrap(Element.prototype, "getAnimations");
                wrap(Element.prototype, "animate");
                wrap(Element.prototype, "closest");
                wrap(Node.prototype, "compareDocumentPosition");
                wrap(Document.prototype, "createTreeWalker");
                wrap(window, "getComputedStyle");
                if (typeof Highlight !== "undefined") { wrap(Highlight.prototype, "add"); wrap(Highlight.prototype, "delete"); }
                wrap(Range.prototype, "setStart");
                wrap(Element.prototype, "setAttribute");
                wrap(Element.prototype, "removeAttribute");
                wrap(Element.prototype, "toggleAttribute");
                wrap(CSSStyleDeclaration.prototype, "setProperty");
                wrap(CSSStyleDeclaration.prototype, "removeProperty");
                wrap(Node.prototype, "insertBefore");
                wrap(Node.prototype, "removeChild");
                for (const prop of ["order", "display"]) {
                    const d = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, prop);
                    if (!d?.set) continue;
                    Object.defineProperty(CSSStyleDeclaration.prototype, prop, { ...d, set(v) {
                        if (!window.__count) return d.set.call(this, v);
                        const t = performance.now();
                        try { return d.set.call(this, v); } finally { const s = (stats[`style.${prop}=`] ??= { n: 0, ms: 0 }); s.n++; s.ms += performance.now() - t; }
                    } });
                }
                const realGCS = window.getComputedStyle;
                window.getComputedStyle = function (...a) {
                    if (!window.__count) return realGCS.apply(this, a);
                    const t = performance.now();
                    try { return realGCS.apply(this, a); } finally { const s = (stats.getComputedStyle ??= { n: 0, ms: 0 }); s.n++; s.ms += performance.now() - t; }
                };
            });
            await load(page, label, `c=clist&n=${process.env.ROWS ?? 400}`);
            await sleep(400);
            return page.evaluate(async () => {
                const input = document.querySelector('[data-w-cmd] input');
                input.focus();
                window.__count = true;
                const t0 = performance.now();
                input.value = "k";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                await new Promise((r) => setTimeout(r, 0));
                const total = performance.now() - t0;
                window.__count = false;
                const out = { totalMs: +total.toFixed(1) };
                for (const [k, v] of Object.entries(window.__calls)) out[k] = [v.n, +v.ms.toFixed(1)];
                return out;
            });
        });
    },
    /* G-CH-1: the highlight just after a query, and an arrow pressed mid-glide, against the rank. */
    async highlight(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cmd");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("wake", { delay: 20 });
            const r = await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => {
                const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true");
                const byRank = rows.slice().sort((a, b) => Number(a.style.order || 0) - Number(b.style.order || 0)).map((e) => e.textContent.trim());
                const hl = document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim();
                done({ byRank, highlightedAfterOneFrame: hl });
            })));
            await page.keyboard.press("ArrowDown");
            r.afterArrowMidGlide = await page.evaluate(() => document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim());
            await sleep(600);
            r.settledHighlighted = await page.evaluate(() => document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim());
            return r;
        });
    },
    /* G-CH-1/G-CH-2: settle on "wak", then "e" and End or ArrowUp at once, inside the glide; against the rank. */
    async midGlide(browser, label) {
        const out = {};
        for (const key of ["End", "ArrowUp"]) {
            out[key] = await withPage(browser, label, DESK, async (page) => {
                await load(page, label, "c=cmd");
                await sleep(400);
                await page.focus("[data-w-cmd] input");
                await page.keyboard.type("wak", { delay: 20 });
                await sleep(700);
                await page.keyboard.type("e");
                await page.keyboard.press(key);
                const pressed = await page.evaluate(() => document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim());
                await sleep(700);
                return page.evaluate((pressed) => {
                    const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true");
                    const byRank = rows.slice().sort((a, b) => Number(a.style.order || 0) - Number(b.style.order || 0)).map((e) => e.textContent.trim());
                    return { byRank, highlightedAfterKey: pressed, settled: document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim() };
                }, pressed);
            });
        }
        return out;
    },
    /* G-CH-1 over the demo's own Command rows (which rank and mark for themselves): order and marks for "se". */
    async demoRows(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cdemo");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("se", { delay: 20 });
            await sleep(800);
            return page.evaluate(() => {
                const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true");
                const dom = rows.map((e) => e.getAttribute("data-value") ?? e.textContent.trim());
                const drawn = rows.slice().sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map((e) => e.querySelector("span")?.textContent.trim());
                const hl = (typeof CSS !== "undefined" && CSS.highlights) ? CSS.highlights.get("glass-command-match") : null;
                const marked = new Map();
                if (hl) for (const r of hl) { const row = r.startContainer.parentElement?.closest('[data-slot="command-item"]'); const k = row?.querySelector("span")?.textContent.trim(); marked.set(k, (marked.get(k) ?? 0) + 1); }
                return {
                    hostOrder: rows.map((e) => e.querySelector("span")?.textContent.trim()),
                    drawnOrder: drawn,
                    rowsWithMarkElement: rows.filter((e) => e.querySelector("mark")).length,
                    highlightRangesByRow: Object.fromEntries(marked),
                };
            });
        });
    },
    /* G-CH-2: the empty row as a query that matched nothing is cleared, per frame. */
    async emptyLeave(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cmd");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("zzzz", { delay: 20 });
            await sleep(700);
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const input = document.querySelector("[data-w-cmd] input");
                const empty = document.querySelector('[data-slot="command-empty"]');
                const read = () => { const s = getComputedStyle(empty); return s.display === "none" ? "none" : +(+s.opacity).toFixed(2); };
                const before = read();
                input.value = "";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                const frames = await window.__frames(read, 12);
                return { before, frames };
            });
        });
    },
    /* M-20: an open Dialog's scrim moved from subtle to strong, per frame. */
    async scrimLive(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cscrim");
            await sleep(1000);
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const scrim = document.querySelector('[data-slot="modal-scrim"]');
                if (!scrim) return { scrim: false };
                const alpha = () => { const c = getComputedStyle(scrim).backgroundColor; const m = c.match(/\/\s*([\d.]+)\)|rgba\([^)]*,\s*([\d.]+)\)/); return m ? +(m[1] ?? m[2]) : c; };
                const before = alpha();
                window.__m.strong();
                const frames = await window.__frames(alpha, 16);
                return { before, frames, distinct: [...new Set(frames)].length };
            });
        });
    },
    /* CRITIC R2. A kept row whose rank changes ("wak" then "e": Wakefield goes from first to third), per frame:
       each Wake row's top and opacity. Under Reduce Motion the README says the rows cross-fade. */
    async rmReorder(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cmd");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("wak", { delay: 30 });
            await sleep(900);
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const input = document.querySelector("[data-w-cmd] input");
                const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => e.textContent.includes("Wake"));
                const read = () => Object.fromEntries(rows.map((e) => [e.textContent.trim().split(" ")[0] + (e.textContent.includes("County") ? "C" : e.textContent.includes("Forest") ? "F" : ""), [Math.round(e.getBoundingClientRect().top), +(+getComputedStyle(e).opacity).toFixed(2)]]));
                const before = read();
                input.value = "wake";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                const frames = await window.__frames(read, 24);
                const field = frames.map((f) => f.Wakefield);
                const jumps = [];
                let prev = before.Wakefield;
                for (const [top, op] of field) { if (Math.abs(top - prev[0]) > 8 && op >= 0.99) jumps.push([prev[0], top, op]); prev = [top, op]; }
                return { rm: matchMedia("(prefers-reduced-motion: reduce)").matches, before, wakefield: field, opaqueJumpsOver8px: jumps };
            });
        });
    },
    /* CRITIC R2. The motion cancels every animation on a row, CSS transitions included: ArrowDown (the highlight's
       transition starts), then a query at once. Logs each cancelled animation's kind and property. */
    async hlSnap(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await page.addInitScript(() => {
                window.__cancels = [];
                const real = Animation.prototype.cancel;
                Animation.prototype.cancel = function () {
                    const t = this.effect?.target;
                    if (t?.closest?.('[data-slot="command-list"]')) window.__cancels.push({ kind: this.constructor.name, prop: this.transitionProperty ?? this.animationName ?? "waapi", on: t.getAttribute("data-slot"), playState: this.playState });
                    return real.call(this);
                };
            });
            await load(page, label, "c=cmd");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("w", { delay: 30 });
            await sleep(900);
            await page.keyboard.press("ArrowDown");
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const input = document.querySelector("[data-w-cmd] input");
                const running = [...document.querySelectorAll('[data-slot="command-item"]')].flatMap((e) => e.getAnimations().map((a) => `${a.constructor.name}:${a.transitionProperty ?? "-"}`));
                window.__cancels.length = 0;
                input.value = "wa";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                await window.__frames(() => 0, 3);
                return { transitionsOnRowsWhenTyped: running, cancelledByQuery: window.__cancels.slice() };
            });
        });
    },
    /* CRITIC R2. daraksha's contents palette (no ignore-filter): the rows drawn for each query, top to bottom. */
    async daraPalette(browser, label) {
        const out = {};
        await withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=xdara");
            await sleep(900);
            for (const q of ["al", "an", "ya", "yusuf", "fatiha", "imran", "baqarah", "kahf", "5", "2:255"]) {
                await page.focus('input[aria-label="Find a surah or a verse"]');
                await page.keyboard.press("ControlOrMeta+a");
                await page.keyboard.press("Backspace");
                await page.keyboard.type(q, { delay: 25 });
                await sleep(800);
                out[q] = await page.evaluate(() => {
                    const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true");
                    const drawn = rows.map((e) => [e.getBoundingClientRect().top, e.textContent.trim()]).sort((a, b) => a[0] - b[0]).map((r) => r[1]);
                    return { shown: rows.length, first8: drawn.slice(0, 8), highlighted: document.querySelector('[data-slot="command-item"][data-highlighted]')?.textContent.trim() };
                });
            }
        });
        return out;
    },
    /* CRITIC R2. A light Dialog's plate under each scrim weight: the blank plate's mean pixel against the darkest pixel
       of the title, the body and the muted line, read from a headless screenshot decoded in the page. */
    async plate(browser, label) {
        const out = {};
        for (const scrim of ["subtle", "default", "strong"]) {
            out[scrim] = await withPage(browser, label, DESK, async (page) => {
                await load(page, label, `c=xplate&scrim=${scrim}${process.env.PAGE === "" ? "" : `&page=${process.env.PAGE ?? "white"}`}`);
                await sleep(1500);
                const rects = await page.evaluate(() => Object.fromEntries(["title", "body", "muted", "blank"].map((k) => { const r = document.querySelector(`[data-w-${k}]`).getBoundingClientRect(); return [k, { x: r.left, y: r.top, width: r.width, height: r.height }]; })));
                const shots = {};
                for (const [k, r] of Object.entries(rects)) shots[k] = (await page.screenshot({ clip: r })).toString("base64");
                return page.evaluate(async (shots) => {
                    const px = async (b64) => { const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob()); const c = new OffscreenCanvas(bmp.width, bmp.height); const x = c.getContext("2d"); x.drawImage(bmp, 0, 0); return x.getImageData(0, 0, bmp.width, bmp.height).data; };
                    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
                    const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
                    const d = await px(shots.blank);
                    let s = [0, 0, 0], n = 0;
                    for (let i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; }
                    const plate = s.map((v) => Math.round(v / n));
                    const res = { plate };
                    for (const k of ["title", "body", "muted"]) {
                        const t = await px(shots[k]);
                        let best = null;
                        for (let i = 0; i < t.length; i += 4) { const c = [t[i], t[i + 1], t[i + 2]]; if (!best || Math.abs(L(c) - L(plate)) > Math.abs(L(best) - L(plate))) best = c; }
                        const a = L(plate), b = L(best);
                        res[k] = { ink: best, ratio: +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) };
                    }
                    return res;
                }, shots);
            });
        }
        return out;
    },
    async plate3(browser, label) {
        const all = {};
        for (const kind of ["dialog", "right", "bottom"]) {
        const out = {};
        for (const scrim of ["subtle", "default", "strong"]) {
            out[scrim] = await withPage(browser, label, DESK, async (page) => {
                await load(page, label, `c=xplate3&kind=${kind}&scrim=${scrim}${process.env.PAGE === "" ? "" : `&page=${process.env.PAGE ?? "white"}`}`);
                await sleep(1500);
                const rects = await page.evaluate(() => Object.fromEntries(["title", "body", "muted", "blank"].map((k) => { const r = document.querySelector(`[data-w-${k}]`).getBoundingClientRect(); return [k, { x: r.left, y: r.top, width: r.width, height: r.height }]; })));
                const shots = {};
                for (const [k, r] of Object.entries(rects)) shots[k] = (await page.screenshot({ clip: r })).toString("base64");
                return page.evaluate(async (shots) => {
                    const px = async (b64) => { const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob()); const c = new OffscreenCanvas(bmp.width, bmp.height); const x = c.getContext("2d"); x.drawImage(bmp, 0, 0); return x.getImageData(0, 0, bmp.width, bmp.height).data; };
                    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
                    const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
                    const d = await px(shots.blank);
                    let s = [0, 0, 0], n = 0;
                    for (let i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; }
                    const plate = s.map((v) => Math.round(v / n));
                    const res = { plate };
                    for (const k of ["title", "body", "muted"]) {
                        const t = await px(shots[k]);
                        let best = null;
                        for (let i = 0; i < t.length; i += 4) { const c = [t[i], t[i + 1], t[i + 2]]; if (!best || Math.abs(L(c) - L(plate)) > Math.abs(L(best) - L(plate))) best = c; }
                        const a = L(plate), b = L(best);
                        res[k] = { ink: best, ratio: +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) };
                    }
                    return res;
                }, shots);
            });
        }
        all[kind] = out;
        }
        return all;
    },
    /* CRITIC R2. FourierField on a secure origin (localhost, where navigator.gpu is exposed) and on the fake host. */
    async fourierPlain(browser, label) {
        const out = {};
        for (const host of ["localhost:9", `${label}.test`]) {
            const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 } });
            await ctx.route(`http://${host}/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `w-${label}`, p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${host}/w/?c=fourier`, { timeout: 15000 });
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
                await sleep(3500);
                out[host.startsWith("localhost") ? "secure" : "insecure"] = await page.evaluate(async () => {
                    const gpu = "gpu" in navigator && !!navigator.gpu;
                    let adapter = "n/a";
                    if (gpu) { try { adapter = (await navigator.gpu.requestAdapter()) ? "adapter" : "null"; } catch (e) { adapter = `throws ${String(e).slice(0, 60)}`; } }
                    const f = document.querySelector("[data-w-field]") ?? document.querySelector(".fourier-field");
                    return { secureContext: isSecureContext, gpu, adapter, unpaintedAttr: !!f?.hasAttribute("data-unpainted"), events: (window.__events ?? []).map((e) => [e.phase, e.adapter, String(e.error ?? "").slice(0, 60)]) };
                });
            } catch (e) {
                out[host] = { error: String(e).slice(0, 200) };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* CRITIC R2. A rail with no #count: its box, each dot, each bed pip and the worm against the active dot, at rest
       and after one step. */
    async pagerBare(browser, label) {
        const out = {};
        for (const [name, vp, qs] of [["desk-7", DESK, "n=7"], ["desk-18-fit5", DESK, "n=18&fit=5&at=8"], ["desk-vertical", DESK, "n=7&o=vertical"], ["phone-7", PHONE, "n=7"]]) {
            out[name] = await withPage(browser, label, vp, async (page) => {
                await load(page, label, `c=xpager&${qs}`);
                await sleep(700);
                const read = () => page.evaluate(() => {
                    const r1 = (v) => +v.toFixed(1);
                    const c = (r) => [r1((r.left + r.right) / 2), r1((r.top + r.bottom) / 2)];
                    const rail = document.querySelector("[data-w-pager]").getBoundingClientRect();
                    const dots = [...document.querySelectorAll('[data-slot="pager-dot"]')].map((e) => e.getBoundingClientRect());
                    const pips = [...document.querySelectorAll(".goo-dot")].map((e) => e.getBoundingClientRect());
                    const act = document.querySelector('[data-slot="pager-dot"][data-active]')?.getBoundingClientRect();
                    const bodies = [...document.querySelectorAll(".goo-body")].map((e) => e.getBoundingClientRect());
                    return {
                        rail: [r1(rail.left), r1(rail.top), r1(rail.width), r1(rail.height)],
                        dots: dots.length,
                        pipOffDot: +Math.max(...dots.map((d, i) => pips[i] ? Math.hypot(c(d)[0] - c(pips[i])[0], c(d)[1] - c(pips[i])[1]) : 999)).toFixed(2),
                        wormOffActive: act && bodies[0] ? +Math.min(...bodies.map((b) => Math.hypot(c(b)[0] - c(act)[0], c(b)[1] - c(act)[1]))).toFixed(2) : null,
                    };
                });
                const rest = await read();
                await page.evaluate(() => window.__m.step());
                await sleep(900);
                return { rest, afterStep: await read() };
            });
        }
        return out;
    },
    /* CRITIC R2. The same sequence as hlSnap, read per frame: each Wake row's background alpha from the query on. */
    async hlFrames(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=cmd");
            await sleep(400);
            await page.focus("[data-w-cmd] input");
            await page.keyboard.type("w", { delay: 30 });
            await sleep(900);
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const input = document.querySelector("[data-w-cmd] input");
                const rows = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => e.textContent.includes("Wake"));
                const a = (e) => { const c = getComputedStyle(e).backgroundColor; const m = c.match(/\/\s*([\d.]+)\)|rgba\([^)]*,\s*([\d.]+)\)/); return m ? +(+(m[1] ?? m[2])).toFixed(3) : (c === "rgba(0, 0, 0, 0)" || c === "transparent" ? 0 : c.slice(0, 24)); };
                const read = () => rows.map((e) => `${e.textContent.trim().slice(0, 9)}${e.hasAttribute("data-highlighted") ? "*" : ""}=${a(e)}`).join(" ");
                input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
                const afterArrow = await window.__frames(read, 2);
                input.value = "wa";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                const frames = await window.__frames(read, 14);
                return { afterArrow, frames };
            });
        });
    },
    /* CRITIC R2. The #count's ink on the rail: the extreme pixel of "3/7" against the mean of its box's outer ring. */
    async countInk(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=pager");
            await sleep(800);
            const r = await page.evaluate(() => { const e = document.querySelector(".pager-count-now") ?? document.querySelector('[data-slot="pager-count"]'); if (!e) return null; const b = e.parentElement.getBoundingClientRect(); return { x: b.left, y: b.top, width: b.width, height: b.height }; });
            if (!r) return { count: false };
            const shot = (await page.screenshot({ clip: r })).toString("base64");
            return page.evaluate(async (b64) => {
                const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
                const c = new OffscreenCanvas(bmp.width, bmp.height); const x = c.getContext("2d"); x.drawImage(bmp, 0, 0);
                const d = x.getImageData(0, 0, bmp.width, bmp.height).data, w = bmp.width, h = bmp.height;
                const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
                const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
                let s = [0, 0, 0], n = 0;
                for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { if (yy > 0 && yy < h - 1 && xx > 0 && xx < w - 1) continue; const i = (yy * w + xx) * 4; s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; }
                const bg = s.map((v) => Math.round(v / n));
                let best = bg;
                for (let i = 0; i < d.length; i += 4) { const p = [d[i], d[i + 1], d[i + 2]]; if (Math.abs(L(p) - L(bg)) > Math.abs(L(best) - L(bg))) best = p; }
                const a = L(bg), z = L(best);
                return { bg, ink: best, ratio: +((Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05)).toFixed(2) };
            }, shot);
        });
    },
};

const browser = await pw[engine].launch({ headless: true });
const results = { engine, scheme, at: new Date().toISOString(), cells: {} };
try {
    for (const [name, cell] of Object.entries(CELLS)) {
        if (ONLY && !ONLY.has(name)) continue;
        results.cells[name] = {};
        for (const label of LABELS) results.cells[name][label] = await cell(browser, label);
        console.log(`${engine} ${scheme} ${name} done`);
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(results, null, 1));
console.log(`wrote ${outPath}`);
