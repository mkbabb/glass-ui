// probe.mjs <engine> <port> <out.json> <groups> <labels> [gpu]
// Round 2: round 1's probe (tools/probe.mjs) with the critic's round-1 cells (critic/r1/probe.mjs)
// added as lean, leantouch, strip and off, on tools/r2/app, served by tools/serve.mjs. One browser a
// run and a context a cell, each closed in a finally. <engine> is chromium or webkit. With
// `gpu` (Chromium only) the run is the GPU lane: Chrome for Testing (channel "chromium") with
// ANGLE on Metal, because the default headless shell renders frames in software (SwiftShader)
// and rows 169 and 180, O-405 and the halo's cost are frame-time claims; each cell records the
// renderer string. Groups:
//   wheel    1440, mouse: the wheel listeners on a modal bottom sheet, a modal plain right sheet
//            and a non-modal right sheet, counted from addEventListener (and in Chromium from
//            CDP), and a wheel on each sheet's head: how far the page and the body moved.
//   armed    390, the bottom sheet at rest: a press on the title that a context menu or a
//            native drag takes, then the mouse moved 150 px up with no button. ctrl: a real
//            Control-press; lostctx and lostdrag: the release eaten by the page and the event
//            sent by script; img: the body's image pressed and dragged 40 px across.
//   scrim    390, touch: a finger's tap on the scrim of the modal bottom sheet and of a Dialog.
//   fixed    the bottom and right sheets at rest at 390 and 1440: position, box, viewport, floor.
//   frost    390, the bottom sheet opening and closing with the plate painted blue and the
//            frost sampler red, a screenshot at each lead; and the boxes filmed per frame.
//   selform  390: a Select inside the detented sheet and inside a Popover, closed by a pick,
//            a press outside, Escape and the item already chosen: its form and box per frame.
//   footdock 390: a Select's phone sheet beside a dock on the viewport's foot.
//   plain    390: the plain bottom and right sheets closed by the host: the box per frame.
//   ha       390: Home Assistant's sheet opened, its head dragged 150 px up and let go, closed.
//   clocks   390: the detented sheet and the plain sheet opened and closed by Escape.
//   creep    (Chromium) 390 at 4x CPU: the plain right sheet and the detented sheet opened.
//   flick    (Chromium, CDP touch) 390: flicks on the head and the body of the detented sheet.
//   atlasd   (Chromium, CDP touch) 390: atlas's drawer: swipes up and down on its list.
//   paints   (Chromium) 1440: what paints while the right sheets open, from a trace.
//   handover (Chromium, CDP touch) 390: the detented sheet at its middle rung: two swipes up on
//            the body, then two down, read 900 ms after each lift (the box and the list).
//   offscrim 390: the plain right sheet and the detented sheet with motion off, closed by the
//            host: the scrim's opacity per frame after the close.
//   frost2   390: the frost shots again on a see-through plate (paint=2), both legs.
//   lean     (mouse) 390: the bottom sheet at its middle rung, a body row pressed and moved
//            120 px up or down, straight or with a first move one pixel across.
//   leantouch (Chromium, CDP touch, stamped) 390: the same on a finger, 220 px, read 900 ms after.
//   strip    (Chromium, CDP touch) 390: a header strip of plain chips swiped 150 px sideways.
//   off      390: a Dialog, the detented sheet and the plain right sheet with motion off,
//            light and dark, closed by the host: frames that still show the scrim.
//   offopen  390: the same three with motion off opened by the host: the frames the scrim takes to
//            stand whole after the open.
//   drawermouse (mouse) 390: atlas's drawer (detents [0.9, 1] at 0.9, capped at 90dvh), a
//            list row pressed and moved 120 px up: whether the sheet drags, and its rung after.
//   gpu      (the GPU lane) the Slider dragged, the plain right sheet opened, a scroll inside an
//            open phone sheet, and the detented sheet's open with its glass and opaque plate.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, groupsArg, labelsArg, lane] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = labelsArg.split(",");
const gpu = lane === "gpu";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
let browser;

const WHEEL_SPY = () => {
    const live = new Map();
    const key = (t) => t;
    const add = EventTarget.prototype.addEventListener;
    const remove = EventTarget.prototype.removeEventListener;
    EventTarget.prototype.addEventListener = function (type, fn, opts) {
        if (type === "wheel" || type === "mousewheel") {
            const passive = typeof opts === "object" && opts !== null ? opts.passive === true : false;
            const list = live.get(key(this)) ?? [];
            list.push({ fn, passive });
            live.set(key(this), list);
        }
        return add.call(this, type, fn, opts);
    };
    EventTarget.prototype.removeEventListener = function (type, fn, opts) {
        if (type === "wheel" || type === "mousewheel") {
            const list = live.get(key(this)) ?? [];
            live.set(key(this), list.filter((l) => l.fn !== fn));
        }
        return remove.call(this, type, fn, opts);
    };
    window.__wheelOn = (el) => (el ? (live.get(el) ?? []).map((l) => (l.passive ? "passive" : "active")) : null);
    window.__wheelAll = () => {
        const outl = [];
        for (const [t, list] of live)
            if (list.length)
                outl.push({ on: t === window ? "window" : t === document ? "document" : (t.dataset?.slot ?? t.tagName), n: list.length, active: list.filter((l) => !l.passive).length });
        return outl;
    };
};

