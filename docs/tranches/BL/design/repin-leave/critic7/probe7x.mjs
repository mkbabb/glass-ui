// probe7x.mjs (the round-7 critic): the key's edges on the Dialog and the Sheets, with
// atlas's route wait (`whenSurfacesLeft`, u/o45-atlas) and keyframes' `surfacesLeft`
// (kf62g), each copied as it stands there, run a task after each Escape.
//
//   reopen  open, settle, Escape; a tap on the trigger 90 ms later reopens it; Escape again
//           900 ms on. Green: the reopen happened, no leave-finished between the first close
//           and the second, keyframes' first wait let go at the reopen, and the second close
//           keyed on every leaving frame, one event after its last painted frame, both
//           waits resolving after that frame.
//   early   Escape 70 ms after the tap that opens it (mid-entrance). Green: keyed on every
//           leaving frame, one event after the last painted frame, both waits after it.
//   cut     open, settle, Escape; the page takes the surface off 120 ms later (critic7/app's
//           `cut`). Green: one event, by the unmount, and both waits resolved by it.
//
// Every frame reads the plate's painted opacity (its own times its ancestors'), its box on
// screen, its state and its key. Every cell runs light and dark, normal and reduced motion,
// at 390 with touch. One browser per run, a new context per cell, each closed in finally.
//
//   node probe7x.mjs <chromium|webkit> <port> <out.jsonl> [suite,...]
import { chromium, webkit, devices } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, only] = process.argv.slice(2);
const SUITES = (only ?? "reopen,early,cut").split(",");
// SURF=<id,...> narrows the surfaces; DUMP=1 keeps every frame in the record.
const PICK = process.env.SURF ? process.env.SURF.split(",") : null;
const UA = devices["iPhone 13"].userAgent;
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: engine !== "webkit" ? true : undefined, hasTouch: true, userAgent: UA };
const SURF = [
    ["dialog", "s=dialog", '[data-slot="dialog-content"]'],
    ["sheet", "s=sheet", '[data-slot="sheet-content"]'],
    ["dsheet", "s=dsheet", '[data-slot="sheet-content"]'],
];
const cells = [];
for (const suite of SUITES)
    for (const scheme of ["light", "dark"])
        for (const motion of ["no-preference", "reduce"])
            for (const [id, q, slot] of SURF) if (!PICK || PICK.includes(id)) cells.push({ suite, id, q: suite === "cut" ? `${q}&cut=120` : q, slot, scheme, motion });

