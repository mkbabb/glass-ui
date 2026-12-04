// Critic r4 probe, second page: node probe4.mjs chromium <port> <out.json> <labels> <cells>
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Chromium only: CDP touch sequences on a phone at 390.
//   grab   a site takes the press in the capture phase and waits on window for its end:
//          a swipe across, a press that wanders, a tap, a slide along
//   dock   an open dock with a slider: a finger resting 7 s, a finger that slides then
//          rests 7 s, and no press for 7 s
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
if (engine !== "chromium") throw new Error("chromium only");
const LABELS = labelArg.split(","), CELLS = cellArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const phone = () => ({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
    await sleep(300);
}
const track = (page, n) => page.evaluate((n) => {
    const r = document.querySelector(`[data-name="${n}"] .slider-track`).getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
}, n);
const logOf = (page, n) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? null)), n);
const now = (page, n) => page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), n);
const tp = (x, y) => [{ x, y, id: 1 }];
const touch = (cdp, type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });

const GRAB = {
    swipe: async (cdp, x, y) => { await touch(cdp, "touchStart", tp(x, y)); for (let i = 1; i <= 15; i++) { await sleep(16); await touch(cdp, "touchMove", tp(x + (i % 2), y - 10 * i)); } await touch(cdp, "touchEnd", []); },
    wander: async (cdp, x, y) => { await touch(cdp, "touchStart", tp(x, y)); for (const [dx, dy] of [[3, 1], [6, 3], [9, 4], [12, 5]]) { await sleep(16); await touch(cdp, "touchMove", tp(x + dx, y + dy)); } await sleep(16); await touch(cdp, "touchEnd", []); },
    tap: async (cdp, x, y) => { await touch(cdp, "touchStart", tp(x, y)); await sleep(40); await touch(cdp, "touchEnd", []); },
    slide: async (cdp, x, y) => { await touch(cdp, "touchStart", tp(x, y)); for (let i = 1; i <= 15; i++) { await sleep(16); await touch(cdp, "touchMove", tp(x + 4 * i, y)); } await sleep(16); await touch(cdp, "touchEnd", []); },
};

const CELL = {
    async grab(browser) {
        const res = {};
        for (const [name, run] of Object.entries(GRAB)) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=grab");
                const cdp = await ctx.newCDPSession(page);
                const t = await track(page, "g");
                await run(cdp, t.x + t.w * (name === "slide" ? 0.3 : 0.6), t.y + t.h / 2);
                await sleep(500);
                res[name] = { scrollY: await page.evaluate(() => scrollY), now: await now(page, "g"), log: await logOf(page, "g") };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async dock(browser) {
        const res = {};
        for (const how of ["rest", "slideThenRest", "noPress"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=dock");
                const cdp = await ctx.newCDPSession(page);
                const atMount = await page.evaluate(() => window.__dockOpen());
                const t = await track(page, "d");
                const x = t.x + t.w * 0.5, y = t.y + t.h / 2;
                if (how !== "noPress") await touch(cdp, "touchStart", tp(x, y));
                if (how === "slideThenRest") for (let i = 1; i <= 4; i++) { await sleep(16); await touch(cdp, "touchMove", tp(x + 6 * i, y)); }
                const samples = [];
                for (const at of [3000, 6500, 7500]) { await sleep(at - (samples.length ? [3000, 6500, 7500][samples.length - 1] : 0)); samples.push({ at, open: await page.evaluate(() => window.__dockOpen()), held: await page.evaluate(() => !!document.querySelector('[data-name="d"][data-held]')) }); }
                if (how !== "noPress") await touch(cdp, "touchEnd", []);
                await sleep(300);
                res[how] = { atMount, samples, afterLift: await page.evaluate(() => window.__dockOpen()), now: await now(page, "d"), log: await logOf(page, "d") };
            } finally { await ctx.close(); }
        }
        return res;
    },
};

const result = { engine, at: new Date().toISOString(), cells: {} };
const browser = await chromium.launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        LABEL = label; result.cells[label] = {};
        for (const c of CELLS) {
            try { result.cells[label][c] = await CELL[c](browser); }
            catch (e) { result.cells[label][c] = { error: String(e).slice(0, 400) }; }
        }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(`wrote ${out}`);
