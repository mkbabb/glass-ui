// witness3.mjs --dist <dist> --engine chromium|webkit --label <name> [--cells thumb,thumb2,swap2,reverse]
//   [--widths 1440,390] [--schemes light,dark]
// Round 3's films of a second finger, on the lane's harness hero. The cells `thumb`, `thumb2`
// and `reverse` are the round 2 critic's (critique-r2/witness2.mjs), copied unchanged;
// `swap2` is this round's. It serves the built tree from this process (stopped in
// `finally`), opens one browser, and a context per cell, each closed in `finally`. Cells:
//   thumb    a second finger rests on the page above the strip (the hero's top-left corner),
//            then a finger on the strip carries it 0.75 of its width, holds 300 ms and lifts,
//            then the resting finger lifts. Then a wheel of one pitch. Chromium sends a real
//            two-point touch over CDP. WebKit cannot, so it gets the touch events in the page:
//            `touches` lists both fingers, as a browser lists every finger on the screen, and
//            the strip is carried by script with its snap off, then scrolled smooth to the
//            nearest member. Holds when the strip rests on a member with that member active
//            after the lift, and again after the wheel.
//   thumb2   the same, with the resting finger put down during the carry, before the lift.
//   swap2    two fingers on the two halves of the slide on show, each half keyed on the slot's
//            `moving` (`swap=2`), so both touched nodes leave the strip as it moves. (A finger
//            on a neighbour slide touches no slide node: the neighbours are inert, and the
//            touch goes to the strip.) Both carry the strip 0.75 of a pitch, hold 300 ms, and
//            lift one after the other, the first finger down first. Then a wheel of one pitch.
//            Chromium: a real two-point CDP touch. WebKit: the events in the page, each sent
//            to its finger's own node with `touches` and `changedTouches` as a browser lists
//            them. Holds as `thumb` does, and only when both fingers landed on the halves.
//   reverse  (Chromium) one finger carries the strip 0.8 of its width forward over 300 ms,
//            then 0.2 back in 36 ms and lifts at once: a flick back. Each frame reads the
//            active member. Holds when no member the strip does not rest on shows as active
//            after the lift (`--fwd` and `--back` set the two carries).
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const opt = { dist: "", engine: "chromium", label: "x", cells: "thumb,thumb2,swap2,reverse", widths: "1440,390", schemes: "light,dark" };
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
async function open(browser, v, query = "c=carousel-hero&content=none") {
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
    await page.goto(`${BASE}/?${query}&scheme=${v.scheme}`, { waitUntil: "load", timeout: 45000 });
    await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
    await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "center", behavior: "instant" }), STRIP);
    await sleep(600);
    // Every touch event the window sees, with how many fingers it lists and where it went.
    await page.evaluate((s) => {
        const strip = document.querySelector(s);
        window.__t0 = performance.now();
        window.__log = [];
        for (const t of ["touchstart", "touchend", "touchcancel"])
            window.addEventListener(t, (e) => window.__log.push([t, +(performance.now() - window.__t0).toFixed(1), e.touches.length, !!strip?.contains(e.target)]), { capture: true, passive: true });
    }, STRIP);
    return { context, page, errors };
}

const STATE = (s) => {
    const el = document.querySelector(s);
    const k = [...el.children];
    const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
    let near = 0;
    for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
    return { x: Math.round(el.scrollLeft), member: near, active: k.findIndex((c) => c.getAttribute("data-state") === "active") };
};

async function box(page) {
    return page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, STRIP);
}

