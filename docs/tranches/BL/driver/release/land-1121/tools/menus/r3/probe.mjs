// probe.mjs <engine> <out.json> <trees> <cells>: the menus lane's witness reads, round 3. Round 1's
// cells, round 2's morph2, off192, reach192, lvl and thumb, and round 3's scroll192 and o425p at the end
// of CELLS.
// The page is tools/r3/w, built into each tree's w-dist (tools/r3/build.sh; W_DIST names another build dir) and served from it by a route on a
// fake host, so no server runs. Each cell opens a fresh context per tree, runs its steps and returns a
// record. One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees"; // the release landing: the lane's probe, read on its assembled head
const [engine = "chromium", outPath, treeArg = "r3-base,r3-cure", cellArg = "scroll192"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

const host = (tree) => tree.replace("~", "-v");
function route(ctx, tree) {
    // A tree named `<tree>~<v>` is served from <tree>/w-dist-<v> (a build of one commit of that tree).
    const [name, v] = tree.split("~");
    const dist = join(TREES, name, v ? `${process.env.W_DIST ?? "w-dist"}-${v}` : (process.env.W_DIST ?? "w-dist"));
    return ctx.route(`http://${host(tree)}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function load(page, tree, qs) {
    await page.goto(`http://${host(tree)}.test/w/?${qs}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

const rect = (page, sel) =>
    page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1) };
    }, sel);

/* WCAG contrast of an ink over a plate colour composited on the page's ground. Colours as computed
   (rgb(), rgba(), color(srgb ...)). */
const CONTRAST_JS = `
window.__parse = (c) => {
    const m = c.match(/color\\(srgb ([\\d.e-]+) ([\\d.e-]+) ([\\d.e-]+)(?: \\/ ([\\d.e-]+))?\\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    const k = c.match(/oklab\\(([\\d.e-]+) ([\\d.e-]+) ([\\d.e-]+)(?: \\/ ([\\d.e-]+))?\\)/);
    if (k) {
        const L = +k[1], A = +k[2], B = +k[3];
        const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
        const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
        const enc = (x) => Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
        return lin.map(enc).concat(k[4] === undefined ? 1 : +k[4]);
    }
    const n = c.match(/rgba?\\(([\\d.]+),? ([\\d.]+),? ([\\d.]+)(?:,? \\/? ?([\\d.]+))?\\)/);
    if (n) return [n[1] / 255, n[2] / 255, n[3] / 255, n[4] === undefined ? 1 : +n[4]];
    return null;
};
window.__over = (top, under) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1); };
window.__lum = (c) => { const f = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
window.__cr = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
`;

const tr = (s) => {
    const m = /translate\(([-\d.e]+)px, ([-\d.e]+)px\)/.exec(s || "");
    return m ? [+m[1], +m[2]] : [0, 0];
};
function frameStats(frames) {
    let dOp = 0, dMove = 0;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1], b = frames[i];
        dOp = Math.max(dOp, Math.abs(+b.opacity - +a.opacity));
        const [ax, ay] = tr(a.transform), [bx, by] = tr(b.transform);
        // A move only counts while the plate shows on both frames.
        if (+a.opacity > 0.05 && +b.opacity > 0.05) dMove = Math.max(dMove, Math.hypot(bx - ax, by - ay));
    }
    return { n: frames.length, maxOpacityStep: +dOp.toFixed(3), maxVisibleMovePx: +dMove.toFixed(1) };
}

