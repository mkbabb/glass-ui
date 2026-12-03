// The dock hover lane's round-5 critic: the build seat's round-5 copy, its targets moved to the critic's builds (trees/critic-r5-page-{rc3,merge,1114}).
// The dock hover lane's build seat, round 5: the round-4 critic's copy, its targets moved to this round's builds (trees/r5-page-rc3, trees/r5-page-merge, trees/r5-page-1114), with fixR4 the round-4 critic's own page of its form (trees/critic-r4-page-fix, read only), and two cells added (emptyPressPad, emptyPressPadEnd).
// The dock hover lane's round-4 critic: the build seat's round-4 copy, its targets moved to the critic's builds (trees/critic-r4-page-rc3, trees/critic-r4-page-merge, trees/critic-r4-page-1114).
// The dock-hover build seat, round 4: the round-3 critic's copy, its rc3 and merge targets moved to this round's builds (trees/r4-page-rc3, trees/r4-page-merge). probe-intent.mjs <engine> <out.json> [cells] [targets] [combos]: the hover intent's cells on the build seat's round-3
// builds, rc3 (trees/r3-page-rc3, 11.2.0-rc.3 at d515ec44b) and merge (trees/r3-page-merge, rc.3 with 11.1.4 merged
// and resolved), on the harness's intent page (harness/Intent.vue: an in-flow folded dock 700 px down the page),
// served through page routes. The cells follow m1-asks' tools/r3-probe.mjs, at 1440 x 900, in each colour scheme and
// motion setting:
//   scroll     ?intent=300. The pointer rests at y 300 over the face's column; the wheel scrolls the face under it;
//              1.2 s later, a 4 px move. PASS: under the pointer, shut with no move, shut 250 ms after the move,
//              then open, 280 to 500 ms after the move.
//   scrollEnd  ?intent=300&end=1. The same, with the persistent end's seat ("Mode") scrolled under the pointer; the
//              4 px move stays on the seat; 800 ms later the pointer goes onto the face. PASS: shut with no move,
//              shut 800 ms after the move on the seat, then open, 280 to 500 ms after reaching the face.
//   flick      the default intent. One move from elsewhere on the page onto the face, then a rest. PASS: open,
//              50 to 250 ms after the enter.
// One browser per run, one context per cell, each context and the browser closed in a finally. Run under the guard
// (WebKit under --exclusive webkit).
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const [engineName = "chromium", outPath = "intent.json", cellArg = "scroll,scrollEnd,flick", targetArg = "rc3,merge", comboArg = "all"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const HERE = new URL(".", import.meta.url).pathname;
const TREES = join(HERE, "..", "..", "trees");
const TARGETS = { rc3: join(TREES, "critic-r5-page-rc3", "dist"), merge: join(TREES, "critic-r5-page-merge", "dist"), v1114: join(TREES, "critic-r5-page-1114", "dist"), fixR4: join(TREES, "critic-r4-page-fix", "dist") };
const targets = targetArg.split(",").filter((t) => TARGETS[t]);
const cells = cellArg.split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const COMBOS = comboArg === "two" ? [["light", "no-preference"], ["dark", "reduce"]] : [["light", "no-preference"], ["light", "reduce"], ["dark", "no-preference"], ["dark", "reduce"]];
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

async function open(browser, label, query, scheme, motion) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: motion });
    const root = TARGETS[label];
    await ctx.route(`http://${label}.dock.test/**`, async (r) => {
        let path = normalize(decodeURIComponent(new URL(r.request().url()).pathname)).replace(/^\/+/, "");
        if (!path || path.endsWith("/")) path += "index.html";
        try {
            await r.fulfill({ status: 200, body: await readFile(join(root, path)), contentType: TYPES[extname(path)] ?? "application/octet-stream" });
        } catch {
            await r.fulfill({ status: 404, body: "not found" });
        }
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`http://${label}.dock.test/?page=intent${query}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector("#dock", { timeout: 20000 });
    await page.waitForTimeout(800);
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__I = { events: [], openedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) dock.addEventListener(t, (e) => w.events.push({ t, at: performance.now() }));
        new MutationObserver(() => {
            if (w.openedAt === null && dock.classList.contains("expanded")) w.openedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
    return { ctx, page, errors };
}

const box = (page, sel) => page.evaluate((sel) => {
    const b = document.querySelector(sel).getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, top: b.top, left: b.left, width: b.width, height: b.height };
}, sel);
const isOpen = (page) => page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
const now = (page) => page.evaluate(() => performance.now());
const openedAt = (page) => page.evaluate(() => window.__I.openedAt);
const dark = (page) => page.evaluate(() => document.documentElement.classList.contains("dark"));
const presses_ = (page) => page.evaluate(() => Number(document.querySelector("main").dataset.presses));
async function inView(page) {
    await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
    await sleep(400);
    await page.mouse.move(5, 5);
    await page.mouse.move(40, 60, { steps: 3 });
    await sleep(200);
}
const inDock = (page, x, y) => page.evaluate(({ x, y }) => document.getElementById("dock").contains(document.elementFromPoint(x, y)), { x, y });

/** Rest the pointer at y 300 over `aim`'s column and wheel `aim` under it. */
async function scrollUnder(page, sel) {
    const a = await box(page, sel);
    const x = Math.round(a.x);
    const y = 300;
    await page.mouse.move(x - 30, 120);
    await page.mouse.move(x, y, { steps: 5 });
    await sleep(250);
    await page.mouse.wheel(0, Math.round(a.y - y));
    await sleep(1200);
    return { x, y, under: await inDock(page, x, y) };
}

const CELLS = {
    async scroll(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock .dock-layer--summary");
            const openWithNoMove = await isOpen(page);
            const t0 = await now(page);
            await page.mouse.move(x + 4, y);
            await sleep(250);
            const at250 = await isOpen(page);
            await sleep(600);
            const o = await openedAt(page);
            const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
            const open = await isOpen(page);
            const pass = under && !openWithNoMove && !at250 && open && msFromMove >= 280 && msFromMove <= 500;
            return { pass, under, openWithNoMove, at250AfterMove: at250, open, msFromMove, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async scrollEnd(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const onSeat = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest("[data-seat='mode']"), { x, y });
            const openWithNoMove = await isOpen(page);
            await page.mouse.move(x + 4, y);
            await sleep(800);
            const openAfterSeatMove = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const t0 = await now(page);
            await page.mouse.move(face.x, face.y, { steps: 4 });
            const reached = await now(page);
            await sleep(700);
            const o = await openedAt(page);
            const open = await isOpen(page);
            const msFromFace = o !== null && o >= t0 ? Math.round(o - reached) : null;
            const pass = under && onSeat && !openWithNoMove && !openAfterSeatMove && open && msFromFace >= 250 && msFromFace <= 500;
            return { pass, under, onSeat, openWithNoMove, openAfterSeatMove, open, msFromFace, moveMs: Math.round(reached - t0), dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async flick(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "", scheme, motion);
        try {
            await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
            await sleep(300);
            await page.mouse.move(5, 5);
            await page.mouse.move(40, 60, { steps: 3 });
            await sleep(200);
            const face = await box(page, "#dock .dock-layer--summary");
            const t0 = await now(page);
            await page.mouse.move(face.x, face.y);
            await sleep(600);
            const enter = await page.evaluate((t0) => window.__I.events.find((e) => e.at >= t0)?.at ?? null, t0);
            const o = await openedAt(page);
            const msFromEnter = o !== null && enter !== null ? Math.round(o - enter) : null;
            const open = await isOpen(page);
            return { pass: open && msFromEnter >= 50 && msFromEnter <= 250, open, msFromEnter, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },

    // The round-3 critic's cells.
    // stillPress: the default intent, end=1. The Mode seat scrolled under a still pointer; a press there with no move
    // (down and up where the pointer stands); then the pointer goes onto the face. PASS: one press, shut through it,
    // then open 40 to 400 ms after reaching the face (the cure's "a press on the switch, then a move onto the face").
    async stillPress(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const onSeat = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest("[data-seat='mode']"), { x, y });
            await page.mouse.down();
            await page.mouse.up();
            await sleep(400);
            const presses = await presses_(page);
            const openAfterPress = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const t0 = await now(page);
            await page.mouse.move(face.x, face.y, { steps: 4 });
            const reached = await now(page);
            await sleep(700);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const msFromMoveStart = o !== null ? Math.round(o - t0) : null;
            const pass = under && onSeat && presses === 1 && !openAfterPress && open_ && msFromMoveStart >= 0 && msFromMoveStart <= 400;
            return { pass, under, onSeat, presses, openAfterPress, open: open_, msFromMoveStart, moveMs: Math.round(reached - t0), dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // ef300: intent=300, end=1, the dock in view. A move from the page onto Mode, a rest of 1 s, then onto the face.
    // PASS: shut on the seat, shut 250 ms after reaching the face, open 280 to 500 ms after it.
    async ef300(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1", scheme, motion);
        try {
            await inView(page);
            const seat = await box(page, "#dock [data-seat='mode']");
            await page.mouse.move(seat.x, seat.y - 120);
            await page.mouse.move(seat.x, seat.y, { steps: 4 });
            await sleep(1000);
            const openOnSeat = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            await page.mouse.move(face.x, face.y, { steps: 4 });
            const reached = await now(page);
            await sleep(250);
            const at250 = await isOpen(page);
            await sleep(450);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const msFromFace = o !== null ? Math.round(o - reached) : null;
            const pass = !openOnSeat && !at250 && open_ && msFromFace >= 250 && msFromFace <= 500;
            return { pass, openOnSeat, at250, open: open_, msFromFace, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // fe300: intent=300, end=1, the dock in view. A move onto the face, 150 ms, onto Mode, a rest of 900 ms, a click;
    // back onto the face. PASS: shut through the seat and the click (one press), then open 280 to 500 ms after the face.
    async fe300(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1", scheme, motion);
        try {
            await inView(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const seat = await box(page, "#dock [data-seat='mode']");
            await page.mouse.move(face.x, face.y - 120);
            await page.mouse.move(face.x, face.y, { steps: 3 });
            await sleep(150);
            await page.mouse.move(seat.x, seat.y, { steps: 3 });
            await sleep(900);
            const openOnSeat = await isOpen(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const presses = await presses_(page);
            const openAfterClick = await isOpen(page);
            const face2 = await box(page, "#dock .dock-layer--summary");
            await page.mouse.move(face2.x, face2.y, { steps: 3 });
            const reached = await now(page);
            await sleep(700);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const msFromFace = o !== null ? Math.round(o - reached) : null;
            const pass = !openOnSeat && presses === 1 && !openAfterClick && open_ && msFromFace >= 250 && msFromFace <= 500;
            return { pass, openOnSeat, presses, openAfterClick, open: open_, msFromFace, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // scrollFaceEnd: rc.3's scroll cell with a persistent end present (end=1): the face scrolled under a still pointer.
    async scrollFaceEnd(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock .dock-layer--summary");
            const openWithNoMove = await isOpen(page);
            const t0 = await now(page);
            await page.mouse.move(x + 4, y);
            await sleep(250);
            const at250 = await isOpen(page);
            await sleep(600);
            const o = await openedAt(page);
            const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
            const open_ = await isOpen(page);
            const pass = under && !openWithNoMove && !at250 && open_ && msFromMove >= 280 && msFromMove <= 500;
            return { pass, under, openWithNoMove, at250AfterMove: at250, open: open_, msFromMove, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // emptyScroll: intent=300, end=1, face=0 (an empty summary). The Mode seat scrolled under a still pointer; 1.2 s;
    // a 4 px move on it. PASS: shut with no move, shut 250 ms after the move, open 280 to 500 ms after it.
    async emptyScroll(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1&face=0", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const summary = await page.evaluate(() => document.getElementById("dock").getAttribute("data-summary"));
            const openWithNoMove = await isOpen(page);
            const t0 = await now(page);
            await page.mouse.move(x + 4, y);
            await sleep(250);
            const at250 = await isOpen(page);
            await sleep(600);
            const o = await openedAt(page);
            const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
            const open_ = await isOpen(page);
            const pass = under && summary === "empty" && !openWithNoMove && !at250 && open_ && msFromMove >= 280 && msFromMove <= 500;
            return { pass, under, summary, openWithNoMove, at250AfterMove: at250, open: open_, msFromMove, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // pressMoved: eo=press, end=1, the dock in view. A move onto the face, a rest of 600 ms; onto Mode, 600 ms; a click
    // on the face. PASS: shut through both rests, open after the click.
    async pressMoved(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1&eo=press", scheme, motion);
        try {
            await inView(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const seat = await box(page, "#dock [data-seat='mode']");
            await page.mouse.move(face.x, face.y - 120);
            await page.mouse.move(face.x, face.y, { steps: 3 });
            await sleep(600);
            const openOnFace = await isOpen(page);
            await page.mouse.move(seat.x, seat.y, { steps: 3 });
            await sleep(600);
            const openOnSeat = await isOpen(page);
            await page.mouse.click(face.x, face.y);
            await sleep(500);
            const open_ = await isOpen(page);
            return { pass: !openOnFace && !openOnSeat && open_, openOnFace, openOnSeat, open: open_, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // The round-4 critic's cells.
    // stillFace: intent=300, end=1. The Mode seat wheeled under a still pointer; no press; the first move goes onto the
    // face. PASS: shut with no move, shut 250 ms after reaching the face, open 250 to 500 ms after reaching it.
    async stillFace(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&intent=300&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const onSeat = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest("[data-seat='mode']"), { x, y });
            await sleep(600);
            const openWithNoMove = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const t0 = await now(page);
            await page.mouse.move(face.x, face.y, { steps: 4 });
            const reached = await now(page);
            await sleep(250);
            const at250 = await isOpen(page);
            await sleep(450);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const msFromFace = o !== null && o >= t0 ? Math.round(o - reached) : null;
            const pass = under && onSeat && !openWithNoMove && !at250 && open_ && msFromFace >= 250 && msFromFace <= 500;
            return { pass, under, onSeat, openWithNoMove, at250, open: open_, msFromFace, moveMs: Math.round(reached - t0), dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // stillPressSeat: the default intent, end=1. The Mode seat wheeled under a still pointer; a press there with no
    // move; a 4 px move that stays on the seat, 800 ms; then onto the face. PASS: one press, shut through the press and
    // the move on the seat, open 40 to 400 ms after the move onto the face began.
    async stillPressSeat(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const onSeat = await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest("[data-seat='mode']"), { x, y });
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const presses = await presses_(page);
            await page.mouse.move(x + 4, y);
            await sleep(800);
            const openAfterSeatMove = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            const t0 = await now(page);
            await page.mouse.move(face.x, face.y, { steps: 4 });
            await sleep(700);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const msFromMoveStart = o !== null ? Math.round(o - t0) : null;
            const pass = under && onSeat && presses === 1 && !openAfterSeatMove && open_ && msFromMoveStart >= 40 && msFromMoveStart <= 400;
            return { pass, under, onSeat, presses, openAfterSeatMove, open: open_, msFromMoveStart, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // emptyStillPress: end=1, face=0 (an empty summary), the default intent. The Mode seat wheeled under a still
    // pointer; 1.2 s; a press there with no move; 300 ms; a 4 px move that stays on the seat; 900 ms. Reads whether the
    // dock opens under the pointer on the seat it pressed. PASS (the seat's claim: no environmental open until the
    // pointer leaves or presses elsewhere): one press, shut throughout.
    async emptyStillPress(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1&face=0", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const summary = await page.evaluate(() => document.getElementById("dock").getAttribute("data-summary"));
            const openWithNoMove = await isOpen(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const presses = await presses_(page);
            const openAfterPress = await isOpen(page);
            const seat0 = await box(page, "#dock [data-seat='mode']");
            const t0 = await now(page);
            await page.mouse.move(x + 4, y);
            await sleep(900);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const seat1 = await box(page, "#dock [data-seat='mode']");
            const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
            const seatMovedPx = Math.round(Math.hypot(seat1.x - seat0.x, seat1.y - seat0.y) * 100) / 100;
            const pass = under && summary === "empty" && !openWithNoMove && presses === 1 && !openAfterPress && !open_;
            return { pass, under, summary, openWithNoMove, presses, openAfterPress, open: open_, msFromMove, seatMovedPx, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    // The build seat's round-5 cells. emptyPressPad: end=1, face=0 (an empty summary), the default intent. The Mode seat
    // wheeled under a still pointer; a press there with no move; 300 ms; a move onto the dock's own pad before the
    // persistent end (inside the dock, off the end region's box); 900 ms. Reads where the seat's claim ends on such a
    // dock. emptyPressPadEnd: the same, onto the pad after the end region. PASS (11.1.3's and rc.3's claim: no
    // environmental open until the pointer leaves or presses elsewhere): one press, the pad inside the dock, shut
    // throughout.
    // The round-5 critic's cells, at the edges of the round-5 line (an empty summary keeps the seat's claim on a move).
    // emptyTwoSeats: start=1, end=1, face=0. Mode wheeled under a still pointer, a press with no move, a 4 px move on
    //   Mode, then onto the gap between the two seats, then onto Play, 900 ms each. PASS: one press of Mode, none of
    //   Play, shut at each step.
    // emptyColumn: end=1, face=0, v=1. Mode wheeled under a still pointer, a press with no move, a 4 px move along the
    //   column. PASS: one press, shut.
    // emptyMovedPress: end=1, face=0. The pointer moves onto Mode and presses at once, inside the 60 ms wait, then a
    //   4 px move. PASS: shut before the press, one press, shut 900 ms after the move (round 3's critic, note 1).
    // facePressEndPad: end=1 (a face). Mode wheeled under a still pointer, a press with no move, a move onto the
    //   dock's own pad after Mode, 900 ms, then onto the face. PASS: shut on the pad, open 40 to 400 ms after the face.
    // emptyTouch: end=1, face=0, a touch context. A tap on Mode. PASS: one press, shut 900 ms after.
    async emptyTwoSeats(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1&start=1&face=0", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const summary = await page.evaluate(() => document.getElementById("dock").getAttribute("data-summary"));
            const openWithNoMove = await isOpen(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const openAfterPress = await isOpen(page);
            await page.mouse.move(x + 4, y);
            await sleep(900);
            const openOnSeat = await isOpen(page);
            const play = await box(page, "#dock [data-seat='play']");
            const mode = await box(page, "#dock [data-seat='mode']");
            const gapX = (play.left + play.width + mode.left) / 2;
            const gapPx = Math.round((mode.left - (play.left + play.width)) * 100) / 100;
            const gapInDock = await inDock(page, gapX, y);
            await page.mouse.move(gapX, y, { steps: 3 });
            await sleep(900);
            const openOnGap = await isOpen(page);
            await page.mouse.move(play.x, y, { steps: 3 });
            await sleep(900);
            const openOnPlay = await isOpen(page);
            const presses = await presses_(page);
            const plays = await page.evaluate(() => Number(document.querySelector("main").dataset.plays));
            const pass = under && summary === "empty" && !openWithNoMove && presses === 1 && plays === 0 && !openAfterPress && !openOnSeat && !openOnGap && !openOnPlay;
            return { pass, under, summary, openWithNoMove, presses, plays, openAfterPress, openOnSeat, gapPx, gapInDock, openOnGap, openOnPlay, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async emptyColumn(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1&face=0&v=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const vertical = await page.evaluate(() => document.getElementById("dock").classList.contains("vertical"));
            const summary = await page.evaluate(() => document.getElementById("dock").getAttribute("data-summary"));
            const openWithNoMove = await isOpen(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const openAfterPress = await isOpen(page);
            const t0 = await now(page);
            await page.mouse.move(x, y + 4);
            await sleep(900);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const presses = await presses_(page);
            const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
            const pass = under && vertical && summary === "empty" && !openWithNoMove && presses === 1 && !openAfterPress && !open_;
            return { pass, under, vertical, summary, openWithNoMove, presses, openAfterPress, open: open_, msFromMove, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async emptyMovedPress(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1&face=0", scheme, motion);
        try {
            await inView(page);
            const seat = await box(page, "#dock [data-seat='mode']");
            await page.mouse.move(seat.x, seat.y - 60);
            await sleep(200);
            const t0 = await now(page);
            await page.mouse.move(seat.x, seat.y, { steps: 2 });
            await page.mouse.down();
            const pressedAt = await now(page);
            await page.mouse.up();
            const openAtPress = await page.evaluate(() => window.__I.openedAt !== null);
            await sleep(200);
            const openAfterPress = await isOpen(page);
            const t1 = await now(page);
            await page.mouse.move(seat.x + 4, seat.y);
            await sleep(900);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const presses = await presses_(page);
            const msFromMove = o !== null && o >= t1 ? Math.round(o - t1) : null;
            const pressMs = Math.round(pressedAt - t0);
            const pass = !openAtPress && presses === 1 && !openAfterPress && !open_;
            return { pass, pressMs, openAtPress, presses, openAfterPress, open: open_, msFromMove, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async facePressEndPad(browser, label, scheme, motion) {
        const { ctx, page, errors } = await open(browser, label, "&end=1", scheme, motion);
        try {
            const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
            const openWithNoMove = await isOpen(page);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(300);
            const openAfterPress = await isOpen(page);
            const root = await box(page, "#dock");
            const region = await box(page, "#dock .dock-persistent-end");
            const rootRight = root.left + root.width;
            const regionRight = region.left + region.width;
            const padPx = Math.round((rootRight - regionRight) * 100) / 100;
            const px = (regionRight + rootRight) / 2;
            const padInDock = await inDock(page, px, y);
            await page.mouse.move(px, y, { steps: 2 });
            await sleep(900);
            const openOnPad = await isOpen(page);
            const face = await box(page, "#dock .dock-layer--summary");
            await page.mouse.move(face.x, face.y, { steps: 4 });
            const reached = await now(page);
            await sleep(700);
            const o = await openedAt(page);
            const open_ = await isOpen(page);
            const presses = await presses_(page);
            const msFromFace = o !== null && o >= reached - 200 ? Math.round(o - reached) : null;
            const pass = under && !openWithNoMove && presses === 1 && !openAfterPress && padPx >= 2 && padInDock && !openOnPad && open_ && msFromFace !== null && msFromFace >= -100 && msFromFace <= 400;
            return { pass, under, openWithNoMove, presses, openAfterPress, padPx, padInDock, openOnPad, open: open_, msFromFace, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    async emptyTouch(browser, label, scheme, motion) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: motion, hasTouch: true });
        const root = TARGETS[label];
        await ctx.route(`http://${label}.dock.test/**`, async (r) => {
            let path = normalize(decodeURIComponent(new URL(r.request().url()).pathname)).replace(/^\/+/, "");
            if (!path || path.endsWith("/")) path += "index.html";
            try {
                await r.fulfill({ status: 200, body: await readFile(join(root, path)), contentType: TYPES[extname(path)] ?? "application/octet-stream" });
            } catch {
                await r.fulfill({ status: 404, body: "not found" });
            }
        });
        try {
            const page = await ctx.newPage();
            const errors = [];
            page.on("pageerror", (e) => errors.push(e.message));
            await page.goto(`http://${label}.dock.test/?page=intent&end=1&face=0`, { waitUntil: "domcontentloaded", timeout: 45000 });
            await page.waitForSelector("#dock", { timeout: 20000 });
            await page.waitForTimeout(800);
            await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
            await sleep(400);
            const seat = await box(page, "#dock [data-seat='mode']");
            await page.touchscreen.tap(seat.x, seat.y);
            await sleep(900);
            const open_ = await isOpen(page);
            const presses = await presses_(page);
            return { pass: presses === 1 && !open_, presses, open: open_, dark: await dark(page), errors };
        } finally {
            await ctx.close();
        }
    },
    emptyPressPad: (browser, label, scheme, motion) => pressPad(browser, label, scheme, motion, "start"),
    emptyPressPadEnd: (browser, label, scheme, motion) => pressPad(browser, label, scheme, motion, "end"),
};

