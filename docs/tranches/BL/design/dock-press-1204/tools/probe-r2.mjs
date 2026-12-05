// probe.mjs <chromium|webkit> <out.json> <tree,...> <set>
// The touch-press row's round-2 cells: the round-1 critic's probe (tools/critic-r1/probe.mjs)
// with the build's drag-off cell and two sets for round 2. One browser per run, one context
// per cell, each closed in a finally; pages served from <tree>/slim-dist through page.route.
// Sets:
//   r2       picks (5 sections x 390x844, 844x390, light, full), picks (equation and paper x
//            both viewports, dark, reduced), keys (both viewports, dark, reduced), the guard's
//            keepalive cases at both viewports, the select at both, dragout, off, off-long,
//            hold (Chromium), up, up-mouse
//   r2short  picks (equation, paper, visualize x both viewports, light, full), equation dark
//            reduced at both, keys (both), the keepalive cases at 390x844, the select,
//            dragout, off, hold (Chromium), up, up-mouse
//   main   picks (5 sections x 390x844, 844x390, light, full motion), picks (equation and
//          paper x both viewports, dark, reduced motion), the keyboard path (both viewports,
//          dark, reduced), the guard's keepalive cases at 390x844, the select, and the edges:
//          a mid-press fold whose mouse release lands off the dock (off), a touch held 900 ms
//          on a seat that folds the dock in its pointerdown (hold, Chromium), a seat that
//          folds the dock in its pointerup, by touch and by mouse (up, up-mouse)
//   short  picks (equation, paper, visualize at both viewports, light, full), equation dark
//          reduced at both viewports, keys (390x844 dark reduced), k-fold-touch, off, up
//   offlong  the off cell, read again after the reopened dock folds on its idle window
//   edges  off, hold, up, up-mouse, k-fold-touch, k-fold-mouse
// Armed: the keepalive class or the press mark is on the dock 1.9 s after the fold lands.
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
    const edges = () => {
        c.push(C({ kind: "off", vp: "d" }));
        if (engine === "chromium") c.push(C({ kind: "hold", vp: "p" }));
        c.push(C({ kind: "up", vp: "p" }));
        c.push(C({ kind: "up-mouse", vp: "d" }));
    };
    if (which === "r2" || which === "r2short") {
        const full = which === "r2";
        const vps = ["p", "l"];
        for (const vp of vps) for (const section of full ? SECTIONS : ["equation", "paper", "visualize"]) c.push(C({ kind: "pick", section, vp }));
        for (const vp of vps) for (const section of full ? ["equation", "paper"] : ["equation"]) c.push(C({ kind: "pick", section, vp, motion: "reduce", scheme: "dark" }));
        for (const vp of vps) c.push(C({ kind: "keys", section: "equation", vp, motion: "reduce", scheme: "dark" }));
        for (const vp of full ? vps : ["p"]) for (const kind of ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"]) c.push(C({ kind, vp }));
        for (const vp of full ? vps : ["p"]) c.push(C({ kind: "select", vp }));
        c.push(C({ kind: "dragout", vp: "d" }));
        edges();
        if (full) c.push(C({ kind: "off-long", vp: "d" }));
        return c;
    }
    if (which === "offlong") {
        c.push(C({ kind: "off-long", vp: "d" }), C({ kind: "off-long", vp: "p" }));
        return c;
    }
    if (which === "edges") {
        edges();
        c.push(C({ kind: "k-fold-touch", vp: "p" }), C({ kind: "k-fold-mouse", vp: "p" }));
        return c;
    }
    if (which === "short") {
        for (const vp of ["p", "l"]) for (const section of ["equation", "paper", "visualize"]) c.push(C({ kind: "pick", section, vp }));
        for (const vp of ["p", "l"]) c.push(C({ kind: "pick", section: "equation", vp, motion: "reduce", scheme: "dark" }));
        c.push(C({ kind: "keys", section: "equation", vp: "p", motion: "reduce", scheme: "dark" }));
        c.push(C({ kind: "k-fold-touch", vp: "p" }), C({ kind: "off", vp: "d" }), C({ kind: "up", vp: "p" }));
        return c;
    }
    for (const vp of ["p", "l"]) for (const section of SECTIONS) c.push(C({ kind: "pick", section, vp }));
    for (const vp of ["p", "l"]) for (const section of ["equation", "paper"]) c.push(C({ kind: "pick", section, vp, motion: "reduce", scheme: "dark" }));
    for (const vp of ["p", "l"]) c.push(C({ kind: "keys", section: "equation", vp, motion: "reduce", scheme: "dark" }));
    for (const kind of ["k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel"]) c.push(C({ kind, vp: "p" }));
    c.push(C({ kind: "select", vp: "p" }));
    edges();
    return c;
}

async function run(browser, tree, cell) {
    const dist = join(L, tree, "slim-dist");
    const touch = !["off", "off-long", "up-mouse", "dragout"].includes(cell.kind);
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
        const keep = cell.kind.startsWith("k-") || ["off", "off-long", "hold", "up", "up-mouse"].includes(cell.kind);
        const mode = keep ? "keepalive" : cell.kind === "select" ? "select" : "fourier";
        const on = cell.kind.startsWith("up") ? "&on=up" : "";
        await page.goto(`http://slim.local/slim/index.html?mode=${mode}&fold&scheme=${cell.scheme}${on}`);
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
