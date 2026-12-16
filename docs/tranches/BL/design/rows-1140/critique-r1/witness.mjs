// critique-r1/witness.mjs --dist <trees/dist-label> --engine chromium|webkit --label <name>
//   [--cells turn,retarget,inleg,wheel,afterwheel,touch,flick,reverse] [--widths 1440,390]
//   [--schemes light,dark]
// The round 1 critic's witness for the claims the build's films do not reach. It serves a
// built harness tree (the build seat's trees/dist-red and trees/dist-green, whose sources
// were checked against v11.3.0 and cure.patch) from this process, opens one browser and a
// context per cell, each closed in `finally`, and stops the server on exit.
//   turn        reduced: dot 1, then dot 0 40 ms later (a press back to the slide on show)
//   retarget    reduced: dot 1, then dot 2 40 ms later
//   inleg       reduced: dot 1, then dot 2 150 ms later (in the in leg)
//   wheel       reduced: dot 1, then a wheel along the strip 30 ms later
//   afterwheel  reduced: a short wheel, then dot 2 40 ms later
//   touch       reduced, Chromium: dot 1, then a finger down and up on the strip 30 ms later
//   flick       Chromium: a 0.3-width drag in 60 ms and a lift (motion allowed and reduced)
//   reverse     Chromium: a 0.62 drag over 300 ms, back 0.1 in 40 ms, and a lift
//   toggle3     LF-20's own witness on rows-toggle: two arrows, Space, an arrow back, Enter
//   swap        Chromium, a build with critique-r1's hero (swap=1): the slide content is keyed
//               on the slot's `moving`; a 0.75 carry from a slide, held 300 ms, lifted
// After each reduced cell a wheel of one pitch checks the strip still commits (alive).
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const opt = { dist: "", engine: "chromium", label: "x", cells: "turn,retarget,inleg,wheel,afterwheel,touch,flick,reverse", widths: "1440,390", schemes: "light,dark" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const DIST = resolve(opt.dist);
const CELLS = new Set(opt.cells.split(","));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };

function serve() {
    const server = createServer((req, res) => {
        const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
        let file = join(DIST, path);
        if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        createReadStream(file).pipe(res);
    });
    return new Promise((r) => server.listen(0, "127.0.0.1", () => r(server)));
}

const STRIP = "[data-testid=hero-carousel] [data-slot=carousel-content]";
let BASE = "";

