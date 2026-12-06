// probe.mjs <engine> <port> <out.json> <groups> <labels>: the round-3 critic's cells. The build
// seat's round-3 probe (tools/r3/probe.mjs, every group kept) on critic/r3/app, served from
// trees/k3-dist, with the critic's groups added:
//   zoom      (Chromium, CDP) the page pinch-zoomed to 2 (Emulation.setPageScaleFactor): the
//             viewport's innerHeight, visualViewport and a 100dvh box; then atlas's drawer at 0.9
//             under 90dvh, a 220 px finger swipe up on the list (touchzoom), and a mouse press
//             moved 120 px up (mousezoom): the list and the rung after.
//   pen       (Chromium, CDP pen) the mouse cells rev, diag and a plain 120 px rise, with
//             pointerType "pen": a desktop tablet's pen, which pans nothing in this browser.
//   cost      (Chromium, 4x CPU) the bottom sheet at 0.6 with 3,000 body rows: a mouse press moved
//             up through the slop; how long each pointermove's dispatch takes (a window capture
//             listener to a window bubble listener), the crossing move's and the longest.
//   diagtouch (Chromium, CDP touch) the bottom sheet at 0.6, a body with nothing that pans
//             sideways: a finger whose first move leans across (7 across and 6 up, or 5 across
//             and 6 up), then runs 220 px straight up: the box and the list.
//   footclamp the bottom sheet at 0.6 or 0.3, its list scrolled to its end: a press on the footer
//             (outside the list, so the sheet arms), moved 10 px up and released (mouse, both
//             engines; finger, Chromium): the list's scroll before, during and after, and where
//             the sheet rests. The cap read lays the box out at the top rung for one layout.
//   diag2     (Chromium, CDP touch) the same sheet: a slow start (1 px steps to 6 across and 5 up),
//             then 220 px up; and a first move 7 across and 6 down, then 220 px down.
//   pagepan   (Chromium, CDP touch) a non-modal sheet at its top rung, its list at its end: a
//             220 px swipe up on the list; the page's scroll and the list after.
// probe.mjs <engine> <port> <out.json> <groups> <labels>: round 3's cells, the critic's
// round-2 probe (critic/r2/probe.mjs) with four groups added (caprev, side, drawer2, spill), on
// tools/r3/app, served from trees/k2-dist by tools/serve.mjs. Headless only: Playwright's
// headless shell for Chromium, Playwright WebKit under the guard's exclusive lock. One browser a
// run and a context a cell, each closed in a finally. Round 3's groups:
//   caprev     (mouse) under a site cap at the rung (atlas's drawer at 90dvh; the bottom sheet at
//              0.6 capped at 60%): a list row pressed, moved 12 px up, then 300 px down: whether
//              it drags, where it rests, and the list after.
//   side       (mouse) 390: the right sheet [0.35, 0.7] seated at 0.35, its max-inline-size
//              capped at 95%, 35% or not at all: a body row pressed and moved 120 px left.
//   drawer2    (Chromium, CDP touch) atlas's drawer at 90dvh: two 220 px swipes up on the list, a
//              150 px wheel from the list's top and a swipe up, then a swipe down (round 2's
//              atlasd cell).
//   spill      (mouse) the bottom sheet at 0.6 capped at 60% (at the rung): a body row pressed and
//              moved 8 px up, so the press decides and is let go. Every frame's plate top, height
//              and inline height: the cap read lays the box out at the top rung and puts it back
//              in one task, so no frame should show it.
// The critic's groups:
//   cap        (mouse) 390, the bottom sheet [0.3, 0.6, 0.9] at 0.6 with a site cap
//              (max-block-size 95%, or none): the computed max-height, a body row pressed and
//              moved 120 px up; whether it drags and where it rests.
//   captouch   (Chromium, CDP touch) the same with a 220 px finger swipe: the box and the list.
//   calcdrawer (Chromium, CDP touch) atlas's drawer shape ([0.9, 1] at 0.9) capped at
//              calc(100% - 10vh) (the same 759.6 px as 90dvh) or at 90dvh: the first 220 px
//              finger swipe up on the list.
//   calcmouse  (mouse) the same two caps, a list row pressed and moved 120 px up: the rung after.
//   rev        (mouse) the bottom sheet at its top rung: a body row pressed, moved 12 px up, then
//              300 px down, released: whether it drags and where it rests.
//   diag       (mouse) at 0.6: a body row pressed, first moved 8 px across and 4 px up, then
//              120 px up.
//   lean       (mouse) at 0.6: a first move 1 px across, then 120 px up or down (the lane's cell),
//              also under reduced motion.
//   leantouch  (Chromium, CDP touch) 1 px across, then 220 px up (the lane's cell).
//   strip      (Chromium, CDP touch) a header strip of plain chips swiped 150 px sideways.
//   flick      (Chromium, CDP touch) a 180 px flick up on the body, 6 moves 10 ms apart: the box
//              against the finger at the lift.
//   off        a Dialog, the detented sheet and the plain right sheet with motion off, light and
//              dark, closed by the host: frames that still show the scrim; and opened: frames
//              before the scrim stands whole.
//   rm         under reduced motion, the same three with their motion as is, and with motion
//              off: frames of scrim after the close, and their opacities.
//   armed      (mouse) a press on the title whose release the page eats, a context menu sent;
//              and the body's image dragged natively: the sheet after, with no button held.
//   wheel      1440: the wheel listeners on a modal bottom sheet and a non-modal right sheet.
//   topswipe   (Chromium, CDP touch) the bottom sheet at its top rung, modal or not, its list at
//              0 px or 1 px: a 220 px finger swipe up on the list; each touchmove's cancelable and
//              defaultPrevented, the pointercancel, and the list after.
//   block      (Chromium, CDP touch) a busy main thread (a 300 ms task) and a finger swipe on a
//              list the sheet never arms for (the detented sheet at its top rung, its list scrolled
//              200 px; the plain sheet's body as the control): how long the browser takes to
//              answer each touch event (CDP returns once the event is handled), and the list after.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, groupsArg, labelsArg] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = labelsArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
let browser;

