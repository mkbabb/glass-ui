// probe7w.mjs (the round-6 critic): atlas's route wait, read on glass's surfaces. atlas's
// o45 line (site-transition.ts, `whenSurfacesLeft`, copied below as it stands there) waits,
// before a page change, for every `[data-leave-key][data-state="closed"]` element to send
// `leave-finished`, capped at 400 ms. Each cell opens a surface on the harness page, closes
// it by Escape, runs the wait a task after the close (atlas runs it a tick after), and reads
// on every frame whether the surface still paints. Green: the wait resolves after the
// surface's last painted frame (the page change would not catch it leaving).
//
//   node probe7w.mjs <chromium|webkit> <port> <out.jsonl>
//
// Every cell runs light and dark, normal and reduced motion. One browser per run, a new
// context per cell, each closed in finally.
import { chromium, webkit, devices } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: engine !== "webkit" ? true : undefined, hasTouch: true, userAgent: UA };
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const SURF = [
    ["dialog", "s=dialog", '[data-slot="dialog-content"]', "phone"],
    ["sheet", "s=sheet", '[data-slot="sheet-content"]', "phone"],
    ["dsheet", "s=dsheet", '[data-slot="sheet-content"]', "phone"],
    ["rsheet", "s=sheet&lazy=1&side=right", '[data-slot="sheet-content"]', "phone"],
    ["select", "s=select", '[data-slot="select-content"]', "desk"],
    ["menu", "s=menu", '[data-slot="menu-content"]', "desk"],
    ["pop", "s=pop", '[data-slot="popover-content"]', "desk"],
];
const cells = [];
for (const scheme of ["light", "dark"])
    for (const motion of ["no-preference", "reduce"])
        for (const [id, q, slot, device] of SURF) cells.push({ id: `wait-${id}`, q, slot, device, scheme, motion });

function install(slot) {
    const w = window;
    w.__s = { frames: [], t0: 0, on: true, wait: null };
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
        return o;
    };
    const ch = new MessageChannel();
    let frameT = 0;
    ch.port1.onmessage = () => {
        const el = document.querySelector(slot);
        const f = { t: +frameT.toFixed(1) };
        if (el) {
            const r = el.getBoundingClientRect();
            const vis = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
            f.op = +eff(el).toFixed(4);
            f.vis = Math.round(vis);
            f.state = el.getAttribute("data-state");
            f.key = el.hasAttribute("data-leave-key");
        }
        w.__s.frames.push(f);
        if (w.__s.on) requestAnimationFrame(raf);
    };
    const raf = (t) => {
        frameT = t;
        ch.port2.postMessage(0);
    };
    requestAnimationFrame(raf);
    // atlas's whenSurfacesLeft, as it stands on its o45 line.
    function whenSurfacesLeft(root, capMs) {
        const leaving = [...root.querySelectorAll('[data-leave-key][data-state="closed"]')];
        w.__s.matched = leaving.map((el) => el.getAttribute("data-slot"));
        if (!leaving.length) return Promise.resolve("none");
        return new Promise((resolve) => {
            const waiting = new Set(leaving);
            const listeners = new Map();
            const done = (why) => {
                clearTimeout(timer);
                for (const [el, fn] of listeners) el.removeEventListener("leave-finished", fn);
                listeners.clear();
                resolve(why);
            };
            for (const el of leaving) {
                const fn = (e) => {
                    if (e.target !== el) return;
                    waiting.delete(el);
                    if (!waiting.size) done("event");
                };
                listeners.set(el, fn);
                el.addEventListener("leave-finished", fn);
            }
            const timer = setTimeout(() => done("cap"), capMs);
        });
    }
    addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || w.__s.wait) return;
        w.__s.t0 = performance.now();
        w.__s.wait = "pending";
        setTimeout(() => whenSurfacesLeft(document, 400).then((why) => (w.__s.wait = { why, at: +(performance.now() - w.__s.t0).toFixed(0) })), 0);
    }, true);
}

async function runCell(browser, c) {
    const ctx = await browser.newContext({ ...(c.device === "phone" ? PHONE : DESK), colorScheme: c.scheme, reducedMotion: c.motion });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/?rl=1&${c.q}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 15000 });
        if (c.scheme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
        await page.evaluate(install, c.slot);
        const b = await page.locator('[data-testid="trigger"]').first().boundingBox();
        const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
        if (c.device === "phone") await page.touchscreen.tap(x, y);
        else await page.mouse.click(x, y);
        await page.waitForSelector(`${c.slot}[data-state$="open"]`, { timeout: 4000 });
        await new Promise((r) => setTimeout(r, 900));
        await page.keyboard.press("Escape");
        await new Promise((r) => setTimeout(r, 1600));
        await page.evaluate(() => (window.__s.on = false));
        const d = await page.evaluate(() => ({ frames: window.__s.frames, t0: window.__s.t0, wait: window.__s.wait, matched: window.__s.matched }));
        const after = d.frames.filter((f) => f.t >= d.t0);
        let last = null;
        for (const f of after) if (f.op !== undefined && f.op > 0.005 && f.vis > 0) last = f;
        const lastAt = last ? +(last.t - d.t0).toFixed(0) : null;
        const keyed = after.filter((f) => f.op !== undefined).map((f) => f.key);
        const res = { ...c, engine, matched: d.matched, wait: d.wait, lastPaintedAt: lastAt, keyedFrames: keyed.filter(Boolean).length, leaveFrames: keyed.length };
        res.green = !!d.wait && typeof d.wait === "object" && lastAt !== null && d.wait.at >= lastAt;
        return res;
    } finally {
        await ctx.close();
    }
}

writeFileSync(out, "");
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const c of cells) {
        let r;
        try {
            r = await Promise.race([runCell(browser, c), new Promise((_, no) => setTimeout(() => no(new Error("cell timeout")), 30000))]);
        } catch (e) {
            r = { ...c, engine, error: String(e).slice(0, 300) };
        }
        appendFileSync(out, JSON.stringify(r) + "\n");
    }
} finally {
    await browser.close();
}