const CELLS = {
    /* Row 101: the Tooltip's gutter from the viewport edge, at 1440 and 390, trigger at either edge. */
    async g2(ctxFor, tree) {
        const out = {};
        for (const [vpName, vp] of [["1440", DESK], ["390", PHONE]]) {
            for (const at of ["end", "start"]) {
                const ctx = await ctxFor({ viewport: vp });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, `c=tip&at=${at}`);
                    await page.evaluate(() => window.__m.open());
                    await sleep(700);
                    const r = await rect(page, '[data-slot="tooltip-content"]');
                    out[`${vpName}-${at}`] = r && { left: r.x, right: +(vp.width - r.r).toFixed(1), w: r.w };
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
        }
        return out;
    },
    /* Rows 102, 105, 206: the menu's glyph gap, icon column, check side, current row's paint, and the current
       row's press. */
    async g7(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=menu");
            await page.evaluate(() => window.__m.open());
            await sleep(800);
            const read = await page.evaluate(() => {
                const row = (k) => document.querySelector(`[data-row="${k}"]`);
                const textRect = (el) => {
                    const t = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
                    if (!t) return null;
                    const rg = document.createRange();
                    rg.selectNodeContents(t);
                    return rg.getBoundingClientRect();
                };
                const res = {};
                for (const k of ["home", "search", "settings", "light", "dark"]) {
                    const el = row(k);
                    const svg = el.querySelector("svg:not(.menu__indicator svg)");
                    const ind = el.querySelector(".menu__indicator");
                    const tr = textRect(el);
                    const rr = el.getBoundingClientRect();
                    const sr = svg?.getBoundingClientRect();
                    const cs = getComputedStyle(el);
                    res[k] = {
                        glyphX: sr && +(sr.x - rr.x).toFixed(1),
                        gap: sr && tr ? +(tr.x - sr.right).toFixed(1) : null,
                        textX: tr && +(tr.x - rr.x).toFixed(1),
                        indicator: ind ? { x: +(ind.getBoundingClientRect().x - rr.x).toFixed(1), w: +ind.getBoundingClientRect().width.toFixed(1), rowW: +rr.width.toFixed(1) } : null,
                        bg: cs.backgroundColor,
                        highlighted: el.hasAttribute("data-highlighted"),
                    };
                }
                return res;
            });
            /* Press the current page's row, then reopen and press a sibling. */
            await page.click('[data-row="home"]');
            await sleep(500);
            const afterHome = await page.evaluate(() => ({ open: !!document.querySelector('[role="menu"]'), picks: [...window.__m.picks()] }));
            await page.evaluate(() => window.__m.open());
            await sleep(700);
            await page.click('[data-row="search"]');
            await sleep(500);
            const afterSearch = await page.evaluate(() => ({ open: !!document.querySelector('[role="menu"]'), picks: [...window.__m.picks()] }));
            return { rows: read, afterHome, afterSearch };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 103: a Command opened with row 93 chosen; row 175: an inline Command's list contains its scroll. */
    async g8(ctxFor, tree) {
        const out = {};
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=cmd&sel=93");
                await page.evaluate(() => window.__m.open());
                await sleep(900);
                out.dialog = await page.evaluate(() => {
                    const list = document.querySelector('[data-slot="command-list"]');
                    const row = [...document.querySelectorAll('[role="option"]')].find((o) => o.textContent.trim() === "Item 93");
                    if (!list || !row) return { missing: true };
                    const l = list.getBoundingClientRect();
                    const r = row.getBoundingClientRect();
                    return { checked: row.getAttribute("data-state"), inView: r.top >= l.top - 0.5 && r.bottom <= l.bottom + 0.5, rowTop: +(r.top - l.top).toFixed(1), listH: +l.height.toFixed(1), scrollTop: list.scrollTop };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=cmd&inline=1&sel=1");
                await page.evaluate(() => window.scrollTo(0, 200));
                await sleep(200);
                const list = await rect(page, '[data-slot="command-list"]');
                await page.mouse.move(list.x + list.w / 2, list.y + list.h / 2);
                const y0 = await page.evaluate(() => window.scrollY);
                for (let i = 0; i < 20; i++) {
                    await page.mouse.wheel(0, 400);
                    await sleep(60);
                }
                await sleep(400);
                out.inline = await page.evaluate((y0) => {
                    const l = document.querySelector('[data-slot="command-list"]');
                    return { pageBefore: y0, pageAfter: window.scrollY, listTop: Math.round(l.scrollTop), listEnd: Math.round(l.scrollHeight - l.clientHeight), overscroll: getComputedStyle(l).overscrollBehaviorY };
                }, y0);
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 106: the press to the Select's first painted frame at 390 with 4x CPU, five opens, each in a fresh page. */
    async o425(ctxFor, tree) {
        const times = [];
        for (let i = 0; i < 5; i++) {
            const ctx = await ctxFor({ viewport: PHONE, hasTouch: false });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=sel&n=18");
                if (engine === "chromium") {
                    const cdp = await ctx.newCDPSession(page);
                    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
                }
                await page.evaluate(() => {
                    window.__t = null;
                    addEventListener("pointerdown", () => {
                        const t0 = performance.now();
                        const tick = (ts) => {
                            const c = document.querySelector('[data-slot="select-content"]');
                            if (c && c.getBoundingClientRect().height > 0) window.__t = { press: t0, frame: ts, form: c.getAttribute("data-form") };
                            else requestAnimationFrame(tick);
                        };
                        requestAnimationFrame(tick);
                    }, { capture: true, once: true });
                });
                const t = await rect(page, "[data-t]");
                await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
                await page.waitForFunction(() => window.__t, null, { timeout: 8000 });
                const r = await page.evaluate(() => window.__t);
                times.push({ ms: +(r.frame - r.press).toFixed(1), form: r.form });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        const ms = times.map((t) => t.ms).sort((a, b) => a - b);
        return { median: ms[2], times };
    },
    /* Row 106, round 3: five opens, each in a fresh page at 390 with 4x CPU (Chromium), 18 rows. Each
       open reads round 1's frame (the first animation frame whose list has a box), the press's Event
       Timing duration (from the press to the next paint, 8 ms grain) and the first frame whose list
       stands inside the viewport; then the list is closed and opened again in the same page, read the
       same way ("again"). */
    async o425b(ctxFor, tree) {
        const runs = [];
        for (let i = 0; i < 5; i++) {
            const ctx = await ctxFor({ viewport: PHONE, hasTouch: false });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=sel&n=${process.env.O425_N ?? 18}`);
                if (engine === "chromium") {
                    const cdp = await ctx.newCDPSession(page);
                    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
                }
                const arm = () =>
                    page.evaluate(() => {
                        window.__t = null;
                        window.__evt = null;
                        new PerformanceObserver((list, obs) => {
                            for (const e of list.getEntries()) if (e.name === "pointerdown" && window.__evt === null) { window.__evt = e.duration; obs.disconnect(); }
                        }).observe({ type: "event", durationThreshold: 16 });
                        addEventListener("pointerdown", () => {
                            const t0 = performance.now();
                            let frame = null;
                            const tick = (ts) => {
                                const c = document.querySelector('[data-slot="select-content"]');
                                const r = c?.getBoundingClientRect();
                                if (frame === null && r && r.height > 0) frame = ts;
                                if (r && r.height > 0 && r.bottom > 0 && r.top < innerHeight) window.__t = { press: t0, frame, seen: ts, form: c.getAttribute("data-form") };
                                else requestAnimationFrame(tick);
                            };
                            requestAnimationFrame(tick);
                        }, { capture: true, once: true });
                    });
                const one = async () => {
                    await arm();
                    const t = await rect(page, "[data-t]");
                    // O425_HOVER=1: the pointer rests on the trigger 300 ms before the press, as a mouse does.
                    if (process.env.O425_HOVER) {
                        await page.mouse.move(t.x + t.w / 2, t.y + t.h / 2);
                        await sleep(300);
                    }
                    await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
                    await page.waitForFunction(() => window.__t, null, { timeout: 8000 });
                    await sleep(300);
                    const r = await page.evaluate(() => ({ ...window.__t, evt: window.__evt }));
                    return { ms: +(r.frame - r.press).toFixed(1), seen: +(r.seen - r.press).toFixed(1), evt: r.evt, form: r.form };
                };
                const first = await one();
                await page.keyboard.press("Escape");
                await sleep(1200);
                const again = await one();
                runs.push({ first, again });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        const med = (k, w) => { const v = runs.map((r) => r[w][k]).filter((x) => x != null).sort((a, b) => a - b); return v[Math.floor(v.length / 2)] ?? null; };
        return { median: { ms: med("ms", "first"), seen: med("seen", "first"), evt: med("evt", "first"), againMs: med("ms", "again"), againEvt: med("evt", "again") }, runs };
    },
    /* Row 115: a Select's plate size before and after a pick, and a Popover's (atlas's case is a panel). */
    async mb10(ctxFor, tree) {
        const out = {};
        for (const [vpName, vp] of [["1440", DESK], ["390", PHONE]]) {
            const ctx = await ctxFor({ viewport: vp });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=sel&n=8");
                await page.evaluate(() => window.__m.open());
                await sleep(900);
                const before = await rect(page, '[data-slot="select-content"]');
                await page.click('[role="option"]:nth-child(7)').catch(() => page.locator('[role="option"]').nth(6).click());
                await sleep(900);
                await page.evaluate(() => window.__m.open());
                await sleep(900);
                const after = await rect(page, '[data-slot="select-content"]');
                out[vpName] = { before: before && [before.w, before.h], after: after && [after.w, after.h], value: await page.evaluate(() => window.__m.value()) };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 116: on a coarse pointer, the Select's trigger and options and the Command field compute to 16 px. */
    async mb27(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: PHONE, hasTouch: true, isMobile: engine === "chromium" });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&n=8");
            const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
            await page.evaluate(() => window.__m.open());
            await sleep(900);
            const sel = await page.evaluate(() => ({
                trigger: getComputedStyle(document.querySelector("[data-t]")).fontSize,
                value: getComputedStyle(document.querySelector("[data-t] span") ?? document.querySelector("[data-t]")).fontSize,
                option: getComputedStyle(document.querySelector('[role="option"]')).fontSize,
                name: document.querySelector('[data-slot="select-name"]') ? getComputedStyle(document.querySelector('[data-slot="select-name"]')).fontSize : null,
            }));
            await load(page, tree, "c=cmd&inline=1&sel=1");
            const cmd = await page.evaluate(() => ({ field: getComputedStyle(document.querySelector('[data-inline] input')).fontSize, option: getComputedStyle(document.querySelector('[role="option"]')).fontSize }));
            return { coarse, sel, cmd };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 110: under forced colours, the keyboard-highlighted row shows. */
    async fc(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK, forcedColors: "active" });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=menu");
            await page.focus("[data-t]");
            await page.keyboard.press("Enter");
            await sleep(700);
            await page.keyboard.press("ArrowDown");
            await sleep(300);
            return await page.evaluate(() => {
                const el = document.querySelector("[data-highlighted]");
                const sib = el && [...document.querySelectorAll('[role="menuitem"],[role="menuitemcheckbox"]')].find((x) => x !== el);
                const s = (x) => x && { row: x.getAttribute("data-row"), outline: `${getComputedStyle(x).outlineStyle} ${getComputedStyle(x).outlineWidth} ${getComputedStyle(x).outlineColor}`, bg: getComputedStyle(x).backgroundColor };
                return { forced: matchMedia("(forced-colors: active)").matches, highlighted: s(el), sibling: s(sib) };
            });
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 110: a pointer-opened Select under forced colours; the row the keyboard moves to shows. */
    async fcs(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK, forcedColors: "active" });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&n=8");
            const t = await rect(page, "[data-t]");
            await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
            await sleep(800);
            const o = await page.evaluate(() => { const r = document.querySelectorAll('[role="option"]')[4].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
            await page.mouse.move(o.x, o.y, { steps: 4 });
            await sleep(300);
            return await page.evaluate(() => {
                const c = document.querySelector('[data-slot="select-content"]');
                const el = document.querySelector('[role="option"][data-highlighted]') ?? document.activeElement;
                const cs = getComputedStyle(el);
                return { forced: matchMedia("(forced-colors: active)").matches, openInput: c?.getAttribute("data-open-input"), row: el.textContent.trim(), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, bg: cs.backgroundColor };
            });
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 120: the cost of an insertion with the page's :has() rules, against the same page with the grasp
       rules removed. 400 nodes inserted and laid out, 25 times; the median. */
    async has(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=menu&long=4");
            const run = () =>
                page.evaluate(() => {
                    const host = document.querySelector("main");
                    const ts = [];
                    for (let k = 0; k < 25; k++) {
                        const frag = document.createDocumentFragment();
                        for (let i = 0; i < 400; i++) {
                            const d = document.createElement("div");
                            d.className = "x-row";
                            d.innerHTML = "<span>a</span><b>b</b>";
                            frag.append(d);
                        }
                        const t0 = performance.now();
                        host.append(frag);
                        void document.body.offsetHeight;
                        ts.push(performance.now() - t0);
                        host.querySelectorAll(".x-row").forEach((n) => n.remove());
                        void document.body.offsetHeight;
                    }
                    ts.sort((a, b) => a - b);
                    return +ts[12].toFixed(3);
                });
            await run();
            const withRules = await run();
            const removed = await page.evaluate(() => {
                let n = 0;
                const walk = (list) => {
                    for (let i = list.cssRules.length - 1; i >= 0; i--) {
                        const r = list.cssRules[i];
                        if (r.cssRules && !r.selectorText) walk(r);
                        else if (r.selectorText && r.selectorText.includes("glass-grasp-carrier")) {
                            list.deleteRule(i);
                            n++;
                        } else if (r.cssRules) walk(r);
                    }
                };
                for (const s of document.styleSheets) {
                    try {
                        walk(s);
                    } catch {}
                }
                return n;
            });
            await run();
            const without = await run();
            return { withRules, without, removed, overMs: +(withRules - without).toFixed(3) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 184: the menu plate's place on each painted frame from the press; frame 1 against the last. */
    async l6(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=menu");
            await page.evaluate(() => {
                window.__f = [];
                const tick = () => {
                    const c = document.querySelector('[role="menu"]');
                    const w = c?.parentElement;
                    if (c) {
                        const cs = getComputedStyle(c);
                        const wr = w.getBoundingClientRect();
                        window.__f.push({ wx: +wr.x.toFixed(1), wy: +wr.y.toFixed(1), wt: getComputedStyle(w).transform, op: +(+cs.opacity).toFixed(3), tf: cs.transform, sc: cs.scale, tr: cs.translate });
                    }
                    if (window.__f.length < 40) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            const t = await rect(page, "[data-t]");
            await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
            await sleep(1500);
            const f = await page.evaluate(() => window.__f);
            const first = f[0];
            const last = f[f.length - 1];
            return { frames: f.length, first, last, placedOnFrame1: !!first && first.wx === last.wx && first.wy === last.wy && first.wt === last.wt, firstPainted: f.findIndex((x) => x.op > 0) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 111: a click on the menu's trigger under a paused clock. */
    async p111(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await page.clock.install();
            await load(page, tree, "c=menu").catch(async () => {
                await page.clock.runFor(2000);
            });
            await page.clock.pauseAt(Date.now() + 60_000);
            let clicked = "ok";
            await page.click("[data-t]", { timeout: 4000 }).catch((e) => (clicked = String(e.message).split("\n")[0]));
            await sleep(300);
            const afterClick = await page.evaluate(() => {
                const c = document.querySelector('[role="menu"]');
                return { mounted: !!c, state: c?.getAttribute("data-state"), opacity: c && getComputedStyle(c).opacity, expanded: document.querySelector("[data-t]").getAttribute("aria-expanded") };
            });
            let forced = null;
            if (!afterClick.mounted) {
                const t = await rect(page, "[data-t]");
                await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
                await sleep(300);
                forced = await page.evaluate(() => ({ mounted: !!document.querySelector('[role="menu"]'), expanded: document.querySelector("[data-t]").getAttribute("aria-expanded") }));
            }
            return { clicked, afterClick, mouseClick: forced };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 186: the sort button's label sits over its column's values. */
    async t186(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=table");
            return await page.evaluate(() => {
                const heads = [...document.querySelectorAll("th")];
                return heads.map((th) => {
                    const b = th.querySelector(".data-table-sort");
                    const label = b?.querySelector("span");
                    const r = th.getBoundingClientRect();
                    const lr = label?.firstChild ? (() => { const g = document.createRange(); g.selectNodeContents(label); return g.getBoundingClientRect(); })() : null;
                    return { head: th.textContent.trim(), thAlign: getComputedStyle(th).textAlign, btnAlign: b && getComputedStyle(b).textAlign, labelLeft: lr && +(lr.x - r.x).toFixed(1), labelRightGap: lr && +(r.right - lr.right).toFixed(1), btnH: b && +b.getBoundingClientRect().height.toFixed(1), labelMidY: lr && b ? +((lr.y + lr.height / 2) - (b.getBoundingClientRect().y + b.getBoundingClientRect().height / 2)).toFixed(1) : null };
                });
            });
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 190 and the menu ink: the plate's opacity and its rows' contrast over white, black and cream
       pages, both schemes; a menu and a Popover. */
    async ink(ctxFor, tree) {
        const out = {};
        for (const scheme of ["light", "dark"]) {
            for (const ground of ["white", "black", "cream"]) {
                const ctx = await ctxFor({ viewport: DESK });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, `c=menu&scheme=${scheme}&page=${ground}`);
                    await page.addScriptTag({ content: CONTRAST_JS });
                    await page.focus("[data-t]");
                    await page.keyboard.press("Enter");
                    await sleep(800);
                    await page.keyboard.press("ArrowDown");
                    await sleep(400);
                    const menu = await page.evaluate(() => {
                        const plate = document.querySelector('[role="menu"]');
                        const ground = window.__parse(getComputedStyle(document.body).backgroundColor);
                        const g = ground[3] === 0 ? [1, 1, 1, 1] : ground;
                        const pb = window.__parse(getComputedStyle(plate).backgroundColor);
                        const bg = window.__over(pb, g);
                        const row = (k) => document.querySelector(`[data-row="${k}"]`);
                        const ink = (el) => window.__parse(getComputedStyle(el).color);
                        const over = (el) => { const b = window.__parse(getComputedStyle(el).backgroundColor); return b && b[3] > 0 ? window.__over(b, bg) : bg; };
                        const hi = document.querySelector("[data-highlighted]");
                        const sc = row("search").querySelector(".menu__shortcut");
                        return {
                            plateAlpha: +pb[3].toFixed(3),
                            level: getComputedStyle(plate).getPropertyValue("--glass-level").trim(),
                            name: +window.__cr(ink(row("settings")), over(row("settings"))).toFixed(2),
                            shortcut: sc ? +window.__cr(ink(sc), over(row("search"))).toFixed(2) : null,
                            highlighted: hi?.getAttribute("data-row"),
                            highlightedName: hi ? +window.__cr(ink(hi), over(hi)).toFixed(2) : null,
                            highlightedShortcutOwn: hi?.querySelector(".menu__shortcut") ? +window.__cr(ink(hi.querySelector(".menu__shortcut")), over(hi)).toFixed(2) : null,
                        };
                    });
                    await page.keyboard.press("ArrowDown");
                    await sleep(300);
                    const hiShortcut = await page.evaluate(() => {
                        const hi = document.querySelector("[data-highlighted]");
                        const sc = hi?.querySelector(".menu__shortcut");
                        if (!sc) return { row: hi?.getAttribute("data-row") };
                        const ground = window.__parse(getComputedStyle(document.body).backgroundColor);
                        const g = ground[3] === 0 ? [1, 1, 1, 1] : ground;
                        const bg = window.__over(window.__parse(getComputedStyle(document.querySelector('[role="menu"]')).backgroundColor), g);
                        const b = window.__parse(getComputedStyle(hi).backgroundColor);
                        return { row: hi.getAttribute("data-row"), cr: +window.__cr(window.__parse(getComputedStyle(sc).color), b && b[3] > 0 ? window.__over(b, bg) : bg).toFixed(2) };
                    });
                    await load(page, tree, `c=pop&scheme=${scheme}&page=${ground}`);
                    await page.addScriptTag({ content: CONTRAST_JS });
                    await page.evaluate(() => window.__m.open());
                    await sleep(800);
                    const pop = await page.evaluate(() => {
                        const plate = document.querySelector("[data-panel]");
                        const ground = window.__parse(getComputedStyle(document.body).backgroundColor);
                        const g = ground[3] === 0 ? [1, 1, 1, 1] : ground;
                        const pb = window.__parse(getComputedStyle(plate).backgroundColor);
                        const p = plate.querySelector("p");
                        return { plateAlpha: +pb[3].toFixed(3), text: +window.__cr(window.__parse(getComputedStyle(p).color), window.__over(pb, g)).toFixed(2) };
                    });
                    out[`${scheme}-${ground}`] = { menu: { ...menu, highlightedShortcut: hiShortcut }, pop };
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
        }
        return out;
    },
    /* Row 114: a press held on a button nested in a Select's trigger, and on a plain Button beside it. */
    async p114(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&nested=1");
            const read = () => page.evaluate(() => {
                const b = document.querySelector("[data-nested]");
                const cs = getComputedStyle(b);
                const svg = b.querySelector("svg");
                return { scale: cs.scale, transform: cs.transform, active: b.matches(":active"), svgScale: svg && getComputedStyle(svg).scale, svgTransform: svg && getComputedStyle(svg).transform, cls: b.className.slice(0, 120) };
            });
            const rest = await read();
            await page.evaluate(() => {
                window.__ev = [];
                const b = document.querySelector("[data-nested]");
                for (const t of ["pointerdown", "pointerup", "pointerleave", "pointercancel", "lostpointercapture", "blur", "pointerout"]) b.addEventListener(t, (e) => window.__ev.push([t, Math.round(performance.now()), b.style.scale, getComputedStyle(document.body).pointerEvents, e.buttons, e.clientX, e.clientY, e.pointerType]));
                const tick = () => { window.__ev.push(["frame", Math.round(performance.now()), b.style.scale]); if (window.__ev.length < 30) requestAnimationFrame(tick); };
                b.addEventListener("pointerdown", () => requestAnimationFrame(tick), { once: true });
            });
            const r = await rect(page, "[data-nested]");
            await page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
            await page.mouse.down();
            await sleep(350);
            const held = await read();
            const events = await page.evaluate(() => window.__ev.filter((e, i) => e[0] !== "frame" || i < 14));
            await page.mouse.up();
            await sleep(600);
            const afterUp = await read();
            return { rest, held, afterUp: { scale: afterUp.scale, inline: await page.evaluate(() => document.querySelector("[data-nested]").style.scale) }, events: events.filter((e) => e[0] !== "frame").concat(events.filter((e) => e[0] === "frame").slice(0, 3)) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Rows 192, 109, 108: a long Select at 390 from a trigger at the top, middle and bottom. */
    async s192(ctxFor, tree) {
        const out = {};
        for (const at of ["top", "middle", "bottom"]) {
            const ctx = await ctxFor({ viewport: PHONE });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=sel&n=40&at=${at}`);
                await page.evaluate(() => window.__m.open());
                await sleep(1000);
                out[at] = await page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]');
                    const t = document.querySelector("[data-t]");
                    const cr = c.getBoundingClientRect();
                    const tr = t.getBoundingClientRect();
                    const overlap = !(cr.bottom <= tr.top || cr.top >= tr.bottom);
                    const name = document.querySelector('[data-slot="select-name"]');
                    const lb = c.getAttribute("aria-labelledby");
                    return {
                        form: c.getAttribute("data-form"),
                        seated: c.hasAttribute("data-seated"),
                        content: [+cr.top.toFixed(1), +cr.bottom.toFixed(1), +cr.height.toFixed(1)],
                        trigger: [+tr.top.toFixed(1), +tr.bottom.toFixed(1)],
                        coversTrigger: overlap,
                        inViewport: cr.top >= -0.5 && cr.bottom <= innerHeight + 0.5,
                        fullHeight: cr.height >= innerHeight - 1,
                        name: name?.textContent.trim() ?? null,
                        labelledBy: lb ? document.getElementById(lb)?.textContent.trim() : null,
                    };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 253: a 40-row DropdownMenu at 390 and 1440 stays in the viewport, scrolls inside, and leaves the
       page's scroll usable once it closes. */
    async g253(ctxFor, tree) {
        const out = {};
        for (const [vpName, vp] of [["1440", DESK], ["390", PHONE]]) {
            for (const at of ["top", "bottom"]) {
                const ctx = await ctxFor({ viewport: vp });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, `c=menu&long=40&tall=1&at=${at}`);
                    if (at === "bottom") await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
                    await sleep(200);
                    const t = await rect(page, "[data-t]");
                    await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
                    await sleep(900);
                    const open = await page.evaluate(() => {
                        const c = document.querySelector('[role="menu"]');
                        const r = c.getBoundingClientRect();
                        return { top: +r.top.toFixed(1), bottom: +r.bottom.toFixed(1), inViewport: r.top >= -0.5 && r.bottom <= innerHeight + 0.5, scrolls: c.scrollHeight > c.clientHeight + 1, bodyOverflow: getComputedStyle(document.body).overflow };
                    });
                    await page.keyboard.press("Escape");
                    await sleep(700);
                    const y0 = await page.evaluate(() => window.scrollY);
                    await page.mouse.move(vp.width / 2, vp.height / 2);
                    await page.mouse.wheel(0, at === "bottom" ? -300 : 300);
                    await sleep(500);
                    const y1 = await page.evaluate(() => window.scrollY);
                    out[`${vpName}-${at}`] = { ...open, pageScrollsAfter: y1 !== y0 };
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
        }
        return out;
    },
    /* Row 247 (O-154): a tooltip opened inside a Popover paints above it. Row 112: a PopoverTrigger nested in
       a Tooltip keeps its anchor. 64/b: a hover note's link by keyboard. */
    async pop(ctxFor, tree) {
        const out = {};
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=pop");
                await page.evaluate(() => window.__m.open());
                await sleep(700);
                await page.evaluate(() => window.__m.tip());
                await sleep(700);
                out.zTooltip = await page.evaluate(() => {
                    const tip = document.querySelector('[data-slot="tooltip-content"]');
                    const panel = document.querySelector("[data-panel]");
                    const z = (el) => getComputedStyle(el.closest("[data-reka-popper-content-wrapper]") ?? el).zIndex;
                    const tr = tip.getBoundingClientRect();
                    const pr = panel.getBoundingClientRect();
                    /* A point the two share, if any. */
                    const x = Math.max(tr.left, pr.left) + 4;
                    const y = Math.max(tr.top, pr.top) + 4;
                    const shared = x < Math.min(tr.right, pr.right) && y < Math.min(tr.bottom, pr.bottom);
                    const hit = shared ? document.elementFromPoint(x, y) : null;
                    return { tipZ: z(tip), panelZ: z(panel), shared, topIsTip: hit ? tip.contains(hit) : null };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=pop&nest=1");
                await page.click("[data-t]");
                await sleep(800);
                out.nested = await page.evaluate(() => {
                    const p = document.querySelector("[data-panel]");
                    const t = document.querySelector("[data-t]").getBoundingClientRect();
                    if (!p) return { open: false };
                    const r = p.getBoundingClientRect();
                    return { open: true, gapBelowTrigger: +(r.top - t.bottom).toFixed(1), centreDx: +((r.left + r.width / 2) - (t.left + t.width / 2)).toFixed(1) };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=pop&hover=1");
                await page.focus("[data-before]");
                await page.keyboard.press("Tab");
                await sleep(900);
                const onTrigger = await page.evaluate(() => ({ focus: document.activeElement?.hasAttribute("data-t"), open: !!document.querySelector("[data-panel]") }));
                await page.keyboard.press("Tab");
                await sleep(500);
                const next = await page.evaluate(() => ({ link: document.activeElement?.hasAttribute("data-link") ?? false, after: document.activeElement?.hasAttribute("data-after") ?? false, open: !!document.querySelector("[data-panel]"), active: document.activeElement?.outerHTML.slice(0, 80) }));
                out.hoverTab = { onTrigger, next };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 113 (B1): a bloom from trigger A, then a play at `at` ms from B (or A again), every frame read:
       the largest opacity step, the largest move while the plate shows, and B's seat. */
    async morph2(ctxFor, tree) {
        const out = {};
        const parse = (f) => {
            const m = /translate\(([-\d.e]+)px, ([-\d.e]+)px\) scale\(([-\d.e]+), ([-\d.e]+)\)/.exec(f.transform);
            return { t: f.t, x: m ? +m[1] : 0, y: m ? +m[2] : 0, s: m ? +m[3] : 1, o: f.opacity === "" ? 1 : +f.opacity };
        };
        const cases = [["new200", 200, 1, false], ["same200", 200, 0, false], ["new450", 450, 1, false], ["new900", 900, 1, false], ["new200-reduce", 200, 1, true]];
        for (const [name, at, second, reduce] of cases) {
            const ctx = await ctxFor({ viewport: DESK, reducedMotion: reduce ? "reduce" : "no-preference" });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=morph");
                const r = await page.evaluate(async ({ at, second }) => {
                    const m = window.__m;
                    const raf = () => new Promise((res) => requestAnimationFrame(res));
                    m.mark();
                    await raf();
                    m.play(0);
                    const t0 = performance.now();
                    const duration = m.duration();
                    while (performance.now() - t0 < at) await raf();
                    const tB = performance.now();
                    m.play(second);
                    while (performance.now() - tB < 1600) await raf();
                    return { frames: m.stop(), t0, tB, duration, playing: m.playing() };
                }, { at, second });
                const fr = r.frames.map(parse);
                // From the frame before B's play: A's first play seats a plate the page shows from load,
                // the same on both trees, and is not this cell's subject.
                const iB = fr.findIndex((f) => f.t >= r.tB);
                let maxStep = 0, maxShownMove = 0, cuts = 0;
                for (let i = Math.max(1, iB); i < fr.length; i++) {
                    const a = fr[i - 1], b = fr[i];
                    const step = Math.abs(b.o - a.o);
                    const move = Math.hypot(b.x - a.x, b.y - a.y);
                    maxStep = Math.max(maxStep, step);
                    if (Math.max(a.o, b.o) > 0.02) maxShownMove = Math.max(maxShownMove, move);
                    if (Math.max(a.o, b.o) > 0.02 && (step > 0.3 || move > 80)) cuts++;
                }
                const seatB = fr.findIndex((f, i) => i >= iB && f.x > 300);
                const leave = fr.slice(iB - 1, seatB > 0 ? seatB + 1 : iB + 18).map((f) => +f.o.toFixed(3));
                const last = fr.length - 1;
                let settled = last;
                while (settled > 0 && fr[settled - 1].x === fr[last].x && fr[settled - 1].o === fr[last].o) settled--;
                const pick = (f) => (f ? { t: +(f.t - r.tB).toFixed(1), x: +f.x.toFixed(1), y: +f.y.toFixed(1), o: +f.o.toFixed(3) } : null);
                out[name] = {
                    durationMs: r.duration,
                    frames: fr.length,
                    beforeB: pick(fr[iB - 1]),
                    afterB: pick(fr[iB]),
                    maxOpacityStep: +maxStep.toFixed(3),
                    maxMoveWhileShown: +maxShownMove.toFixed(1),
                    cuts,
                    seatB: pick(fr[seatB]),
                    opacityFromB: leave,
                    restAfterB: pick(fr[settled]),
                    end: pick(fr[last]),
                };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 192 (B2): a Select opened by script while its trigger is scrolled out of view, below or above,
       and partly in view at the foot or the head, at 390 x 844 with 40 rows. */
    async off192(ctxFor, tree) {
        const out = {};
        const cases = [["below", 1025, 1200, null], ["above", 1100, 3000, -75], ["footPart", 1100, 3000, 820], ["headPart", 1100, 3000, -20]];
        for (const [name, top, h, at] of cases) {
            const ctx = await ctxFor({ viewport: PHONE });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=sely&n=40&top=${top}&h=${h}`);
                if (at !== null) {
                    await page.evaluate((at) => {
                        const t = document.querySelector("[data-t]").getBoundingClientRect();
                        window.scrollTo(0, window.scrollY + t.top - at);
                    }, at);
                    await sleep(200);
                }
                await page.evaluate(() => window.__m.open());
                await sleep(1000);
                out[name] = await page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]');
                    const t = document.querySelector("[data-t]");
                    const cr = c.getBoundingClientRect();
                    const tr = t.getBoundingClientRect();
                    const visible = tr.bottom > 0 && tr.top < innerHeight;
                    return {
                        seated: c.hasAttribute("data-seated"),
                        content: [+cr.top.toFixed(1), +cr.bottom.toFixed(1)],
                        inline: [+cr.left.toFixed(1), +cr.right.toFixed(1)],
                        trigger: [+tr.top.toFixed(1), +tr.bottom.toFixed(1)],
                        coversTrigger: visible && !(cr.bottom <= tr.top || cr.top >= tr.bottom),
                        inViewport: cr.top >= -0.5 && cr.bottom <= innerHeight + 0.5,
                    };
                });
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Rows 192 and 108 (S3): the sheet at nine trigger heights and two viewport heights: never over its
       trigger, inside the screen, the seated card 16 px in from each side, the name row. */
    async reach192(ctxFor, tree) {
        const out = {};
        for (const vh of [844, 664]) {
            for (const top of [16, 120, 240, 330, 372, 420, 520, 600, 760]) {
                if (top > vh - 80) continue;
                const ctx = await ctxFor({ viewport: { width: 390, height: vh } });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, `c=selx&n=40&top=${top}`);
                    await page.evaluate(() => window.__m.open());
                    await sleep(900);
                    out[`${vh}@${top}`] = await page.evaluate(() => {
                        const c = document.querySelector('[data-slot="select-content"]');
                        const t = document.querySelector("[data-t]");
                        const cr = c.getBoundingClientRect();
                        const tr = t.getBoundingClientRect();
                        const cs = getComputedStyle(c);
                        return {
                            seated: c.hasAttribute("data-seated"),
                            content: [+cr.top.toFixed(1), +cr.bottom.toFixed(1)],
                            inline: [+cr.left.toFixed(1), +cr.right.toFixed(1)],
                            trigger: [+tr.top.toFixed(1), +tr.bottom.toFixed(1)],
                            gap: c.hasAttribute("data-seated") ? +(tr.top - cr.bottom).toFixed(1) : +(cr.top - tr.bottom).toFixed(1),
                            coversTrigger: !(cr.bottom <= tr.top || cr.top >= tr.bottom),
                            inViewport: cr.top >= -0.5 && cr.bottom <= innerHeight + 0.5,
                            radii: [cs.borderTopLeftRadius, cs.borderBottomLeftRadius].join(" "),
                            name: document.querySelector('[data-slot="select-name"]')?.textContent.trim() ?? null,
                        };
                    });
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
        }
        return out;
    },
    /* Row 190 (S2): the plate's level, backdrop and fill on a menu, a Popover panel, a desktop Select list
       and the phone sheet, plain and under each bracket (Chromium emulates all four). */
    async lvl(ctxFor, tree) {
        const out = {};
        const modes = [["plain", []], ["contrastMore", [{ name: "prefers-contrast", value: "more" }]], ["reducedTransparency", [{ name: "prefers-reduced-transparency", value: "reduce" }]], ["forcedColors", [{ name: "forced-colors", value: "active" }]]];
        const read = (sel) => {
            const el = document.querySelector(sel);
            if (!el) return null;
            const cs = getComputedStyle(el);
            return { level: cs.getPropertyValue("--glass-level").trim(), backdrop: cs.backdropFilter, fill: cs.backgroundColor };
        };
        for (const [mode, features] of modes) {
            const row = {};
            for (const [key, qs, open, sel, viewport] of [
                ["menu", "c=menu", "menu", '[role="menu"]', DESK],
                ["pop", "c=pop", "m", "[data-panel]", DESK],
                ["select", "c=sel&n=18", "m", '[data-slot="select-content"]', DESK],
                ["sheet", "c=sel&n=18", "m", '[data-slot="select-content"]', PHONE],
            ]) {
                const ctx = await ctxFor({ viewport });
                const page = await ctx.newPage();
                try {
                    if (engine === "chromium") {
                        const cdp = await ctx.newCDPSession(page);
                        await cdp.send("Emulation.setEmulatedMedia", { features });
                    } else if (features.length) {
                        continue;
                    }
                    await load(page, tree, qs);
                    if (open === "menu") {
                        await page.focus("[data-t]");
                        await page.keyboard.press("Enter");
                    } else await page.evaluate(() => window.__m.open());
                    await sleep(800);
                    row[key] = await page.evaluate(read, sel);
                } finally {
                    await page.close();
                    await ctx.close();
                }
            }
            out[mode] = row;
        }
        return out;
    },
    /* Row 110: the spectrum Slider's thumb corner, now set from slider/styles.css. */
    async thumb(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=thumb");
            return await page.evaluate(() => {
                const t = document.querySelector('.glass-slider[data-variant="spectrum"] .slider-thumb');
                if (!t) return { thumb: null };
                const cs = getComputedStyle(t);
                return { cornerShape: cs.getPropertyValue("corner-shape") || cs.cornerShape || null, radius: cs.borderTopLeftRadius, supports: CSS.supports("corner-shape: superellipse(2)") };
            });
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 114: a press held on a plain Button, slid off it, and held on a Button that opens a menu on
       the press; each read 300 ms into the press (`scale` from the inline press style). */
    async press114(ctxFor, tree) {
        const out = {};
        const scale = (page, sel) => page.evaluate((s) => document.querySelector(s)?.style.scale || "", sel);
        for (const [name, sel, slide] of [["plainHeld", "[data-plain]", false], ["plainSlidOff", "[data-plain]", true], ["menuTriggerHeld", "[data-menu-btn]", false]]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=press");
                const r = await rect(page, sel);
                await page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
                await page.mouse.down();
                await sleep(150);
                if (slide) await page.mouse.move(r.x + r.w + 60, r.y + r.h / 2, { steps: 4 });
                await sleep(300);
                const held = await scale(page, sel);
                const bodyPE = await page.evaluate(() => getComputedStyle(document.body).pointerEvents);
                await page.mouse.up();
                await sleep(500);
                out[name] = { held, bodyPointerEvents: bodyPE, afterUp: await scale(page, sel), menuOpen: !!(await page.$('[role="menu"]')) };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        // A quick click on the button nested in a Select's trigger: up before WebKit's late pointerleave.
        {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=sel&nested=1");
                const r = await rect(page, "[data-nested]");
                await page.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
                await page.mouse.down();
                await sleep(50);
                await page.mouse.up();
                await sleep(700);
                out.nestedQuickClick = { afterUp: await scale(page, "[data-nested]"), listOpen: !!(await page.$('[data-slot="select-content"]')) };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* The confirm's trailing press: a double click on a button that opens a `deliberate` confirm
       (through its trigger, or by its own click), and a `free` dialog as the control. Read 1.5 s
       after the double click; then, for the confirm, one outside press 1.5 s later. A single click
       first, as the leg that must open. */
    async dbl106(ctxFor, tree) {
        const out = {};
        const state = (page) => page.evaluate(() => window.__m.state());
        for (const [name, qs, single] of [
            ["triggerDeliberateClick", "via=trigger&dismiss=deliberate", true],
            ["triggerDeliberate", "via=trigger&dismiss=deliberate", false],
            ["clickDeliberate", "via=click&dismiss=deliberate", false],
            ["triggerFree", "via=trigger&dismiss=free", false],
        ]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=dbl&${qs}`);
                if (single) await page.click("[data-seat]");
                else await page.dblclick("[data-seat]");
                await sleep(1500);
                const after = await state(page);
                let later = null;
                if (after.open) {
                    await page.mouse.click(24, 24);
                    await sleep(1200);
                    later = await state(page);
                }
                out[name] = { after, outsideLater: later };
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 192 (round 2's critic, B1): a list opened over a trigger in the lower half of a 300vh page,
       then the page scrolled 250 px three times (a wheel with a mouse; a script scroll on touch), and
       the window cut to 390 x 500. Each step reads the trigger and the sheet. */
    async scroll192(ctxFor, tree) {
        const out = {};
        for (const touch of [false, true]) {
            const ctx = await ctxFor({ viewport: PHONE, ...(touch ? { hasTouch: true, isMobile: engine === "chromium" } : {}) });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=selx&tall=1&top=600");
                const rows = [];
                const read = async (label) => {
                    rows.push({
                        label,
                        ...(await page.evaluate(() => {
                            const c = document.querySelector('[data-slot="select-content"]');
                            const t = document.querySelector("[data-t]").getBoundingClientRect();
                            const r = c?.getBoundingClientRect();
                            return {
                                scrollY: Math.round(scrollY),
                                vh: innerHeight,
                                trigger: [+t.top.toFixed(1), +t.bottom.toFixed(1)],
                                sheet: r ? [+r.top.toFixed(1), +r.bottom.toFixed(1)] : null,
                                inline: r ? [+r.left.toFixed(1), +r.right.toFixed(1)] : null,
                                seated: c ? c.hasAttribute("data-seated") : null,
                                state: c?.getAttribute("data-state") ?? null,
                                inViewport: r ? r.top >= -0.5 && r.bottom <= innerHeight + 0.5 : null,
                            };
                        })),
                    });
                };
                if (touch) await page.tap("[data-t]");
                else await page.click("[data-t]");
                await sleep(900);
                await read("open");
                for (const dy of [250, 250, 250]) {
                    if (touch) await page.evaluate((d) => window.scrollBy(0, d), dy);
                    else {
                        await page.mouse.move(195, 838);
                        await page.mouse.wheel(0, dy);
                    }
                    await sleep(500);
                    await read(`+${dy}`);
                }
                await page.setViewportSize({ width: 390, height: 500 });
                await sleep(500);
                await read("window 390 x 500");
                out[touch ? "touch" : "mouse"] = rows;
            } finally {
                await page.close();
                await ctx.close();
            }
        }
        return out;
    },
    /* Row 106: a CPU profile (100 us samples) from the press to the first frame at 390 with 4x CPU, one
       open; the functions with the most samples, inclusive and self. Run on a W_DEV build (W_DIST=w-dev). */
    async o425p(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: PHONE, hasTouch: false });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&n=18");
            const cdp = await ctx.newCDPSession(page);
            await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
            await cdp.send("Profiler.enable");
            await cdp.send("Profiler.setSamplingInterval", { interval: 100 });
            await page.evaluate(() => {
                window.__t = null;
                addEventListener("pointerdown", () => {
                    const t0 = performance.now();
                    console.timeStamp("w-press");
                    const tick = (ts) => {
                        const c = document.querySelector('[data-slot="select-content"]');
                        if (c && c.getBoundingClientRect().height > 0) window.__t = { press: t0, frame: ts };
                        else requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }, { capture: true, once: true });
            });
            const t = await rect(page, "[data-t]");
            await cdp.send("Profiler.start");
            await page.mouse.click(t.x + t.w / 2, t.y + t.h / 2);
            await page.waitForFunction(() => window.__t, null, { timeout: 8000 });
            const { profile } = await cdp.send("Profiler.stop");
            const r = await page.evaluate(() => window.__t);
            const byId = new Map(profile.nodes.map((n) => [n.id, n]));
            const parent = new Map();
            for (const n of profile.nodes) for (const c of n.children ?? []) parent.set(c, n.id);
            const key = (n) => `${n.callFrame.functionName || "(anon)"} ${n.callFrame.url.split("/").pop()}:${n.callFrame.lineNumber + 1}`;
            const incl = new Map();
            const self = new Map();
            let total = 0;
            let busy = 0;
            for (let i = 0; i < profile.samples.length; i++) {
                const dt = (profile.timeDeltas[i + 1] ?? 0) / 1000;
                let n = byId.get(profile.samples[i]);
                total += dt;
                if (["(idle)", "(program)", "(root)"].includes(n.callFrame.functionName)) {
                    self.set(n.callFrame.functionName, (self.get(n.callFrame.functionName) ?? 0) + dt);
                    continue;
                }
                busy += dt;
                self.set(key(n), (self.get(key(n)) ?? 0) + dt);
                const seen = new Set();
                while (n) {
                    const k = key(n);
                    if (!seen.has(k)) {
                        seen.add(k);
                        incl.set(k, (incl.get(k) ?? 0) + dt);
                    }
                    n = byId.get(parent.get(n.id));
                }
            }
            const top = (m, k) => [...m].sort((a, b) => b[1] - a[1]).slice(0, k).map(([f, v]) => [f, +v.toFixed(1)]);
            return { ms: +(r.frame - r.press).toFixed(1), profileMs: +total.toFixed(1), busyMs: +busy.toFixed(1), inclusive: top(incl, 70), self: top(self, 35) };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
    /* Row 113 (the round-2 critic's cell, through useLiquidReveal): B at 200 ms into A; B after rest; B after
       rest and a conceal; B after a v-show hide and show with no conceal; and under reduced motion. */
    async reveal113(ctxFor, tree) {
        const out = {};
        for (const reduce of [false, true]) {
            const cases = reduce ? ["mid"] : ["mid", "rest", "conceal", "vshow"];
            for (const kind of cases) {
                const ctx = await ctxFor({ viewport: DESK, reducedMotion: reduce ? "reduce" : "no-preference" });
                const page = await ctx.newPage();
                try {
                    await load(page, tree, "c=reveal");
                    await page.evaluate(() => window.__m.play(0));
                    await sleep(kind === "mid" ? 200 : 1500);
                    if (kind === "conceal") await page.evaluate(() => window.__m.conceal());
                    if (kind === "vshow") {
                        await page.evaluate(() => window.__m.hide());
                        await sleep(300);
                    }
                    await page.evaluate(() => window.__m.mark());
                    await sleep(50);
                    const tB = await page.evaluate(async (vshow) => {
                        if (vshow) {
                            window.__m.show();
                            await new Promise((r) => setTimeout(r, 0));
                        }
                        window.__m.play(1);
                        return performance.now();
                    }, kind === "vshow");
                    await sleep(1400);
                    const frames = await page.evaluate(() => window.__m.stop());
                    const before = frames.filter((f) => f.t < tB);
                    const after = frames.filter((f) => f.t >= tB);
                    // The first frame after B's play at which the plate stands at B's seat (x > 400 px off A).
                    const seatAt = after.findIndex((f) => tr(f.transform)[0] > 300);
                    const visBefore = after.slice(0, seatAt < 0 ? after.length : seatAt).filter((f) => +f.opacity > 0.05).length;
                    out[`${reduce ? "reduce-" : ""}${kind}`] = {
                        lastBefore: before.at(-1) && { op: before.at(-1).opacity, tr: tr(before.at(-1).transform) },
                        firstAfter: after.slice(0, 3).map((f) => ({ dt: +(f.t - tB).toFixed(1), op: f.opacity, tr: tr(f.transform) })),
                        msToSeat: seatAt < 0 ? null : +(after[seatAt].t - tB).toFixed(1),
                        visibleFramesBeforeSeat: visBefore,
                        maxOpacityBeforeSeat: Math.max(0, ...after.slice(0, seatAt < 0 ? after.length : seatAt).map((f) => +f.opacity)),
                        stats: frameStats(frames),
                        end: after.at(-1) && { op: after.at(-1).opacity, tr: tr(after.at(-1).transform) },
                    };
                } finally {
                    await ctx.close();
                }
            }
        }
        return out;
    },

    /* Row 186 (the round-2 critic's cell): the gap between the sort label's text and its arrow, sorted. */
    async table186(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=table");
            const heads = await page.$$(".data-table-sort");
            await heads[1].click();
            await sleep(300);
            return await page.evaluate(() =>
                [...document.querySelectorAll(".data-table-sort")].map((b) => {
                    const arrow = b.querySelector('[aria-hidden="true"]');
                    const range = document.createRange();
                    const text = [...b.querySelectorAll("*"), b].flatMap((n) => [...n.childNodes]).find((c) => c.nodeType === 3 && c.textContent.trim());
                    range.selectNodeContents(text);
                    const t = range.getBoundingClientRect();
                    const a = arrow.getBoundingClientRect();
                    const cell = b.closest("th").getBoundingClientRect();
                    return { label: text.textContent.trim(), arrow: arrow.textContent, gapPx: +(a.left - t.right).toFixed(1), textLeftInCell: +(t.left - cell.left).toFixed(1), arrowRightToCellEnd: +(cell.right - a.right).toFixed(1) };
                }),
            );
        } finally {
            await ctx.close();
        }
    },

    /* Row 106: the phone sheet with 40 options (it overflows) and no scroll buttons: End reaches the last
       option inside the plate, Home the first, and a wheel over the list scrolls it, not the page. */
    async end106(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: PHONE });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=sel&n=40");
            await page.evaluate(() => window.__m.open());
            await sleep(900);
            const read = () =>
                page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]');
                    const v = document.querySelector('[data-slot="select-viewport"]');
                    const h = document.querySelector('[role="option"][data-highlighted]');
                    const cr = c.getBoundingClientRect();
                    const hr = h?.getBoundingClientRect();
                    return {
                        buttons: c.querySelectorAll("[aria-hidden='true'].min-h-11, [data-reka-select-scroll-up-button], [data-reka-select-scroll-down-button]").length,
                        highlighted: h?.textContent.trim() ?? null,
                        inPlate: hr ? hr.top >= cr.top - 0.5 && hr.bottom <= cr.bottom + 0.5 : null,
                        scrollTop: Math.round(v.scrollTop),
                        scrollEnd: Math.round(v.scrollHeight - v.clientHeight),
                        pageY: Math.round(scrollY),
                    };
                });
            const open = await read();
            await page.keyboard.press("End");
            await sleep(300);
            const end = await read();
            await page.keyboard.press("Home");
            await sleep(300);
            const home = await read();
            await page.mouse.move(195, 600);
            await page.mouse.wheel(0, 400);
            await sleep(400);
            const wheel = await read();
            return { open, end, home, wheel };
        } finally {
            await page.close();
            await ctx.close();
        }
    },
};

let browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), started: new Date().toISOString(), cells: {} };
try {
    for (const id of cellArg.split(",")) {
        result.cells[id] = {};
        for (const tree of treeArg.split(",")) {
            const ctxFor = async (opts) => {
                const ctx = await browser.newContext({ deviceScaleFactor: 1, ...opts });
                await route(ctx, tree);
                return ctx;
            };
            try {
                const key = result.cells[id][tree] ? `${tree}#${Object.keys(result.cells[id]).filter((k) => k.split("#")[0] === tree).length + 1}` : tree;
                result.cells[id][key] = await CELLS[id](ctxFor, tree);
            } catch (e) {
                result.cells[id][`${tree}!err`] = { error: String(e?.message ?? e).split("\n")[0] };
            }
            const last = Object.keys(result.cells[id]).at(-1);
            console.log(`${new Date().toISOString().slice(11, 19)} ${engine} ${id} ${last}: ${JSON.stringify(result.cells[id][last]).slice(0, 400)}`);
        }
    }
} finally {
    await browser.close();
    result.finished = new Date().toISOString();
    if (outPath) writeFileSync(outPath, JSON.stringify(result, null, 2));
}