const WHEEL_SPY = () => {
    const live = new Map();
    const add = EventTarget.prototype.addEventListener;
    const remove = EventTarget.prototype.removeEventListener;
    EventTarget.prototype.addEventListener = function (type, fn, opts) {
        if (type === "wheel" || type === "touchmove") {
            const passive = typeof opts === "object" && opts !== null ? opts.passive === true : false;
            const list = live.get(this) ?? [];
            list.push({ type, fn, passive });
            live.set(this, list);
        }
        return add.call(this, type, fn, opts);
    };
    EventTarget.prototype.removeEventListener = function (type, fn, opts) {
        if (type === "wheel" || type === "touchmove") live.set(this, (live.get(this) ?? []).filter((l) => !(l.fn === fn && l.type === type)));
        return remove.call(this, type, fn, opts);
    };
    window.__on = (el, type) => (el ? (live.get(el) ?? []).filter((l) => l.type === type).map((l) => (l.passive ? "passive" : "active")) : null);
};

async function newPage(label, plan) {
    const ctx = await browser.newContext({
        viewport: { width: plan.w ?? 390, height: plan.h ?? 844 },
        hasTouch: plan.touch ?? true,
        reducedMotion: plan.rm ? "reduce" : "no-preference",
        colorScheme: plan.dark ? "dark" : "light",
    });
    const page = await ctx.newPage();
    if (plan.spy) await page.addInitScript(WHEEL_SPY);
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    const qs = new URLSearchParams({ c: "1", s: plan.s ?? "bot" });
    for (const k of ["nm", "open", "eatup", "off", "strip", "dark", "rung", "cap", "capw", "rows"]) if (plan[k]) qs.set(k, String(plan[k]));
    await page.goto(`http://127.0.0.1:${port}/${label}/?${qs}`, { timeout: 30000 });
    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 30000 });
    return { ctx, page, errors };
}

async function cell(label, plan, fn) {
    const row = { label, engine, ...plan };
    let ctx;
    try {
        const made = await newPage(label, plan);
        ctx = made.ctx;
        await fn(made.page, row);
        row.errors = made.errors;
    } catch (e) {
        row.error = String(e).slice(0, 400);
    } finally {
        if (ctx) await ctx.close().catch(() => {});
    }
    results.push(row);
    const brief = { ...row };
    for (const k of ["label", "engine", "group", "name", "s", "open", "errors", "touch", "w", "h", "spy"]) delete brief[k];
    process.stdout.write(`${label} ${plan.group}:${plan.name ?? plan.s} ${row.error ? "ERR " + row.error.slice(0, 200) : JSON.stringify(brief).slice(0, 520)}\n`);
}

const center = (page, sel) =>
    page.evaluate((sel) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
    }, sel);
const read = (page) =>
    page.evaluate(() => {
        const f = window.__c.frame();
        const strip = document.querySelector('[data-c="strip"]');
        return { top: f.plate?.top ?? null, drag: f.drag, list: f.list, detent: window.__c.detent.value, strip: strip ? Math.round(strip.scrollLeft) : null };
    });
