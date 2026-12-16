// attack2.mjs --dist <dir> --engine chromium|webkit --label <name> [--cells a,b] [--schemes light,dark]
// The critic's round-2 browser attacks on the latch. One browser a run, a context per
// cell and scheme, each closed in `finally`; the built tree is served from this process
// and stopped in `finally`. Writes readings/<label>-<engine>.json. 1280 x 800, a 56 px
// fixed bar, `useScrollLatch({ inset: 56 })`. The cells are described in
// harness/pages/attack2.vue.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", engine: "chromium", label: "x", cells: "alert,child,focus,focus-below,share-later,share-first,throw,snap", schemes: "light,dark" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };

const HELPERS = () => {
    window.__u = (i) => document.querySelector(`[data-unit="${i}"]`);
    window.__settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 80)))));
    // Scroll so that `el`'s top sits `y` px down the viewport.
    window.__put = async (el, y) => {
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - y, behavior: "instant" });
        await window.__settle();
    };
    window.__read = (i) => {
        const el = window.__u(i);
        const r = el.getBoundingClientRect();
        const shown = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 56));
        return { state: el.dataset.latch ?? null, opacity: getComputedStyle(el).opacity, top: Math.round(r.top), height: Math.round(r.height), shown: Math.round(shown) };
    };
};