async function launch() {
    if (engine === "webkit") return webkit.launch({ headless: true });
    if (gpu)
        // Chrome for Testing for the GPU lane: its frame times are the claim (see the header).
        return chromium.launch({
            headless: true,
            channel: "chromium",
            args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
        });
    return chromium.launch({ headless: true });
}

async function newPage(label, plan) {
    const ctx = await browser.newContext({
        viewport: { width: plan.w ?? 390, height: plan.h ?? 844 },
        hasTouch: plan.touch ?? true,
        reducedMotion: plan.rm ? "reduce" : "no-preference",
    });
    const page = await ctx.newPage();
    if (plan.spy) await page.addInitScript(WHEEL_SPY);
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    const qs = new URLSearchParams({ c: "1", s: plan.s ?? "bot" });
    for (const k of ["nm", "open", "paint", "eatup", "surface", "off", "field", "strip", "dark"]) if (plan[k]) qs.set(k, String(plan[k]));
    await page.goto(`http://127.0.0.1:${port}/${label}/?${qs}`, { timeout: 30000 });
    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 30000 });
    return { ctx, page, errors };
}

async function cell(label, plan, fn) {
    const row = { label, engine, gpu, ...plan };
    let ctx;
    try {
        const made = await newPage(label, plan);
        ctx = made.ctx;
        await fn(made.page, row, ctx);
        row.errors = made.errors;
    } catch (e) {
        row.error = String(e).slice(0, 400);
    } finally {
        if (ctx) await ctx.close().catch(() => {});
    }
    results.push(row);
    const brief = { ...row };
    for (const k of ["frames", "steps", "ft", "marks", "all", "label", "engine", "gpu", "group", "name", "s", "open", "errors", "touch", "w", "h", "spy"]) delete brief[k];
    process.stdout.write(`${label} ${plan.group}:${plan.name ?? plan.s} ${row.error ? "ERR " + row.error.slice(0, 160) : JSON.stringify(brief).slice(0, 400)}\n`);
}

const center = (page, sel) =>
    page.evaluate((sel) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, sel);
const film = async (page, body, tail = 600) => {
    await page.evaluate(() => window.__c.rec.start());
    await body();
    await sleep(tail);
    return page.evaluate(() => window.__c.rec.stop());
};
const mark = (page, what) => page.evaluate((w) => window.__c.rec.mark(w), what);
const openNow = (page) => page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
const closeNow = (page) => page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
const renderer = (page) =>
    page.evaluate(() => {
        const gl = document.createElement("canvas").getContext("webgl");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "none";
    });

// ── wheel ───────────────────────────────────────────────────────────────────
async function wheelCell(page, row) {
    await sleep(900);
    row.listeners = await page.evaluate(() => window.__wheelOn(document.querySelector('[data-slot="sheet-content"]')));
    row.all = await page.evaluate(() => window.__wheelAll());
    if (engine === "chromium") {
        const cdp = await page.context().newCDPSession(page);
        const { result } = await cdp.send("Runtime.evaluate", { expression: 'document.querySelector(\'[data-slot="sheet-content"]\')' });
        const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId });
        row.cdp = listeners.filter((l) => l.type === "wheel").map((l) => (l.passive ? "passive" : "active"));
    }
    const head = await center(page, '[data-c="title"]');
    const before = await page.evaluate(() => ({ page: scrollY, list: document.querySelector('[data-c="body"]').scrollTop }));
    await page.mouse.move(head.x, head.y);
    await page.mouse.wheel(0, 300);
    await sleep(400);
    const body = await center(page, '[data-c="row-3"]');
    await page.mouse.move(body.x, body.y);
    await page.mouse.wheel(0, 200);
    await sleep(400);
    const after = await page.evaluate(() => ({ page: scrollY, list: document.querySelector('[data-c="body"]').scrollTop }));
    row.moved = { page: after.page - before.page, list: after.list - before.list };
}