async function mouseDrag(page, at, moves) {
    await page.mouse.move(at.x, at.y);
    await page.mouse.down();
    for (const [x, y] of moves) {
        await page.mouse.move(x, y);
        await sleep(16);
    }
}
async function touchPath(cdp, points, stepMs) {
    const t0 = Date.now() / 1000;
    const at = (i) => t0 + (i * stepMs) / 1000;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: points[0].x, y: points[0].y }], timestamp: at(0) });
    let i = 0;
    for (const p of points.slice(1)) {
        i += 1;
        await sleep(stepMs);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: p.x, y: p.y }], timestamp: at(i) });
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [], timestamp: at(i + 1) });
}
const line = (from, dx, dy, n) => Array.from({ length: n + 1 }, (_, i) => ({ x: from.x + (dx * i) / n, y: from.y + (dy * i) / n }));
const steps = (at, dx, dy, n) => line(at, dx, dy, n).slice(1).map((p) => [p.x, p.y]);

// ── the hand-over ───────────────────────────────────────────────────────────
async function capCell(page, row) {
    await sleep(900);
    row.maxHeight = await page.evaluate(() => getComputedStyle(document.querySelector('[data-slot="sheet-content"]')).maxHeight);
    row.rest = await read(page);
    const at = await center(page, '[data-c="row-8"]');
    await mouseDrag(page, at, steps(at, 0, -120, 10));
    row.held = await read(page);
    await page.mouse.up();
    await sleep(900);
    row.after = await read(page);
}
async function touchCell(page, row) {
    await sleep(900);
    if (row.cap) row.maxHeight = await page.evaluate(() => getComputedStyle(document.querySelector('[data-slot="sheet-content"]')).maxHeight);
    const cdp = await page.context().newCDPSession(page);
    row.rest = await read(page);
    const at = await center(page, row.on ?? '[data-c="row-8"]');
    const pts = [at];
    if (row.lean) pts.push({ x: at.x + row.lean, y: at.y });
    pts.push(...line({ x: at.x + (row.lean ?? 0), y: at.y }, row.dx ?? 0, row.dy ?? 0, 12).slice(1));
    await page.evaluate(() => window.__c.rec.start());
    await touchPath(cdp, pts, row.stepMs ?? 16);
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const fr = rec.frames.filter((f) => f.plate);
    row.boxRange = fr.length ? [Math.min(...fr.map((f) => f.plate.top)), Math.max(...fr.map((f) => f.plate.top))] : null;
    row.after = await read(page);
}
async function mouseCell(page, row) {
    await sleep(900);
    if (row.cap) row.maxHeight = await page.evaluate(() => getComputedStyle(document.querySelector('[data-slot="sheet-content"]')).maxHeight);
    row.rest = await read(page);
    const at = await center(page, '[data-c="row-8"]');
    const moves = [];
    let from = at;
    for (const [dx, dy, n] of row.path) {
        moves.push(...steps(from, dx, dy, n));
        from = { x: from.x + dx, y: from.y + dy };
    }
    await page.evaluate(() => window.__c.rec.start());
    await mouseDrag(page, at, moves);
    row.held = await read(page);
    await page.mouse.up();
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    row.dragged = rec.frames.some((f) => f.drag);
    row.after = await read(page);
}
async function flickCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="row-6"]');
    row.rest = await read(page);
    await page.evaluate(() => window.__c.rec.start());
    await page.evaluate(() => window.__c.rec.mark("touch"));
    await touchPath(cdp, line(at, 0, row.dy, 6), 10);
    await page.evaluate(() => window.__c.rec.mark("lift"));
    await sleep(1000);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const lift = rec.marks.find((m) => m.what === "lift")?.t ?? 0;
    const atLift = rec.frames.filter((f) => f.t <= lift).at(-1);
    row.atLift = { top: atLift?.plate?.top ?? null, list: atLift?.list ?? null };
    row.finger = at.y + row.dy;
    row.listMax = Math.max(...rec.frames.map((f) => f.list ?? 0));
    row.after = await read(page);
}

