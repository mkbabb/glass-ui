// probe.mjs <chromium|webkit> <out.json> <tree,...> <set>
// The touch-opened dock trigger's press, in a real engine. One browser per run, one context
// per cell, each closed in a finally. Pages are served from <tree>/slim-dist through
// page.route (no server). Sets:
//   full    pick (5 sections x 390x844, 844x390 x full, reduce), keys (Equation, both
//           viewports, both motions), the guard's keepalive cases (k-ordinary, k-fold-touch,
//           k-fold-mouse, k-cancel at both viewports), dragout (mouse, 1280x720), select
//           (both viewports)
//   short   pick (5 sections x both viewports, full), select, dragout, keys (both viewports),
//           the keepalive cases at 390x844, two picks under reduce
//   alt     pick (5 sections x both viewports, full), select, dragout (and swipe, both
//           viewports, in Chromium)
//   rmfold  under reduce, the frames of a fold in which Home or the Sections glyph shows
//           inside the folded box (value.js's first small reading)
//   swipe   the swipe cell alone, both viewports (Chromium)
//   keep    the keepalive cases at 390x844; smoke: one cell of each kind
//   bisect  pick Equation at both viewports, full motion
// A pick cell: tap the seal, tap Sections, tap the section; read the dock 400 ms after the
// fold lands and again 1.5 s later.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, set = "full"] = process.argv.slice(2);
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204/trees";
const trees = treesArg.split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const VP = { p: { width: 390, height: 844 }, l: { width: 844, height: 390 }, d: { width: 1280, height: 720 } };
const SECTIONS = ["paper", "visualize", "gallery", "equation", "morph"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cellsFor(which) {
    const c = [];
    if (which === "alt" || which === "short") {
        for (const vp of ["p", "l"]) for (const section of SECTIONS) c.push({ kind: "pick", section, vp, motion: "full" });
        for (const vp of ["p", "l"]) c.push({ kind: "select", vp, motion: "full" });
        c.push({ kind: "dragout", vp: "d", motion: "full" });
        if (engine === "chromium") for (const vp of ["p", "l"]) c.push({ kind: "swipe", vp, motion: "full" });
        if (which === "short") {
            for (const vp of ["p", "l"]) c.push({ kind: "keys", section: "equation", vp, motion: "full" });
            for (const kind of ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"]) c.push({ kind, vp: "p", motion: "full" });
            for (const section of ["paper", "equation"]) c.push({ kind: "pick", section, vp: "p", motion: "reduce" });
        }
        return c;
    }
    if (which === "swipe") return ["p", "l"].map((vp) => ({ kind: "swipe", vp, motion: "full" }));
    if (which === "rmfold") {
        return [{ kind: "rmfold", vp: "p", motion: "reduce" }, { kind: "rmfold", vp: "l", motion: "reduce" }];
    }
    if (which === "keep") {
        return ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"].map((kind) => ({ kind, vp: "p", motion: "full" }));
    }
    if (which === "smoke") {
        return [
            { kind: "pick", section: "equation", vp: "p", motion: "full" },
            { kind: "keys", section: "equation", vp: "p", motion: "full" },
            { kind: "k-fold-touch", vp: "p", motion: "full" },
            { kind: "k-cancel", vp: "p", motion: "full" },
            { kind: "dragout", vp: "d", motion: "full" },
            { kind: "select", vp: "p", motion: "full" },
        ];
    }
    if (which === "bisect") {
        for (const vp of ["p", "l"]) c.push({ kind: "pick", section: "equation", vp, motion: "full" });
        return c;
    }
    for (const vp of ["p", "l"])
        for (const motion of ["full", "reduce"])
            for (const section of SECTIONS) c.push({ kind: "pick", section, vp, motion });
    for (const vp of ["p", "l"]) for (const motion of ["full", "reduce"]) c.push({ kind: "keys", section: "equation", vp, motion });
    for (const vp of ["p", "l"])
        for (const kind of ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"]) c.push({ kind, vp, motion: "full" });
    c.push({ kind: "dragout", vp: "d", motion: "full" });
    for (const vp of ["p", "l"]) c.push({ kind: "select", vp, motion: "full" });
    return c;
}

async function run(browser, tree, cell) {
    const dist = join(L, tree, "slim-dist");
    const touch = cell.kind !== "dragout";
    const ctx = await browser.newContext({
        viewport: VP[cell.vp],
        hasTouch: touch,
        isMobile: touch,
        reducedMotion: cell.motion === "reduce" ? "reduce" : "no-preference",
    });
    try {
        const page = await ctx.newPage();
        await page.route("http://slim.local/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        const mode = cell.kind.startsWith("k-") ? "keepalive" : cell.kind === "select" ? "select" : "fourier";
        await page.goto(`http://slim.local/slim/index.html?mode=${mode}&fold`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        const err = await page.evaluate(() => window.__error ?? null);
        if (err) throw new Error(err);

        const r = { tree, ...cell, coarse: await page.evaluate(() => window.__log.coarse) };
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
            r.keepaliveLog = await page.evaluate(() => window.__log.keepalive);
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
            r.openPress = opening.find((e) => e.type === "pointerdown") ?? null;
            r.openClick = opening.find((e) => e.type === "click") ?? null;
            const section = cell.kind === "pick" ? cell.section : "month";
            const t1 = await now();
            await tap(cell.kind === "pick" ? `[role=menuitem][data-section=${section}]` : `[role=option][data-section=${section}]`);
            await settleFold();
            r.pickEvents = (await eventsSince(t1)).filter((e) => e.type !== "pointerup");
            await readAfter("sections");
        } else if (cell.kind === "keys") {
            await page.keyboard.press("Tab");
            await settleOpen();
            r.focusAfterTab = await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.tagName);
            if (r.focusAfterTab === "home") await page.keyboard.press("ArrowRight");
            r.focusAfterArrow = await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.tagName);
            if (r.focusAfterArrow !== "sections") {
                r.focusedByScript = true;
                await page.evaluate(() => document.querySelector("[data-testid=sections]").focus());
            }
            const t0 = await now();
            await page.keyboard.press("Enter");
            await page.waitForSelector("[role=menu]", { state: "visible", timeout: 4000 });
            await sleep(400);
            for (let i = 0; i < SECTIONS.indexOf(cell.section); i++) await page.keyboard.press("ArrowDown");
            r.focusedItem = await page.evaluate(() => document.activeElement?.getAttribute("data-section") ?? null);
            await page.keyboard.press("Enter");
            await settleFold();
            r.pointerEvents = (await eventsSince(t0)).filter((e) => e.type !== "click").length;
            await readAfter("sections");
        } else if (cell.kind === "k-ordinary" || cell.kind === "k-fold-touch" || cell.kind === "k-fold-mouse") {
            await sleep(300);
            const seat = cell.kind === "k-ordinary" ? "other" : "origin";
            const t0 = await now();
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
            await sleep(1200);
            r.events = await eventsSince(t0);
            r.after = await page.evaluate((s) => window.__measure(s), seat);
            r.keepaliveLog = await page.evaluate(() => window.__log.keepalive);
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "k-cancel") {
            await sleep(300);
            const t0 = await now();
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
            await sleep(1200);
            r.events = await eventsSince(t0);
            r.after = await page.evaluate(() => window.__measure("origin"));
            r.keepaliveLog = await page.evaluate(() => window.__log.keepalive);
            r.marks = await page.evaluate(() => window.__log.marks.map((m) => m.kind));
        } else if (cell.kind === "rmfold") {
            // value.js's first small reading: under Reduce Motion, what of the open run shows
            // inside the folded box while the seal fades in. Home and the Sections glyph, read
            // on each frame for 400 ms after the fold: opacity (with any opacity() filter) up
            // the tree, and whether the box overlaps the dock's.
            await tap("[data-testid=dock]");
            await settleOpen();
            r.frames = await page.evaluate(async () => {
                const dock = document.querySelector("[data-testid=dock]");
                const seats = { home: dock.querySelector("[data-testid=home] svg"), glyph: dock.querySelector(".nav-tab-icon") };
                const seal = dock.querySelector(".dock-layer--summary");
                const strength = (el) => {
                    let o = 1;
                    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
                        const cs = getComputedStyle(e);
                        o *= Number(cs.opacity);
                        const m = /opacity\(([\d.]+)(%?)\)/.exec(cs.filter);
                        if (m) o *= m[2] ? Number(m[1]) / 100 : Number(m[1]);
                        if (cs.visibility === "hidden") return 0;
                    }
                    return +o.toFixed(3);
                };
                const overlap = (el) => {
                    const a = el.getBoundingClientRect(), b = dock.getBoundingClientRect();
                    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
                    const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                    return w > 0 && h > 0 ? +(w * h / (a.width * a.height)).toFixed(2) : 0;
                };
                const out = [];
                const t0 = performance.now();
                window.__dock.collapse();
                while (performance.now() - t0 < 400) {
                    await new Promise((r) => requestAnimationFrame(r));
                    out.push({
                        t: +(performance.now() - t0).toFixed(1),
                        dockW: +dock.getBoundingClientRect().width.toFixed(1),
                        home: [strength(seats.home), overlap(seats.home)],
                        glyph: [strength(seats.glyph), overlap(seats.glyph)],
                        seal: strength(seal),
                    });
                }
                return out;
            });
            r.shownInSeal = r.frames.filter((f) => (f.home[0] > 0.05 && f.home[1] > 0) || (f.glyph[0] > 0.05 && f.glyph[1] > 0)).length;
            r.shownMs = r.frames.filter((f) => (f.home[0] > 0.05 && f.home[1] > 0) || (f.glyph[0] > 0.05 && f.glyph[1] > 0)).map((f) => f.t).pop() ?? 0;
        } else if (cell.kind === "swipe") {
            // A touch on the theme seat that moves 72 px down, across the run's pan-x, and lifts:
            // the browser neither pans nor taps, so the press ends in a pointerup with no click
            // and no cancel. Chromium only (CDP touch events).
            await tap("[data-testid=dock]");
            await settleOpen();
            const [x, y] = await centre("[data-testid=theme]");
            const cdp = await ctx.newCDPSession(page);
            const t0 = await now();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            for (let i = 1; i <= 6; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y + i * 12 }] });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(300);
            r.releaseEvents = await eventsSince(t0);
            await page.evaluate(() => window.__dock.collapse());
            await settleFold();
            await readAfter("theme");
        } else if (cell.kind === "dragout") {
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
            const last = results[results.length - 1];
            console.log(`${tree} ${cell.kind} ${cell.section ?? ""} ${cell.vp} ${cell.motion}: ${last.error ? "ERROR " + last.error.slice(0, 80) : last.armed ? "ARMED" : "clear"}`);
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, set, trees, at: new Date().toISOString(), results }, null, 1));
}
