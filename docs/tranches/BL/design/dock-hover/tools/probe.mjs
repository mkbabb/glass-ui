// probe.mjs <chromium|webkit> <out.json> [witness,...] [target,...]
//
// The dock-hover witnesses. Each target is a built witness page (tools/build-witness.sh), served to each context
// through page routes, with no server process; `preview` is the invitation's preview on 127.0.0.1:4180, loaded
// read-only when it answers. One browser per run, a new context per cell, both closed in `finally`.
//
//   rest     the tracker at 1440, a mouse: the pointer comes onto the folded dock's switch and rests 600 ms (ten
//            times the wait); then a click. PASS: the dock never opens, and the first click flips the scheme once.
//   slow     the same, the pointer coming down onto the switch from 40 px above over about half a second.
//   face     the pointer onto the folded face. PASS: the dock opens.
//   crossEF  onto the switch, rest 300 ms, then onto the face. PASS: folded on the switch, open after the move,
//            not sooner than the wait after it.
//   crossFE  onto the face, then onto the switch inside the wait, rest 600 ms, click. PASS: never opens; the first
//            click flips the scheme once.
//   tap      the tracker at 390 with touch: a tap on the switch flips the scheme with the dock folded; a tap on the
//            folded face opens it.
//   invite   the invitation's dock (never folds) at 1440 and 390: the plate's, the root's and each seat's boxes in
//            every frame while a mouse goes onto each seat and off it.
//
// Light and dark (the context's colour scheme), Reduce Motion on and off, in every cell.
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const [engineName = "chromium", outPath = "probe.json", onlyArg = "rest,slow,face,crossEF,crossFE,tap,invite", targetArg = "base,cure"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const only = new Set(onlyArg.split(","));
const HERE = new URL(".", import.meta.url).pathname;
const TREES = join(HERE, "..", "trees");
const TARGETS = { base: join(TREES, "page-base-2", "dist"), cure: join(TREES, "page-cure-2", "dist") };
const targets = targetArg.split(",").filter((t) => t === "preview" || TARGETS[t]);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const PREVIEW = "http://127.0.0.1:4180/";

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

// In the page before any script: a frame recorder. Each animation frame reads the dock's root, plate, folded face,
// toggle, persistent regions and seats, its posture, the morph flag and the scheme.
const INIT = () => {
    const W = { frames: [], rec: false, clicks: [] };
    window.__W = W;
    const r = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.right, b.bottom].map((v) => Math.round(v * 100) / 100);
    };
    const name = (el) => el.getAttribute("data-seat") || el.getAttribute("aria-label") || el.textContent.trim().slice(0, 16) || el.className;
    W.read = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return null;
        const seats = {};
        for (const el of root.querySelectorAll(":scope .dock-run > :is(a, button), :scope .dock-persistent > :is(a, button)")) seats[name(el)] = r(el);
        const hov = [...document.querySelectorAll(":hover")].pop();
        const seat = hov?.closest?.(".glass-dock :is(a, button)");
        return {
            t: Math.round(performance.now() * 10) / 10,
            hovered: seat ? name(seat) : null,
            collapsed: root.classList.contains("collapsed"),
            morphing: root.hasAttribute("data-morphing"),
            dark: document.documentElement.classList.contains("dark"),
            root: r(root),
            plate: r(root.querySelector(".dock-plate")),
            face: r(root.querySelector(".dock-layer--summary")),
            toggle: r(root.querySelector(".dark-mode-toggle-button")),
            end: r(root.querySelector(".dock-persistent-end")),
            seats,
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
            W.clicks.push({ t: Math.round(performance.now()), on: el ? name(el) : e.target?.className ?? null, prevented: e.defaultPrevented });
        },
        true,
    );
};

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
const centre = (b) => (b ? { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2 } : null);

async function open(browser, target, query, options) {
    const ctx = await browser.newContext(options);
    await ctx.addInitScript(INIT);
    let url;
    if (target === "preview") url = PREVIEW;
    else url = (await route(ctx, target)) + query;
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector(".glass-dock", { timeout: 20000 });
    await page.waitForTimeout(target === "preview" ? 2500 : 500);
    return { ctx, page };
}

const desk = (scheme, motion) => ({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: motion });
const phone = (scheme, motion) => ({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: scheme, reducedMotion: motion });

async function rest(page) {
    return page.evaluate(() => window.__W.read());
}

/** Move the mouse to a point in `steps` events, `gap` ms apart. */
async function glide(page, from, to, steps, gap = 0) {
    for (let i = 1; i <= steps; i++) {
        await page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps);
        if (gap) await sleep(gap);
    }
}