// ── round 3 ─────────────────────────────────────────────────────────────────
async function sideCell(page, row) {
    await sleep(900);
    const plate = () => page.evaluate(() => { const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect(); return { left: Math.round(r.left * 100) / 100, w: Math.round(r.width * 100) / 100, detent: window.__c.detent.value, drag: window.__c.frame().drag }; });
    row.maxWidth = await page.evaluate(() => getComputedStyle(document.querySelector('[data-slot="sheet-content"]')).maxWidth);
    row.rest = await plate();
    const at = await center(page, '[data-c="row-8"]');
    await mouseDrag(page, at, steps(at, -120, 0, 10));
    row.held = await plate();
    await page.mouse.up();
    await sleep(900);
    row.after = await plate();
}
async function drawer2Cell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const out = [];
    const snap = async (what) => out.push({ what, ...(await read(page)) });
    await snap("open");
    const at = await center(page, '[data-c="row-8"]');
    for (const what of ["up1", "up2"]) {
        await touchPath(cdp, line(at, 0, -220, 12), 16);
        await sleep(900);
        await snap(what);
    }
    await page.mouse.move(at.x, at.y);
    await page.evaluate(() => { document.querySelector('[data-c="body"]').scrollTop = 0; });
    await page.mouse.wheel(0, 150);
    await sleep(600);
    await snap("wheel150");
    await touchPath(cdp, line(at, 0, -220, 12), 16);
    await sleep(900);
    await snap("upAfterWheel");
    await touchPath(cdp, line(at, 0, 220, 12), 16);
    await sleep(900);
    await snap("down");
    row.steps = out;
}
async function spillCell(page, row) {
    await sleep(900);
    const at = await center(page, '[data-c="row-8"]');
    // Film every frame, and the plate's inline height on each, through the press's first moves.
    await page.evaluate(() => {
        window.__spill = [];
        const el = document.querySelector('[data-slot="sheet-content"]');
        const tick = () => { const r = el.getBoundingClientRect(); window.__spill.push({ top: Math.round(r.top * 100) / 100, h: Math.round(r.height * 100) / 100, inline: el.style.height, drag: el.hasAttribute("data-dragging") }); if (window.__spill.length < 400) window.__spillRaf = requestAnimationFrame(tick); };
        window.__spillRaf = requestAnimationFrame(tick);
    });
    await sleep(100);
    await mouseDrag(page, at, steps(at, 0, -8, 2));
    await sleep(100);
    const frames = await page.evaluate(() => { cancelAnimationFrame(window.__spillRaf); return window.__spill; });
    await page.mouse.up();
    row.heights = [...new Set(frames.map((f) => f.h))];
    row.tops = [...new Set(frames.map((f) => f.top))];
    row.inlines = [...new Set(frames.map((f) => f.inline))];
    row.dragFrames = frames.filter((f) => f.drag).length;
    row.frames = frames.length;
}

// ── the scrim ───────────────────────────────────────────────────────────────
async function closeCell(page, row) {
    await sleep(700);
    await page.evaluate(() => window.__c.rec.start());
    await sleep(100);
    await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
    await sleep(700);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const close = rec.marks.find((m) => m.what === "close")?.t ?? 0;
    const before = rec.frames.filter((f) => f.t <= close).at(-1);
    const after = rec.frames.filter((f) => f.t > close);
    const withScrim = after.filter((f) => f.scrim !== null);
    const withPlate = after.filter((f) => f.plate || f.dlg);
    row.scrimBefore = before?.scrim ?? null;
    row.scrimFrames = withScrim.length;
    row.scrimLast = withScrim.length ? Math.round(withScrim.at(-1).t - close) : null;
    row.scrimOps = [...new Set(withScrim.map((f) => f.scrim))].slice(0, 10);
    row.plateFrames = withPlate.length;
    row.plateLast = withPlate.length ? Math.round(withPlate.at(-1).t - close) : null;
}
async function openCell(page, row) {
    await sleep(600);
    await page.evaluate(() => window.__c.rec.start());
    await sleep(100);
    await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
    await sleep(700);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const open = rec.marks.find((m) => m.what === "open")?.t ?? 0;
    const after = rec.frames.filter((f) => f.t > open && f.scrim !== null);
    const whole = after.length ? after.at(-1).scrim : null;
    const part = after.filter((f) => whole !== null && Math.abs(f.scrim - whole) > 0.001);
    row.scrimWhole = whole;
    row.firstScrim = after.length ? { t: Math.round(after[0].t - open), op: after[0].scrim } : null;
    row.partFrames = part.length;
    row.partLast = part.length ? Math.round(part.at(-1).t - open) : null;
}

// ── the armed press and the wheel ───────────────────────────────────────────
async function armedCell(page, row) {
    await sleep(900);
    const t = await center(page, '[data-c="title"]');
    const img = await center(page, '[data-c="img"]');
    const rest = await read(page);
    if (row.name === "img") {
        await mouseDrag(page, img, steps(img, 40, 0, 8));
        await page.mouse.up();
    } else {
        await page.mouse.move(t.x, t.y);
        await page.evaluate(() => window.__c.eatNextUp());
        await page.mouse.down();
        row.cancelled = await page.evaluate(() => window.__c.send("contextmenu", '[data-c="title"]'));
        await sleep(80);
        await page.mouse.up();
    }
    await sleep(300);
    const from = row.name === "img" ? { x: img.x + 40, y: img.y } : t;
    for (let i = 1; i <= 10; i += 1) {
        await page.mouse.move(from.x, from.y - 15 * i);
        await sleep(30);
    }
    const end = await read(page);
    row.moved = Math.round((end.top - rest.top) * 100) / 100;
    row.dragging = end.drag;
}
async function wheelCell(page, row) {
    await sleep(900);
    row.wheel = await page.evaluate(() => window.__on(document.querySelector('[data-slot="sheet-content"]'), "wheel"));
    row.touchmove = await page.evaluate(() => window.__on(document.querySelector('[data-slot="sheet-content"]'), "touchmove"));
}