// ── armed ───────────────────────────────────────────────────────────────────
async function armedCell(page, row) {
    await sleep(900);
    const t = await center(page, '[data-c="title"]');
    const img = await center(page, '[data-c="img"]');
    row.rest = await page.evaluate(() => window.__c.frame().plate);
    const rec = await film(page, async () => {
        if (row.name === "img") {
            await page.mouse.move(img.x, img.y);
            await mark(page, "press");
            await page.mouse.down();
            for (let i = 1; i <= 8; i += 1) {
                await page.mouse.move(img.x + 5 * i, img.y);
                await sleep(20);
            }
            await page.mouse.up();
        } else {
            await page.mouse.move(t.x, t.y);
            if (row.name !== "ctrl") await page.evaluate(() => window.__c.eatNextUp());
            await mark(page, "press");
            if (row.name === "ctrl") await page.keyboard.down("Control");
            await page.mouse.down();
            if (row.name === "lostctx") row.cancelled = await page.evaluate(() => window.__c.send("contextmenu", '[data-c="title"]'));
            if (row.name === "lostdrag") row.cancelled = await page.evaluate(() => window.__c.send("dragstart", '[data-c="title"]'));
            await sleep(80);
            await page.mouse.up();
            if (row.name === "ctrl") await page.keyboard.up("Control");
        }
        await sleep(300);
        await mark(page, "hover");
        const from = row.name === "img" ? { x: img.x + 40, y: img.y } : t;
        for (let i = 1; i <= 10; i += 1) {
            await page.mouse.move(from.x, from.y - 15 * i);
            await sleep(30);
        }
    }, 700);
    const hover = rec.marks.find((m) => m.what === "hover")?.t ?? 0;
    const atHover = rec.frames.filter((f) => f.t <= hover).at(-1);
    const end = rec.frames.at(-1);
    row.marks = rec.marks;
    row.atHover = atHover && { top: atHover.plate?.top, drag: atHover.drag };
    row.end = end && { top: end.plate?.top, h: end.plate?.h, drag: end.drag };
    row.movedOnHover = atHover && end ? Math.round((end.plate.top - atHover.plate.top) * 100) / 100 : null;
    row.dragOnHover = rec.frames.some((f) => f.t > hover && f.drag);
}

// ── scrim ───────────────────────────────────────────────────────────────────
async function scrimCell(page, row) {
    await sleep(900);
    row.before = await page.evaluate(() => window.__c.open.value);
    await page.touchscreen.tap(195, 40);
    await sleep(900);
    row.after = await page.evaluate(() => window.__c.open.value);
    row.present = await page.evaluate(() => !!document.querySelector('[data-slot="sheet-content"], [data-slot="dialog-content"]'));
}

// ── fixed ───────────────────────────────────────────────────────────────────
async function fixedCell(page, row) {
    await sleep(900);
    row.fixed = await page.evaluate(() => window.__c.fixed());
}

// ── frost ───────────────────────────────────────────────────────────────────
async function frostShot(page, row) {
    // The plate is painted blue and the sampler red: in the painted frame, the rows of red
    // above the plate's top edge (or of white below the sampler) are the lead in paint.
    if (row.leg === "close") await sleep(900);
    if (row.leg === "open") await openNow(page);
    else await closeNow(page);
    await sleep(row.lead);
    const buf = await page.screenshot({ clip: row.paint === 2 ? { x: 260, y: 0, width: 90, height: 844 } : { x: 150, y: 0, width: 90, height: 844 } });
    row.anims = await page.evaluate(() => window.__c.anims());
    row.png = buf.toString("base64");
}
async function frostFilm(page, row) {
    const rec = await film(page, async () => {
        await openNow(page);
        await sleep(900);
        await closeNow(page);
    }, 700);
    row.frames = rec.frames.map((f) => ({ t: f.t, plate: f.plate?.top ?? null, halo: f.halo?.top ?? null }));
    row.marks = rec.marks;
}

// ── selform ─────────────────────────────────────────────────────────────────
async function selformCell(page, row) {
    if (row.s === "selsheet") await sleep(900);
    if (row.s === "selpop") {
        await page.click('[data-c="poptrig"]');
        await sleep(600);
    }
    await page.click('[data-c="trigger"]');
    await sleep(700);
    row.openBox = await page.evaluate(() => window.__c.frame().sel);
    const rec = await film(page, async () => {
        await mark(page, row.route);
        if (row.route === "pick") await page.click('[data-c="item-Gamma"]');
        else if (row.route === "chosen") await page.click('[data-c="item-Alpha"]');
        else if (row.route === "escape") await page.keyboard.press("Escape");
        else if (row.route === "outside") await page.mouse.click(380, 20);
    }, 900);
    const sel = rec.frames.filter((f) => f.sel);
    row.frames = sel.map((f) => ({ t: f.t, top: f.sel.top, left: f.sel.left, w: f.sel.w, h: f.sel.h, form: f.sel.form, state: f.sel.state }));
    row.forms = [...new Set(sel.map((f) => f.sel.form || "none"))];
    row.lastFrame = sel.at(-1) ?? null;
    row.steps = sel.slice(1).map((f, i) => Math.round(Math.hypot(f.sel.top - sel[i].sel.top, f.sel.left - sel[i].sel.left) * 100) / 100);
    row.maxStep = row.steps.length ? Math.max(...row.steps) : 0;
}

// ── footdock ────────────────────────────────────────────────────────────────
async function footdockCell(page, row) {
    await sleep(600);
    await page.click('[data-c="trigger"]');
    await sleep(800);
    row.read = await page.evaluate(() => {
        const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; };
        const sel = document.querySelector('[data-slot="select-content"]');
        const dock = document.querySelector('[data-c="footdock"] .glass-dock, [data-c="footdock"] > *');
        const d = box(dock);
        const onTop = d ? document.elementFromPoint((d.left + d.right) / 2, (d.top + d.bottom) / 2) : null;
        return {
            sel: box(sel),
            form: sel?.dataset.form ?? "",
            dock: d,
            atDockCentre: onTop ? (onTop.closest('[data-slot="select-content"]') ? "select" : onTop.closest('[data-c="footdock"]') ? "dock" : onTop.tagName) : null,
        };
    });
}

