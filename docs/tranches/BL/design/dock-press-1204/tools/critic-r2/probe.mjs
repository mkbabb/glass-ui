// probe.mjs <chromium|webkit> <out.json> <tree,...> <set>: the critic's round-2 cells. The build's
// probe-r2.mjs with its cells re-read and new ones:
//   touch-off      a touch on Origin (which folds the dock in its pointerdown), dragged 300 px down
//                  off the dock and lifted (CDP touch, Chromium only)
//   touch-dragout  fourier's dock opened by a tap; a touch on the theme seat dragged 320 px down
//                  and lifted; then a fold (Chromium only)
//   close-fold     tap the seal, tap Sections, tap the page beside the menu (closing it through
//                  its layer); then wait for the dock's own fold, whatever starts it
//   scroll-fold    the same, then the page scrolls 300 px
//   mouse-pdr      a desk mouse: press Sections, drag onto Equation, release there (the pick folds)
// One browser per run, one context per cell, each closed in a finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, set = "main"] = process.argv.slice(2);
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204/trees";
const trees = treesArg.split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const VP = { p: { width: 390, height: 844 }, l: { width: 844, height: 390 }, d: { width: 1280, height: 720 } };
const SECTIONS = ["paper", "visualize", "gallery", "equation", "morph"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const C = (o) => ({ motion: "full", scheme: "light", ...o });

function cellsFor(which) {
    const c = [];
    const cr = engine === "chromium";
    if (which === "c2" || which === "c2short") {
        const full = which === "c2";
        for (const vp of ["p", "l"]) for (const section of ["equation", "paper"]) c.push(C({ kind: "pick", section, vp }));
        for (const vp of ["p", "l"]) c.push(C({ kind: "pick", section: "equation", vp, motion: "reduce", scheme: "dark" }));
        if (full) c.push(C({ kind: "pick", section: "visualize", vp: "p", motion: "reduce" }), C({ kind: "pick", section: "visualize", vp: "l", scheme: "dark" }));
        for (const vp of ["p", "l"]) c.push(C({ kind: "keys", section: "equation", vp, motion: "reduce", scheme: "dark" }));
        for (const vp of full ? ["p", "l"] : ["p"]) c.push(C({ kind: "select", vp }));
        for (const kind of ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"]) c.push(C({ kind, vp: "p" }));
        c.push(C({ kind: "off", vp: "d" }), C({ kind: "up", vp: "p" }), C({ kind: "up-mouse", vp: "d" }), C({ kind: "dragout", vp: "d" }));
        if (cr) c.push(C({ kind: "hold", vp: "p" }));
        if (cr) for (const vp of ["p", "l"]) c.push(C({ kind: "touch-off", vp }));
        if (cr) c.push(C({ kind: "touch-off", vp: "p", motion: "reduce", scheme: "dark" }));
        if (cr) c.push(C({ kind: "touch-dragout", vp: "p" }));
        for (const vp of full ? ["p", "l"] : ["p"]) c.push(C({ kind: "close-press", vp }));
        for (const vp of full ? ["p", "l"] : ["p"]) c.push(C({ kind: "idle-open", vp, collapse: "open" }));
        if (full) c.push(C({ kind: "idle-open", vp: "p", collapse: "open", motion: "reduce", scheme: "dark" }));
        c.push(C({ kind: "mouse-pdr", vp: "d" }), C({ kind: "mouse-pdr", vp: "d", nofold: true, scheme: "dark" }));
        return c;
    }
    if (which === "c2mini") {
        for (const vp of ["p", "l"]) c.push(C({ kind: "pick", section: "equation", vp }));
        c.push(C({ kind: "pick", section: "paper", vp: "p", motion: "reduce", scheme: "dark" }));
        c.push(C({ kind: "keys", section: "equation", vp: "p", motion: "reduce", scheme: "dark" }));
        c.push(C({ kind: "select", vp: "p" }), C({ kind: "k-fold-mouse", vp: "p" }), C({ kind: "off", vp: "d" }));
        c.push(C({ kind: "close-press", vp: "p" }), C({ kind: "idle-open", vp: "p", collapse: "open" }));
        if (cr) c.push(C({ kind: "hold", vp: "p" }), C({ kind: "touch-off", vp: "p" }));
        c.push(C({ kind: "mouse-pdr", vp: "d" }));
        return c;
    }
    if (which === "vert") {
        for (const vp of ["p", "l"]) c.push(C({ kind: "touch-off", vp, orient: "vertical" }));
        c.push(C({ kind: "k-fold-touch", vp: "p", orient: "vertical" }), C({ kind: "k-ordinary", vp: "p", orient: "vertical" }));
        return c;
    }
    if (which === "new") {
        if (cr) for (const vp of ["p", "l"]) c.push(C({ kind: "touch-off", vp }));
        if (cr) c.push(C({ kind: "touch-dragout", vp: "p" }));
        c.push(C({ kind: "close-press", vp: "p" }), C({ kind: "idle-open", vp: "p", collapse: "open" }), C({ kind: "mouse-pdr", vp: "d", nofold: true }));
        return c;
    }
    throw new Error("unknown set " + which);
}

async function run(browser, tree, cell) {
    const dist = join(L, tree, "slim-dist");
    const touch = !["off", "off-long", "up-mouse", "dragout", "mouse-pdr"].includes(cell.kind);
    const ctx = await browser.newContext({
        viewport: VP[cell.vp],
        hasTouch: touch,
        isMobile: touch,
        reducedMotion: cell.motion === "reduce" ? "reduce" : "no-preference",
        colorScheme: cell.scheme,
    });
    try {
        const page = await ctx.newPage();
        await page.route("http://slim.local/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        const keep = cell.kind.startsWith("k-") || ["off", "off-long", "hold", "up", "up-mouse", "touch-off"].includes(cell.kind);
        const mode = keep ? "keepalive" : cell.kind === "select" ? "select" : "fourier";
        const on = cell.kind.startsWith("up") ? "&on=up" : "";
        const extra = (cell.nofold ? "" : "&fold") + (cell.collapse ? `&collapse=${cell.collapse}` : "") + (cell.orient ? `&orient=${cell.orient}` : "");
        await page.goto(`http://slim.local/slim/index.html?mode=${mode}${extra}&scheme=${cell.scheme}${on}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        const err = await page.evaluate(() => window.__error ?? null);
        if (err) throw new Error(err);

        const r = { tree, ...cell, coarse: await page.evaluate(() => window.__log.coarse) };
        r.dark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
        const now = () => page.evaluate(() => performance.now());
        const dockState = () =>
            page.evaluate(() => {
                const d = document.querySelector("[data-testid=dock]");
                return { open: d.classList.contains("expanded"), morphing: d.hasAttribute("data-morphing") };
            });
        const until = async (pred, cap) => {
            const t0 = Date.now();
            while (Date.now() - t0 < cap) {
                if (pred(await dockState())) return true;
                await sleep(40);
            }
            return false;
        };
        const centre = async (selector) => {
            const b = await page.locator(selector).first().boundingBox();
            if (!b) throw new Error(`no box: ${selector}`);
            return [b.x + b.width / 2, b.y + b.height / 2];
        };
        const tap = async (selector) => {
            const [x, y] = await centre(selector);
            await page.touchscreen.tap(x, y);
        };
        const settleOpen = async () => {
            r.opened = await until((s) => s.open && !s.morphing, 4000);
            await sleep(900);
        };
        const settleFold = async () => {
            r.folded = await until((s) => !s.open, 4000);
            await until((s) => !s.morphing, 4000);
            await sleep(400);
        };
        const eventsSince = (t) =>
            page.evaluate((t0) => window.__log.events.filter((e) => e.t >= t0).map((e) => ({ ...e, t: +(e.t - t0).toFixed(1) })), t);
        const readAfter = async (seat) => {
            r.after = await page.evaluate((s) => window.__measure(s), seat);
            await sleep(1500);
            r.later = await page.evaluate((s) => window.__measure(s), seat);
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        };

        if (cell.kind === "pick" || cell.kind === "select") {
            await tap("[data-testid=dock]");
            await settleOpen();
            const t0 = await now();
            await tap("[data-testid=sections]");
            await page.waitForSelector(cell.kind === "pick" ? "[role=menu]" : "[role=listbox]", { state: "visible", timeout: 4000 });
            await sleep(500);
            const opening = await eventsSince(t0);
            r.openClick = opening.find((e) => e.type === "click") ?? null;
            const section = cell.kind === "pick" ? cell.section : "month";
            await tap(cell.kind === "pick" ? `[role=menuitem][data-section=${section}]` : `[role=option][data-section=${section}]`);
            await settleFold();
            await readAfter("sections");
        } else if (cell.kind === "keys") {
            await page.keyboard.press("Tab");
            await settleOpen();
            const f = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
            if (f === "home") await page.keyboard.press("ArrowRight");
            const g = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
            if (g !== "sections") {
                r.focusedByScript = true;
                await page.evaluate(() => document.querySelector("[data-testid=sections]").focus());
            }
            await page.keyboard.press("Enter");
            await page.waitForSelector("[role=menu]", { state: "visible", timeout: 4000 });
            await sleep(400);
            for (let i = 0; i < SECTIONS.indexOf(cell.section); i++) await page.keyboard.press("ArrowDown");
            await page.keyboard.press("Enter");
            await settleFold();
            await readAfter("sections");
        } else if (cell.kind === "k-ordinary" || cell.kind === "k-fold-touch" || cell.kind === "k-fold-mouse") {
            await sleep(300);
            const seat = cell.kind === "k-ordinary" ? "other" : "origin";
            if (cell.kind === "k-fold-mouse") {
                const [x, y] = await centre(`[data-testid=${seat}]`);
                await page.mouse.move(x, y);
                await page.mouse.down();
                await sleep(60);
                r.midPress = await page.evaluate((s) => window.__measure(s), seat);
                await page.mouse.up();
            } else {
                await tap(`[data-testid=${seat}]`);
            }
            await sleep(1900);
            r.after = await page.evaluate((s) => window.__measure(s), seat);
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "k-cancel") {
            await sleep(300);
            r.midPress = await page.evaluate(async () => {
                const origin = document.querySelector("[data-testid=origin]");
                const b = origin.getBoundingClientRect();
                const init = { bubbles: true, composed: true, cancelable: true, button: 0, pointerId: 7, pointerType: "touch", isPrimary: true, clientX: b.left + 8, clientY: b.top + 8 };
                origin.dispatchEvent(new PointerEvent("pointerdown", init));
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const m = window.__measure("origin");
                origin.dispatchEvent(new PointerEvent("pointercancel", init));
                return m;
            });
            await sleep(1900);
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "off" || cell.kind === "off-long") {
            // A mouse press on Origin folds the dock in its pointerdown (the keepalive case the
            // guard exists for); the button is dragged 300 px below the dock and released there.
            await sleep(300);
            const [x, y] = await centre("[data-testid=origin]");
            await page.mouse.move(x, y);
            const t0 = await now();
            await page.mouse.down();
            await sleep(80);
            r.midPress = await page.evaluate(() => window.__measure("origin"));
            await page.mouse.move(x, y + 300, { steps: 6 });
            await page.mouse.up();
            await sleep(1900);
            if (cell.kind === "off-long") {
                // The dock the release reopened folds again on its idle window; read after it.
                r.atRelease = await page.evaluate(() => window.__measure("origin"));
                r.refolded = await until((s) => !s.open, 9000);
                await until((s) => !s.morphing, 4000);
                await sleep(1900);
            }
            r.releaseEvents = (await eventsSince(t0)).filter((e) => e.type !== "pointerdown");
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "dragout") {
            // A mouse press on the theme seat of an open dock, dragged 320 px below it and
            // released there; then a fold.
            await page.mouse.move(5, 700);
            const [dx, dy] = await centre("[data-testid=dock]");
            await page.mouse.move(dx, dy, { steps: 4 });
            await settleOpen();
            const [x, y] = await centre("[data-testid=theme]");
            await page.mouse.move(x, y, { steps: 2 });
            const t0 = await now();
            await page.mouse.down();
            await page.mouse.move(x, y + 320, { steps: 6 });
            await page.mouse.up();
            await sleep(100);
            r.releaseEvents = await eventsSince(t0);
            await page.evaluate(() => window.__dock.collapse());
            await settleFold();
            await readAfter("theme");
        } else if (cell.kind === "hold") {
            // A touch on Origin (which folds the dock in its pointerdown) held still 900 ms,
            // then lifted. Chromium only (CDP touch events).
            await sleep(300);
            const [x, y] = await centre("[data-testid=origin]");
            const cdp = await ctx.newCDPSession(page);
            const t0 = await now();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            await sleep(900);
            r.midPress = await page.evaluate(() => window.__measure("origin"));
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(1900);
            r.releaseEvents = (await eventsSince(t0)).filter((e) => e.type !== "pointerdown");
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "touch-off") {
            // A touch on Origin (which folds the dock in its pointerdown), dragged 300 px down
            // off the dock in six moves and lifted. The run's touch-action (pan-x) refuses a
            // vertical pan, so the engine sends a pointerup, aimed by implicit capture.
            await sleep(300);
            const [x, y] = await centre("[data-testid=origin]");
            const cdp = await ctx.newCDPSession(page);
            const t0 = await now();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            await sleep(80);
            r.midPress = await page.evaluate(() => window.__measure("origin"));
            for (let i = 1; i <= 6; i++) {
                const p = cell.orient === "vertical" ? { x: x + 50 * i, y } : { x, y: y + 50 * i };
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [p] });
                await sleep(30);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(1900);
            r.releaseEvents = (await eventsSince(t0)).filter((e) => e.type !== "pointerdown");
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.otherAfter = await page.evaluate(() => window.__measure("other"));
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
            // A tap on Other now: does it take the press, or is it dead?
            await tap("[data-testid=other]");
            await sleep(600);
            r.marksAfterOtherTap = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "touch-dragout") {
            // fourier's dock opened by a tap; a touch on the theme seat dragged 320 px down and
            // lifted; then a fold.
            await tap("[data-testid=dock]");
            await settleOpen();
            const [x, y] = await centre("[data-testid=theme]");
            const cdp = await ctx.newCDPSession(page);
            const t0 = await now();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            await sleep(60);
            for (let i = 1; i <= 6; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y + 54 * i }] });
                await sleep(30);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(150);
            r.releaseEvents = await eventsSince(t0);
            await page.evaluate(() => window.__dock.collapse());
            await settleFold();
            await readAfter("theme");
        } else if (cell.kind === "close-fold" || cell.kind === "scroll-fold" || cell.kind === "close-press" || cell.kind === "idle-open") {
            // Tap the seal, tap Sections, tap the page beside the menu (its layer takes the
            // tap and closes it); then the dock's own fold (close-fold), or a page scroll first.
            if (cell.kind !== "idle-open") await tap("[data-testid=dock]");
            await settleOpen();
            await tap("[data-testid=sections]");
            await page.waitForSelector("[role=menu]", { state: "visible", timeout: 4000 });
            await sleep(500);
            const vp = VP[cell.vp];
            const t0 = await now();
            await page.touchscreen.tap(16, vp.height - 16);
            r.menuClosed = await page.waitForSelector("[role=menu]", { state: "hidden", timeout: 4000 }).then(() => true, () => false);
            r.closeEvents = await eventsSince(t0);
            if (cell.kind === "scroll-fold") {
                await sleep(200);
                r.scrollable = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
                await page.evaluate(() => window.scrollBy(0, 300));
            }
            if (cell.kind === "close-press") {
                // A second press outside, now on the page itself: glass's click-away fold.
                await sleep(400);
                await page.touchscreen.tap(16, vp.height - 16);
            }
            const tf = Date.now();
            r.folded = await until((s) => !s.open, 15000);
            r.foldAfterMs = Date.now() - tf;
            await until((s) => !s.morphing, 4000);
            await sleep(400);
            await readAfter("sections");
        } else if (cell.kind === "mouse-pdr") {
            // A desk mouse opens the dock by hover, presses Sections (its menu opens on the
            // press), drags onto Equation and releases there; the pick folds the dock.
            await page.mouse.move(5, 700);
            const [dx, dy] = await centre("[data-testid=dock]");
            await page.mouse.move(dx, dy, { steps: 4 });
            await settleOpen();
            const [x, y] = await centre("[data-testid=sections]");
            await page.mouse.move(x, y, { steps: 2 });
            const t0 = await now();
            await page.mouse.down();
            await page.waitForSelector("[role=menu]", { state: "visible", timeout: 4000 });
            await sleep(400);
            const [ix, iy] = await centre("[role=menuitem][data-section=equation]");
            await page.mouse.move(ix, iy, { steps: 8 });
            await sleep(120);
            await page.mouse.up();
            r.releaseEvents = (await eventsSince(t0)).filter((e) => e.type !== "pointerdown");
            await settleFold();
            await readAfter("sections");
        } else if (cell.kind === "up" || cell.kind === "up-mouse") {
            // Origin folds the dock in its pointerup: a tap (or a click) on it.
            await sleep(300);
            const t0 = await now();
            if (cell.kind === "up") await tap("[data-testid=origin]");
            else {
                const [x, y] = await centre("[data-testid=origin]");
                await page.mouse.move(x, y);
                await page.mouse.down();
                await sleep(60);
                await page.mouse.up();
            }
            await sleep(1900);
            r.releaseEvents = (await eventsSince(t0)).filter((e) => e.type !== "pointerdown");
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
            r.endOpen = (await dockState()).open;
        }
        const m = r.later ?? r.after;
        r.armed = !!m && (m.keepalive || m.origin !== null);
        return r;
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const tree of trees) {
        for (const cell of cellsFor(set)) {
            try {
                results.push(await run(browser, tree, cell));
            } catch (e) {
                results.push({ tree, ...cell, error: String(e).slice(0, 300) });
            }
            const x = results[results.length - 1];
            const m = x.later ?? x.after;
            const extra = m ? ` past=${m.pastDockRight} op=${m.seatOpacity} hit=${m.seatHit} inert=${m.seatInert}` : "";
            const marks = x.marks ? ` marks=${x.marks.join(",")}` : "";
            const open = x.endOpen !== undefined ? ` endOpen=${x.endOpen}` : "";
            console.log(`${tree} ${cell.kind} ${cell.section ?? ""} ${cell.vp} ${cell.motion} ${cell.scheme}: ${x.error ? "ERROR " + x.error.slice(0, 100) : x.armed ? "ARMED" : "clear"}${extra}${marks}${open}`);
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, set, trees, at: new Date().toISOString(), results }, null, 1));
}
