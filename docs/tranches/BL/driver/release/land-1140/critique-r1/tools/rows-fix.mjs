// rows-fix.mjs --dist <dist> --engine chromium|webkit --label <name> [--cells shadow,stop,dipmoving] [--widths 1440,390] [--schemes light,dark]
// The 11.4.0 landing's witnesses for the carousel rows' two fixes, on the rows lane's harness
// hero (c=carousel-hero&content=none), light and dark, at 1440 and 390, motion allowed and
// reduced:
//   shadow (the rows critic's cell, copied unchanged): the finger comes down inside an open
//     shadow root in the slide on show, whose node the component swaps as the strip moves.
//   stop: the finger comes down on a node in the slide on show whose own touchend and
//     touchcancel handler, added before any touch, stops the event at that node
//     (stopImmediatePropagation), so neither the node's later listeners nor the strip hear
//     the lift. Carry 0.75 of a pitch, hold 300 ms, lift; then a wheel of one pitch. Holds
//     when the strip rests on a member with that member active after the lift, and again
//     after the wheel.
//   dipmoving: a press for the next slide (Next at 1440, a dot at 390), every frame read for
//     the active slide and its slot's `moving`. A slide that runs on `active && !moving`
//     must not run before the strip is seated, must start at most once, and must run at
//     rest. Under Reduce Motion the press dips; with motion allowed it scrolls (a control).
// Chromium sends a real CDP touch; WebKit gets the touch events in the page with identifiers
// and changed fingers, as the lane's cells send them. One browser per run, a context per
// cell, each closed in `finally`; the server is stopped in `finally`.
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", engine: "chromium", label: "x", cells: "shadow,stop,dipmoving", widths: "1440,390", schemes: "light,dark", out: "" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const DIST = resolve(opt.dist);
const CELLS = new Set(opt.cells.split(","));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
const STRIP = "[data-testid=hero-carousel] [data-slot=carousel-content]";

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

let BASE = "";