async function open(ctx, base, query, scheme) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
    await page.goto(`${base}/?c=attack2&${query}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__latchReady === true, null, { timeout: 30000 });
    await page.evaluate(HELPERS);
    await sleep(150);
    return { page, errors };
}

// The target's centre `above` px over the viewport's foot, its unit's state there, what
// the pointer meets at that point, and whether a click there reaches the target.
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
            return { x: Math.round(b.left + Math.min(b.width / 2, 30)), y: Math.round(b.top + b.height / 2), unit: window.__read(unit), target: { opacity: getComputedStyle(t).opacity, pe: getComputedStyle(t).pointerEvents } };
        },
        { unit, selector, above, vh },
    );
    await page.mouse.move(placed.x, placed.y);
    await sleep(120);
    const met = await page.evaluate(
        ({ unit, selector, x, y }) => {
            const t = window.__u(unit).querySelector(selector);
            const at = document.elementFromPoint(x, y);
            return { hitIsTarget: !!at && (at === t || t.contains(at)), hitTag: at ? at.tagName + (at.className ? "." + String(at.className).split(" ")[0] : "") : null, targetHovered: t.matches(":hover"), unitHovered: window.__u(unit).matches(":hover") };
        },
        { unit, selector, x: placed.x, y: placed.y },
    );
    await page.mouse.down();
    await page.mouse.up();
    await sleep(80);
    const clicks = await page.evaluate(() => [...window.__clicks]);
    return { ...placed, ...met, clicks };
}

const CELLS = {
    async alert(page) {
        const band = await probe(page, 0, "[data-btn]", 12);
        // The same Alert once it is in: a quarter and more of it shows.
        const vh = await page.evaluate(() => innerHeight);
        await page.evaluate(async (vh) => window.__put(window.__u(0), vh - 120), vh);
        await sleep(300);
        const inside = await page.evaluate(() => window.__read(0));
        return { band, inside, visibleButDead: band.unit.state === "out" && Number(band.unit.opacity) > 0.5 && !band.hitIsTarget };
    },
    async child(page) {
        const mark = await probe(page, 0, "[data-tl] button", 12);
        const own = await probe(page, 1, "[data-btn]", 12);
        return { mark, own, hiddenButLive: [mark, own].map((r) => r.unit.state === "out" && Number(r.unit.opacity) === 0 && (r.hitIsTarget || r.targetHovered)) };
    },
    async focus(page) {
        return focusCell(page, 40);
    },
    async "focus-below"(page) {
        return focusCell(page, -100);
    },
    async "share-later"(page) {
        return share(page);
    },
    async "share-first"(page) {
        return share(page);
    },
    async throw(page) {
        return page.evaluate(async () => {
            const vh = innerHeight;
            const row = window.__u(0).parentElement;
            await window.__put(row, vh + 40);
            await new Promise((r) => setTimeout(r, 300));
            const before = [window.__read(0), window.__read(1)];
            await window.__put(row, vh - 160);
            await new Promise((r) => setTimeout(r, 400));
            const after = window.__read(1);
            // A few small scrolls that keep both in view.
            for (const d of [20, -20, 30]) {
                scrollTo({ top: scrollY + d, behavior: "instant" });
                await window.__settle();
            }
            await new Promise((r) => setTimeout(r, 300));
            const later = window.__read(1);
            return { before, after, later, marks: window.__marks.map((m) => `${m.state}${m.first ? "(first)" : ""}`), stuckHidden: later.state === "out" && later.shown > later.height / 4 && Number(later.opacity) === 0 };
        });
    },
    async snap(page) {
        return page.evaluate(async () => {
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
                    frames.push({ t: Math.round(t), state: el.dataset.latch, opacity: Math.round(Number(cs.opacity) * 1000) / 1000, translate: cs.translate, top: Math.round(el.getBoundingClientRect().top) });
                    if (!turned && t > 50) {
                        turned = true;
                        // Under the bar: the unit's foot 30 px down, wholly above the inset.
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
            let jump = { by: 0, at: null };
            for (let i = 1; i < frames.length; i++) {
                const by = Math.abs(y(frames[i].translate) - y(frames[i - 1].translate));
                if (by > jump.by) jump = { by: Math.round(by * 100) / 100, at: frames[i].t, from: frames[i - 1].translate, to: frames[i].translate, opacity: frames[i].opacity, state: frames[i].state };
            }
            return { largestTranslateStepInOneFrame: jump, frames: frames.filter((_, i) => i % 2 === 0).slice(0, 30) };
        });
    },
};

async function focusCell(page, show) {
    return page.evaluate(async (show) => {
        const vh = innerHeight;
        const a = document.querySelector("[data-a]");
        const b = document.querySelector("[data-b]");
        await window.__put(window.__u(1), vh + 300);
        await new Promise((r) => setTimeout(r, 300));
        await window.__put(window.__u(1), vh - show);
        await new Promise((r) => setTimeout(r, 300));
        a.focus();
        await window.__settle();
        return { show, y: scrollY, before: [window.__read(0), window.__read(1)] };
    }, show).then(async (pre) => {
        // WebKit on macOS tabs to text fields only, as Safari does by default; Option-Tab
        // moves through every control.
        await page.keyboard.press(opt.engine === "webkit" ? "Alt+Tab" : "Tab");
        await sleep(500);
        const post = await page.evaluate(() => {
            const b = document.querySelector("[data-b]");
            const r = b.getBoundingClientRect();
            return {
                y: scrollY,
                focusIsB: document.activeElement === b,
                focusVisible: b.matches(":focus-visible"),
                bBox: { top: Math.round(r.top), bottom: Math.round(r.bottom) },
                bInViewport: r.top >= 0 && r.bottom <= innerHeight,
                unit: window.__read(1),
            };
        });
        return { ...pre, scrolledBy: Math.round(post.y - pre.y), ...post, focusedButInvisible: post.focusIsB && post.bInViewport && post.unit.state === "out" && Number(post.unit.opacity) === 0 };
    });
}

async function share(page) {
    await sleep(700);
    return page.evaluate(async () => {
        const vh = innerHeight;
        const el = window.__u(0);
        const atRest = window.__read(0);
        await window.__put(el, 200);
        await new Promise((r) => setTimeout(r, 500));
        const shownMid = window.__read(0);
        await window.__put(el, vh + 300);
        await new Promise((r) => setTimeout(r, 300));
        await window.__put(el, 200);
        await new Promise((r) => setTimeout(r, 500));
        const shownAgain = window.__read(0);
        return {
            atRest,
            shownMid,
            shownAgain,
            siteListener: window.__marks.map((m) => `${m.state}${m.first ? "(first)" : ""}`),
            stuckHidden: shownAgain.state === "out" && shownAgain.shown === shownAgain.height && Number(shownAgain.opacity) === 0,
        };
    });
}

async function main() {
    const server = await serve(resolve(opt.dist));
    const base = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    out.browser = browser.version();
    try {
        for (const cell of opt.cells.split(",")) {
            for (const scheme of opt.schemes.split(",")) {
                const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, colorScheme: scheme });
                try {
                    const which = cell.startsWith("share") ? `share&order=${cell.slice(6)}` : cell === "focus-below" ? "focus" : cell;
                    const { page, errors } = await open(ctx, base, `which=${which}`, scheme);
                    const r = await CELLS[cell](page);
                    r.pageErrors = errors;
                    out.cells[cell] ??= {};
                    out.cells[cell][scheme] = r;
                    console.log(cell, scheme, JSON.stringify(r).slice(0, 600));
                } catch (e) {
                    out.cells[cell] ??= {};
                    out.cells[cell][scheme] = { error: String(e).slice(0, 400) };
                    console.log(cell, scheme, "error", String(e).slice(0, 300));
                } finally {
                    await ctx.close();
                }
            }
        }
    } finally {
        await browser.close();
        server.close();
        writeFileSync(resolve(HERE, `readings/${opt.label}-${opt.engine}.json`), JSON.stringify(out, null, 1));
    }
}
main();