// ── plain ───────────────────────────────────────────────────────────────────
async function plainCell(page, row) {
    await sleep(900);
    const rec = await film(page, async () => {
        await closeNow(page);
    }, 1000);
    row.frames = rec.frames.map((f) => (f.plate ? { t: f.t, top: f.plate.top, left: f.plate.left, w: f.plate.w, h: f.plate.h, op: f.op } : { t: f.t, gone: true }));
}

// ── ha ──────────────────────────────────────────────────────────────────────
async function haCell(page, row) {
    const rec = await film(page, async () => {
        await openNow(page);
        await sleep(900);
        const t = await center(page, '[data-c="title"]');
        await mark(page, "drag");
        await page.mouse.move(t.x, t.y);
        await page.mouse.down();
        for (let i = 1; i <= 10; i += 1) {
            await page.mouse.move(t.x, t.y - 15 * i);
            await sleep(16);
        }
        await page.mouse.up();
        await sleep(900);
        await mark(page, "escape");
        await page.keyboard.press("Escape");
    }, 1000);
    row.marks = rec.marks;
    row.frames = rec.frames.map((f) => (f.plate ? { t: f.t, top: f.plate.top, h: f.plate.h, op: f.op, scrim: f.scrim } : { t: f.t, gone: true, scrim: f.scrim }));
}

// ── clocks ──────────────────────────────────────────────────────────────────
async function clocksCell(page, row) {
    const rec = await film(page, async () => {
        await openNow(page);
        await sleep(1200);
        await mark(page, "escape");
        await page.keyboard.press("Escape");
    }, 1200);
    row.marks = rec.marks;
    row.frames = rec.frames.map((f) => (f.plate ? { t: f.t, top: f.plate.top, left: f.plate.left, op: f.op, scrim: f.scrim } : { t: f.t, gone: true }));
}

// ── creep ───────────────────────────────────────────────────────────────────
async function creepCell(page, row) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const rec = await film(page, async () => {
        await openNow(page);
    }, 1800);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    row.frames = rec.frames.map((f) => (f.plate ? { t: f.t, top: f.plate.top, left: f.plate.left } : { t: f.t, gone: true }));
}

// ── flick and atlasd (CDP touch) ────────────────────────────────────────────
// Each touch carries its own time, a step apart, so the release's velocity is the path's and
// not the page's: a cancelable touchmove holds the next dispatch until the page has handled
// it, and without the stamps a page that listens reads a slower finger.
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
const line = (from, dy, n) => Array.from({ length: n + 1 }, (_, i) => ({ x: from.x, y: from.y + (dy * i) / n }));
async function flickCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, row.on === "head" ? '[data-c="title"]' : '[data-c="row-6"]');
    const rest = await page.evaluate(() => window.__c.frame().plate);
    const rec = await film(page, async () => {
        await mark(page, "touch");
        await touchPath(cdp, line(at, row.dy, 6), 10);
        await mark(page, "lift");
    }, 1100);
    row.rest = rest;
    row.marks = rec.marks;
    row.frames = rec.frames.map((f) => ({ t: f.t, top: f.plate?.top ?? null, h: f.plate?.h ?? null, list: f.list }));
}
async function atlasdCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const steps = [];
    const read = async (what) => steps.push({ what, ...(await page.evaluate(() => { const f = window.__c.frame(); return { top: f.plate?.top, h: f.plate?.h, list: f.list, page: f.page }; })) });
    await read("open");
    const at = await center(page, '[data-c="row-8"]');
    for (const what of ["up1", "up2"]) {
        await touchPath(cdp, line(at, -220, 12), 16);
        await sleep(900);
        await read(what);
    }
    await page.mouse.move(at.x, at.y);
    await page.evaluate(() => { document.querySelector('[data-c="body"]').scrollTop = 0; });
    await page.mouse.wheel(0, 150);
    await sleep(600);
    await read("wheel150");
    await touchPath(cdp, line(at, -220, 12), 16);
    await sleep(900);
    await read("upAfterWheel");
    await touchPath(cdp, line(at, 220, 12), 16);
    await sleep(900);
    await read("down");
    row.steps = steps;
}

