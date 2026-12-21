// attack3.mjs --dist <dir> --engine chromium|webkit --label <name> [--cells a,b] [--schemes light,dark]
// The critic's round-3 browser attacks on the latch. One browser a run, a context per
// cell and scheme, each closed in `finally`; the built tree is served from this process
// and stopped in `finally`. Writes readings/<label>-<engine>.json. 1280 x 800, a 56 px
// fixed bar, `useScrollLatch({ inset: 56 })`. The cells are described in
// harness/pages/attack3.vue.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", engine: "chromium", label: "x", cells: "inverse,siteauto,pseudo,focusstop,focusleft,focusbox,cost", schemes: "light,dark", views: "1280x800" };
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
    await page.goto(`${base}/?c=attack3&${query}&scheme=${scheme}`);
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

// What the pointer meets at the target's centre where the unit now stands, and whether a
// click there reaches the target.
async function meet(page, unit, selector) {
    await page.evaluate(() => (window.__clicks.length = 0));
    const at = await page.evaluate(({ unit, selector }) => {
        const t = window.__u(unit).querySelector(selector);
        const b = t.getBoundingClientRect();
        return { x: Math.round(b.left + Math.min(b.width / 2, 30)), y: Math.round(b.top + b.height / 2), unit: window.__read(unit) };
    }, { unit, selector });
    await page.mouse.move(at.x, at.y);
    await sleep(120);
    const met = await page.evaluate(({ unit, selector, x, y }) => {
        const t = window.__u(unit).querySelector(selector);
        const hit = document.elementFromPoint(x, y);
        return { hitIsTarget: !!hit && (hit === t || t.contains(hit)), hitTag: hit ? hit.tagName + (hit.className && typeof hit.className === "string" ? "." + hit.className.split(" ").filter(Boolean).pop() : "") : null, targetHovered: t.matches(":hover") };
    }, { unit, selector, x: at.x, y: at.y });
    await page.mouse.down();
    await page.mouse.up();
    await sleep(80);
    const clicks = await page.evaluate(() => [...window.__clicks]);
    return { ...at, ...met, clicks };
}

async function bandAndIn(page, selector) {
    await page.evaluate(() => (window.__clicks.length = 0));
    const band = await probe(page, 0, selector, 12);
    const vh = await page.evaluate(() => innerHeight);
    await page.evaluate(async (vh) => window.__put(window.__u(0), vh - 300), vh);
    await sleep(400);
    const inside = await meet(page, 0, selector);
    return { band, inside };
}

