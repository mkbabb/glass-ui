// witness-c3.mjs --dist <dist> --engine chromium|webkit --label <name> [--cells hand,shadow] [--widths 1440,390] [--schemes light,dark]
// The round 3 critic's cell `hand`, on the lane's harness hero (c=carousel-hero&content=none).
// Two fingers come down on the slide on show, 120 px apart, and carry the strip 0.25 of a
// pitch together. The first finger lifts; the second carries the strip on to 0.75 of a pitch
// (past the middle of the next slide) and holds there 400 ms, then lifts. Every frame reads
// the active member. Holds when the active member does not change while a finger is on the
// strip (the row's "under a finger the Carousel commits nothing"), and the strip comes to
// rest with the member it rests on active.
// Chromium sends a real two-point CDP touch. WebKit gets the touch events in the page with
// identifiers and changed fingers, the strip carried by script with its snap off, then
// scrolled smooth to the nearest member, as the lane's WebKit cells do.
// One browser per run, a context per cell, each closed in `finally`; the server is stopped
// in `finally`.
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", engine: "chromium", label: "x", cells: "hand,shadow", widths: "1440,390", schemes: "light,dark" };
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
async function cellHand(browser, v) {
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
            const r = el.getBoundingClientRect();
            const y = r.y + Math.min(r.height / 2, 200);
            window.__t0 = performance.now();
            window.__rows = [];
            window.__marks = [];
            const tick = () => {
                window.__rows.push({ t: +(performance.now() - window.__t0).toFixed(1), x: Math.round(el.scrollLeft), act: k.findIndex((c) => c.getAttribute("data-state") === "active") });
                if (performance.now() - window.__t0 < 5000) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            const a = r.x + r.width * 0.55;
            return { y, a, b: a + 120, w: r.width, pitch: k[1].offsetLeft - k[0].offsetLeft, onStrip: el.contains(document.elementFromPoint(a, y)) && el.contains(document.elementFromPoint(a + 120, y)) };
        }, STRIP);
        const mark = (m) => page.evaluate((m) => window.__marks.push([m, +(performance.now() - window.__t0).toFixed(1)]), m);
        const first = at.pitch * 0.25;
        const total = at.pitch * 0.75;
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
            const f = (id, x) => ({ x, y: at.y, id, radiusX: 4, radiusY: 4, force: 1 });
            await mark("down");
            await send("touchStart", [f(1, at.a)]);
            await send("touchStart", [f(1, at.a), f(2, at.b)]);
            for (let k = 1; k <= 6; k++) {
                const d = (first * k) / 6;
                await send("touchMove", [f(1, at.a - d), f(2, at.b - d)]);
                await sleep(25);
            }
            // CDP lifts a finger by a move that lists only the fingers still down.
            await mark("first-up");
            await send("touchMove", [f(2, at.b - first)]);
            for (let k = 1; k <= 10; k++) {
                const d = first + ((total - first) * k) / 10;
                await send("touchMove", [f(2, at.b - d)]);
                await sleep(25);
            }
            await sleep(400);
            await mark("second-up");
            await send("touchEnd", []);
        } else {
            await page.evaluate(async ([s, at, first, total]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const node = document.elementFromPoint(at.a, at.y);
                const touch = (target, type, touches, changed) => { const e = new Event(type, { bubbles: true }); Object.defineProperty(e, "touches", { value: touches }); Object.defineProperty(e, "changedTouches", { value: changed }); target.dispatchEvent(e); };
                const f = (identifier, x) => ({ clientX: x, clientY: at.y, identifier });
                const mark = (m) => window.__marks.push([m, +(performance.now() - window.__t0).toFixed(1)]);
                el.style.setProperty("scroll-snap-type", "none", "important");
                mark("down");
                touch(node, "touchstart", [f(1, at.a)], [f(1, at.a)]);
                touch(node, "touchstart", [f(1, at.a), f(2, at.b)], [f(2, at.b)]);
                for (let i = 1; i <= 6; i++) {
                    const d = (first * i) / 6;
                    touch(node, "touchmove", [f(1, at.a - d), f(2, at.b - d)], [f(1, at.a - d), f(2, at.b - d)]);
                    el.scrollLeft = d;
                    await frame();
                }
                mark("first-up");
                touch(node, "touchend", [f(2, at.b - first)], [f(1, at.a - first)]);
                for (let i = 1; i <= 10; i++) {
                    const d = first + ((total - first) * i) / 10;
                    touch(node, "touchmove", [f(2, at.b - d)], [f(2, at.b - d)]);
                    el.scrollLeft = d;
                    await frame();
                }
                await wait(400);
                mark("second-up");
                touch(node, "touchend", [], [f(2, at.b - total)]);
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
            }, [STRIP, at, first, total]);
        }
        await sleep(1500);
        const rows = await page.evaluate(() => window.__rows);
        const marks = Object.fromEntries(await page.evaluate(() => window.__marks));
        const down = rows.filter((r) => r.t >= marks.down && r.t < marks["second-up"]);
        const changes = rows.filter((x, i) => i > 0 && x.act !== rows[i - 1].act).map((x) => ({ t: x.t, act: x.act, x: x.x }));
        const underFinger = changes.filter((c) => c.t >= marks.down && c.t < marks["second-up"]);
        const last = rows.at(-1);
        const member = Math.round(last.x / at.pitch);
        const atMark = (m) => rows.filter((r) => r.t <= marks[m]).at(-1)?.x ?? null;
        const xs = { down: atMark("down"), firstUp: atMark("first-up"), secondUp: atMark("second-up"), max: Math.max(...down.map((x) => x.x)) };
        const r = { cell: "hand", ...v, errors, synthetic: opt.engine !== "chromium", onStrip: at.onStrip, pitch: at.pitch, marks, xs, underFinger, changes, rest: { x: last.x, member, act: last.act }, heldActs: [...new Set(down.map((x) => x.act))] };
        r.moved = xs.max - (xs.down ?? 0) > at.pitch * 0.55;
        r.holds = at.onStrip && r.moved && underFinger.length === 0 && last.act === member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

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
                    for (const [name, f] of [["hand", cellHand], ["shadow", cellShadow]]) {
                        if (!CELLS.has(name)) continue;
                        try {
                            out.push(await f(browser, v));
                        } catch (e) {
                            out.push({ cell: name, ...v, error: String(e).slice(0, 300) });
                        }
                        console.log(JSON.stringify(out.at(-1)));
                    }
                }
    } finally {
        await browser.close().catch(() => {});
        server.close();
    }
    const file = join(HERE, "..", "readings", `${opt.label}.${opt.engine}.json`);
    writeFileSync(file, JSON.stringify({ engine: opt.engine, label: opt.label, dist: DIST, out }, null, 1));
    console.log(`${opt.label} ${opt.engine}: ${out.filter((r) => r.holds).length} of ${out.length} hold -> ${file}`);
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
});