function summarise(frames) {
    const opened = frames.findIndex((f) => !f.collapsed);
    return { frames: frames.length, openedAtFrame: opened, openedAt: opened >= 0 ? frames[opened].t : null };
}

/** The pointer resting on the switch, reached fast or slowly; then a click. */
async function runRest(browser, target, scheme, motion, kind, query = "?page=tracker", seat = null) {
    const { ctx, page } = await open(browser, target, query, desk(scheme, motion));
    try {
        const s0 = await rest(page);
        const sw = centre(seat ? s0.seats[seat] : s0.toggle);
        const searches = () => page.evaluate(() => Number(document.querySelector(".glass-dock")?.getAttribute("data-searches") ?? 0));
        const searches0 = await searches();
        const from = kind === "slow" ? { x: sw.x, y: sw.y - 40 } : { x: sw.x, y: sw.y - 160 };
        await page.mouse.move(from.x, from.y);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        const t0 = await page.evaluate(() => performance.now());
        if (kind === "slow") await glide(page, from, sw, 24, 20);
        else await glide(page, from, sw, 8);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(600);
        const beforeClick = await rest(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(450);
        const after = await rest(page);
        const frames = await page.evaluate(() => window.__W.stop());
        const clicks = await page.evaluate(() => window.__W.clicks);
        const flips = frames.reduce((n, f, i) => n + (i > 0 && f.dark !== frames[i - 1].dark ? 1 : 0), 0);
        const pressed = (await searches()) - searches0;
        const box = (f) => (seat ? f.seats[seat] : f.toggle);
        const toggleMoved = Math.max(0, ...frames.filter(box).map((f) => Math.abs(box(f)[0] - box(s0)[0])));
        const s = summarise(frames);
        // The first click acts: the switch flips the scheme once, Search counts one press.
        const acted = seat === "search" ? pressed === 1 && flips === 0 : after.dark !== s0.dark && flips === 1;
        const pass = s.openedAtFrame < 0 && acted && after.collapsed;
        return {
            witness: kind, target, scheme, motion, pass, seat: seat ?? "switch", searchPresses: pressed,
            approachMs: Math.round(arrived - t0),
            openedMsAfterArrival: s.openedAt != null ? Math.round(s.openedAt - arrived) : null,
            foldedBeforeClick: beforeClick.collapsed, foldedAfter: after.collapsed,
            schemeFlipped: after.dark !== s0.dark, flips, toggleMovedPx: Math.round(toggleMoved * 100) / 100,
            clickOn: clicks.map((c) => `${c.on}${c.prevented ? " (prevented)" : ""}`),
        };
    } finally {
        await ctx.close();
    }
}

async function runFace(browser, target, scheme, motion) {
    const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
    try {
        const s0 = await rest(page);
        const face = centre(s0.face);
        await page.mouse.move(face.x, face.y - 160);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        await glide(page, { x: face.x, y: face.y - 160 }, face, 8);
        const arrived = await page.evaluate(() => performance.now());
        await sleep(600);
        const frames = await page.evaluate(() => window.__W.stop());
        const s = summarise(frames);
        return { witness: "face", target, scheme, motion, pass: s.openedAtFrame >= 0, openedMsAfterArrival: s.openedAt != null ? Math.round(s.openedAt - arrived) : null };
    } finally {
        await ctx.close();
    }
}

async function runCrossEF(browser, target, scheme, motion) {
    const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
    try {
        const s0 = await rest(page);
        const sw = centre(s0.toggle);
        const face = centre(s0.face);
        await page.mouse.move(sw.x, sw.y - 160);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        await glide(page, { x: sw.x, y: sw.y - 160 }, sw, 8);
        await sleep(300);
        const onSwitch = await rest(page);
        const moveAt = await page.evaluate(() => performance.now());
        await glide(page, sw, face, 4);
        await sleep(600);
        const frames = await page.evaluate(() => window.__W.stop());
        const s = summarise(frames);
        const openedAfterMove = s.openedAt != null ? Math.round(s.openedAt - moveAt) : null;
        const pass = onSwitch.collapsed && openedAfterMove != null && openedAfterMove >= 50;
        return { witness: "crossEF", target, scheme, motion, pass, foldedOnSwitch: onSwitch.collapsed, openedMsAfterMoveToFace: openedAfterMove };
    } finally {
        await ctx.close();
    }
}

async function runCrossFE(browser, target, scheme, motion) {
    const { ctx, page } = await open(browser, target, "?page=tracker", desk(scheme, motion));
    try {
        const s0 = await rest(page);
        const sw = centre(s0.toggle);
        const face = centre(s0.face);
        // Just above the plate, then one move onto the face and one onto the switch: Playwright's WebKit takes
        // 16 to 50 ms a move, so a crossing in steps can outlast the wait it is meant to beat.
        await page.mouse.move(face.x, s0.plate[1] - 6);
        await sleep(200);
        await page.evaluate(() => window.__W.start());
        const onFace0 = await page.evaluate(() => performance.now());
        await page.mouse.move(face.x, face.y);
        await page.mouse.move(sw.x, sw.y);
        const onSwitch = await page.evaluate(() => performance.now());
        await sleep(600);
        const beforeClick = await rest(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(450);
        const after = await rest(page);
        const frames = await page.evaluate(() => window.__W.stop());
        const clicks = await page.evaluate(() => window.__W.clicks);
        const flips = frames.reduce((n, f, i) => n + (i > 0 && f.dark !== frames[i - 1].dark ? 1 : 0), 0);
        const s = summarise(frames);
        // The cell's premise: the pointer reached the switch inside the wait, counted from the move that brought it in.
        const premise = onSwitch - onFace0 < 60;
        const pass = premise && s.openedAtFrame < 0 && after.dark !== s0.dark && flips === 1 && after.collapsed;
        return {
            witness: "crossFE", target, scheme, motion, pass, premise,
            inToSwitchMs: Math.round(onSwitch - onFace0),
            openedMsAfterFace: s.openedAt != null ? Math.round(s.openedAt - onFace0) : null,
            foldedBeforeClick: beforeClick.collapsed, foldedAfter: after.collapsed, schemeFlipped: after.dark !== s0.dark, flips,
            clickOn: clicks.map((c) => `${c.on}${c.prevented ? " (prevented)" : ""}`),
        };
    } finally {
        await ctx.close();
    }
}

async function runTap(browser, target, scheme, motion) {
    const out = { witness: "tap", target, scheme, motion };
    {
        const { ctx, page } = await open(browser, target, "?page=tracker", phone(scheme, motion));
        try {
            out.coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
            const s0 = await rest(page);
            const sw = centre(s0.toggle);
            await page.evaluate(() => window.__W.start());
            await page.touchscreen.tap(sw.x, sw.y);
            await sleep(700);
            const after = await rest(page);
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
            const s0 = await rest(page);
            const face = centre(s0.face);
            await page.touchscreen.tap(face.x, face.y);
            await sleep(700);
            const after = await rest(page);
            out.faceOpened = !after.collapsed;
            out.faceSchemeKept = after.dark === s0.dark;
        } finally {
            await ctx.close();
        }
    }
    out.pass = out.switchToggled && out.switchFoldedThroughout && out.faceOpened && out.faceSchemeKept;
    return out;
}

/** The invitation's dock: every box in every frame while the mouse goes onto each seat and off it. */
async function runInvite(browser, target, w, scheme, motion, variant) {
    const options = w === 1440 ? desk(scheme, motion) : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: scheme, reducedMotion: motion };
    const { ctx, page } = await open(browser, target, `?page=invite&${variant}`, options);
    try {
        const s0 = await rest(page);
        const park = { x: centre(s0.root).x, y: s0.root[1] - 140 };
        await page.mouse.move(park.x, park.y);
        await sleep(300);
        await page.evaluate(() => window.__W.start());
        await sleep(150);
        const marks = [];
        for (const [seat, box] of Object.entries(s0.seats)) {
            const c = centre(box);
            const t = await page.evaluate(() => performance.now());
            await glide(page, park, c, 6);
            await sleep(450);
            const t1 = await page.evaluate(() => performance.now());
            await glide(page, c, park, 6);
            await sleep(350);
            marks.push({ seat, on: t, off: t1 });
        }
        const frames = await page.evaluate(() => window.__W.stop());
        const first = frames[0];
        const keys = ["root", "plate", ...Object.keys(first.seats)];
        const box = (f, k) => (k === "root" ? f.root : k === "plate" ? f.plate : f.seats[k]);
        const worst = {};
        let worstAny = { d: 0 };
        for (const f of frames) {
            for (const k of keys) {
                const a = box(first, k);
                const b = box(f, k);
                if (!a || !b) continue;
                const d = Math.max(...a.map((v, i) => Math.abs(v - b[i])));
                const dy = Math.max(Math.abs(a[1] - b[1]), Math.abs(a[3] - b[3]));
                if (!worst[k] || d > worst[k].d) {
                    const during = marks.find((m) => f.t >= m.on && f.t < m.on + 800)?.seat ?? null;
                    worst[k] = { d: Math.round(d * 100) / 100, dy: Math.round(dy * 100) / 100, at: f.t, during, from: a, to: b };
                }
                if (d > worstAny.d) worstAny = { d: Math.round(d * 100) / 100, key: k };
            }
        }
        const movedFrames = frames.filter((f) => keys.some((k) => {
            const a = box(first, k);
            const b = box(f, k);
            return a && b && a.some((v, i) => Math.abs(v - b[i]) > 0.5);
        })).length;
        // Each seat the mouse went onto held `:hover` in the frames of its rest.
        const hoverHeld = Object.fromEntries(
            marks.map((m) => [m.seat, frames.filter((f) => f.t >= m.on && f.t < m.off && f.hovered === m.seat).length]),
        );
        return {
            witness: "invite", target, w, scheme, motion, variant, hoverHeld,
            frames: frames.length, movedFrames, worstPx: worstAny.d, worstKey: worstAny.key ?? null,
            plate: worst.plate ?? null, root: worst.root ?? null,
            seats: Object.fromEntries(Object.entries(worst).filter(([k]) => k !== "plate" && k !== "root").map(([k, v]) => [k, { d: v.d, dy: v.dy, during: v.during }])),
            rest: s0,
            pass: worstAny.d <= 0.5,
        };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const rows = [];
const stamp = () => new Date().toISOString().slice(11, 19);
const log = (r) => console.log(`[${stamp()}] ${JSON.stringify(r).slice(0, 400)}`);
// One cell's failure (a page that never loads) is recorded and the run goes on.
const cell = async (witness, target, scheme, motion, fn) => {
    try {
        return await fn();
    } catch (e) {
        return { witness, target, scheme, motion, pass: false, error: String(e).split("\n")[0] };
    }
};
try {
    rows.push({ witness: "meta", engine: engineName, version: browser.version(), targets });
    console.log(`[${stamp()}] ${engineName} ${browser.version()} targets ${targets.join(",")}`);
    for (const target of targets) {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                if (target !== "preview") {
                    if (only.has("rest")) log(rows[rows.push(await cell("rest", target, scheme, motion, () => runRest(browser, target, scheme, motion, "rest"))) - 1]);
                    if (only.has("slow")) log(rows[rows.push(await cell("slow", target, scheme, motion, () => runRest(browser, target, scheme, motion, "slow"))) - 1]);
                    // NavDock.vue at 02:03: Search beside the switch in the persistent end.
                    if (only.has("search")) {
                        log(rows[rows.push(await cell("restSearch", target, scheme, motion, () => runRest(browser, target, scheme, motion, "restSearch", "?page=tracker&search=1", "search"))) - 1]);
                        log(rows[rows.push(await cell("restSwitchS", target, scheme, motion, () => runRest(browser, target, scheme, motion, "restSwitchS", "?page=tracker&search=1"))) - 1]);
                    }
                    if (only.has("face")) log(rows[rows.push(await cell("face", target, scheme, motion, () => runFace(browser, target, scheme, motion))) - 1]);
                    if (only.has("crossEF")) log(rows[rows.push(await cell("crossEF", target, scheme, motion, () => runCrossEF(browser, target, scheme, motion))) - 1]);
                    if (only.has("crossFE")) log(rows[rows.push(await cell("crossFE", target, scheme, motion, () => runCrossFE(browser, target, scheme, motion))) - 1]);
                    if (only.has("tap")) log(rows[rows.push(await cell("tap", target, scheme, motion, () => runTap(browser, target, scheme, motion))) - 1]);
                }
                if (only.has("invite")) {
                    const variants = target === "preview" ? [""] : ["v=refine", "v=main", "v=refine&end=1"];
                    for (const w of [1440, 390]) {
                        for (const variant of variants) {
                            const r = await cell("invite", target, scheme, motion, () => runInvite(browser, target, w, scheme, motion, variant));
                            Object.assign(r, { w, variant });
                            rows.push(r);
                            console.log(`[${stamp()}] invite ${target} ${w} ${scheme} ${motion} ${variant || "preview"}: worst ${r.worstPx}px (${r.worstKey}) plate ${r.plate?.d}/${r.plate?.dy} moved frames ${r.movedFrames}/${r.frames}`);
                        }
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
    console.log(`[${stamp()}] wrote ${outPath} (${rows.length} rows)`);
}