async function topswipeCell(page, row) {
    await sleep(900);
    await page.evaluate((y) => {
        const b = document.querySelector('[data-c="body"]');
        b.scrollTop = y;
        window.__ev = [];
        const sheet = document.querySelector('[data-slot="sheet-content"]');
        // Read each touchmove after every listener has run (a bubble listener on window).
        window.addEventListener("touchmove", (e) => window.__ev.push(`tm:${e.cancelable ? "c" : "u"}${e.defaultPrevented ? "P" : ""}`));
        document.addEventListener("pointercancel", () => window.__ev.push("pcancel"), true);
        b.addEventListener("scroll", () => { if (window.__ev.at(-1) !== "scroll") window.__ev.push("scroll"); });
        sheet.addEventListener("pointerdown", () => window.__ev.push("pdown"));
    }, row.from);
    await sleep(200);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="row-14"]');
    row.listBefore = await page.evaluate(() => document.querySelector('[data-c="body"]').scrollTop);
    row.touchAction = await page.evaluate((p) => { const el = document.elementFromPoint(p.x, p.y); const out = []; for (let n = el; n; n = n.parentElement) { const ta = getComputedStyle(n).touchAction; if (ta !== "auto") out.push(`${n.dataset?.slot ?? n.dataset?.c ?? n.tagName}:${ta}`); } return out; }, at);
    await touchPath(cdp, line(at, 0, -220, 12), 16);
    await sleep(800);
    row.ev = await page.evaluate(() => window.__ev);
    row.listAfter = await page.evaluate(() => document.querySelector('[data-c="body"]').scrollTop);
    row.top = (await read(page)).top;
}

async function blockCell(page, row) {
    await sleep(900);
    await page.evaluate(() => { const b = document.querySelector('[data-c="body"]'); b.scrollTop = 200; });
    await sleep(300);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="row-20"]');
    row.listBefore = await page.evaluate(() => document.querySelector('[data-c="body"]').scrollTop);
    if (row.busy) await page.evaluate(() => { setTimeout(() => { const t = performance.now(); while (performance.now() - t < 300); }, 0); });
    await sleep(30);
    const pts = line(at, 0, -120, 6);
    const ms = [];
    const t0 = Date.now() / 1000;
    const send = async (type, touchPoints, i) => {
        const a = performance.now();
        await cdp.send("Input.dispatchTouchEvent", { type, touchPoints, timestamp: t0 + i * 0.016 });
        ms.push(Math.round(performance.now() - a));
    };
    await send("touchStart", [{ x: pts[0].x, y: pts[0].y }], 0);
    for (let i = 1; i < pts.length; i += 1) await send("touchMove", [{ x: pts[i].x, y: pts[i].y }], i);
    await send("touchEnd", [], pts.length);
    row.ackMs = ms;
    await sleep(500);
    row.listAfter = await page.evaluate(() => document.querySelector('[data-c="body"]').scrollTop);
    row.top = (await read(page)).top;
}