// shadow: the finger comes down on a node inside an open shadow root in the slide on show
// (a web component's own canvas, say), and the component swaps that node as the strip
// moves. At the strip the touch's target is the host; the lift goes to the inner node, now
// out of the document. One finger carries the strip 0.75 of a pitch, holds 300 ms and
// lifts; then a wheel of one pitch. Holds when the strip rests on a member with that member
// active after the lift, and again after the wheel, as the lane's swap cell judges.
async function cellShadow(browser, v) {
    const context = await browser.newContext({
        viewport: { width: v.w, height: v.w <= 500 ? 844 : 900 },
        deviceScaleFactor: 2,
        colorScheme: v.scheme,
        reducedMotion: v.reduce ? "reduce" : "no-preference",
        hasTouch: true,
        ...(v.w <= 500 && opt.engine === "chromium" ? { isMobile: true } : {}),
    });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await page.goto(`${BASE}/?c=carousel-hero&content=none&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
        await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "center", behavior: "instant" }), STRIP);
        await sleep(600);
        const at = await page.evaluate((s) => {
            const el = document.querySelector(s);
            const k = [...el.children];
            const slot = k[0].firstElementChild ?? k[0];
            const host = document.createElement("div");
            host.setAttribute("data-testid", "critic-host");
            host.style.cssText = "position:absolute;inset:0;z-index:5";
            if (getComputedStyle(slot).position === "static") slot.style.position = "relative";
            const root = host.attachShadow({ mode: "open" });
            const inner = document.createElement("div");
            inner.style.cssText = "width:100%;height:100%";
            root.append(inner);
            slot.append(host);
            window.__inner = inner;
            window.__swap = () => { const next = document.createElement("div"); next.style.cssText = "width:100%;height:100%"; root.replaceChild(next, window.__inner); };
            window.__heard = [];
            for (const t of ["touchstart", "touchend", "touchcancel"]) {
                host.addEventListener(t, () => window.__heard.push(["host", t]), { passive: true });
                el.addEventListener(t, () => window.__heard.push(["strip", t]), { passive: true });
                inner.addEventListener(t, () => window.__heard.push(["inner", t, inner.isConnected]), { passive: true });
            }
            const r = host.getBoundingClientRect();
            const y = r.y + Math.min(r.height / 2, 200);
            const x = r.x + r.width * 0.85;
            const hit = document.elementFromPoint(x, y);
            return { x, y, w: el.getBoundingClientRect().width, pitch: k[1].offsetLeft - k[0].offsetLeft, onHost: hit === host };
        }, STRIP);
        const carry = at.pitch * 0.75;
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
            const f = (x) => ({ x, y: at.y, id: 1, radiusX: 4, radiusY: 4, force: 1 });
            await send("touchStart", [f(at.x)]);
            for (let k = 1; k <= 12; k++) {
                if (k === 4) await page.evaluate(() => window.__swap());
                await send("touchMove", [f(at.x - (carry * k) / 12)]);
                await sleep(25);
            }
            await sleep(300);
            await send("touchEnd", []);
        } else {
            await page.evaluate(async ([s, at, carry]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const inner = window.__inner;
                const touch = (target, type, touches, changed) => { const e = new Event(type, { bubbles: true, composed: true }); Object.defineProperty(e, "touches", { value: touches }); Object.defineProperty(e, "changedTouches", { value: changed }); target.dispatchEvent(e); };
                const f = (x) => ({ clientX: x, clientY: at.y, identifier: 1 });
                el.style.setProperty("scroll-snap-type", "none", "important");
                touch(inner, "touchstart", [f(at.x)], [f(at.x)]);
                for (let i = 1; i <= 12; i++) {
                    if (i === 4) window.__swap();
                    const d = (carry * i) / 12;
                    touch(inner, "touchmove", [f(at.x - d)], [f(at.x - d)]);
                    el.scrollLeft = d;
                    await frame();
                }
                await wait(300);
                touch(inner, "touchend", [], [f(at.x - carry)]);
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
            }, [STRIP, at, carry]);
        }
        await sleep(1300);
        const lifted = await page.evaluate(STATE, STRIP);
        const heard = await page.evaluate(() => window.__heard);
        await page.mouse.move(at.x, at.y);
        await page.mouse.wheel(Math.round(at.pitch), 0);
        await sleep(1300);
        const wheeled = await page.evaluate(STATE, STRIP);
        const r = { cell: "shadow", ...v, errors, synthetic: opt.engine !== "chromium", onHost: at.onHost, heard, lifted, wheeled };
        r.holds = at.onHost && lifted.active === lifted.member && lifted.member !== 0 && wheeled.active === wheeled.member && wheeled.member !== lifted.member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

const STATE = (s) => {
    const el = document.querySelector(s);
    const k = [...el.children];
    const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
    let near = 0;
    for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
    return { x: Math.round(el.scrollLeft), member: near, active: k.findIndex((c) => c.getAttribute("data-state") === "active") };
};


function ctx(browser, v) {
    return browser.newContext({
        viewport: { width: v.w, height: v.w <= 500 ? 844 : 900 },
        deviceScaleFactor: 2,
        colorScheme: v.scheme,
        reducedMotion: v.reduce ? "reduce" : "no-preference",
        hasTouch: true,
        ...(v.w <= 500 && opt.engine === "chromium" ? { isMobile: true } : {}),
    });
}

async function openHero(context, v) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(`${BASE}/?c=carousel-hero&content=none&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
    await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
    await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "center", behavior: "instant" }), STRIP);
    await sleep(600);
    return { page, errors };
}