// ── handover (CDP touch) ────────────────────────────────────────────────────
async function handoverCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const steps = [];
    const read = async (what) => steps.push({ what, ...(await page.evaluate(() => { const f = window.__c.frame(); return { top: f.plate?.top, list: f.list, page: f.page }; })) });
    await read("open");
    const at = await center(page, '[data-c="row-8"]');
    for (const [what, dy] of [["up1", -220], ["up2", -220], ["down1", 220], ["down2", 220]]) {
        const rec = await film(page, async () => { await touchPath(cdp, line(at, dy, 12), 16); }, 900);
        await read(what);
        const fr = rec.frames.filter((f) => f.plate);
        steps.at(-1).boxRange = fr.length ? [Math.min(...fr.map((f) => f.plate.top)), Math.max(...fr.map((f) => f.plate.top))] : null;
        steps.at(-1).listRange = fr.length ? [Math.min(...fr.map((f) => f.list)), Math.max(...fr.map((f) => f.list))] : null;
    }
    row.steps = steps;
}

// A mouse has no pan, so the hand-over reads as the drag alone: the sheet at its middle rung is
// dragged up by its body to the top rung, then the body is pressed and moved up again.
async function handmouseCell(page, row) {
    await sleep(900);
    const at = await center(page, '[data-c="row-8"]');
    const drag = async (dy) => {
        await page.mouse.move(at.x, at.y);
        await page.mouse.down();
        for (let i = 1; i <= 12; i += 1) {
            await page.mouse.move(at.x, at.y + (dy * i) / 12);
            await sleep(16);
        }
    };
    await drag(-320);
    await page.mouse.up();
    await sleep(900);
    row.afterFirst = await page.evaluate(() => window.__c.frame().plate?.top);
    const rec = await film(page, async () => {
        await drag(-120);
        row.dragAttr = await page.evaluate(() => document.querySelector('[data-slot="sheet-content"]')?.hasAttribute("data-dragging") ?? null);
        await page.mouse.up();
    }, 600);
    row.dragOnSecond = rec.frames.some((f) => f.drag);
    row.afterSecond = rec.frames.at(-1)?.plate?.top ?? null;
}

// A finger's tap on a text field in the sheet, at its middle rung and at its top: the sheet
// holds its rung, the field takes focus and stands inside the viewport. (Playwright WebKit
// raises no keyboard: what the iPhone's keyboard does to the field is the device's reading.)
async function fieldCell(page, row) {
    await sleep(900);
    if (row.rung) {
        await page.evaluate((r) => { window.__c.detent.value = r; }, row.rung);
        await sleep(1000);
    }
    const before = await page.evaluate(() => window.__c.frame().plate?.top);
    const f = await center(page, '[data-c="field"]');
    await page.touchscreen.tap(f.x, f.y);
    await sleep(700);
    row.read = await page.evaluate((before) => {
        const el = document.querySelector('[data-c="field"]');
        const r = el.getBoundingClientRect();
        const fr = window.__c.frame();
        return { before, after: fr.plate?.top, focused: document.activeElement === el, field: [Math.round(r.top), Math.round(r.bottom)], vh: innerHeight, vv: Math.round(visualViewport.height), page: fr.page, list: fr.list };
    }, before);
}

// ── offscrim ────────────────────────────────────────────────────────────────
async function offscrimCell(page, row) {
    await sleep(700);
    const rec = await film(page, async () => {
        await closeNow(page);
    }, 600);
    const close = rec.marks.find((m) => m.what === "close").t;
    const after = rec.frames.filter((f) => f.t > close);
    row.frames = after.map((f) => ({ t: Math.round(f.t - close), scrim: f.scrim, plate: !!f.plate }));
    row.scrimFrames = after.filter((f) => f.scrim !== null && f.scrim !== undefined && f.scrim > 0).length;
    row.lastScrim = after.filter((f) => f.scrim !== null && f.scrim !== undefined && f.scrim > 0).map((f) => Math.round(f.t - close)).at(-1) ?? null;
    row.plateFrames = after.filter((f) => f.plate).length;
}

// ── paints (Chromium trace) ─────────────────────────────────────────────────
async function paintsCell(page, row) {
    const cdp = await page.context().newCDPSession(page);
    const events = [];
    cdp.on("Tracing.dataCollected", (e) => events.push(...e.value));
    const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
    if (row.s === "slider") await sleep(600);
    const thumb = row.s === "slider" ? await center(page, '[role="slider"]') : null;
    await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline", transferMode: "ReportEvents" });
    if (thumb) {
        await page.mouse.move(thumb.x, thumb.y);
        await page.mouse.down();
        for (let i = 1; i <= 50; i += 1) {
            await page.mouse.move(thumb.x + Math.sin(i / 6) * 120, thumb.y);
            await sleep(16);
        }
        await page.mouse.up();
        row.layers = await page.evaluate(() => [...document.querySelectorAll("*")].filter((el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return (s.backdropFilter !== "none" || s.filter !== "none") && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9; }).map((el) => el.className.toString().slice(0, 60) || el.tagName));
    } else {
        await openNow(page);
        await sleep(900);
    }
    await cdp.send("Tracing.end");
    await done;
    const paints = events.filter((e) => e.name === "Paint" && e.args?.data);
    const ids = [...new Set(paints.map((e) => e.args.data.nodeId).filter(Boolean))];
    const names = {};
    await cdp.send("DOM.getDocument", { depth: -1 });
    if (ids.length) {
        const { nodeIds } = await cdp.send("DOM.pushNodesByBackendIdsToFrontend", { backendNodeIds: ids });
        for (let i = 0; i < ids.length; i += 1) {
            try {
                const { node } = await cdp.send("DOM.describeNode", { nodeId: nodeIds[i] });
                const a = node.attributes ?? [];
                const slot = a[a.indexOf("data-slot") + 1];
                names[ids[i]] = a.includes("data-slot") ? slot : `${node.nodeName}${a.includes("class") ? "." + String(a[a.indexOf("class") + 1]).split(" ")[0] : ""}`;
            } catch { names[ids[i]] = "?"; }
        }
    }
    const byNode = {};
    for (const e of paints) {
        const n = names[e.args.data.nodeId] ?? `#${e.args.data.nodeId ?? "?"}`;
        byNode[n] = (byNode[n] ?? 0) + 1;
    }
    row.paints = byNode;
    row.rasters = events.filter((e) => e.name === "RasterTask").length;
    row.frames = events.filter((e) => e.name === "DrawFrame").length;
}

