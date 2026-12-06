// probe-crit.mjs <engine> <out.json> <trees> <cells>: the critic's round-1 reads over crit-base and crit-cure.
// The page is crit-r1/w built into each tree's w-dist and served by a route on a fake host (no server).
// One browser per run; a context per cell; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "crit-base,crit-cure", cellArg = "reach"] = process.argv.slice(2);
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
    await page.goto(`http://${tree}.test/w/?${qs}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

async function inPage(ctxFor, opts, fn) {
    const ctx = await ctxFor(opts);
    const page = await ctx.newPage();
    try {
        return await fn(page);
    } finally {
        await page.close();
        await ctx.close();
    }
}

const CELLS = {
    /* Rows 192 and 108: the phone sheet at many trigger heights. After the open, the list is scrolled to its
       end and End is pressed; the last option must sit inside the plate's box and the viewport. */
    async reach(ctxFor, tree) {
        const out = {};
        const cases = [
            [390, 844, 48, 40], [390, 844, 300, 40], [390, 844, 400, 40], [390, 844, 430, 40],
            [390, 844, 560, 40], [390, 844, 780, 40], [390, 600, 48, 40], [390, 600, 320, 40],
            [390, 844, 560, 3], [390, 844, 48, 3],
        ];
        for (const [w, h, top, n] of cases) {
            out[`${w}x${h}@${top}n${n}`] = await inPage(ctxFor, { viewport: { width: w, height: h } }, async (page) => {
                await load(page, tree, `c=selx&n=${n}&top=${top}`);
                await page.evaluate(() => window.__m.open());
                await sleep(1000);
                const first = await page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]');
                    const vp = document.querySelector('[data-slot="select-viewport"]');
                    const t = document.querySelector("[data-t]");
                    const R = (el) => { const r = el.getBoundingClientRect(); return [+r.top.toFixed(1), +r.bottom.toFixed(1)]; };
                    const cr = c.getBoundingClientRect(), tr = t.getBoundingClientRect();
                    return {
                        form: c.getAttribute("data-form"), seated: c.hasAttribute("data-seated"),
                        plate: R(c), viewport: R(vp), trigger: R(t),
                        covers: !(cr.bottom <= tr.top + 0.5 || cr.top >= tr.bottom - 0.5),
                        inView: cr.top >= -0.5 && cr.bottom <= innerHeight + 0.5,
                        vpOverPlate: +(vp.getBoundingClientRect().bottom - cr.bottom).toFixed(1),
                        name: document.querySelector('[data-slot="select-name"]')?.textContent.trim() ?? null,
                        radius: getComputedStyle(c).borderBottomLeftRadius,
                    };
                });
                await page.evaluate(() => { const vp = document.querySelector('[data-slot="select-viewport"]'); vp.scrollTop = vp.scrollHeight; });
                await sleep(400);
                const scrolled = await page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]').getBoundingClientRect();
                    const opts = document.querySelectorAll('[role="option"]');
                    const last = opts[opts.length - 1].getBoundingClientRect();
                    return { lastBottom: +last.bottom.toFixed(1), plateBottom: +c.bottom.toFixed(1), lastInside: last.bottom <= c.bottom + 0.5 && last.top >= c.top - 0.5 && last.bottom <= innerHeight + 0.5 };
                });
                await page.keyboard.press("End");
                await sleep(400);
                const end = await page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]').getBoundingClientRect();
                    const hi = document.querySelector('[role="option"][data-highlighted]');
                    if (!hi) return { highlighted: null };
                    const r = hi.getBoundingClientRect();
                    return { highlighted: hi.textContent.trim(), inside: r.bottom <= c.bottom + 0.5 && r.top >= c.top - 0.5 && r.bottom <= innerHeight + 0.5 };
                });
                return { ...first, scrolled, end };
            });
        }
        return out;
    },

    /* Row 113: the morph over the page's real tokens. Its clock from trigger A; then a play from B 200 ms
       into A's episode, sampled per frame; and A under Reduce Motion. */
    async morph(ctxFor, tree) {
        const out = {};
        out.clock = await inPage(ctxFor, { viewport: DESK }, async (page) => {
            await load(page, tree, "c=morph");
            await page.evaluate(() => window.__m.play(0));
            await sleep(50);
            const ms = await page.evaluate(() => window.__m.duration());
            await sleep(2000);
            return { durationMs: ms, playingAfter2s: await page.evaluate(() => window.__m.playing()) };
        });
        out.switch = await inPage(ctxFor, { viewport: DESK }, async (page) => {
            await load(page, tree, "c=morph");
            await page.evaluate(() => { window.__m.mark(); window.__m.play(0); });
            await sleep(200);
            await page.evaluate(() => { window.__switchAt = performance.now(); window.__m.play(1); });
            await sleep(900);
            const r = await page.evaluate(() => ({ frames: window.__m.stop(), at: window.__switchAt }));
            const f = r.frames.filter((x) => x.transform);
            const i = f.findIndex((x) => x.t >= r.at);
            const op = f.map((x) => Number(x.opacity === "" ? 1 : x.opacity));
            let maxStep = 0;
            for (let k = 1; k < op.length; k++) maxStep = Math.max(maxStep, Math.abs(op[k] - op[k - 1]));
            return { framesBefore: i, beforeSwitch: f[i - 1], afterSwitch: f[i], next: f[i + 1], maxOpacityStepPerFrame: +maxStep.toFixed(3) };
        });
        out.reduced = await inPage(ctxFor, { viewport: DESK, reducedMotion: "reduce" }, async (page) => {
            await load(page, tree, "c=morph");
            await page.evaluate(() => { window.__m.mark(); window.__m.play(0); });
            await sleep(400);
            const fr = await page.evaluate(() => window.__m.stop());
            return { frames: fr.length, first: fr[0], last: fr[fr.length - 1] };
        });
        return out;
    },

    /* Row 103 in the combobox shape: a Command mounting inside a Popover's panel with row 93 chosen. */
    async cmdpop(ctxFor, tree) {
        const out = {};
        for (const [name, vp] of [["1440", DESK], ["390", { width: 390, height: 844 }]]) {
            out[name] = await inPage(ctxFor, { viewport: vp }, async (page) => {
                await load(page, tree, "c=cmdpop&sel=93");
                await page.evaluate(() => window.__m.open());
                await sleep(1200);
                return page.evaluate(() => {
                    const list = document.querySelector("[data-list]");
                    const row = document.querySelector('[data-row="Item 93"]');
                    if (!list || !row) return { list: !!list, row: !!row };
                    const l = list.getBoundingClientRect(), r = row.getBoundingClientRect();
                    return { scrollTop: Math.round(list.scrollTop), rowTop: +(r.top - l.top).toFixed(1), listH: +l.height.toFixed(1), inView: r.top >= l.top - 0.5 && r.bottom <= l.bottom + 0.5, pageY: scrollY, checked: row.getAttribute("data-state") };
                });
            });
        }
        return out;
    },

    /* Row 118 in the browser: the focus a Dialog hands back to its trigger after a mouse close, a tap
       close, and a keyboard round trip (Tab in, Enter, Escape). */
    async tipret(ctxFor, tree) {
        const out = {};
        out.mouse = await inPage(ctxFor, { viewport: DESK }, async (page) => {
            await load(page, tree, "c=tipret");
            await page.click("[data-t]");
            await sleep(700);
            const opened = await page.evaluate(() => window.__m.state());
            await page.click("[data-close]");
            await sleep(900);
            return { opened, returned: await page.evaluate(() => window.__m.state()) };
        });
        out.touch = await inPage(ctxFor, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: engine === "chromium" }, async (page) => {
            await load(page, tree, "c=tipret");
            await page.tap("[data-t]");
            await sleep(700);
            const opened = await page.evaluate(() => window.__m.state());
            await page.tap("[data-close]");
            await sleep(900);
            return { opened, returned: await page.evaluate(() => window.__m.state()) };
        });
        out.keyboard = await inPage(ctxFor, { viewport: DESK }, async (page) => {
            await load(page, tree, "c=tipret");
            await page.focus('[data-k="before"]');
            await page.keyboard.press("Tab");
            await sleep(500);
            const tabbed = await page.evaluate(() => window.__m.state());
            await page.keyboard.press("Enter");
            await sleep(700);
            await page.keyboard.press("Escape");
            await sleep(900);
            return { tabbed, returned: await page.evaluate(() => window.__m.state()) };
        });
        return out;
    },

    /* Row 192's edge: the Select opened by script while its trigger is scrolled out of view, below the
       viewport (trigger at 1000 px, page at 0) and above it (page scrolled to 1100). */
    async offscreen(ctxFor, tree) {
        const out = {};
        for (const [name, scroll] of [["below", 0], ["above", 1100]]) {
            out[name] = await inPage(ctxFor, { viewport: { width: 390, height: 844 } }, async (page) => {
                await load(page, tree, "c=selx&n=40&top=1000");
                await page.evaluate((y) => { document.body.style.minBlockSize = "2400px"; scrollTo(0, y); }, scroll);
                await sleep(200);
                await page.evaluate(() => window.__m.open());
                await sleep(1000);
                return page.evaluate(() => {
                    const c = document.querySelector('[data-slot="select-content"]');
                    const t = document.querySelector("[data-t]").getBoundingClientRect();
                    const r = c.getBoundingClientRect();
                    return { scrollY, trigger: [+t.top.toFixed(1), +t.bottom.toFixed(1)], plate: [+r.top.toFixed(1), +r.bottom.toFixed(1)], seated: c.hasAttribute("data-seated"), inView: r.top >= -0.5 && r.bottom <= innerHeight + 0.5 };
                });
            });
        }
        return out;
    },

    /* Row 103's "first frame it paints": a CommandDialog opened with row 93 chosen, sampled on every
       animation frame from the open; the list's scroll and the plate's opacity on each. */
    async g8frames(ctxFor, tree) {
        return inPage(ctxFor, { viewport: DESK }, async (page) => {
            await load(page, tree, "c=cmd&sel=93");
            return page.evaluate(() => new Promise((resolve) => {
                const rows = [];
                const t0 = performance.now();
                const tick = () => {
                    const list = document.querySelector("[data-list]");
                    const row = document.querySelector('[data-row="Item 93"]');
                    const plate = list?.closest('[role="dialog"]');
                    if (list && row) {
                        const l = list.getBoundingClientRect(), r = row.getBoundingClientRect();
                        rows.push({ ms: Math.round(performance.now() - t0), scrollTop: Math.round(list.scrollTop), inView: r.top >= l.top - 0.5 && r.bottom <= l.bottom + 0.5, opacity: plate ? +(+getComputedStyle(plate).opacity).toFixed(2) : null });
                    } else rows.push({ ms: Math.round(performance.now() - t0), list: !!list });
                    if (rows.length < 14) requestAnimationFrame(tick); else resolve(rows);
                };
                window.__m.open();
                requestAnimationFrame(tick);
            }));
        });
    },

    /* Row 190's "keeps its own blur": the menu plate's and the Popover panel's computed backdrop filter. */
    async blur(ctxFor, tree) {
        return inPage(ctxFor, { viewport: DESK }, async (page) => {
            const read = (sel) => page.evaluate((s) => { const el = document.querySelector(s); if (!el) return null; const cs = getComputedStyle(el); return { bf: cs.backdropFilter || cs.webkitBackdropFilter, level: cs.getPropertyValue("--glass-level").trim(), bg: cs.backgroundColor }; }, sel);
            await load(page, tree, "c=menu");
            await page.evaluate(() => window.__m.open());
            await sleep(800);
            const menu = await read('[role="menu"]');
            await load(page, tree, "c=pop");
            await page.evaluate(() => window.__m.open());
            await sleep(800);
            return { menu, pop: await read("[data-panel]") };
        });
    },

    /* Row 102 in both schemes: the current row's rest, its fill when the keyboard is on it against another
       highlighted row's, and its fill 0, 40 and 400 ms after the highlight leaves it. */
    async cur(ctxFor, tree) {
        const out = {};
        for (const scheme of ["light", "dark"]) {
            out[scheme] = await inPage(ctxFor, { viewport: DESK }, async (page) => {
                await load(page, tree, `c=menu&scheme=${scheme}`);
                await page.focus("[data-t]");
                await page.keyboard.press("Enter");
                await sleep(800);
                const bg = (k) => page.evaluate((k) => getComputedStyle(document.querySelector(`[data-row="${k}"]`)).backgroundColor, k);
                const hi = () => page.evaluate(() => document.querySelector("[data-highlighted]")?.getAttribute("data-row"));
                const r = { firstHighlighted: await hi(), homeHighlighted: await bg("home") };
                await page.keyboard.press("ArrowDown");
                const t = [];
                for (const ms of [0, 40, 400]) { if (ms) await sleep(ms === 40 ? 40 : 360); t.push(await bg("home")); }
                r.searchHighlighted = await bg("search");
                r.homeAfterLeave = t;
                r.settings = await bg("settings");
                return r;
            });
        }
        return out;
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
                result.cells[id][tree] = await CELLS[id](ctxFor, tree);
            } catch (e) {
                result.cells[id][tree] = { error: String(e?.message ?? e).split("\n")[0] };
            }
            console.log(`${new Date().toISOString().slice(11, 19)} ${engine} ${id} ${tree}: ${JSON.stringify(result.cells[id][tree]).slice(0, 600)}`);
        }
    }
} finally {
    await browser.close();
    result.finished = new Date().toISOString();
    if (outPath) writeFileSync(outPath, JSON.stringify(result, null, 2));
}