// ── the round-3 critic ─────────────────────────────────────────────────────
async function zoomCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const view = () => page.evaluate(() => {
        let el = document.getElementById("__dvh");
        if (!el) { el = document.createElement("div"); el.id = "__dvh"; el.style.cssText = "position:fixed;top:0;left:0;width:1px;height:100dvh;pointer-events:none"; document.body.append(el); }
        return { innerHeight, vv: Math.round(visualViewport.height * 100) / 100, scale: visualViewport.scale, dvh: el.getBoundingClientRect().height };
    });
    row.at1 = await view();
    if (row.scale !== 1) await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: row.scale });
    await sleep(400);
    row.atScale = await view();
    row.rest = await read(page);
    const layout = await page.evaluate(() => { const r = document.querySelector('[data-c="row-8"]').getBoundingClientRect(); return { x: 60, y: Math.round(r.top + r.height / 2) }; });
    const vv = await page.evaluate(() => ({ x: visualViewport.offsetLeft, y: visualViewport.offsetTop, s: visualViewport.scale }));
    const at = { x: (layout.x - vv.x) * vv.s, y: (layout.y - vv.y) * vv.s };
    row.pressAt = { layout, screen: at };
    if (row.how === "touch") {
        await touchPath(cdp, line(at, 0, -220, 12), 16);
    } else {
        await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: at.x, y: at.y });
        await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: at.x, y: at.y, button: "left", buttons: 1, clickCount: 1 });
        for (const p of line(at, 0, -120 * vv.s, 10).slice(1)) { await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y, button: "left", buttons: 1 }); await sleep(16); }
        row.held = await read(page);
        await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: at.x, y: at.y - 120 * vv.s, button: "left", buttons: 0, clickCount: 1 });
    }
    await sleep(900);
    row.after = await read(page);
    row.box = await page.evaluate(() => { const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect(); return { top: Math.round(r.top * 100) / 100, h: Math.round(r.height * 100) / 100 }; });
}
async function penCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    row.rest = await read(page);
    const at = await center(page, '[data-c="row-8"]');
    const pts = [at];
    let from = at;
    for (const [dx, dy, n] of row.path) { pts.push(...line(from, dx, dy, n).slice(1)); from = { x: from.x + dx, y: from.y + dy }; }
    await page.evaluate(() => window.__c.rec.start());
    const ev = (type, p, buttons) => cdp.send("Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", buttons, clickCount: type === "mouseMoved" ? 0 : 1, pointerType: "pen" });
    await ev("mouseMoved", at, 0);
    await ev("mousePressed", at, 1);
    for (const p of pts.slice(1)) { await ev("mouseMoved", p, 1); await sleep(16); }
    row.held = await read(page);
    await ev("mouseReleased", pts.at(-1), 0);
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    row.dragged = rec.frames.some((f) => f.drag);
    row.after = await read(page);
    row.selection = await page.evaluate(() => String(getSelection()).length);
}
async function costCell(page, row) {
    await sleep(1200);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.evaluate(() => {
        window.__pm = [];
        let t0 = 0;
        window.addEventListener("pointermove", () => { t0 = performance.now(); }, true);
        window.addEventListener("pointermove", (e) => { window.__pm.push({ y: e.clientY, ms: Math.round((performance.now() - t0) * 100) / 100, drag: !!document.querySelector("[data-dragging]") }); });
    });
    const at = await center(page, '[data-c="row-8"]');
    row.rest = await read(page);
    await page.mouse.move(at.x, at.y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i += 1) { await page.mouse.move(at.x, at.y - 2 * i); await sleep(40); }
    const pm = await page.evaluate(() => window.__pm);
    await page.mouse.up();
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    row.moves = pm.map((m) => m.ms);
    row.crossing = pm.find((m) => m.drag)?.ms ?? null;
    row.longest = Math.max(...pm.map((m) => m.ms));
    await sleep(900);
    row.after = await read(page);
}
async function diagCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    row.rest = await read(page);
    const at = await center(page, '[data-c="row-8"]');
    const first = { x: at.x + row.lean, y: at.y + row.leanDy };
    const pts = [at, first, ...line(first, 0, row.dy, 12).slice(1)];
    await page.evaluate(() => window.__c.rec.start());
    await touchPath(cdp, pts, 16);
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const fr = rec.frames.filter((f) => f.plate);
    row.boxRange = fr.length ? [Math.min(...fr.map((f) => f.plate.top)), Math.max(...fr.map((f) => f.plate.top))] : null;
    row.listMax = Math.max(...rec.frames.map((f) => f.list ?? 0));
    row.after = await read(page);
}
async function footCell(page, row) {
    await sleep(900);
    const list = () => page.evaluate(() => { const b = document.querySelector('[data-c="body"]'); return { list: Math.round(b.scrollTop), end: b.scrollHeight - b.clientHeight }; });
    await page.evaluate(() => { const b = document.querySelector('[data-c="body"]'); b.scrollTop = b.scrollHeight; });
    await sleep(300);
    row.before = { ...(await list()), ...(await read(page)) };
    const at = await center(page, '[data-c="foot"]');
    await page.evaluate(() => {
        window.__fl = [];
        const b = document.querySelector('[data-c="body"]');
        const tick = () => { window.__fl.push(Math.round(b.scrollTop)); window.__flRaf = requestAnimationFrame(tick); };
        window.__flRaf = requestAnimationFrame(tick);
    });
    if (row.how === "touch") {
        const cdp = await page.context().newCDPSession(page);
        await touchPath(cdp, line(at, 0, -10, 5), 16);
    } else {
        await mouseDrag(page, at, steps(at, 0, -10, 5));
        row.held = { ...(await list()), ...(await read(page)) };
        await page.mouse.up();
    }
    await sleep(900);
    const fl = await page.evaluate(() => { cancelAnimationFrame(window.__flRaf); return window.__fl; });
    row.listFrames = [...new Set(fl)];
    row.after = { ...(await list()), ...(await read(page)) };
    row.lost = row.before.list - row.after.list;
}
async function diag2Cell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    row.rest = await read(page);
    const at = await center(page, '[data-c="row-8"]');
    const lead = row.start.map(([dx, dy]) => ({ x: at.x + dx, y: at.y + dy }));
    const last = lead.at(-1);
    const pts = [at, ...lead, ...line(last, 0, row.dy, 12).slice(1)];
    await page.evaluate(() => window.__c.rec.start());
    await touchPath(cdp, pts, 16);
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const fr = rec.frames.filter((f) => f.plate);
    row.boxRange = fr.length ? [Math.min(...fr.map((f) => f.plate.top)), Math.max(...fr.map((f) => f.plate.top))] : null;
    row.listMax = Math.max(...rec.frames.map((f) => f.list ?? 0));
    row.marks = rec.marks.map((m) => m.what).filter((w) => w === "close" || w === "pointercancel");
    row.after = await read(page);
    row.open = await page.evaluate(() => window.__c.open.value);
}
async function pagepanCell(page, row) {
    await sleep(900);
    await page.evaluate(() => { const b = document.querySelector('[data-c="body"]'); b.scrollTop = b.scrollHeight; });
    await sleep(200);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="row-20"]');
    row.before = await page.evaluate(() => ({ page: Math.round(scrollY), list: Math.round(document.querySelector('[data-c="body"]').scrollTop), end: (() => { const b = document.querySelector('[data-c="body"]'); return b.scrollHeight - b.clientHeight; })() }));
    await touchPath(cdp, line(at, 0, -220, 12), 16);
    await sleep(900);
    row.afterPan = await page.evaluate(() => ({ page: Math.round(scrollY), list: Math.round(document.querySelector('[data-c="body"]').scrollTop) }));
    row.after = await read(page);
}