async function open(browser, v, extra = "") {
    const context = await browser.newContext({
        viewport: { width: v.w, height: v.w <= 500 ? 844 : 900 },
        deviceScaleFactor: 2,
        colorScheme: v.scheme,
        reducedMotion: v.reduce ? "reduce" : "no-preference",
        hasTouch: true,
        ...(v.w <= 500 && opt.engine === "chromium" ? { isMobile: true } : {}),
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(`${BASE}/?c=carousel-hero&content=none${extra}&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
    await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
    await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), STRIP);
    await sleep(500);
    return { context, page, errors };
}

const TRACE = ([sel, ms]) => {
    const strip = document.querySelector(sel);
    const kids = [...strip.children];
    const t0 = performance.now();
    const rows = [];
    window.__rows = rows;
    window.__t0 = t0;
    const tick = () => {
        const s = strip.getBoundingClientRect();
        const so = Number(getComputedStyle(strip).opacity);
        const ink = kids.map((k) => {
            const r = k.getBoundingClientRect();
            const share = Math.max(0, Math.min(r.right, s.right) - Math.max(r.left, s.left)) / s.width;
            const c = k.firstElementChild;
            return +(share * Number(getComputedStyle(k).opacity) * (c ? Number(getComputedStyle(c).opacity) : 1) * so).toFixed(4);
        });
        rows.push({ t: +(performance.now() - t0).toFixed(1), x: Math.round(strip.scrollLeft), so: +so.toFixed(4), ink, act: kids.findIndex((k) => k.getAttribute("data-state") === "active") });
        if (performance.now() - t0 < ms) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};
const NOW = () => +(performance.now() - window.__t0).toFixed(1);

function inkStep(rows) {
    let best = 0;
    for (let i = 0; i < rows.length; i++)
        for (let j = i + 1; j < rows.length && rows[j].t - rows[i].t <= 17.5; j++)
            for (let m = 0; m < rows[i].ink.length; m++) best = Math.max(best, Math.abs(rows[j].ink[m] - rows[i].ink[m]));
    return +best.toFixed(3);
}

const dot = (page, k) => page.locator("[data-testid=hero-dock] .pager-dot").nth(k).click();
async function geometry(page) {
    return page.evaluate((s) => {
        const el = document.querySelector(s);
        const k = [...el.children];
        const r = el.getBoundingClientRect();
        return { offs: k.map((c) => Math.min(c.offsetLeft - k[0].offsetLeft, el.scrollWidth - el.clientWidth)), x: r.x, y: r.y, w: r.width, h: r.height };
    }, STRIP);
}
const nearest = (offs, x) => offs.reduce((b, o, i) => (Math.abs(o - x) < Math.abs(offs[b] - x) ? i : b), 0);
async function wheel(page, g, dx) {
    await page.mouse.move(g.x + g.w / 2, g.y + Math.min(g.h / 2, 200));
    await page.mouse.wheel(dx, 0);
}

async function cdpTouch(context, page) {
    const cdp = await context.newCDPSession(page);
    return (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
}

async function cell(browser, name, v) {
    const { context, page, errors } = await open(browser, v, name === "swap" ? "&swap=1" : "");
    try {
        const g = await geometry(page);
        await page.evaluate(TRACE, [STRIP, 2600]);
        await sleep(100);
        const at = await page.evaluate(NOW);
        const y = g.y + Math.min(g.h / 2, 200);
        let up = null;
        let down = null;
        if (name === "turn") { await dot(page, 1); await sleep(40); await dot(page, 0); }
        if (name === "retarget") { await dot(page, 1); await sleep(40); await dot(page, 2); }
        if (name === "inleg") { await dot(page, 1); await sleep(150); await dot(page, 2); }
        if (name === "wheel") { await dot(page, 1); await sleep(30); await wheel(page, g, Math.round(g.w * 0.6)); }
        if (name === "afterwheel") { await wheel(page, g, 40); await sleep(40); await dot(page, 2); }
        if (name === "touch") {
            const touch = await cdpTouch(context, page);
            await dot(page, 1); await sleep(30);
            await touch("touchStart", g.x + g.w / 2, y); await sleep(80); await touch("touchEnd");
        }
        if (name === "swap") {
            // A finger on a slide whose content is keyed on `moving`: a 0.75 carry, held, lifted.
            const touch = await cdpTouch(context, page);
            await page.evaluate(() => { window.__swaps = 0; const strip = document.querySelector("[data-testid=hero-carousel] [data-slot=carousel-content]"); new MutationObserver((m) => { for (const r of m) window.__swaps += r.removedNodes.length; }).observe(strip, { childList: true, subtree: true }); });
            const from = g.x + g.w * 0.85;
            down = await page.evaluate(NOW);
            await touch("touchStart", from, y);
            const to = from - g.w * 0.75;
            for (let k = 1; k <= 12; k++) { await touch("touchMove", from + ((to - from) * k) / 12, y); await sleep(25); }
            await sleep(300);
            await touch("touchEnd");
            up = await page.evaluate(NOW);
        }
        if (name === "flick" || name === "reverse") {
            const touch = await cdpTouch(context, page);
            const from = g.x + g.w * 0.85;
            down = await page.evaluate(NOW);
            await touch("touchStart", from, y);
            const legs = name === "flick" ? [[0.3, 60]] : [[0.62, 300], [0.52, 40]];
            let x0 = from;
            for (const [frac, ms] of legs) {
                const to = from - g.w * frac;
                for (let k = 1; k <= 6; k++) { await touch("touchMove", x0 + ((to - x0) * k) / 6, y); await sleep(ms / 6); }
                x0 = to;
            }
            await touch("touchEnd");
            up = await page.evaluate(NOW);
        }
        await sleep(1700);
        const rows = await page.evaluate(() => window.__rows);
        const after = rows.filter((r) => r.t >= at);
        const last = rows.at(-1);
        const moves = after.filter((r, i) => i > 0 && r.x !== after[i - 1].x);
        // A seat is a jump of more than a third of a pitch in one frame.
        const pitch = g.offs[1] || g.w;
        const seats = after.filter((r, i) => i > 0 && Math.abs(r.x - after[i - 1].x) > pitch / 3).map((r) => { const i = after.indexOf(r); return { t: +(r.t - at).toFixed(1), from: after[i - 1].x, to: r.x, hidden: Math.min(after[i - 1].so, r.so) }; });
        const acts = after.reduce((s, r) => (s.at(-1)?.act === r.act ? s : [...s, { t: +(r.t - at).toFixed(1), act: r.act }]), []);
        const swaps = name === "swap" ? await page.evaluate(() => window.__swaps) : undefined;
        const out = { cell: name, ...v, errors, swaps, seats, acts, moves: moves.length, minSo: Math.min(...after.map((r) => r.so)), lastSo: last.so, rest: last.x, restMember: nearest(g.offs, last.x), active: last.act, inkStep: inkStep(after), down: down === null ? null : +(down - at).toFixed(1), up: up === null ? null : +(up - at).toFixed(1) };
        if (name === "swap" || (v.reduce && !["flick", "reverse"].includes(name))) {
            // Alive: a wheel of one pitch from where the strip rests commits the next slide.
            const before = out.active;
            await wheel(page, g, Math.round(pitch));
            await sleep(1300);
            out.alive = await page.evaluate((s) => { const el = document.querySelector(s); const k = [...el.children]; return { x: Math.round(el.scrollLeft), act: k.findIndex((c) => c.getAttribute("data-state") === "active"), so: Number(getComputedStyle(el).opacity) }; }, STRIP);
            out.alive.member = nearest(g.offs, out.alive.x);
            out.alive.ok = out.alive.act === out.alive.member && out.alive.member !== before && out.alive.so >= 0.999;
        }
        return out;
    } finally {
        await context.close().catch(() => {});
    }
}

// LF-20's own witness (PLACED.md): arrows emit no update, Enter and Space one each.
async function cellToggle3(browser, v) {
    const context = await browser.newContext({ viewport: { width: v.w, height: 844 }, colorScheme: v.scheme });
    try {
        const page = await context.newPage();
        await page.goto(`${BASE}/?c=rows-toggle&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
        await page.evaluate(() => { window.__phases = []; const el = document.querySelector("[data-testid=toggle-page]"); new MutationObserver(() => window.__phases.push(el.getAttribute("data-phase"))).observe(el, { attributes: true, attributeFilter: ["data-phase"] }); document.querySelector("[data-testid=t-day]").focus(); });
        const read = () => page.evaluate(() => ({ phase: document.querySelector("[data-testid=toggle-page]").getAttribute("data-phase"), focus: document.activeElement?.getAttribute("data-testid") ?? null, updates: window.__phases.length }));
        const steps = [];
        for (const key of ["ArrowRight", "ArrowRight", "Space", "ArrowLeft", "Enter"]) { await page.keyboard.press(key); await sleep(120); steps.push({ key, ...(await read()) }); }
        const r = { cell: "toggle3", ...v, steps };
        r.holds = steps[1].focus === "t-night" && steps[1].updates === 0 && steps[2].phase === "night" && steps[2].updates === 1 && steps[3].focus === "t-evening" && steps[3].phase === "night" && steps[4].phase === "evening" && steps[4].updates === 2;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function main() {
    const server = await serve();
    BASE = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    const out = [];
    try {
        for (const scheme of opt.schemes.split(","))
            for (const w of opt.widths.split(",").map(Number)) {
                const plan = [];
                for (const c of ["turn", "retarget", "inleg", "wheel", "afterwheel"]) if (CELLS.has(c)) plan.push([c, { scheme, w, reduce: true }]);
                if (CELLS.has("toggle3")) plan.push(["toggle3", { scheme, w }]);
                if (opt.engine === "chromium") {
                    if (CELLS.has("touch")) plan.push(["touch", { scheme, w, reduce: true }]);
                    for (const reduce of [false, true]) for (const c of ["flick", "reverse", "swap"]) if (CELLS.has(c)) plan.push([c, { scheme, w, reduce }]);
                }
                for (const [c, v] of plan) {
                    try {
                        out.push(c === "toggle3" ? await cellToggle3(browser, v) : await cell(browser, c, v));
                    } catch (e) {
                        out.push({ cell: c, ...v, error: String(e).slice(0, 300) });
                    }
                    console.log(JSON.stringify(out.at(-1)));
                }
            }
    } finally {
        await browser.close().catch(() => {});
        server.close();
    }
    mkdirSync(HERE, { recursive: true });
    writeFileSync(join(HERE, `${opt.label}.${opt.engine}.json`), JSON.stringify({ engine: opt.engine, label: opt.label, dist: DIST, out }, null, 1));
}
main().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
