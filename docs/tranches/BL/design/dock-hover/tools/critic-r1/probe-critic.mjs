// probe-critic.mjs <chromium|webkit> <out.json> [cells] [targets] [combos]
//
// The round-1 critic's witnesses on the dock hover cure. Targets are witness pages built from the critic's own
// archive trees (trees/critic-r1-page-base, trees/critic-r1-page-cure) and served through page routes, with no
// server. One browser per run, a new context per cell, both closed in `finally`.
//
//   rest, slow, face, crossEF, crossFE, tap, search   the build seat's witnesses, rerun (tools/probe.mjs logic)
//   touchHover   390, touch, the dock forced to expand-on="hover": a tap on the switch flips the scheme with the
//                dock folded throughout; a tap on the face opens it
//   kbd          1440: Tab from the page through the dock; every section seat and the switch take focus
//   diag         1440, a mouse from above and left of the face, across the face's rim, onto the switch in ~150 ms;
//                a 600 ms rest; a click. PASS: never opens, one flip
//   start        1440, a leading persistent region (start=1): rest on its seat 600 ms, a click. PASS: never opens,
//                one press
//   rtl          1440, dir=rtl: rest on the switch 600 ms, a click. PASS: never opens, one flip
//   openSeat     1440: onto the face, the dock opens; onto the switch where it now stands; a click flips once; off
//                the dock, it folds
//   pressFace    1440: rest on the switch 300 ms, click (flip), then onto the face. PASS: folded until the move,
//                open a wait after it
//
// Combos: "all" (light/dark x motion on/off) or "two" (light+no-preference, dark+reduce).
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const [engineName = "chromium", outPath = "probe.json", cellArg = "rest,slow,face,crossEF,crossFE,tap,search,touchHover,kbd,diag,start,rtl,openSeat,pressFace", targetArg = "base,cure", comboArg = "all"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const cells = new Set(cellArg.split(","));
const HERE = new URL(".", import.meta.url).pathname;
const TREES = join(HERE, "..", "..", "trees");
const TARGETS = { base: join(TREES, "critic-r1-page-base", "dist"), cure: join(TREES, "critic-r1-page-cure", "dist") };
const targets = targetArg.split(",").filter((t) => TARGETS[t]);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const COMBOS = comboArg === "two" ? [["light", "no-preference"], ["dark", "reduce"]] : [["light", "no-preference"], ["light", "reduce"], ["dark", "no-preference"], ["dark", "reduce"]];

async function route(ctx, label) {
    const root = TARGETS[label];
    await ctx.route(`http://${label}.dock.test/**`, async (r) => {
        const url = new URL(r.request().url());
        let path = normalize(decodeURIComponent(url.pathname)).replace(/^\/+/, "");
        if (!path || path.endsWith("/")) path += "index.html";
        try {
            await r.fulfill({ status: 200, body: await readFile(join(root, path)), contentType: TYPES[extname(path)] ?? "application/octet-stream" });
        } catch {
            await r.fulfill({ status: 404, body: "not found" });
        }
    });
    return `http://${label}.dock.test/`;
}

const INIT = () => {
    const W = { frames: [], rec: false, clicks: [] };
    window.__W = W;
    const r = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.right, b.bottom].map((v) => Math.round(v * 100) / 100);
    };
    const name = (el) => el.getAttribute("data-seat") || el.getAttribute("aria-label") || el.textContent.trim().slice(0, 16) || el.className;
    W.name = name;
    W.read = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return null;
        const seats = {};
        for (const el of root.querySelectorAll(":scope .dock-run :is(a, button), :scope .dock-persistent :is(a, button)")) seats[name(el)] = r(el);
        return {
            t: Math.round(performance.now() * 10) / 10,
            collapsed: root.classList.contains("collapsed"),
            dark: document.documentElement.classList.contains("dark"),
            root: r(root),
            plate: r(root.querySelector(".dock-plate")),
            face: r(root.querySelector(".dock-layer--summary")),
            toggle: r(root.querySelector(".dark-mode-toggle-button")),
            seats,
            starts: Number(root.getAttribute("data-starts") ?? 0),
        };
    };
    const loop = () => {
        if (W.rec) {
            const f = W.read();
            if (f) W.frames.push(f);
        }
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    W.start = () => {
        W.frames = [];
        W.rec = true;
    };
    W.stop = () => {
        W.rec = false;
        return W.frames;
    };
    addEventListener(
        "click",
        (e) => {
            const el = e.target instanceof Element ? e.target.closest("a, button, [role=button]") : null;
            W.clicks.push({ t: Math.round(performance.now()), on: el ? name(el) : e.target?.className ?? null });
        },
        true,
    );
};

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
const centre = (b) => (b ? { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2 } : null);
const desk = (scheme, motion) => ({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: motion });
const phone = (scheme, motion) => ({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: scheme, reducedMotion: motion });