function plans() {
    const p = [];
    const mouse = { touch: false };
    const cr = engine === "chromium";
    if (groups.has("cap"))
        for (const cap of ["95%", "none"]) p.push([{ group: "cap", name: `cap-${cap}`, s: "bot", open: 1, cap, ...mouse }, capCell]);
    if (groups.has("captouch") && cr)
        for (const cap of ["95%", "none"]) p.push([{ group: "captouch", name: `cap-${cap}`, s: "bot", open: 1, cap, dy: -220 }, touchCell]);
    if (groups.has("calcdrawer") && cr)
        for (const cap of ["calc(100% - 10vh)", "90dvh"]) p.push([{ group: "calcdrawer", name: cap, s: "drawer", open: 1, cap, dy: -220 }, touchCell]);
    if (groups.has("calcmouse"))
        for (const cap of ["calc(100% - 10vh)", "90dvh"]) p.push([{ group: "calcmouse", name: cap, s: "drawer", open: 1, cap, path: [[0, -120, 10]], ...mouse }, mouseCell]);
    if (groups.has("rev")) p.push([{ group: "rev", name: "top-up12-down300", s: "bot", open: 1, rung: 0.9, path: [[0, -12, 2], [0, 312, 12]], ...mouse }, mouseCell]);
    if (groups.has("diag")) p.push([{ group: "diag", name: "across8-up4-then-up", s: "bot", open: 1, path: [[8, -4, 1], [0, -116, 10]], ...mouse }, mouseCell]);
    if (groups.has("lean"))
        for (const rm of [0, 1])
            for (const [name, dy] of [["up-lean1", -120], ["down-lean1", 120]])
                p.push([{ group: "lean", name: `${name}${rm ? "-rm" : ""}`, s: "bot", open: 1, rm, path: [[1, 0, 1], [0, dy, 10]], ...mouse }, mouseCell]);
    if (groups.has("leantouch") && cr) p.push([{ group: "leantouch", name: "up-lean1", s: "bot", open: 1, lean: 1, dy: -220 }, touchCell]);
    if (groups.has("strip") && cr) p.push([{ group: "strip", name: "strip", s: "bot", open: 1, strip: 1, on: '[data-c="strip"]', dx: -150 }, touchCell]);
    if (groups.has("flick") && cr) for (const dy of [-180, 180]) p.push([{ group: "flick", name: `body${dy}`, s: "bot", open: 1, dy }, flickCell]);
    if (groups.has("caprev"))
        for (const [name, sc, cap] of [["drawer-90dvh", "drawer", "90dvh"], ["bot-60%", "bot", "60%"]])
            p.push([{ group: "caprev", name, s: sc, open: 1, cap, path: [[0, -12, 2], [0, 312, 12]], ...mouse }, mouseCell]);
    if (groups.has("side"))
        for (const capw of ["95%", "35%", ""]) p.push([{ group: "side", name: `capw-${capw || "none"}`, s: "side", open: 1, rung: 0.35, capw, ...mouse }, sideCell]);
    if (groups.has("drawer2") && cr) p.push([{ group: "drawer2", name: "drawer-90dvh", s: "drawer", open: 1 }, drawer2Cell]);
    if (groups.has("spill")) p.push([{ group: "spill", name: "bot-60%", s: "bot", open: 1, cap: "60%", ...mouse }, spillCell]);
    if (groups.has("off"))
        for (const s of ["dialog", "bot", "plainside"])
            for (const dark of [0, 1]) {
                p.push([{ group: "off", name: `close-${s}${dark ? "-dark" : ""}`, s, open: 1, off: 1, dark }, closeCell]);
                p.push([{ group: "off", name: `open-${s}${dark ? "-dark" : ""}`, s, off: 1, dark }, openCell]);
            }
    if (groups.has("rm"))
        for (const s of ["dialog", "bot", "plainside"])
            for (const off of [0, 1]) p.push([{ group: "rm", name: `close-${s}${off ? "-off" : ""}`, s, open: 1, off, rm: 1 }, closeCell]);
    if (groups.has("armed")) for (const name of ["lostctx", "img"]) p.push([{ group: "armed", name, s: "bot", open: 1, eatup: name === "lostctx" ? 1 : 0, ...mouse }, armedCell]);
    if (groups.has("wheel"))
        for (const [name, s, nm] of [["modal-bottom", "bot", 0], ["free-side", "side", 1]])
            p.push([{ group: "wheel", name, s, nm, open: 1, spy: true, w: 1440, h: 900, touch: false }, wheelCell]);
    if (groups.has("topswipe") && cr)
        for (const nm of [0, 1])
            for (const from of [0, 1])
                p.push([{ group: "topswipe", name: `${nm ? "free" : "modal"}-list${from}`, s: "bot", open: 1, rung: 0.9, nm, from }, topswipeCell]);
    if (groups.has("block") && cr)
        for (const busy of [0, 1]) {
            p.push([{ group: "block", name: `detented-top${busy ? "-busy" : ""}`, s: "bot", open: 1, rung: 0.9, busy }, blockCell]);
            p.push([{ group: "block", name: `plain${busy ? "-busy" : ""}`, s: "plain", open: 1, busy }, blockCell]);
        }
    if (groups.has("zoom") && cr)
        for (const scale of [1, 2])
            for (const how of ["touch", "mouse"])
                p.push([{ group: "zoom", name: `${how}zoom-${scale}`, s: "drawer", open: 1, cap: "90dvh", scale, how, touch: how === "touch" }, zoomCell]);
    if (groups.has("pen") && cr) {
        p.push([{ group: "pen", name: "rev", s: "bot", open: 1, rung: 0.9, path: [[0, -12, 2], [0, 312, 12]], touch: false }, penCell]);
        p.push([{ group: "pen", name: "diag", s: "bot", open: 1, path: [[8, -4, 1], [0, -116, 10]], touch: false }, penCell]);
        p.push([{ group: "pen", name: "up120", s: "bot", open: 1, path: [[0, -120, 10]], touch: false }, penCell]);
    }
    if (groups.has("cost") && cr)
        for (const rep of [1, 2, 3]) p.push([{ group: "cost", name: `rows3000-${rep}`, s: "bot", open: 1, rows: 3000, touch: false }, costCell]);
    if (groups.has("diagtouch") && cr)
        for (const [dx, dy] of [[7, -6], [5, -6], [0, -6]])
            p.push([{ group: "diagtouch", name: `first-${dx}x${-dy}up-then-up220`, s: "bot", open: 1, lean: dx, leanDy: dy, dy: -220 }, diagCell]);
    if (groups.has("footclamp"))
        for (const rung of [0.6, 0.3])
            for (const how of cr ? ["mouse", "touch"] : ["mouse"])
                p.push([{ group: "footclamp", name: `${how}-at-${rung}`, s: "bot", open: 1, rung, how, touch: how === "touch" }, footCell]);
    if (groups.has("diag2") && cr) {
        p.push([{ group: "diag2", name: "slow-6x5up-then-up220", s: "bot", open: 1, start: [[1, -1], [2, -2], [3, -2], [4, -3], [5, -4], [6, -5]], dy: -220 }, diag2Cell]);
        p.push([{ group: "diag2", name: "first-7x6down-then-down220", s: "bot", open: 1, start: [[7, 6]], dy: 220 }, diag2Cell]);
    }
    if (groups.has("pagepan") && cr) {
        p.push([{ group: "pagepan", name: "drawer-top", s: "drawer", open: 1, rung: 1 }, pagepanCell]);
        p.push([{ group: "pagepan", name: "bot-free-top", s: "bot", nm: 1, open: 1, rung: 0.9 }, pagepanCell]);
    }
    if (groups.has("capx")) {
        p.push([{ group: "capx", name: "cap-95%-dark", s: "bot", open: 1, cap: "95%", dark: 1, touch: false }, capCell]);
        p.push([{ group: "capx", name: "cap-95%-rm", s: "bot", open: 1, cap: "95%", rm: 1, touch: false }, capCell]);
        p.push([{ group: "capx", name: "calc-90dvh-rm", s: "drawer", open: 1, cap: "90dvh", rm: 1, path: [[0, -120, 10]], touch: false }, mouseCell]);
    }
    return p;
}

try {
    browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
    for (const label of labels) for (const [plan, fn] of plans()) await cell(label, plan, fn);
} finally {
    if (browser) await browser.close().catch(() => {});
    writeFileSync(out, JSON.stringify(results, null, 1));
}
