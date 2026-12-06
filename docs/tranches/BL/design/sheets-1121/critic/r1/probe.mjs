// probe.mjs <engine> <port> <out.json> <labels>: the critic's round-1 cells on critic/r1/app,
// served from trees/k1-dist. One browser a run, a context a cell, each closed in a finally.
//   lean      (both engines, mouse) 390: the bottom sheet at its middle rung, a body row pressed
//             and moved 120 px up or down, straight or with a first move one pixel across.
//   leantouch (Chromium, CDP touch, stamped) 390: the same on a finger, 220 px, read 900 ms after.
//   strip     (Chromium, CDP touch) 390: a header strip of plain chips swiped 150 px sideways.
//   dlgoff    (both engines) 390: a Dialog and a detented sheet with motion off closed by the
//             host: frames that still show the scrim after the close.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelsArg, groupsArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const groups = new Set((groupsArg ?? "lean,leantouch,strip,dlgoff").split(","));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
let browser;

async function newPage(label, plan) {
    const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: plan.touch ?? true,
        reducedMotion: plan.rm ? "reduce" : "no-preference",
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    const qs = new URLSearchParams({ c: "1", s: plan.s ?? "bot" });
    for (const k of ["open", "off", "strip", "dark"]) if (plan[k]) qs.set(k, String(plan[k]));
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
    delete brief.frames;
    process.stdout.write(JSON.stringify(brief) + "\n");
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
        return { top: f.plate?.top ?? null, drag: f.drag, list: f.list, strip: strip ? Math.round(strip.scrollLeft) : null };
    });

async function leanCell(page, row) {
    await sleep(900);
    const at = await center(page, '[data-c="row-8"]');
    row.rest = await read(page);
    await page.mouse.move(at.x, at.y);
    await page.mouse.down();
    if (row.lean) await page.mouse.move(at.x + row.lean, at.y);
    const x = at.x + (row.lean ?? 0);
    for (let i = 1; i <= 10; i += 1) {
        await page.mouse.move(x, at.y + (row.dy * i) / 10);
        await sleep(16);
    }
    row.held = await read(page);
    await page.mouse.up();
    await sleep(900);
    row.after = await read(page);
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
async function leantouchCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="row-8"]');
    row.rest = await read(page);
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
    row.after = await read(page);
}
async function stripCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, '[data-c="strip"]');
    row.rest = await read(page);
    row.overflow = await page.evaluate(() => { const s = document.querySelector('[data-c="strip"]'); return s.scrollWidth - s.clientWidth; });
    const pts = Array.from({ length: 13 }, (_, i) => ({ x: at.x - (150 * i) / 12, y: at.y }));
    await touchPath(cdp, pts, 16);
    await sleep(600);
    row.after = await read(page);
}
async function dlgoffCell(page, row) {
    await sleep(600);
    await page.evaluate(() => window.__c.rec.start());
    await sleep(100);
    await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
    await sleep(600);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    const close = rec.marks.find((m) => m.what === "close")?.t ?? 0;
    const after = rec.frames.filter((f) => f.t > close);
    const withScrim = after.filter((f) => f.scrim !== null);
    const withPlate = after.filter((f) => f.plate || f.dlg);
    row.scrimFrames = withScrim.length;
    row.scrimLast = withScrim.length ? Math.round(withScrim.at(-1).t - close) : null;
    row.scrimOps = [...new Set(withScrim.map((f) => f.scrim))].slice(0, 12);
    row.plateFrames = withPlate.length;
}

// A finger held on the head past the long-press time, then dragged 150 px up: the events seen
// and where the sheet goes. Chromium sends a context menu for a touch long press.
async function holdCell(page, row) {
    await sleep(900);
    const cdp = await page.context().newCDPSession(page);
    const at = await center(page, row.on === "grip" ? '[data-slot="sheet-detent-handle"]' : '[data-c="title"]');
    row.rest = await read(page);
    await page.evaluate(() => window.__c.rec.start());
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: at.x, y: at.y }] });
    await sleep(row.hold);
    for (let i = 1; i <= 12; i += 1) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at.x, y: at.y - (150 * i) / 12 }] });
        await sleep(16);
    }
    row.held = await read(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(900);
    const rec = await page.evaluate(() => window.__c.rec.stop());
    row.marks = rec.marks.map((m) => m.what);
    row.after = await read(page);
}

function plans() {
    const p = [];
    if (groups.has("lean"))
        for (const [name, dy, lean] of [["up-straight", -120, 0], ["up-lean1", -120, 1], ["down-straight", 120, 0], ["down-lean1", 120, 1]])
            p.push([{ group: "lean", name, s: "bot", open: 1, touch: false, dy, lean }, leanCell]);
    if (groups.has("leantouch") && engine === "chromium")
        for (const [name, dy, lean] of [["up-straight", -220, 0], ["up-lean1", -220, 1], ["down-straight", 220, 0], ["down-lean1", 220, 1]])
            p.push([{ group: "leantouch", name, s: "bot", open: 1, dy, lean }, leantouchCell]);
    if (groups.has("strip") && engine === "chromium") p.push([{ group: "strip", s: "bot", open: 1, strip: 1 }, stripCell]);
    if (groups.has("dlgoff"))
        for (const s of ["dialog", "bot"]) for (const dark of [0, 1]) p.push([{ group: "dlgoff", name: `${s}${dark ? "-dark" : ""}`, s, open: 1, off: 1, dark }, dlgoffCell]);
    if (groups.has("hold") && engine === "chromium")
        for (const on of ["title", "grip"]) for (const hold of [100, 900]) p.push([{ group: "hold", name: `${on}-${hold}`, s: "bot", open: 1, on, hold }, holdCell]);
    return p;
}

try {
    browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
    for (const label of labels) for (const [plan, fn] of plans()) await cell(label, plan, fn);
} finally {
    if (browser) await browser.close().catch(() => {});
    writeFileSync(out, JSON.stringify(results, null, 1));
}