async function open(browser, target, query, options) {
    const ctx = await browser.newContext(options);
    await ctx.addInitScript(INIT);
    const page = await ctx.newPage();
    await page.goto((await route(ctx, target)) + query, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector(".glass-dock", { timeout: 20000 });
    await page.waitForTimeout(500);
    return { ctx, page };
}
const read = (page) => page.evaluate(() => window.__W.read());
async function glide(page, from, to, steps, gap = 0) {
    for (let i = 1; i <= steps; i++) {
        await page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps);
        if (gap) await sleep(gap);
    }
}
const flipsOf = (frames) => frames.reduce((n, f, i) => n + (i > 0 && f.dark !== frames[i - 1].dark ? 1 : 0), 0);
const openedAt = (frames) => frames.find((f) => !f.collapsed)?.t ?? null;

/** Pointer onto a point by a path, rest, click: the shared body of rest-like cells. */
async function restCell(browser, target, scheme, motion, { query = "?page=tracker", aim, path, restMs = 600, acted }) {
    const { ctx, page } = await open(browser, target, query, desk(scheme, motion));
    try {
        const s0 = await read(page);
        const goal = aim(s0);
        await path.from(page, s0, goal);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        const t0 = await page.evaluate(() => performance.now());
        await path.go(page, s0, goal);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(restMs);
        const before = await read(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(450);
        const after = await read(page);
        const frames = await page.evaluate(() => window.__W.stop());
        const clicks = await page.evaluate(() => window.__W.clicks);
        const o = openedAt(frames);
        const act = acted(s0, after, frames);
        return { pass: o == null && act && after.collapsed, approachMs: Math.round(arrived - t0), openedMsAfterArrival: o != null ? Math.round(o - arrived) : null, foldedBeforeClick: before.collapsed, foldedAfter: after.collapsed, acted: act, clickOn: clicks.map((c) => c.on) };
    } finally {
        await ctx.close();
    }
}
const flipped = (s0, after, frames) => after.dark !== s0.dark && flipsOf(frames) === 1;
const fromAbove = (dy, steps, gap = 0) => ({
    from: (page, s0, g) => page.mouse.move(g.x, g.y - dy),
    go: (page, s0, g) => glide(page, { x: g.x, y: g.y - dy }, g, steps, gap),
});

const CELLS = {
    rest: (b, t, s, m) => restCell(b, t, s, m, { aim: (s0) => centre(s0.toggle), path: fromAbove(160, 8), acted: flipped }),
    slow: (b, t, s, m) => restCell(b, t, s, m, { aim: (s0) => centre(s0.toggle), path: fromAbove(40, 24, 20), acted: flipped }),
    search: (b, t, s, m) =>
        restCell(b, t, s, m, {
            query: "?page=tracker&search=1",
            aim: (s0) => centre(s0.seats.search),
            path: fromAbove(160, 8),
            acted: (s0, after, frames) => flipsOf(frames) === 0,
        }),
    diag: (b, t, s, m) =>
        restCell(b, t, s, m, {
            aim: (s0) => centre(s0.toggle),
            path: {
                from: (page, s0) => page.mouse.move(centre(s0.face).x - 40, s0.plate[1] - 60),
                go: (page, s0, g) => glide(page, { x: centre(s0.face).x - 40, y: s0.plate[1] - 60 }, g, 10, 15),
            },
            acted: flipped,
        }),
    start: (b, t, s, m) =>
        restCell(b, t, s, m, {
            query: "?page=tracker&start=1",
            aim: (s0) => centre(s0.seats.menu),
            path: fromAbove(160, 8),
            acted: (s0, after, frames) => after.starts - s0.starts === 1 && flipsOf(frames) === 0,
        }),
    rtl: (b, t, s, m) => restCell(b, t, s, m, { query: "?page=tracker&rtl=1", aim: (s0) => centre(s0.toggle), path: fromAbove(160, 8), acted: flipped }),
    async face(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const f = centre(s0.face);
            await page.mouse.move(f.x, f.y - 160);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            await glide(page, { x: f.x, y: f.y - 160 }, f, 8);
            const arrived = await page.evaluate(() => performance.now());
            await sleep(600);
            const frames = await page.evaluate(() => window.__W.stop());
            const o = openedAt(frames);
            return { pass: o != null, openedMsAfterArrival: o != null ? Math.round(o - arrived) : null };
        } finally {
            await ctx.close();
        }
    },
    async crossEF(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = centre(s0.toggle);
            const f = centre(s0.face);
            await page.mouse.move(sw.x, sw.y - 160);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            await glide(page, { x: sw.x, y: sw.y - 160 }, sw, 8);
            await sleep(300);
            const onSwitch = await read(page);
            const moveAt = await page.evaluate(() => performance.now());
            await page.mouse.move(f.x, f.y);
            await sleep(600);
            const frames = await page.evaluate(() => window.__W.stop());
            const o = openedAt(frames);
            const after = o != null ? Math.round(o - moveAt) : null;
            return { pass: onSwitch.collapsed && after != null && after >= 50, foldedOnSwitch: onSwitch.collapsed, openedMsAfterMove: after };
        } finally {
            await ctx.close();
        }
    },
    async crossFE(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = centre(s0.toggle);
            const f = centre(s0.face);
            await page.mouse.move(f.x, s0.plate[1] - 6);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            const t0 = await page.evaluate(() => performance.now());
            await page.mouse.move(f.x, f.y);
            await page.mouse.move(sw.x, sw.y);
            const t1 = await page.evaluate(() => performance.now());
            await sleep(600);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const after = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            const premise = t1 - t0 < 60;
            const o = openedAt(frames);
            return { pass: premise && o == null && flipped(s0, after, frames) && after.collapsed, premise, inToSwitchMs: Math.round(t1 - t0), openedMsAfterFace: o != null ? Math.round(o - t0) : null };
        } finally {
            await ctx.close();
        }
    },
    async tap(browser, target, scheme, motion, query = "?page=tracker") {
        const out = {};
        {
            const { ctx, page } = await open(browser, target, query, phone(scheme, motion));
            try {
                out.coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
                const s0 = await read(page);
                await page.evaluate(() => window.__W.start());
                const sw = centre(s0.toggle);
                await page.touchscreen.tap(sw.x, sw.y);
                await sleep(700);
                const after = await read(page);
                const frames = await page.evaluate(() => window.__W.stop());
                out.switchToggled = after.dark !== s0.dark;
                out.switchFoldedThroughout = frames.every((f) => f.collapsed);
            } finally {
                await ctx.close();
            }
        }
        {
            const { ctx, page } = await open(browser, target, query, phone(scheme, motion));
            try {
                const s0 = await read(page);
                const f = centre(s0.face);
                await page.touchscreen.tap(f.x, f.y);
                await sleep(700);
                const after = await read(page);
                out.faceOpened = !after.collapsed;
                out.faceSchemeKept = after.dark === s0.dark;
            } finally {
                await ctx.close();
            }
        }
        out.pass = out.switchToggled && out.switchFoldedThroughout && out.faceOpened && out.faceSchemeKept;
        return out;
    },
    touchHover: (b, t, s, m) => CELLS.tap(b, t, s, m, "?page=tracker&eo=hover"),
    async kbd(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            await page.mouse.move(5, 5);
            await page.evaluate(() => document.querySelector(".w-title")?.setAttribute("tabindex", "-1"));
            await page.evaluate(() => document.querySelector(".w-title")?.focus());
            const reached = [];
            let openedOnFirst = null;
            for (let i = 0; i < 16; i++) {
                await page.keyboard.press("Tab");
                await sleep(120);
                const r = await page.evaluate(() => {
                    const a = document.activeElement;
                    const root = document.querySelector(".glass-dock");
                    const seat = a?.closest?.(".glass-dock :is(a, button, [role=button])");
                    return { seat: seat ? window.__W.name(seat) : a?.tagName ?? null, collapsed: root.classList.contains("collapsed"), inDock: !!root.contains(a) };
                });
                if (r.inDock && openedOnFirst == null) openedOnFirst = !r.collapsed;
                if (r.inDock) reached.push(r.seat);
                if (!r.inDock && reached.length) break;
            }
            const want = ["today", "venues", "budget", "decor", "food", "photographer", "threads", "checklist", "Dark mode"];
            const missing = want.filter((w) => !reached.some((r) => (r ?? "").toLowerCase().includes(w.toLowerCase())));
            return { pass: missing.length === 0 && openedOnFirst === true, reached, missing, openedOnFirst };
        } finally {
            await ctx.close();
        }
    },
    async openSeat(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const f = centre(s0.face);
            await page.mouse.move(f.x, f.y - 160);
            await glide(page, { x: f.x, y: f.y - 160 }, f, 8);
            await sleep(900);
            const opened = await read(page);
            const sw = centre(opened.toggle);
            await glide(page, f, sw, 6);
            await sleep(400);
            await page.evaluate(() => window.__W.start());
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const afterClick = await read(page);
            await glide(page, sw, { x: sw.x, y: sw.y - 200 }, 6);
            await sleep(1200);
            const afterLeave = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            const clicks = await page.evaluate(() => window.__W.clicks);
            const hitAt = await page.evaluate(({ x, y }) => { const el = document.elementFromPoint(x, y); return el ? (el.closest("a, button")?.getAttribute("aria-label") ?? el.className) : null; }, sw);
            return { pass: !opened.collapsed && afterClick.dark !== s0.dark && flipsOf(frames) === 1 && !afterClick.collapsed && afterLeave.collapsed, openedByFace: !opened.collapsed, flips: flipsOf(frames), openAfterClick: !afterClick.collapsed, foldedAfterLeave: afterLeave.collapsed, clickOn: clicks.map((c) => c.on), toggleOpen: opened.toggle, toggleAtClick: afterClick.toggle, hitAt, morphing: await page.evaluate(() => document.querySelector(".glass-dock").hasAttribute("data-morphing")) };
        } finally {
            await ctx.close();
        }
    },
    async pressFace(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = centre(s0.toggle);
            const f = centre(s0.face);
            await page.mouse.move(sw.x, sw.y - 160);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            await glide(page, { x: sw.x, y: sw.y - 160 }, sw, 8);
            await sleep(300);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const beforeMove = await read(page);
            const moveAt = await page.evaluate(() => performance.now());
            await page.mouse.move(f.x, f.y);
            await sleep(600);
            const frames = await page.evaluate(() => window.__W.stop());
            const o = frames.find((x) => x.t >= moveAt && !x.collapsed)?.t ?? null;
            const after = o != null ? Math.round(o - moveAt) : null;
            return { pass: beforeMove.collapsed && beforeMove.dark !== s0.dark && after != null && after >= 50, foldedAfterClick: beforeMove.collapsed, flipped: beforeMove.dark !== s0.dark, openedMsAfterMove: after };
        } finally {
            await ctx.close();
        }
    },
};

const browser = await engine.launch({ headless: true });
const rows = [];
const stamp = () => new Date().toISOString().slice(11, 19);
try {
    rows.push({ cell: "meta", engine: engineName, version: browser.version(), targets, combos: COMBOS });
    console.log(`[${stamp()}] ${engineName} ${browser.version()} targets ${targets.join(",")}`);
    for (const target of targets) {
        for (const [scheme, motion] of COMBOS) {
            for (const name of Object.keys(CELLS)) {
                if (!cells.has(name)) continue;
                let r;
                try {
                    r = await CELLS[name](browser, target, scheme, motion);
                } catch (e) {
                    r = { pass: false, error: String(e).split("\n")[0] };
                }
                const row = { cell: name, target, scheme, motion, ...r };
                rows.push(row);
                console.log(`[${stamp()}] ${JSON.stringify(row).slice(0, 360)}`);
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
    console.log(`[${stamp()}] wrote ${outPath} (${rows.length} rows)`);
}