async function pressPad(browser, label, scheme, motion, side) {
    const { ctx, page, errors } = await open(browser, label, "&end=1&face=0", scheme, motion);
    try {
        const { x, y, under } = await scrollUnder(page, "#dock [data-seat='mode']");
        const summary = await page.evaluate(() => document.getElementById("dock").getAttribute("data-summary"));
        const openWithNoMove = await isOpen(page);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(300);
        const presses = await presses_(page);
        const openAfterPress = await isOpen(page);
        const root = await box(page, "#dock");
        const region = await box(page, "#dock .dock-persistent-end");
        const rootRight = root.left + root.width;
        const regionRight = region.left + region.width;
        const padStartPx = Math.round((region.left - root.left) * 100) / 100;
        const padEndPx = Math.round((rootRight - regionRight) * 100) / 100;
        const padPx = side === "start" ? padStartPx : padEndPx;
        const px = side === "start" ? (root.left + region.left) / 2 : (regionRight + rootRight) / 2;
        const padInDock = await inDock(page, px, y);
        const t0 = await now(page);
        await page.mouse.move(px, y, { steps: 2 });
        await sleep(900);
        const o = await openedAt(page);
        const open_ = await isOpen(page);
        const msFromMove = o !== null && o >= t0 ? Math.round(o - t0) : null;
        const pass = under && summary === "empty" && !openWithNoMove && presses === 1 && !openAfterPress && padPx >= 2 && padInDock && !open_;
        return { pass, under, summary, openWithNoMove, presses, openAfterPress, side, padPx, padStartPx, padEndPx, padInDock, open: open_, msFromMove, dark: await dark(page), errors };
    } finally {
        await ctx.close();
    }
}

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