// ── gpu lane ────────────────────────────────────────────────────────────────
const FRAMES = () => {
    window.__ft = [];
    let last = performance.now();
    const tick = (now) => { window.__ft.push(Math.round((now - last) * 10) / 10); last = now; if (window.__ftOn) requestAnimationFrame(tick); };
    window.__ftOn = true;
    requestAnimationFrame(tick);
};
const stats = (ft) => {
    const xs = ft.slice(1);
    const over = xs.filter((x) => x > 33.4).length;
    return { n: xs.length, over33: over, share: xs.length ? Math.round((over / xs.length) * 1000) / 10 : 0, max: xs.length ? Math.max(...xs) : 0 };
};
async function gpuCell(page, row) {
    row.renderer = await renderer(page);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    try {
        if (row.name === "slider") {
            await sleep(600);
            const thumb = await center(page, '[role="slider"]');
            await page.evaluate(FRAMES);
            await page.mouse.move(thumb.x, thumb.y);
            await page.mouse.down();
            for (let i = 1; i <= 60; i += 1) {
                await page.mouse.move(thumb.x + Math.sin(i / 6) * 120, thumb.y);
                await sleep(16);
            }
            await page.mouse.up();
        } else if (row.name === "side") {
            await sleep(600);
            const rec = await film(page, async () => {
                await page.evaluate(FRAMES);
                await openNow(page);
            }, 900);
            const open = rec.marks.find((m) => m.what === "open").t;
            const rest = rec.frames.at(-1).plate?.left;
            const at = rec.frames.find((f) => f.t > open && f.plate && Math.abs(f.plate.left - rest) < 0.5);
            row.restAt = at ? Math.round(at.t - open) : null;
            row.frames = rec.frames.filter((f) => f.t > open).map((f) => ({ t: Math.round(f.t - open), left: f.plate?.left ?? null }));
        } else if (row.name === "scroll") {
            // At the top rung, where a swipe on the body is the list's.
            await sleep(900);
            await page.evaluate(() => { window.__c.detent.value = 0.9; });
            await sleep(1000);
            row.top = await page.evaluate(() => window.__c.frame().plate?.top);
            const at = await page.evaluate(() => {
                const r = document.querySelector('[data-c="body"]').getBoundingClientRect();
                return { x: r.left + r.width / 2, y: Math.min(r.bottom, innerHeight) - 60 };
            });
            await page.evaluate(FRAMES);
            await cdp.send("Input.synthesizeScrollGesture", { x: Math.round(at.x), y: Math.round(at.y), yDistance: -400, speed: 800, gestureSourceType: "touch" });
            await sleep(300);
            row.list = await page.evaluate(() => document.querySelector('[data-c="body"]').scrollTop);
        } else if (row.name === "halo") {
            await sleep(600);
            await page.evaluate(FRAMES);
            await openNow(page);
            await sleep(900);
            await closeNow(page);
        }
        await sleep(400);
        row.ft = await page.evaluate(() => { window.__ftOn = false; return window.__ft; });
        row.stats = stats(row.ft);
    } finally {
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {});
    }
}

// ── the critic's round-1 cells ──────────────────────────────────────────────
const readC = (page) =>
    page.evaluate(() => {
        const f = window.__c.frame();
        const strip = document.querySelector('[data-c="strip"]');
        return { top: f.plate?.top ?? null, drag: f.drag, list: f.list, strip: strip ? Math.round(strip.scrollLeft) : null };
    });