function install(slot) {
    const w = window;
    w.__s = { frames: [], marks: [], events: [], waits: [], on: true };
    const now = () => +performance.now().toFixed(1);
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
            f.op = +eff(el).toFixed(4);
            f.vis = Math.round(Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)));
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
    document.addEventListener("leave-finished", (e) => {
        const t = e.target;
        w.__s.events.push({ at: now(), slot: t?.getAttribute?.("data-slot"), keyed: !!t?.hasAttribute?.("data-leave-key") });
    }, true);

    // atlas's whenSurfacesLeft, as it stands on u/o45-atlas (site-transition.ts).
    function whenSurfacesLeft(root, capMs) {
        const leaving = [...root.querySelectorAll('[data-leave-key][data-state="closed"]')];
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
    // keyframes' surfacesLeft, as it stands on kf62g (demo/utils/surfacesLeft.ts).
    const LEAVING = '[data-leave-key][data-state="closed"]';
    function surfacesLeft(only) {
        const leaving = [...document.querySelectorAll(LEAVING)].filter((el) => el.matches(only));
        w.__s.kfMatched = leaving.length;
        return Promise.all(leaving.map(left)).then(() => leaving.length ? "left" : "none");
    }
    function left(el) {
        return new Promise((resolve) => {
            const reopened = new MutationObserver(() => {
                if (el.dataset.state !== "closed") done();
            });
            function done() {
                reopened.disconnect();
                el.removeEventListener("leave-finished", done);
                resolve();
            }
            el.addEventListener("leave-finished", done);
            reopened.observe(el, { attributeFilter: ["data-state"] });
        });
    }
    addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const t0 = now();
        const i = w.__s.marks.push({ label: "escape", at: t0 }) - 1;
        setTimeout(() => {
            whenSurfacesLeft(document, 400).then((why) => w.__s.waits.push({ who: "atlas", close: i, why, at: now() }));
            surfacesLeft('[role="listbox"], [role="menu"], [role="dialog"]').then((why) => w.__s.waits.push({ who: "kf", close: i, why, at: now() }));
        }, 0);
    }, true);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runCell(browser, c) {
    const ctx = await browser.newContext({ ...PHONE, colorScheme: c.scheme, reducedMotion: c.motion });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/?rl=1&${c.q}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 15000 });
        if (c.scheme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
        await page.evaluate(install, c.slot);
        const b = await page.locator('[data-testid="trigger"]').first().boundingBox();
        const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
        await page.touchscreen.tap(x, y);
        let reopened = null;
        if (c.suite === "early") {
            await sleep(70);
            await page.keyboard.press("Escape");
        } else {
            await page.waitForSelector(`${c.slot}[data-state$="open"]`, { timeout: 4000 });
            await sleep(900);
            await page.keyboard.press("Escape");
            if (c.suite === "reopen") {
                await sleep(90);
                await page.touchscreen.tap(x, y);
                await sleep(900);
                reopened = await page.evaluate((slot) => document.querySelector(slot)?.getAttribute("data-state") ?? null, c.slot);
                await page.keyboard.press("Escape");
            }
        }
        await sleep(1600);
        await page.evaluate(() => (window.__s.on = false));
        const d = await page.evaluate(() => window.__s);
        const tLast = d.marks[d.marks.length - 1].at;
        const tFirst = d.marks[0].at;
        // The leave read is the last close's.
        const after = d.frames.filter((f) => f.t >= tLast);
        let last = null;
        for (const f of after) if (f.op !== undefined && f.op > 0.005 && f.vis > 0) last = f;
        const lastAt = last ? +(last.t - tLast).toFixed(0) : null;
        const leaving = after.filter((f) => f.op !== undefined);
        // The largest drop of painted opacity between two frames over the whole run.
        let drop = 0;
        for (let i = 1; i < d.frames.length; i++) {
            const [a, z] = [d.frames[i - 1], d.frames[i]];
            const ao = a.op !== undefined && a.vis > 0 ? a.op : 0;
            const zo = z.op !== undefined && z.vis > 0 ? z.op : 0;
            if (a.t >= tFirst) drop = Math.max(drop, ao - zo);
        }
        const rel = (t) => +(t - tLast).toFixed(0);
        const evLast = d.events.filter((e) => e.at >= tLast).map((e) => ({ ...e, at: rel(e.at) }));
        const evBetween = d.events.filter((e) => e.at >= tFirst && e.at < tLast).length;
        const waits = d.waits.map((x) => ({ ...x, at: +(x.at - d.marks[x.close].at).toFixed(0) }));
        const lastWaits = waits.filter((x) => x.close === d.marks.length - 1);
        const res = {
            ...c, engine, reopened, lastPaintedAt: lastAt, keyedFrames: leaving.filter((f) => f.key).length, leaveFrames: leaving.length,
            events: evLast, eventsBetween: evBetween, waits, largestDrop: +drop.toFixed(3),
        };
        if (process.env.DUMP) res.frames = d.frames.filter((f) => f.t >= tFirst - 50).map((f) => ({ ...f, t: rel(f.t) }));
        const oneEvent = evLast.length === 1 && evLast[0].keyed;
        const waitsAfter = lastWaits.length === 2 && lastWaits.every((x) => x.why !== "none" && (lastAt === null || x.at >= lastAt));
        if (c.suite === "cut") res.green = oneEvent && lastWaits.length === 2 && lastWaits.every((x) => x.why === "event" || x.why === "left");
        else res.green = oneEvent && waitsAfter && res.keyedFrames === res.leaveFrames && lastAt !== null && evLast[0].at >= lastAt;
        if (c.suite === "reopen") {
            const kf1 = waits.find((x) => x.who === "kf" && x.close === 0);
            res.green = res.green && reopened === "open" && evBetween === 0 && !!kf1 && kf1.why === "left";
        }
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