async function cellStop(browser, v) {
    const context = await ctx(browser, v);
    try {
        const { page, errors } = await openHero(context, v);
        const at = await page.evaluate((s) => {
            const el = document.querySelector(s);
            const k = [...el.children];
            const slot = k[0].firstElementChild ?? k[0];
            const node = document.createElement("div");
            node.setAttribute("data-testid", "stopper");
            node.style.cssText = "position:absolute;inset:0;z-index:5";
            if (getComputedStyle(slot).position === "static") slot.style.position = "relative";
            window.__heard = [];
            for (const t of ["touchend", "touchcancel"]) node.addEventListener(t, (e) => { window.__heard.push(["node", t]); e.stopImmediatePropagation(); }, { passive: true });
            for (const t of ["touchstart", "touchend", "touchcancel"]) el.addEventListener(t, () => window.__heard.push(["strip", t]), { passive: true });
            slot.append(node);
            window.__node = node;
            const r = node.getBoundingClientRect();
            const y = r.y + Math.min(r.height / 2, 200);
            const x = r.x + r.width * 0.85;
            return { x, y, pitch: k[1].offsetLeft - k[0].offsetLeft, onNode: document.elementFromPoint(x, y) === node };
        }, STRIP);
        const carry = at.pitch * 0.75;
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
            const f = (x) => ({ x, y: at.y, id: 1, radiusX: 4, radiusY: 4, force: 1 });
            await send("touchStart", [f(at.x)]);
            for (let k = 1; k <= 12; k++) {
                await send("touchMove", [f(at.x - (carry * k) / 12)]);
                await sleep(25);
            }
            await sleep(300);
            await send("touchEnd", []);
        } else {
            await page.evaluate(async ([s, at, carry]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const node = window.__node;
                const touch = (target, type, touches, changed) => { const e = new Event(type, { bubbles: true, composed: true }); Object.defineProperty(e, "touches", { value: touches }); Object.defineProperty(e, "changedTouches", { value: changed }); target.dispatchEvent(e); };
                const f = (x) => ({ clientX: x, clientY: at.y, identifier: 1 });
                el.style.setProperty("scroll-snap-type", "none", "important");
                touch(node, "touchstart", [f(at.x)], [f(at.x)]);
                for (let i = 1; i <= 12; i++) {
                    const d = (carry * i) / 12;
                    touch(node, "touchmove", [f(at.x - d)], [f(at.x - d)]);
                    el.scrollLeft = d;
                    await frame();
                }
                await wait(300);
                touch(node, "touchend", [], [f(at.x - carry)]);
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
            }, [STRIP, at, carry]);
        }
        await sleep(1300);
        const lifted = await page.evaluate(STATE, STRIP);
        const heard = await page.evaluate(() => window.__heard);
        await page.mouse.move(at.x, at.y);
        await page.mouse.wheel(Math.round(at.pitch), 0);
        await sleep(1300);
        const wheeled = await page.evaluate(STATE, STRIP);
        const r = { cell: "stop", ...v, errors, synthetic: opt.engine !== "chromium", onNode: at.onNode, heard, lifted, wheeled };
        r.holds = at.onNode && lifted.active === lifted.member && lifted.member !== 0 && wheeled.active === wheeled.member && wheeled.member !== lifted.member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellDipMoving(browser, v) {
    const context = await ctx(browser, v);
    try {
        const { page, errors } = await openHero(context, v);
        await page.evaluate((s) => {
            const strip = document.querySelector(s);
            const kids = [...strip.children];
            const t0 = performance.now();
            const rows = [];
            window.__rows = rows;
            window.__t0 = t0;
            const tick = () => {
                const act = kids.findIndex((k) => k.getAttribute("data-state") === "active");
                const frame = kids[act]?.querySelector("[data-moving]");
                rows.push({ t: +(performance.now() - t0).toFixed(1), x: Math.round(strip.scrollLeft), act, mv: frame ? frame.getAttribute("data-moving") : null });
                if (performance.now() - t0 < 1700) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, STRIP);
        await sleep(150);
        const at = await page.evaluate(() => +(performance.now() - window.__t0).toFixed(1));
        if (v.w > 900) await page.click("[data-testid=hero-next]");
        else await page.locator("[data-testid=hero-dock] .pager-dot").nth(1).click();
        await sleep(1650);
        const rows = await page.evaluate(() => window.__rows);
        const after = rows.filter((x) => x.t >= at);
        const x0 = after[0]?.x ?? 0;
        const seatIdx = after.findIndex((x) => Math.abs(x.x - x0) > 1);
        const running = (x) => x.act === 1 && x.mv === "false";
        const beforeSeat = seatIdx < 0 ? after : after.slice(0, seatIdx);
        let starts = 0;
        for (let i = 0; i < after.length; i++) if (running(after[i]) && !(i > 0 && running(after[i - 1]))) starts++;
        const last = rows.at(-1);
        const r = {
            cell: "dipmoving", ...v, errors,
            runningBeforeSeat: beforeSeat.filter(running).length, framesBeforeSeat: beforeSeat.length,
            seated: seatIdx >= 0, starts, atRest: { act: last.act, mv: last.mv },
            trace: after.map((x) => `${x.t}:${x.x}:${x.act}:${x.mv}`).join(" "),
        };
        r.holds = r.seated && r.runningBeforeSeat === 0 && starts === 1 && running(last);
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
            for (const w of opt.widths.split(",").map(Number))
                for (const reduce of [false, true]) {
                    const v = { scheme, w, reduce };
                    for (const [name, f] of [["shadow", cellShadow], ["stop", cellStop], ["dipmoving", cellDipMoving]]) {
                        if (!CELLS.has(name)) continue;
                        try {
                            out.push(await f(browser, v));
                        } catch (e) {
                            out.push({ cell: name, ...v, error: String(e).slice(0, 300) });
                        }
                        console.log(JSON.stringify({ ...out.at(-1), trace: undefined, heard: undefined }));
                    }
                }
    } finally {
        await browser.close().catch(() => {});
        server.close();
    }
    const file = join(opt.out, `${opt.label}.${opt.engine}.json`);
    writeFileSync(file, JSON.stringify({ engine: opt.engine, label: opt.label, dist: DIST, out }, null, 1));
    const by = {};
    for (const r of out) { by[r.cell] ??= [0, 0]; by[r.cell][1]++; if (r.holds) by[r.cell][0]++; }
    console.log(`${opt.label} ${opt.engine}: ${Object.entries(by).map(([c, [h, n]]) => `${c} ${h} of ${n}`).join(", ")} -> ${file}`);
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
});
