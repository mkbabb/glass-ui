// The dock hover lane's round-5 critic: the build seat's round-5 copy, its targets moved to the critic's builds (trees/critic-r5-page-{rc3,merge,1114}).
// The dock hover lane's build seat, round 5: the round-4 critic's copy, its targets moved to this round's builds (trees/r5-page-rc3, trees/r5-page-merge, trees/r5-page-1114).
// The dock hover lane's round-4 critic: the build seat's round-4 copy, its targets moved to the critic's builds (trees/critic-r4-page-rc3, trees/critic-r4-page-merge, trees/critic-r4-page-1114).
// The dock-hover build seat, round 4: the round-3 critic's copy, its rc3 and merge targets moved to this round's builds (trees/r4-page-rc3, trees/r4-page-merge). probe.mjs <engine> <out.json> [cells] [targets] [combos]: the round-2 critic's witness cells (tools/critic-r2c/probe.mjs,
// copied whole), with its targets moved to the build seat's round-3 builds: rc3 (trees/r3-page-rc3, 11.2.0-rc.3 at
// d515ec44b) and merge (trees/r3-page-merge, rc.3 with 11.1.4 merged and resolved). The harness is
// tools/build-r3/harness (the critic's, with an intent page added, read by probe-intent.mjs). One browser per run, one
// context per cell, each closed in a finally. Run under the guard (WebKit under --exclusive webkit).
//
// Cells (1440 with a mouse unless named):
//   rest       onto the switch from 160 px above, rest 600 ms, click. PASS: never opens, one flip, folded after
//   crossFE    into the dock on the face, onto the switch inside the wait, rest 600 ms, click. PASS as rest
//   crossEF    onto the switch, rest 300 ms, then onto the face. PASS: folded on the switch, opens 50+ ms after
//              the move
//   face       onto the face, rest 600 ms. PASS: opens
//   tap        390 touch: a tap on the switch flips it with the dock folded; on a new page a tap on the face opens
//   zoomRest   rest, under a CSS zoom of 1.25 on the dock's wrapper
//   zoomFace   face, under the same zoom, the pointer at the face's centre
//   zoomFaceL  face, under the same zoom, the pointer 12 px inside the face's left end
//   vRest      a vertical dock at the left edge: onto the switch from 160 px right, rest 600 ms, click
//   vFace      the vertical dock: onto the face from 160 px right, rest 600 ms. PASS: opens
//   pressDesk  expand-on=press at 1440: rest on the face 600 ms (PASS: stays folded), click the switch (one flip,
//              folded), click the face (opens)
//   tipSearch  the seats and Search in Tooltips (tip=1): onto Search, rest 900 ms (its tooltip opens), click
//              (one press, never opens), then onto the face (opens)
//   openSeat   open by the face, wait for the morph to settle, onto the switch where it now stands, rest 400 ms,
//              click. Logs where each press and click lands. PASS: one flip, open after the click
//   refold     open by the face, then the dock's collapse() under the pointer; rest 600 ms; onto the switch,
//              click; back onto the face. Reads what each step leaves (no pass: compared across trees)
//
// Combos: "all" (light/dark x motion on/off) or "two" (light+no-preference, dark+reduce).
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const [engineName = "chromium", outPath = "probe.json", cellArg = "rest,crossFE,crossEF,face,tap", targetArg = "rc3,merge", comboArg = "all"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const cells = cellArg.split(",");
const HERE = new URL(".", import.meta.url).pathname;
const TREES = join(HERE, "..", "..", "trees");
const TARGETS = { rc3: join(TREES, "critic-r5-page-rc3", "dist"), merge: join(TREES, "critic-r5-page-merge", "dist"), v1114: join(TREES, "critic-r5-page-1114", "dist") };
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
    const W = { frames: [], rec: false, clicks: [], downs: [] };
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
            morphing: root.hasAttribute("data-morphing"),
            dark: document.documentElement.classList.contains("dark"),
            root: r(root),
            face: r(root.querySelector(".dock-layer--summary")),
            end: r(root.querySelector(".dock-persistent-end")),
            toggle: r(document.querySelector(".dark-mode-toggle-button")),
            seats,
            starts: Number(root.getAttribute("data-starts") ?? 0),
            searches: Number(root.getAttribute("data-searches") ?? 0),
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
    const on = (e) => {
        const el = e.target instanceof Element ? e.target.closest("a, button, [role=button]") : null;
        return el ? name(el) : (e.target?.className?.baseVal ?? e.target?.className ?? e.target?.nodeName ?? null);
    };
    addEventListener("click", (e) => W.clicks.push({ t: Math.round(performance.now()), on: on(e), stopped: false }), true);
    // A bubbling listener on window: a click the dock's guard stopped never reaches it.
    addEventListener("click", () => {
        const last = W.clicks[W.clicks.length - 1];
        if (last) last.reached = true;
    });
    addEventListener("pointerdown", (e) => W.downs.push({ t: Math.round(performance.now()), on: on(e), morphing: !!document.querySelector(".glass-dock[data-morphing]") }), true);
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
const log = (page) => page.evaluate(() => ({ clicks: window.__W.clicks, downs: window.__W.downs, stored: localStorage.getItem("vueuse-color-scheme"), darkNow: document.documentElement.classList.contains("dark") }));
/** The scheme per recorded frame, run-length coded: [dark, frames]... */
const darkSeq = (frames) => frames.reduce((a, f) => (a.length && a[a.length - 1][0] === f.dark ? (a[a.length - 1][1]++, a) : [...a, [f.dark, 1]]), []);

/** Onto a point by a path, rest, click. */
async function restCell(browser, target, scheme, motion, { query = "?page=tracker", aim, from = (g) => ({ x: g.x, y: g.y - 160 }), restMs = 600, acted }) {
    const { ctx, page } = await open(browser, target, query, desk(scheme, motion));
    try {
        const s0 = await read(page);
        const goal = aim(s0);
        const start = from(goal, s0);
        await page.mouse.move(start.x, start.y);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        await glide(page, start, goal, 8);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(restMs);
        const before = await read(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(450);
        const after = await read(page);
        const frames = await page.evaluate(() => window.__W.stop());
        const o = openedAt(frames);
        const act = acted(s0, after, frames);
        return { pass: o == null && act && after.collapsed, openedMsAfterArrival: o != null ? Math.round(o - arrived) : null, foldedBeforeClick: before.collapsed, acted: act, foldedAfter: after.collapsed, aim: goal, root: s0.root, end: s0.end, face: s0.face, ...(await log(page)) };
    } finally {
        await ctx.close();
    }
}
/** Onto a point, rest; does the dock open? */
async function faceCell(browser, target, scheme, motion, { query = "?page=tracker", aim, from = (g) => ({ x: g.x, y: g.y - 160 }), restMs = 600 }) {
    const { ctx, page } = await open(browser, target, query, desk(scheme, motion));
    try {
        const s0 = await read(page);
        const goal = aim(s0);
        const start = from(goal, s0);
        await page.mouse.move(start.x, start.y);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        await glide(page, start, goal, 8);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(restMs);
        const frames = await page.evaluate(() => window.__W.stop());
        const o = openedAt(frames);
        return { pass: o != null, openedMsAfterArrival: o != null ? Math.round(o - arrived) : null, aim: goal, root: s0.root, end: s0.end, face: s0.face };
    } finally {
        await ctx.close();
    }
}
const flipped = (s0, after, frames) => after.dark !== s0.dark && flipsOf(frames) === 1;
async function alongCell(browser, target, scheme, motion, steps) {
    const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
    try {
        const s0 = await read(page);
        const sw = centre(s0.toggle);
        const from = { x: s0.root[0] - 40, y: sw.y };
        await page.mouse.move(from.x, from.y);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        const t0 = await page.evaluate(() => performance.now());
        await glide(page, from, sw, steps, 25);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(400);
        const atPress = await read(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(450);
        const after = await read(page);
        const frames = await page.evaluate(() => window.__W.stop());
        const o = openedAt(frames);
        return {
            crossMs: Math.round(arrived - t0),
            openedBeforeArrival: o != null && o < arrived,
            openedMsFromStart: o != null ? Math.round(o - t0) : null,
            switchMovedPx: atPress.toggle ? Math.round(Math.abs(atPress.toggle[0] - s0.toggle[0]) * 100) / 100 : null,
            flipped: flipped(s0, after, frames),
            clicks: (await log(page)).clicks.map((c) => c.on),
        };
    } finally {
        await ctx.close();
    }
}
const toggleC = (s0) => centre(s0.toggle);
const faceC = (s0) => centre(s0.face);

const CELLS = {
    rest: (b, t, s, m) => restCell(b, t, s, m, { aim: toggleC, acted: flipped }),
    face: (b, t, s, m) => faceCell(b, t, s, m, { aim: faceC }),
    zoomRest: (b, t, s, m) => restCell(b, t, s, m, { query: "?page=tracker&zoom=1.25", aim: toggleC, acted: flipped }),
    zoomFace: (b, t, s, m) => faceCell(b, t, s, m, { query: "?page=tracker&zoom=1.25", aim: faceC }),
    zoomFaceL: (b, t, s, m) => faceCell(b, t, s, m, { query: "?page=tracker&zoom=1.25", aim: (s0) => ({ x: s0.face[0] + 12, y: centre(s0.face).y }) }),
    vRest: (b, t, s, m) => restCell(b, t, s, m, { query: "?page=tracker&orient=v", aim: toggleC, from: (g) => ({ x: g.x + 160, y: g.y }), acted: flipped }),
    vFace: (b, t, s, m) => faceCell(b, t, s, m, { query: "?page=tracker&orient=v", aim: faceC, from: (g) => ({ x: g.x + 160, y: g.y }) }),
    // Added by the round-2 critic (critic-r2c):
    // slow: onto the switch from 40 px above over about half a second, rest 600 ms, click.
    async slow(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = toggleC(s0);
            const from = { x: sw.x, y: sw.y - 40 };
            await page.mouse.move(from.x, from.y);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            await glide(page, from, sw, 24, 20);
            const arrived = await page.evaluate(() => performance.now());
            await sleep(600);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const after = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            const o = openedAt(frames);
            return { pass: o == null && flipped(s0, after, frames) && after.collapsed, openedMsAfterArrival: o != null ? Math.round(o - arrived) : null, flips: flipsOf(frames), ...(await log(page)) };
        } finally {
            await ctx.close();
        }
    },
    // restSearch: Search beside the switch (search=1): onto Search, rest 600 ms, click. PASS: never opens, one press.
    restSearch: (b, t, s, m) =>
        restCell(b, t, s, m, {
            query: "?page=tracker&search=1",
            aim: (s0) => centre(s0.seats.Search ?? s0.seats.search),
            acted: (s0, after, frames) => after.searches - s0.searches === 1 && flipsOf(frames) === 0,
        }),
    // touchHover: 390 with touch, the dock forced to expand-on=hover (eo=hover): a tap on the switch flips the scheme
    // with the dock folded throughout; on a new page a tap on the face opens it.
    async touchHover(browser, target, scheme, motion) {
        const out = {};
        {
            const { ctx, page } = await open(browser, target, "?page=tracker&eo=hover", phone(scheme, motion));
            try {
                const s0 = await read(page);
                await page.evaluate(() => window.__W.start());
                const sw = toggleC(s0);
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
            const { ctx, page } = await open(browser, target, "?page=tracker&eo=hover", phone(scheme, motion));
            try {
                const s0 = await read(page);
                const f = faceC(s0);
                await page.touchscreen.tap(f.x, f.y);
                await sleep(700);
                const after = await read(page);
                out.faceOpened = !after.collapsed;
            } finally {
                await ctx.close();
            }
        }
        out.pass = out.switchToggled && out.switchFoldedThroughout && out.faceOpened;
        return out;
    },
    // pairFold: the tracker's pair (page=pair), the pages' dock mounted open. The pointer goes onto the capsule's
    // switch at once and rests there, still, until 7.5 s after load; the pages' dock folds on its idle window (armed
    // at mount). Reads the switch's box under the resting pointer per frame, then clicks where the pointer rests.
    // Read on both trees; no pass: it reads what the tracker's own layout does.
    async pairFold(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=pair", desk(scheme, motion));
        try {
            const t0 = await page.evaluate(() => performance.now());
            const s0 = await read(page);
            const capsule = await page.evaluate(() => {
                const b = document.querySelector(".hq-dock__side").getBoundingClientRect();
                return [b.left, b.top, b.right, b.bottom].map((v) => Math.round(v * 100) / 100);
            });
            const sw = toggleC(s0);
            await page.mouse.move(sw.x, sw.y - 160);
            await page.evaluate(() => window.__W.start());
            await glide(page, { x: sw.x, y: sw.y - 160 }, sw, 8);
            const arrived = await page.evaluate(() => performance.now());
            await sleep(Math.max(0, 7500 - (arrived - t0)));
            const atRest = await read(page);
            const hit = await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                return el ? (el.closest("a, button")?.getAttribute("aria-label") ?? el.closest("a, button")?.getAttribute("data-seat") ?? el.className?.baseVal ?? el.className ?? el.nodeName) : null;
            }, sw);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const after = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            const tog = frames.filter((f) => f.toggle).map((f) => f.toggle[0]);
            const folded = frames.find((f) => f.collapsed);
            return {
                openAtLoad: !s0.collapsed,
                pagesRoot0: s0.root,
                capsule0: capsule,
                switch0: s0.toggle,
                arrivedMsAfterLoad: Math.round(arrived - t0),
                foldedMsAfterLoad: folded ? Math.round(folded.t - t0) : null,
                switchAtRest: atRest.toggle,
                switchMovedPx: tog.length ? Math.round((Math.max(...tog) - Math.min(...tog)) * 100) / 100 : null,
                underPointerAtClick: hit,
                schemeFlipped: after.dark !== s0.dark,
                ...(await log(page)),
            };
        } finally {
            await ctx.close();
        }
    },
    async crossEF(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = toggleC(s0);
            const f = faceC(s0);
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
            const sw = toggleC(s0);
            const f = faceC(s0);
            await page.mouse.move(f.x, s0.root[1] - 6);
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
    async tap(browser, target, scheme, motion) {
        const out = {};
        {
            const { ctx, page } = await open(browser, target, "?page=tracker", phone(scheme, motion));
            try {
                out.coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
                const s0 = await read(page);
                await page.evaluate(() => window.__W.start());
                const sw = toggleC(s0);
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
            const { ctx, page } = await open(browser, target, "?page=tracker", phone(scheme, motion));
            try {
                const s0 = await read(page);
                const f = faceC(s0);
                await page.touchscreen.tap(f.x, f.y);
                await sleep(700);
                const after = await read(page);
                out.faceOpened = !after.collapsed;
                out.faceSchemeKept = after.dark === s0.dark;
            } finally {
                await ctx.close();
            }
        }
        out.pass = out.coarse && out.switchToggled && out.switchFoldedThroughout && out.faceOpened && out.faceSchemeKept;
        return out;
    },
    async pressDesk(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker&eo=press", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const f = faceC(s0);
            const sw = toggleC(s0);
            await page.mouse.move(f.x, f.y - 160);
            await glide(page, { x: f.x, y: f.y - 160 }, f, 8);
            await sleep(600);
            const afterRestFace = await read(page);
            await page.evaluate(() => window.__W.start());
            await glide(page, f, sw, 6);
            await sleep(300);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const afterSwitch = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            await glide(page, sw, f, 6);
            await sleep(200);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(900);
            const afterFaceClick = await read(page);
            return {
                pass: afterRestFace.collapsed && flipped(s0, afterSwitch, frames) && afterSwitch.collapsed && !afterFaceClick.collapsed,
                foldedAfterRestOnFace: afterRestFace.collapsed,
                switchFlipped: flipped(s0, afterSwitch, frames),
                foldedAfterSwitch: afterSwitch.collapsed,
                faceClickOpened: !afterFaceClick.collapsed,
                ...(await log(page)),
            };
        } finally {
            await ctx.close();
        }
    },
    async tipSearch(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker&tip=1", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const se = centre(s0.seats.Search ?? s0.seats.search);
            const f = faceC(s0);
            await page.mouse.move(se.x, se.y - 160);
            await sleep(200);
            await page.evaluate(() => window.__W.start());
            await glide(page, { x: se.x, y: se.y - 160 }, se, 8);
            await sleep(900);
            const tipOpen = await page.evaluate(() => !!document.querySelector('[role="tooltip"], [data-slot="tooltip-content"]'));
            const before = await read(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const after = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            await page.mouse.move(f.x, f.y);
            await sleep(600);
            const afterFace = await read(page);
            const o = openedAt(frames);
            return {
                pass: o == null && before.collapsed && after.searches - s0.searches === 1 && after.collapsed && !afterFace.collapsed,
                tipOpen,
                openedWhileOnSearch: o != null,
                searchPresses: after.searches - s0.searches,
                foldedAfterClick: after.collapsed,
                faceOpened: !afterFace.collapsed,
                ...(await log(page)),
            };
        } finally {
            await ctx.close();
        }
    },
    async openSeat(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const f = faceC(s0);
            await page.mouse.move(f.x, f.y - 160);
            await glide(page, { x: f.x, y: f.y - 160 }, f, 8);
            await page.waitForFunction(() => document.querySelector(".glass-dock.expanded:not([data-morphing])"), null, { timeout: 5000 });
            await sleep(300);
            const opened = await read(page);
            const sw = toggleC(opened);
            // Recording starts before the approach, so a flip on the click lands inside it.
            await page.evaluate(() => window.__W.start());
            await glide(page, f, sw, 6);
            await sleep(400);
            const atPress = await read(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(600);
            const after = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            const hit = await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                return el ? (el.closest("a, button")?.getAttribute("aria-label") ?? el.nodeName) : null;
            }, sw);
            return {
                pass: !opened.collapsed && flipped(s0, after, frames) && !after.collapsed,
                flips: flipsOf(frames),
                s0Dark: s0.dark,
                afterDark: after.dark,
                darkSeq: darkSeq(frames),
                openAtPress: !atPress.collapsed,
                morphingAtPress: atPress.morphing,
                toggleOpened: opened.toggle,
                toggleAtPress: atPress.toggle,
                hit,
                ...(await log(page)),
            };
        } finally {
            await ctx.close();
        }
    },
    async refold(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const f = faceC(s0);
            await page.mouse.move(f.x, f.y - 160);
            await glide(page, { x: f.x, y: f.y - 160 }, f, 8);
            await page.waitForFunction(() => document.querySelector(".glass-dock.expanded:not([data-morphing])"), null, { timeout: 5000 });
            await page.evaluate(() => window.__dock.collapse());
            await page.waitForFunction(() => document.querySelector(".glass-dock.collapsed:not([data-morphing])"), null, { timeout: 5000 });
            await sleep(600);
            const s1 = await read(page);
            const sw = toggleC(s1);
            const f1 = faceC(s1);
            await page.mouse.move(f1.x + 2, f1.y);
            await sleep(400);
            const afterMoveOnFace = await read(page);
            await page.evaluate(() => window.__W.start());
            await glide(page, f1, sw, 6);
            await sleep(400);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(450);
            const afterClick = await read(page);
            const frames = await page.evaluate(() => window.__W.stop());
            await glide(page, sw, f1, 6);
            await sleep(600);
            const afterBackOnFace = await read(page);
            return {
                foldedByCollapse: s1.collapsed,
                foldedAfterMoveOnFace: afterMoveOnFace.collapsed,
                switchFlipped: flipped(s0, afterClick, frames),
                foldedAfterClick: afterClick.collapsed,
                foldedAfterBackOnFace: afterBackOnFace.collapsed,
            };
        } finally {
            await ctx.close();
        }
    },
    // Added by the round-2 critic (critic-r2c). along: from 40 px left of the dock at the face's height, across the face onto the switch
    // in 12 even moves 25 ms apart (about 300 ms), rest 400 ms, click. alongFast: the same in 4 moves 25 ms apart.
    // Reads whether the dock opened before the pointer reached the switch and what the click hit. No pass: compared.
    along: (b, t, s, m) => alongCell(b, t, s, m, 12),
    alongFast: (b, t, s, m) => alongCell(b, t, s, m, 4),
    // Added by the round-2 critic (critic-r2c). clickFaceLeave: onto the switch, rest 300 ms, click (the press focuses the switch in
    // Chromium), onto the face, rest 600 ms, then out of the dock to 200 px above it and wait 6.8 s. Reads whether
    // the dock opened on the face, where focus stands, and whether it folded after the leave. No pass: compared.
    async clickFaceLeave(browser, target, scheme, motion) {
        const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
        try {
            const s0 = await read(page);
            const sw = toggleC(s0);
            const f = faceC(s0);
            await page.mouse.move(sw.x, sw.y - 160);
            await glide(page, { x: sw.x, y: sw.y - 160 }, sw, 8);
            await sleep(300);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const afterClick = await read(page);
            await glide(page, sw, f, 6);
            await sleep(600);
            const onFace = await read(page);
            const focus = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.nodeName);
            await glide(page, f, { x: f.x, y: s0.root[1] - 200 }, 6);
            await sleep(6800);
            const away = await read(page);
            return {
                flipped: afterClick.dark !== s0.dark,
                foldedAfterClick: afterClick.collapsed,
                openedOnFace: !onFace.collapsed,
                focusOnFace: focus,
                foldedAfterLeave: away.collapsed,
            };
        } finally {
            await ctx.close();
        }
    },
};

const browser = await engine.launch({ headless: true });
const rows = [];
try {
    console.log(`[${new Date().toISOString().slice(11, 19)}] ${engineName} ${browser.version()} targets ${targets} cells ${cells}`);
    for (const cell of cells) {
        for (const target of targets) {
            for (const [scheme, motion] of COMBOS) {
                let row;
                try {
                    row = { cell, target, scheme, motion, ...(await CELLS[cell](browser, target, scheme, motion)) };
                } catch (e) {
                    row = { cell, target, scheme, motion, pass: false, error: String(e).split("\n")[0] };
                }
                rows.push(row);
                console.log(`[${new Date().toISOString().slice(11, 19)}] ${JSON.stringify(row)}`);
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
    console.log(`wrote ${outPath} (${rows.length} rows)`);
}