async function leanCell(page, row) {
    await sleep(900);
    const c = await center(page, '[data-c="row-8"]');
    const at = { x: Math.round(c.x), y: Math.round(c.y) };
    row.rest = await readC(page);
    await page.mouse.move(at.x, at.y);
    await page.mouse.down();
    if (row.lean) await page.mouse.move(at.x + row.lean, at.y);
    const x = at.x + (row.lean ?? 0);
    for (let i = 1; i <= 10; i += 1) {
        await page.mouse.move(x, at.y + (row.dy * i) / 10);
        await sleep(16);
    }
    row.held = await readC(page);
    await page.mouse.up();
    await sleep(900);
    row.after = await readC(page);
}
async function leantouchCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const c = await center(page, '[data-c="row-8"]');
    const at = { x: Math.round(c.x), y: Math.round(c.y) };
    row.rest = await readC(page);
    const x = at.x + (row.lean ?? 0);
    const pts = [at];
    if (row.lean) pts.push({ x, y: at.y });
    for (let i = 1; i <= 12; i += 1) pts.push({ x, y: at.y + (row.dy * i) / 12 });
    await page.evaluate(() => window.__c.rec.start());
    await touchPath(cdp, pts, 16);
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const fr = rec.frames.filter((f) => f.plate);
    row.boxRange = fr.length ? [Math.min(...fr.map((f) => f.plate.top)), Math.max(...fr.map((f) => f.plate.top))] : null;
    row.after = await readC(page);
}
async function stripCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="strip"]');
    row.rest = await readC(page);
    row.overflow = await page.evaluate(() => { const el = document.querySelector('[data-c="strip"]'); return el.scrollWidth - el.clientWidth; });
    const pts = Array.from({ length: 13 }, (_, i) => ({ x: at.x - (150 * i) / 12, y: at.y }));
    await touchPath(cdp, pts, 16);
    await sleep(600);
    row.after = await readC(page);
}
async function drawermouseCell(page, row) {
    await sleep(900);
    const c = await center(page, '[data-c="row-8"]');
    row.rest = { ...(await readC(page)), detent: await page.evaluate(() => window.__c.detent.value) };
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    for (let i = 1; i <= 10; i += 1) {
        await page.mouse.move(c.x, c.y - 12 * i);
        await sleep(16);
    }
    row.held = await readC(page);
    await page.mouse.up();
    await sleep(900);
    row.after = { ...(await readC(page)), detent: await page.evaluate(() => window.__c.detent.value) };
}
async function offopenCell(page, row) {
    await sleep(600);
    await page.evaluate(() => window.__c.rec.start());
    await sleep(100);
    await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
    await sleep(600);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const open = rec.marks.find((m) => m.what === "open")?.t ?? 0;
    const after = rec.frames.filter((f) => f.t > open && f.scrim !== null);
    const part = after.filter((f) => f.scrim < 0.999);
    row.firstScrim = after.length ? { t: Math.round(after[0].t - open), op: after[0].scrim } : null;
    row.partFrames = part.length;
    row.partLast = part.length ? Math.round(part.at(-1).t - open) : null;
    row.partOps = part.map((f) => f.scrim).slice(0, 8);
}
async function offCell(page, row) {
    await sleep(600);
    await page.evaluate(() => window.__c.rec.start());
    await sleep(100);
    await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
    await sleep(600);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const close = rec.marks.find((m) => m.what === "close")?.t ?? 0;
    const before = rec.frames.filter((f) => f.t <= close).at(-1);
    const after = rec.frames.filter((f) => f.t > close);
    const withScrim = after.filter((f) => f.scrim !== null);
    const withPlate = after.filter((f) => f.plate || f.dlg);
    row.scrimBefore = before?.scrim ?? null;
    row.scrimFrames = withScrim.length;
    row.scrimLast = withScrim.length ? Math.round(withScrim.at(-1).t - close) : null;
    row.scrimOps = [...new Set(withScrim.map((f) => f.scrim))].slice(0, 12);
    row.plateFrames = withPlate.length;
}