const CELLS3 = {
    async inverse(page) {
        const r = await bandAndIn(page, "[data-btn]");
        // Round 2's ruling: no unit that is out takes the pointer, so the button is dead out
        // and live in.
        return { ...r, buttonDeadWhileOut: r.band.unit.state === "out" && !r.band.hitIsTarget && !r.band.clicks.includes("inverse"), buttonLiveWhileIn: r.inside.clicks.includes("inverse") };
    },
    async siteauto(page) {
        const r = await bandAndIn(page, "[data-btn]");
        return { ...r, buttonDeadWhileOut: r.band.unit.state === "out" && !r.band.hitIsTarget && !r.band.clicks.includes("siteauto"), buttonLiveWhileIn: r.inside.clicks.includes("siteauto") };
    },
    async pseudo(page) {
        const r = await bandAndIn(page, "[data-btn]");
        return { ...r, hiddenButLive: r.band.unit.state === "out" && Number(r.band.unit.opacity) === 0 && (r.band.hitIsTarget || r.band.clicks.includes("pseudo")) };
    },
    async focusstop(page) {
        return focusCell(page, 40);
    },
    async focusleft(page) {
        return page.evaluate(async () => {
            const vh = innerHeight;
            const wait = (ms) => new Promise((r) => setTimeout(r, ms));
            const all = () => [0, 1, 2].map((i) => window.__read(i));
            await window.__put(window.__u(0), 100);
            await wait(400);
            const inView = all();
            document.querySelector("[data-b]").focus();
            await window.__settle();
            await window.__put(window.__u(0), vh + 300);
            await wait(400);
            const awayFocused = all();
            document.activeElement.blur();
            await wait(400);
            const awayBlurred = all();
            // A small scroll that keeps all three wholly below the fold.
            scrollTo({ top: scrollY - 40, behavior: "instant" });
            await wait(400);
            const awayLater = all();
            const animated = [0, 0, 0];
            await new Promise((done) => {
                let n = 0;
                const step = () => {
                    [0, 1, 2].forEach((i) => {
                        if (window.__u(i).getAnimations().length) animated[i]++;
                    });
                    if (++n < 30) requestAnimationFrame(step);
                    else done();
                };
                requestAnimationFrame(() => {
                    const el = window.__u(0);
                    scrollTo({ top: el.getBoundingClientRect().top + scrollY - 100, behavior: "instant" });
                    requestAnimationFrame(step);
                });
            });
            const back = all();
            return {
                inView,
                awayFocused,
                awayBlurred,
                awayLater,
                back,
                framesAnimatedOnReturn: animated,
                inWhileWhollyOutAfterBlur: awayLater[1].state === "in" && awayLater[1].shown === 0,
                lostArrival: animated[1] === 0 && animated[2] > 0,
            };
        });
    },
    async focusbox(page) {
        const pre = await page.evaluate(async () => {
            const box = document.querySelector("[data-box]");
            const H = box.clientHeight;
            const put = async (el, y) => {
                box.scrollTop = el.offsetTop - y;
                await window.__settle();
            };
            await put(window.__u(1), H + 300);
            await new Promise((r) => setTimeout(r, 300));
            await put(window.__u(1), H - 40);
            await new Promise((r) => setTimeout(r, 300));
            document.querySelector("[data-a]").focus();
            await window.__settle();
            const b = window.__u(1);
            return { H, scrollTop: box.scrollTop, b: { state: b.dataset.latch, opacity: getComputedStyle(b).opacity, top: Math.round(b.getBoundingClientRect().top - box.getBoundingClientRect().top) } };
        });
        await page.keyboard.press(opt.engine === "webkit" ? "Alt+Tab" : "Tab");
        await sleep(500);
        const post = await page.evaluate(() => {
            const box = document.querySelector("[data-box]");
            const b = window.__u(1);
            const btn = document.querySelector("[data-b]");
            const r = btn.getBoundingClientRect();
            const bb = box.getBoundingClientRect();
            return { scrollTop: box.scrollTop, focusIsB: document.activeElement === btn, focusVisible: btn.matches(":focus-visible"), btnInBox: r.top >= bb.top && r.bottom <= bb.bottom, b: { state: b.dataset.latch, opacity: getComputedStyle(b).opacity } };
        });
        return { pre, post, scrolledBy: post.scrollTop - pre.scrollTop, focusedButInvisible: post.focusIsB && post.btnInBox && post.b.state === "out" && Number(post.b.opacity) === 0 };
    },
    async cost(page) {
        return page.evaluate(async () => {
            const host = document.querySelector("[data-cost]");
            const row = "<div>".repeat(10) + "<span>a</span>".repeat(8) + "</div>".repeat(10);
            host.innerHTML = row.repeat(2000);
            const spans = host.querySelectorAll("span");
            const last = spans[spans.length - 1];
            await window.__settle();
            const root = document.documentElement;
            const times = [];
            for (let i = 0; i < 24; i++) {
                const t0 = performance.now();
                root.classList.toggle("dark");
                void getComputedStyle(last).color;
                times.push(performance.now() - t0);
                await new Promise((r) => requestAnimationFrame(() => r()));
            }
            const s = times.slice(4).sort((a, b) => a - b);
            return { elements: host.querySelectorAll("*").length, medianMs: Math.round(s[s.length >> 1] * 100) / 100, minMs: Math.round(s[0] * 100) / 100 };
        });
    },
};

async function main() {
    const server = await serve(resolve(opt.dist));
    const base = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    out.browser = browser.version();
    try {
        // --views 1440x900,390x844 (the landing, round 2): each cell at each size; a size
        // other than 1280x800 keys its reading `<scheme>@<width>`.
        for (const cell of opt.cells.split(",")) {
            for (const view of opt.views.split(",")) {
            const [vw, vh] = view.split("x").map(Number);
            for (const scheme0 of opt.schemes.split(",")) {
                const scheme = scheme0;
                const key = view === "1280x800" ? scheme : `${scheme}@${vw}`;
                const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 2, colorScheme: scheme });
                try {
                    const { page, errors } = await open(ctx, base, `which=${cell}`, scheme);
                    const r = await CELLS3[cell](page);
                    r.pageErrors = errors;
                    out.cells[cell] ??= {};
                    out.cells[cell][key] = r;
                    console.log(cell, key, JSON.stringify(r).slice(0, 700));
                } catch (e) {
                    out.cells[cell] ??= {};
                    out.cells[cell][key] = { error: String(e).slice(0, 400) };
                    console.log(cell, key, "error", String(e).slice(0, 300));
                } finally {
                    await ctx.close();
                }
            }
            }
        }
    } finally {
        await browser.close();
        server.close();
        writeFileSync(resolve(HERE, `../../readings/latch/${opt.label}-${opt.engine}.json`), JSON.stringify(out, null, 1));
    }
}
main();