async function cellThumb(browser, v, late) {
    const { context, page, errors } = await open(browser, v);
    try {
        const b = await box(page);
        const y = b.y + Math.min(b.h / 2, 200);
        // The resting finger: the page's top-left corner, above the strip.
        const thumb = { x: 6, y: 6, id: 2, radiusX: 4, radiusY: 4, force: 1 };
        const outside = await page.evaluate(([x, y, s]) => !document.querySelector(s).contains(document.elementFromPoint(x, y)), [thumb.x, thumb.y, STRIP]);
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
            const from = b.x + b.w * 0.85;
            const to = from - b.w * 0.75;
            const finger = (x) => ({ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 });
            if (!late) await send("touchStart", [thumb]);
            await send("touchStart", late ? [finger(from)] : [thumb, finger(from)]);
            for (let k = 1; k <= 12; k++) {
                const x = from + ((to - from) * k) / 12;
                if (late && k === 6) await send("touchStart", [finger(x), thumb]);
                await send("touchMove", late && k < 6 ? [finger(x)] : [thumb, finger(x)]);
                await sleep(25);
            }
            await sleep(300);
            // The finger on the strip lifts; the resting finger stays.
            await send("touchMove", [thumb]);
            await sleep(60);
            await send("touchEnd", []);
        } else {
            await page.evaluate(async ([s, late]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const node = k[0].firstElementChild ?? k[0];
                const top = document.elementFromPoint(6, 6) ?? document.body;
                const thumb = { clientX: 6, clientY: 6, identifier: 2 };
                // `touches` lists every finger on the screen and `changedTouches` the one that
                // changed, as a browser's touch events do.
                const touch = (target, type, touches, changed) => { const e = new Event(type, { bubbles: true }); Object.defineProperty(e, "touches", { value: touches }); Object.defineProperty(e, "changedTouches", { value: changed }); target.dispatchEvent(e); };
                const down = { clientX: 600, clientY: 300, identifier: 1 };
                el.style.setProperty("scroll-snap-type", "none", "important");
                if (!late) touch(top, "touchstart", [thumb], [thumb]);
                touch(node, "touchstart", late ? [down] : [thumb, down], [down]);
                const goal = Math.round(0.75 * el.clientWidth);
                for (let i = 1; i <= 12; i++) {
                    const x = (goal * i) / 12;
                    const f = { clientX: 600 - x, clientY: 300, identifier: 1 };
                    if (late && i === 6) touch(top, "touchstart", [f, thumb], [thumb]);
                    touch(node, "touchmove", late && i < 6 ? [f] : [thumb, f], [f]);
                    el.scrollLeft = x;
                    await frame();
                }
                await wait(300);
                touch(node, "touchend", [thumb], [{ clientX: 600 - goal, clientY: 300, identifier: 1 }]);
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(60);
                touch(top, "touchend", [], [thumb]);
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
            }, [STRIP, late]);
        }
        await sleep(1300);
        const lifted = await page.evaluate(STATE, STRIP);
        const log = await page.evaluate(() => window.__log);
        await page.mouse.move(b.x + b.w / 2, y);
        const pitch = await page.evaluate((s) => { const k = [...document.querySelector(s).children]; return k[1].offsetLeft - k[0].offsetLeft; }, STRIP);
        await page.mouse.wheel(Math.round(pitch), 0);
        await sleep(1300);
        const wheeled = await page.evaluate(STATE, STRIP);
        const r = { cell: late ? "thumb2" : "thumb", ...v, errors, synthetic: opt.engine !== "chromium", outside, log, lifted, wheeled };
        r.holds = lifted.active === lifted.member && wheeled.active === wheeled.member && wheeled.member !== lifted.member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellReverse(browser, v) {
    const { context, page, errors } = await open(browser, v);
    try {
        const b = await box(page);
        const y = b.y + Math.min(b.h / 2, 200);
        await page.evaluate((s) => {
            const strip = document.querySelector(s);
            const kids = [...strip.children];
            const rows = [];
            window.__rows = rows;
            const t0 = window.__t0;
            const tick = () => {
                rows.push({ t: +(performance.now() - t0).toFixed(1), x: Math.round(strip.scrollLeft), act: kids.findIndex((k) => k.getAttribute("data-state") === "active") });
                if (performance.now() - t0 < 4000) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, STRIP);
        const cdp = await context.newCDPSession(page);
        const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
        const from = b.x + b.w * 0.85;
        const fwd = from - b.w * Number(opt.fwd ?? 0.8);
        const back = fwd + b.w * Number(opt.back ?? 0.2);
        await touch("touchStart", from);
        for (let k = 1; k <= 10; k++) { await touch("touchMove", from + ((fwd - from) * k) / 10); await sleep(30); }
        for (let k = 1; k <= 3; k++) { await touch("touchMove", fwd + ((back - fwd) * k) / 3); await sleep(12); }
        await touch("touchEnd", back);
        await sleep(1600);
        const rows = await page.evaluate(() => window.__rows);
        const log = await page.evaluate(() => window.__log);
        const up = log.findLast((x) => x[0] === "touchend")?.[1] ?? 0;
        const pitch = await page.evaluate((s) => { const k = [...document.querySelector(s).children]; return k[1].offsetLeft - k[0].offsetLeft; }, STRIP);
        const held = rows.filter((r) => r.t < up);
        const after = rows.filter((r) => r.t >= up);
        const seq = [];
        for (const r of after) if (seq.at(-1)?.act !== r.act) seq.push({ t: +(r.t - up).toFixed(1), act: r.act, x: r.x });
        const last = rows.at(-1);
        const r = {
            cell: "reverse", ...v, errors, pitch,
            atLift: held.at(-1) ? { x: held.at(-1).x, act: held.at(-1).act, pos: +(held.at(-1).x / pitch).toFixed(3) } : null,
            heldActs: [...new Set(held.map((x) => x.act))],
            afterLift: seq, rest: { x: last.x, act: last.act, pos: +(last.x / pitch).toFixed(3) },
        };
        // A flash: after the lift the strip shows as active a member it does not rest on.
        // `changes` counts every change of the active member from the touch down to rest.
        r.flash = seq.some((x) => x.act !== last.act);
        r.changes = rows.filter((x, i) => i > 0 && x.act !== rows[i - 1].act).map((x) => ({ t: +(x.t - up).toFixed(1), act: x.act }));
        r.holds = !r.flash;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

async function cellSwap2(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=carousel-hero&content=none&swap=2");
    try {
        const b = await box(page);
        await page.evaluate((s) => {
            window.__swaps = 0;
            new MutationObserver((m) => { for (const r of m) window.__swaps += r.removedNodes.length; }).observe(document.querySelector(s), { childList: true, subtree: true });
        }, STRIP);
        // The two fingers: the middles of the two halves of the slide on show, each its own
        // node keyed on the slot's `moving`. Each half logs the touch events it receives,
        // which a node out of the document no longer passes to the window.
        const at = await page.evaluate(([s]) => {
            const el = document.querySelector(s);
            const k = [...el.children];
            const na = k[0].querySelector("[data-testid=hero-swap-a]");
            const nb = k[0].querySelector("[data-testid=hero-swap-b]");
            const ra = na.getBoundingClientRect();
            const rb = nb.getBoundingClientRect();
            const y = ra.y + ra.height / 2;
            const a = ra.x + ra.width / 2;
            const b = rb.x + rb.width / 2;
            const hit = (x) => document.elementFromPoint(x, y);
            window.__nodeLog = [];
            for (const [name, node] of [["a", na], ["b", nb]])
                for (const t of ["touchstart", "touchend", "touchcancel"])
                    node.addEventListener(t, (e) => window.__nodeLog.push([name, t, +(performance.now() - window.__t0).toFixed(1), e.touches.length, node.isConnected]), { passive: true });
            return { a, b, y, pitch: k[1].offsetLeft - k[0].offsetLeft, onSwapped: hit(a) === na && hit(b) === nb };
        }, [STRIP]);
        const carry = at.pitch * 0.75;
        let left = null;
        if (opt.engine === "chromium") {
            const cdp = await context.newCDPSession(page);
            const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
            const f = (id, x) => ({ x, y: at.y, id, radiusX: 4, radiusY: 4, force: 1 });
            await send("touchStart", [f(1, at.a)]);
            await send("touchStart", [f(1, at.a), f(2, at.b)]);
            for (let k = 1; k <= 12; k++) {
                const d = (carry * k) / 12;
                await send("touchMove", [f(1, at.a - d), f(2, at.b - d)]);
                await sleep(25);
            }
            await sleep(300);
            // The first finger lifts; the second stays, then lifts.
            await send("touchMove", [f(2, at.b - carry)]);
            await sleep(60);
            await send("touchEnd", []);
        } else {
            left = await page.evaluate(async ([s, at, carry]) => {
                const el = document.querySelector(s);
                const k = [...el.children];
                const off = (i) => k[i].offsetLeft - k[0].offsetLeft;
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const na = k[0].querySelector("[data-testid=hero-swap-a]");
                const nb = k[0].querySelector("[data-testid=hero-swap-b]");
                const touch = (target, type, touches, changed) => { const e = new Event(type, { bubbles: true }); Object.defineProperty(e, "touches", { value: touches }); Object.defineProperty(e, "changedTouches", { value: changed }); target.dispatchEvent(e); };
                const f = (identifier, x) => ({ clientX: x, clientY: at.y, identifier });
                el.style.setProperty("scroll-snap-type", "none", "important");
                touch(na, "touchstart", [f(1, at.a)], [f(1, at.a)]);
                touch(nb, "touchstart", [f(1, at.a), f(2, at.b)], [f(2, at.b)]);
                for (let i = 1; i <= 12; i++) {
                    const d = (carry * i) / 12;
                    touch(na, "touchmove", [f(1, at.a - d), f(2, at.b - d)], [f(1, at.a - d)]);
                    touch(nb, "touchmove", [f(1, at.a - d), f(2, at.b - d)], [f(2, at.b - d)]);
                    el.scrollLeft = d;
                    await frame();
                }
                await wait(300);
                const gone = [!na.isConnected, !nb.isConnected];
                touch(na, "touchend", [f(2, at.b - carry)], [f(1, at.a - carry)]);
                let near = 0;
                for (let i = 0; i < k.length; i++) if (Math.abs(off(i) - el.scrollLeft) < Math.abs(off(near) - el.scrollLeft)) near = i;
                el.scrollTo({ left: off(near), behavior: "smooth" });
                await wait(60);
                touch(nb, "touchend", [], [f(2, at.b - carry)]);
                await wait(900);
                el.style.removeProperty("scroll-snap-type");
                return gone;
            }, [STRIP, at, carry]);
        }
        await sleep(1300);
        const lifted = await page.evaluate(STATE, STRIP);
        const swaps = await page.evaluate(() => window.__swaps);
        const log = await page.evaluate(() => window.__log);
        const nodeLog = await page.evaluate(() => window.__nodeLog);
        await page.mouse.move(b.x + b.w / 2, at.y);
        await page.mouse.wheel(Math.round(at.pitch), 0);
        await sleep(1300);
        const wheeled = await page.evaluate(STATE, STRIP);
        const r = { cell: "swap2", ...v, errors, synthetic: opt.engine !== "chromium", onSwapped: at.onSwapped, swaps, left, log, nodeLog, lifted, wheeled };
        // A cell whose fingers did not land on the two halves reads nothing.
        r.holds = at.onSwapped && lifted.active === lifted.member && wheeled.active === wheeled.member && wheeled.member !== lifted.member;
        return r;
    } finally {
        await context.close().catch(() => {});
    }
}

// sizes: a reading for the sites, not a row's witness. The box of a one-of-three
// ToggleGroup's item and the page's `--ui-scale`, at 1440 and 390; `open()` gives every
// context a touch screen, so both widths read under a touch pointer (`read.coarse`).
async function cellSizes(browser, v) {
    const { context, page, errors } = await open(browser, v, "c=rows-toggle");
    try {
        await page.waitForSelector("[data-testid=t-day]", { timeout: 15000 });
        await sleep(500);
        const read = await page.evaluate(() => {
            const item = document.querySelector("[data-testid=t-evening]");
            const r = item.getBoundingClientRect();
            const cs = getComputedStyle(item);
            return {
                coarse: matchMedia("(pointer: coarse)").matches,
                scale: getComputedStyle(document.documentElement).getPropertyValue("--ui-scale").trim(),
                item: { h: +r.height.toFixed(2), w: +r.width.toFixed(2), pad: cs.paddingInlineStart, font: cs.fontSize },
            };
        });
        return { cell: "sizes", ...v, errors, read, holds: true };
    } finally {
        await context.close().catch(() => {});
    }
}

async function main() {
    const server = await serve();
    BASE = `http://127.0.0.1:${server.address().port}`;
    const browser = await pw[opt.engine].launch({ headless: true });
    const out = [];
    const run = async (name, f) => {
        try {
            out.push(await f());
        } catch (e) {
            out.push({ cell: name, error: String(e).slice(0, 300) });
        }
        const { log, ...brief } = out.at(-1);
        console.log(JSON.stringify(brief));
    };
    try {
        for (const scheme of opt.schemes.split(","))
            for (const w of opt.widths.split(",").map(Number))
                for (const reduce of [false, true]) {
                    const v = { scheme, w, reduce };
                    if (CELLS.has("thumb")) await run("thumb", () => cellThumb(browser, v, false));
                    if (CELLS.has("thumb2")) await run("thumb2", () => cellThumb(browser, v, true));
                    if (CELLS.has("swap2")) await run("swap2", () => cellSwap2(browser, v));
                    if (CELLS.has("sizes") && !v.reduce) await run("sizes", () => cellSizes(browser, v));
                    if (CELLS.has("reverse") && opt.engine === "chromium") await run("reverse", () => cellReverse(browser, v));
                }
    } finally {
        await browser.close().catch(() => {});
        server.close();
    }
    const file = join(HERE, "..", "..", "readings", "rows-head", `${opt.label}.${opt.engine}.json`);
    writeFileSync(file, JSON.stringify({ engine: opt.engine, label: opt.label, dist: DIST, out }, null, 1));
    console.log(`${opt.label} ${opt.engine}: ${out.filter((r) => r.holds).length} of ${out.length} hold -> ${file}`);
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
});