// ── the plans ───────────────────────────────────────────────────────────────
function plans() {
    const p = [];
    const desk = { w: 1440, h: 900, touch: false };
    if (groups.has("wheel"))
        for (const [name, s, nm] of [["modal-bottom", "bot", 0], ["modal-plainside", "plainside", 0], ["free-side", "side", 1]])
            p.push([{ group: "wheel", name, s, nm, open: 1, spy: true, ...desk }, wheelCell]);
    if (groups.has("armed"))
        for (const name of ["ctrl", "lostctx", "lostdrag", "img"])
            p.push([{ group: "armed", name, s: "bot", open: 1, eatup: name.startsWith("lost") ? 1 : 0 }, armedCell]);
    if (groups.has("scrim"))
        for (const s of ["bot", "dialog"]) p.push([{ group: "scrim", name: s, s, open: 1 }, scrimCell]);
    if (groups.has("fixed"))
        for (const s of ["bot", "side", "plain", "plainside"])
            for (const [w, h] of [[390, 844], [1440, 900]]) p.push([{ group: "fixed", name: `${s}-${w}`, s, open: 1, w, h }, fixedCell]);
    if (groups.has("frost")) {
        for (const lead of [17, 33, 50, 67, 83, 100, 133, 167, 233])
            for (const leg of ["open", "close"])
                p.push([{ group: "frost", name: `${leg}-${lead}`, s: "bot", paint: 1, open: leg === "close" ? 1 : 0, leg, lead }, frostShot]);
        p.push([{ group: "frost", name: "film", s: "bot" }, frostFilm]);
        p.push([{ group: "frost", name: "film-paint", s: "bot", paint: 1 }, frostFilm]);
    }
    if (groups.has("selform"))
        for (const s of ["selsheet", "selpop"])
            for (const route of ["pick", "chosen", "escape", "outside"])
                p.push([{ group: "selform", name: `${s}-${route}`, s, route, open: s === "selsheet" ? 1 : 0 }, selformCell]);
    if (groups.has("footdock")) p.push([{ group: "footdock", s: "seldock" }, footdockCell]);
    if (groups.has("plain"))
        for (const s of ["plain", "plainside"]) p.push([{ group: "plain", name: s, s, open: 1 }, plainCell]);
    if (groups.has("ha")) p.push([{ group: "ha", s: "ha" }, haCell]);
    if (groups.has("clocks"))
        for (const s of ["bot", "plain", "plainside"]) p.push([{ group: "clocks", name: s, s }, clocksCell]);
    if (groups.has("creep") && engine === "chromium")
        for (const s of ["plainside", "bot"]) p.push([{ group: "creep", name: s, s }, creepCell]);
    if (groups.has("flick") && engine === "chromium")
        for (const [name, on, dy] of [["up-head", "head", -180], ["down-head", "head", 180], ["up-body", "body", -180], ["down-body", "body", 180]])
            p.push([{ group: "flick", name, s: "bot", open: 1, on, dy }, flickCell]);
    if (groups.has("atlasd") && engine === "chromium") p.push([{ group: "atlasd", s: "drawer", open: 1 }, atlasdCell]);
    if (groups.has("handover") && engine === "chromium") p.push([{ group: "handover", s: "bot", open: 1 }, handoverCell]);
    if (groups.has("field"))
        for (const rung of [0, 0.9]) p.push([{ group: "field", name: rung ? "top" : "middle", s: "bot", open: 1, field: 1, rung }, fieldCell]);
    if (groups.has("handmouse")) p.push([{ group: "handmouse", s: "bot", open: 1, touch: false }, handmouseCell]);
    if (groups.has("offscrim"))
        for (const s of ["plainside", "bot"]) p.push([{ group: "offscrim", name: s, s, open: 1, off: 1 }, offscrimCell]);
    if (groups.has("frost2"))
        for (const lead of [17, 33, 50, 67, 83, 100, 133, 167, 1500])
            for (const leg of lead > 1000 ? ["open"] : ["open", "close"])
                p.push([{ group: "frost", name: `see-${leg}-${lead}`, s: "bot", paint: 2, open: leg === "close" ? 1 : 0, leg, lead, w: 390 }, frostShot]);
    if (groups.has("paints") && engine === "chromium")
        for (const s of ["side", "plainside", "slider"]) p.push([{ group: "paints", name: s, s, ...desk }, paintsCell]);
    if (groups.has("lean"))
        for (const [name, dy, lean] of [["up-straight", -120, 0], ["up-lean1", -120, 1], ["down-straight", 120, 0], ["down-lean1", 120, 1]])
            p.push([{ group: "lean", name, s: "bot", open: 1, touch: false, dy, lean }, leanCell]);
    if (groups.has("leantouch") && engine === "chromium")
        for (const [name, dy, lean] of [["up-straight", -220, 0], ["up-lean1", -220, 1], ["down-straight", 220, 0], ["down-lean1", 220, 1]])
            p.push([{ group: "leantouch", name, s: "bot", open: 1, dy, lean }, leantouchCell]);
    if (groups.has("strip") && engine === "chromium") p.push([{ group: "strip", s: "bot", open: 1, strip: 1 }, stripCell]);
    if (groups.has("drawermouse")) p.push([{ group: "drawermouse", s: "drawer", open: 1, touch: false }, drawermouseCell]);
    if (groups.has("offopen"))
        for (const s of ["dialog", "bot", "plainside"]) p.push([{ group: "offopen", name: s, s, off: 1 }, offopenCell]);
    if (groups.has("off"))
        for (const s of ["dialog", "bot", "plainside"])
            for (const dark of [0, 1]) p.push([{ group: "off", name: `${s}${dark ? "-dark" : ""}`, s, open: 1, off: 1, dark }, offCell]);
    if (groups.has("gpu")) {
        p.push([{ group: "gpu", name: "slider", s: "slider", ...desk }, gpuCell]);
        p.push([{ group: "gpu", name: "side", s: "plainside", ...desk }, gpuCell]);
        p.push([{ group: "gpu", name: "scroll", s: "bot", open: 1, detentFull: 1 }, gpuCell]);
        for (const surface of ["glass", "opaque"]) p.push([{ group: "gpu", name: "halo", s: "bot", surface }, gpuCell]);
    }
    return p;
}

try {
    browser = await launch();
    for (const label of labels) for (const [plan, fn] of plans()) await cell(label, plan, fn);
} finally {
    if (browser) await browser.close().catch(() => {});
    writeFileSync(out, JSON.stringify(results, null, 1));
}
