// probe.mjs <engine> <port> <out.json> <groups> [labels]: the round-2 critic's cells, with
// round 3's, over trees/sr3-dist/<label>. One browser per run; a context per cell, closed in
// a finally.
//   groups: head (mouse), touch (Chromium CDP touch), hold, holdtouch (Chromium), sdet,
//           wheel, ha, grab, rev; round 3: write (a rung written under a press during the
//           open, by mouse; by touch too in Chromium), refuse (a release toward the edge the
//           host refuses, then a close later; mouse, touch in Chromium, Reduce Motion),
//           accept (the same release, closed in the host's answer), restclose (a close at
//           rest). REPS=<n> runs each round-3 cell n times.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, groupsArg, labelsArg] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = (labelsArg || "rel,mb3").split(",");
const REPS = Number(process.env.REPS || 1);
const LEADS = (process.env.LEADS || "90,120,160,250").split(",").map(Number);
const base = `http://127.0.0.1:${port}`;
const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const browser = await pw[engine].launch({ headless: true });
async function cell(name, opts, fn) {
    const context = await browser.newContext(opts);
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        const r = await fn(page, context);
        results.push({ name, ...r, errors: errors.length ? errors : undefined });
        writeFileSync(out, JSON.stringify({ engine, partial: true, results }, null, 1));
        const { film, ...short } = r ?? {};
        log(name, JSON.stringify(short).slice(0, 420));
    } catch (e) {
        results.push({ name, error: String(e) });
        log(name, "ERROR", String(e).slice(0, 300));
    } finally {
        await context.close();
    }
}
async function load(page, label, query) {
    await page.goto(`${base}/${label}/?c=1&${query}`);
    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 15000 });
}
const center = (page, sel) =>
    page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
    }, sel);
const state = (page) =>
    page.evaluate(() => {
        const c = window.__c;
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const r = plate?.getBoundingClientRect();
        return {
            counts: { ...c.counts.value },
            open: c.open.value,
            detent: c.detent.value,
            top: r ? Math.round(r.top * 10) / 10 : null,
            left: r ? Math.round(r.left * 10) / 10 : null,
        };
    });
const hitAt = (page, p) =>
    page.evaluate(({ x, y }) => {
        const el = document.elementFromPoint(x, y);
        return el ? (el.getAttribute("data-c") ?? el.getAttribute("data-slot") ?? el.tagName) : null;
    }, p);

/** A film of real input: frames and marks, read around the press and the release. */
function holdSummary(rec, axis = "top") {
    const f = rec.frames.filter((x) => x.present && x[axis] !== null);
    const mk = Object.fromEntries(rec.marks.map((m) => [m.what, m.t]));
    let maxStep = 0, maxAt = null, back = 0;
    for (let i = 1; i < f.length; i += 1) {
        const d = f[i][axis] - f[i - 1][axis];
        if (Math.abs(d) > maxStep) { maxStep = Math.abs(d); maxAt = f[i].t; }
        if (d > 0.5 && f[i - 1][axis] > 0) back += 1;
    }
    let scrimStep = 0, scrimAt = null;
    for (let i = 1; i < f.length; i += 1) {
        if (f[i].scrim === null || f[i - 1].scrim === null) continue;
        const d = Math.abs(f[i].scrim - f[i - 1].scrim);
        if (d > scrimStep) { scrimStep = d; scrimAt = f[i].t; }
    }
    const between = (a, b) => f.filter((x) => x.t > a && x.t < b);
    const held = mk.down !== undefined && mk.up !== undefined ? between(mk.down + 20, mk.up) : [];
    const heldSpread = held.length ? Math.max(...held.map((x) => x[axis])) - Math.min(...held.map((x) => x[axis])) : null;
    return {
        marks: mk,
        frames: f.length,
        maxStep: Math.round(maxStep * 100) / 100,
        maxStepAt: maxAt,
        downSteps: back,
        scrimStep: Math.round(scrimStep * 1000) / 1000,
        scrimStepAt: scrimAt,
        heldFrames: held.length,
        heldSpread: heldSpread === null ? null : Math.round(heldSpread * 100) / 100,
        last: f[f.length - 1] ?? null,
        film: f.map((x) => `${x.t}|${x.scrim === null ? "-" : x.scrim.toFixed(3)}|${x[axis]}`).join(" "),
    };
}

try {
    for (const label of labels) {
        // ── a control in the header (mouse), both engines ─────────────────────
        if (groups.has("head")) {
            const vps = [
                { w: 390, dark: false },
                { w: 320, dark: false },
                { w: 430, dark: false },
                { w: 390, dark: true },
            ];
            for (const v of vps) {
                const opts = { viewport: { width: v.w, height: 844 }, colorScheme: v.dark ? "dark" : "light" };
                const q = `s=head${v.dark ? "&dark=1" : ""}`;
                const tag = `${label} head ${v.w}${v.dark ? " dark" : ""}`;
                for (const which of ["clear", "sbtn", "rbtn"]) {
                    await cell(`${tag} click ${which}`, opts, async (page) => {
                        await load(page, label, q);
                        await sleep(900);
                        const p = await center(page, `[data-c="${which}"]`);
                        const hit = await hitAt(page, p);
                        const before = await state(page);
                        await page.mouse.click(p.x, p.y);
                        await sleep(400);
                        return { hit, before, after: await state(page) };
                    });
                }
                if (v.dark) continue;
                await cell(`${tag} clear-drag-off`, opts, async (page) => {
                    await load(page, label, q);
                    await sleep(900);
                    const p = await center(page, '[data-c="clear"]');
                    const before = await state(page);
                    await page.mouse.move(p.x, p.y);
                    await page.mouse.down();
                    for (let i = 1; i <= 10; i += 1) await page.mouse.move(p.x, p.y - 16 * i);
                    await page.mouse.up();
                    await sleep(900);
                    return { before, after: await state(page) };
                });
                for (const [which, sel] of [
                    ["grip", '[data-slot="sheet-detent-handle"]'],
                    ["title", '[data-c="title"]'],
                ]) {
                    await cell(`${tag} drag ${which}`, opts, async (page) => {
                        await load(page, label, q);
                        await sleep(900);
                        const p = await center(page, sel);
                        const before = await state(page);
                        await page.mouse.move(p.x, p.y);
                        await page.mouse.down();
                        for (let i = 1; i <= 10; i += 1) await page.mouse.move(p.x, p.y - 20 * i);
                        await page.mouse.up();
                        await sleep(900);
                        return { before, after: await state(page) };
                    });
                }
                await cell(`${tag} close`, opts, async (page) => {
                    await load(page, label, q);
                    await sleep(900);
                    const p = await center(page, '[data-slot="dialog-close"]');
                    const hit = await hitAt(page, p);
                    await page.mouse.click(p.x, p.y);
                    await sleep(900);
                    return { hit, after: await state(page) };
                });
            }
        }
        // ── a control in the header, by touch (Chromium) ───────────────────────
        const touch = async (cdp, type, x, y) =>
            cdp.send("Input.dispatchTouchEvent", {
                type,
                touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }],
            });
        if (groups.has("touch") && engine === "chromium") {
            for (const w of [320, 390, 430]) {
                const opts = { viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true };
                for (const which of ["clear", "sbtn", "close"]) {
                    await cell(`${label} touch ${w} tap ${which}`, opts, async (page, context) => {
                        await load(page, label, "s=head");
                        await sleep(900);
                        const cdp = await context.newCDPSession(page);
                        const sel = which === "close" ? '[data-slot="dialog-close"]' : `[data-c="${which}"]`;
                        const p = await center(page, sel);
                        await touch(cdp, "touchStart", p.x, p.y);
                        await sleep(60);
                        await touch(cdp, "touchEnd", p.x, p.y);
                        await sleep(600);
                        return { after: await state(page) };
                    });
                }
                for (const which of ["clear", "title"]) {
                    await cell(`${label} touch ${w} swipe-from ${which}`, opts, async (page, context) => {
                        await load(page, label, "s=head");
                        await sleep(900);
                        const cdp = await context.newCDPSession(page);
                        const p = await center(page, `[data-c="${which}"]`);
                        const before = await state(page);
                        await touch(cdp, "touchStart", p.x, p.y);
                        for (let i = 1; i <= 12; i += 1) {
                            await sleep(16);
                            await touch(cdp, "touchMove", p.x, p.y - 18 * i);
                        }
                        await touch(cdp, "touchEnd", p.x, p.y - 216);
                        await sleep(900);
                        return { before, after: await state(page) };
                    });
                }
            }
        }
        // ── a press during the open: held, released, dragged off (real input) ──
        if (groups.has("hold")) {
            const kinds = [
                { name: "clear-dragoff", sel: '[data-c="clear"]', hold: 0, off: true },
                { name: "body-press", sel: '[data-c="bbtn"]', hold: 250 },
                { name: "clear-press", sel: '[data-c="clear"]', hold: 250 },
                { name: "clear-press-write", sel: '[data-c="clear"]', hold: 300, write: 60 },
                { name: "body-press dark", sel: '[data-c="bbtn"]', hold: 250, dark: true },
                { name: "body-press rm", sel: '[data-c="bbtn"]', hold: 250, rm: true },
            ];
            for (const kd of kinds) {
                for (const lead of [90, 160]) {
                    if ((kd.dark || kd.rm || kd.write) && lead !== 90) continue;
                    const opts = {
                        viewport: { width: 390, height: 844 },
                        colorScheme: kd.dark ? "dark" : "light",
                        reducedMotion: kd.rm ? "reduce" : "no-preference",
                    };
                    await cell(`${label} hold ${kd.name} @${lead}`, opts, async (page) => {
                        await load(page, label, `s=head&closed=1${kd.dark ? "&dark=1" : ""}`);
                        await sleep(300);
                        await page.evaluate(() => window.__c.rec.start());
                        await sleep(80);
                        await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
                        await sleep(lead);
                        const p = await center(page, kd.sel);
                        const hit = p ? await hitAt(page, p) : null;
                        await page.mouse.move(p.x, p.y);
                        await page.evaluate(() => window.__c.rec.mark("down"));
                        await page.mouse.down();
                        const hitAfter = await hitAt(page, p);
                        if (kd.write) {
                            await sleep(kd.write);
                            await page.evaluate(() => window.__c.write([0.3, 0.9], 0.3));
                        }
                        if (kd.off) {
                            for (let i = 1; i <= 10; i += 1) await page.mouse.move(p.x, p.y - 15 * i);
                        } else await sleep(kd.hold - (kd.write ?? 0));
                        const hitUp = await hitAt(page, kd.off ? { x: p.x, y: p.y - 150 } : p);
                        await page.evaluate(() => window.__c.rec.mark("up"));
                        await page.mouse.up();
                        await sleep(1300);
                        const rec = await page.evaluate(() => window.__c.rec.stop());
                        return { hit, hitAfter, hitUp, after: await state(page), ...holdSummary(rec) };
                    });
                }
            }
        }
        if (groups.has("holdtouch") && engine === "chromium") {
            for (const [name, sel] of [["clear", '[data-c="clear"]'], ["body", '[data-c="bbtn"]']]) {
                const opts = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
                await cell(`${label} holdtouch ${name} @90`, opts, async (page, context) => {
                    await load(page, label, "s=head&closed=1");
                    await sleep(300);
                    const cdp = await context.newCDPSession(page);
                    await page.evaluate(() => window.__c.rec.start());
                    await sleep(80);
                    await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
                    await sleep(90);
                    const p = await center(page, sel);
                    await page.evaluate(() => window.__c.rec.mark("down"));
                    await touch(cdp, "touchStart", p.x, p.y);
                    await sleep(250);
                    await page.evaluate(() => window.__c.rec.mark("up"));
                    await touch(cdp, "touchEnd", p.x, p.y);
                    await sleep(1300);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    return { after: await state(page), ...holdSummary(rec) };
                });
            }
        }
        // ── round 3: a rung written under a press during the open ─────────────
        if (groups.has("write")) {
            for (const [who, sel] of [["clear", '[data-c="clear"]'], ["body", '[data-c="bbtn"]']]) {
                for (const lead of LEADS) {
                    for (let rep = 1; rep <= REPS; rep += 1) {
                        const opts = { viewport: { width: 390, height: 844 } };
                        await cell(`${label} write ${who} @${lead} #${rep}`, opts, async (page) => {
                            await load(page, label, "s=head&closed=1");
                            await sleep(300);
                            await page.evaluate(() => window.__c.rec.start());
                            await sleep(80);
                            await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
                            await sleep(lead);
                            const p = await center(page, sel);
                            const hit = await hitAt(page, p);
                            await page.mouse.move(p.x, p.y);
                            await page.evaluate(() => window.__c.rec.mark("down"));
                            await page.mouse.down();
                            const hitAfter = await hitAt(page, p);
                            await sleep(60);
                            await page.evaluate(() => window.__c.write([0.3, 0.9], 0.3));
                            await sleep(240);
                            const hitUp = await hitAt(page, p);
                            await page.evaluate(() => window.__c.rec.mark("up"));
                            await page.mouse.up();
                            await sleep(1300);
                            const rec = await page.evaluate(() => window.__c.rec.stop());
                            return { hit, hitAfter, hitUp, after: await state(page), ...holdSummary(rec) };
                        });
                    }
                }
            }
            if (engine === "chromium") {
                for (const [who, sel] of [["clear", '[data-c="clear"]'], ["body", '[data-c="bbtn"]']]) {
                    for (let rep = 1; rep <= REPS; rep += 1) {
                        const opts = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
                        await cell(`${label} writetouch ${who} @90 #${rep}`, opts, async (page, context) => {
                            await load(page, label, "s=head&closed=1");
                            await sleep(300);
                            const cdp = await context.newCDPSession(page);
                            await page.evaluate(() => window.__c.rec.start());
                            await sleep(80);
                            await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
                            await sleep(90);
                            const p = await center(page, sel);
                            const hit = await hitAt(page, p);
                            await page.evaluate(() => window.__c.rec.mark("down"));
                            await touch(cdp, "touchStart", p.x, p.y);
                            const hitAfter = await hitAt(page, p);
                            await sleep(60);
                            await page.evaluate(() => window.__c.write([0.3, 0.9], 0.3));
                            await sleep(240);
                            await page.evaluate(() => window.__c.rec.mark("up"));
                            await touch(cdp, "touchEnd", p.x, p.y);
                            await sleep(1300);
                            const rec = await page.evaluate(() => window.__c.rec.stop());
                            return { hit, hitAfter, after: await state(page), ...holdSummary(rec) };
                        });
                    }
                }
            }
        }
        // ── round 3: a release toward the edge, refused, then a close later ─────
        const leaveAfter = (rec, from) => {
            const mk = rec.marks.filter((m) => m.what === "leave-finished").map((m) => m.t);
            const at = rec.marks.find((m) => m.what === from)?.t;
            const f = rec.frames.filter((x) => x.present && x.top !== null && x.top < 844);
            const lastShown = f.length ? f[f.length - 1].t : null;
            return {
                leaves: mk.map((x) => Math.round((x - at) * 10) / 10),
                lastShownAfter: lastShown === null || at === undefined ? null : Math.round((lastShown - at) * 10) / 10,
            };
        };
        const dragDown = async (page, cdp, how, p) => {
            const ys = Array.from({ length: 8 }, (_, i) => p.y + ((838 - p.y) * (i + 1)) / 8);
            if (how === "touch") {
                await touch(cdp, "touchStart", p.x, p.y);
                for (const y of ys) { await sleep(16); await touch(cdp, "touchMove", p.x, y); }
                await page.evaluate(() => window.__c.rec.mark("up"));
                await touch(cdp, "touchEnd", p.x, 838);
            } else {
                await page.mouse.move(p.x, p.y);
                await page.mouse.down();
                for (const y of ys) { await sleep(16); await page.mouse.move(p.x, y); }
                await page.evaluate(() => window.__c.rec.mark("up"));
                await page.mouse.up();
            }
        };
        const refuseCells = [
            { name: "mouse", how: "mouse" },
            { name: "mouse dark", how: "mouse", dark: true },
            { name: "mouse rm", how: "mouse", rm: true },
            ...(engine === "chromium" ? [{ name: "touch", how: "touch" }] : []),
        ];
        for (const g of ["refuse", "accept"]) {
            if (!groups.has(g)) continue;
            for (const c of refuseCells) {
                if (g === "accept" && (c.dark || c.rm)) continue;
                for (let rep = 1; rep <= REPS; rep += 1) {
                    const opts = {
                        viewport: { width: 390, height: 844 },
                        colorScheme: c.dark ? "dark" : "light",
                        reducedMotion: c.rm ? "reduce" : "no-preference",
                        ...(c.how === "touch" ? { hasTouch: true, isMobile: true } : {}),
                    };
                    await cell(`${label} ${g} ${c.name} #${rep}`, opts, async (page, context) => {
                        await load(page, label, `s=head${g === "refuse" ? "&refuse=1" : ""}${c.dark ? "&dark=1" : ""}`);
                        await sleep(1000);
                        const cdp = c.how === "touch" ? await context.newCDPSession(page) : null;
                        const rest = await state(page);
                        const p = await center(page, '[data-slot="sheet-detent-handle"]');
                        await page.evaluate(() => window.__c.rec.start());
                        await sleep(50);
                        await dragDown(page, cdp, c.how, p);
                        await sleep(1300);
                        const after = await state(page);
                        const asks = await page.evaluate(() => window.__c.asks.value);
                        let later = null;
                        if (g === "refuse") {
                            await page.evaluate(() => { window.__c.refuse.value = false; window.__c.rec.mark("close"); window.__c.open.value = false; });
                            await sleep(1000);
                        }
                        const rec = await page.evaluate(() => window.__c.rec.stop());
                        const sum = holdSummary(rec);
                        const up = rec.marks.find((m) => m.what === "up").t;
                        const close = rec.marks.find((m) => m.what === "close")?.t ?? Infinity;
                        const back = rec.frames.filter((x) => x.present && x.t > up && x.t < close && x.top !== null);
                        const between = back.length ? {
                            firstTop: back[0].top,
                            maxTop: Math.max(...back.map((x) => x.top)),
                            lastTop: back[back.length - 1].top,
                            maxStep: Math.round(Math.max(0, ...back.slice(1).map((x, i) => Math.abs(x.top - back[i].top))) * 100) / 100,
                            maxScrimStep: Math.round(Math.max(0, ...back.slice(1).map((x, i) => (x.scrim === null || back[i].scrim === null ? 0 : Math.abs(x.scrim - back[i].scrim)))) * 1000) / 1000,
                            leavesBeforeClose: rec.marks.filter((m) => m.what === "leave-finished" && m.t < close).length,
                        } : null;
                        if (g === "refuse") later = leaveAfter(rec, "close");
                        else later = leaveAfter(rec, "up");
                        return { rest, after, asks, between, later, end: await state(page), ...sum };
                    });
                }
            }
        }
        // ── round 3: a close at rest, and leave-finished ───────────────────────
        if (groups.has("restclose")) {
            for (const c of [{}, { dark: true }, { rm: true }]) {
                for (let rep = 1; rep <= REPS; rep += 1) {
                    const opts = { viewport: { width: 390, height: 844 }, colorScheme: c.dark ? "dark" : "light", reducedMotion: c.rm ? "reduce" : "no-preference" };
                    await cell(`${label} restclose${c.dark ? " dark" : ""}${c.rm ? " rm" : ""} #${rep}`, opts, async (page) => {
                        await load(page, label, `s=head${c.dark ? "&dark=1" : ""}`);
                        await sleep(1100);
                        await page.evaluate(() => window.__c.rec.start());
                        await sleep(50);
                        await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
                        await sleep(1000);
                        const rec = await page.evaluate(() => window.__c.rec.stop());
                        return { later: leaveAfter(rec, "close"), end: await state(page) };
                    });
                }
            }
        }
        // ── a detented side sheet: open, close, reversed, and a drag to the edge ──
        if (groups.has("sdet")) {
            const plans = [
                { name: "open", pre: false, plan: [[0, true]], ms: 1100 },
                { name: "close-at-rest", pre: true, plan: [[0, false]], ms: 900 },
                { name: "reopen@8", pre: true, plan: [[0, false], [8, true]], ms: 1500 },
                { name: "early-close@5", pre: false, plan: [[0, true], [5, false]], ms: 1200 },
            ];
            for (const sd of ["right", "left"]) {
                for (const rm of [false, true]) {
                    const opts = { viewport: { width: 1024, height: 768 }, reducedMotion: rm ? "reduce" : "no-preference" };
                    for (const p of plans) {
                        if (rm && p.name !== "close-at-rest") continue;
                        await cell(`${label} sdet ${sd} ${p.name}${rm ? " rm" : ""}`, opts, async (page) => {
                            await load(page, label, `s=sdet&side=${sd}`);
                            await sleep(300);
                            if (p.pre) {
                                await page.evaluate(() => (window.__c.open.value = true));
                                await sleep(1100);
                            }
                            const frames = await page.evaluate(({ plan, ms }) => window.__c.film(plan, ms), p);
                            return sideSummary(frames, sd, 1024);
                        });
                    }
                }
                // a drag on the grip toward the edge, let go fast: the host closes (v-model)
                await cell(`${label} sdet ${sd} drag-to-edge`, { viewport: { width: 1024, height: 768 } }, async (page) => {
                    await load(page, label, `s=sdet&side=${sd}`);
                    await sleep(300);
                    await page.evaluate(() => (window.__c.open.value = true));
                    await sleep(1100);
                    const g = await center(page, '[data-slot="sheet-detent-handle"]');
                    await page.evaluate(() => window.__c.rec.start());
                    await sleep(50);
                    await page.mouse.move(g.x, g.y);
                    await page.evaluate(() => window.__c.rec.mark("down"));
                    await page.mouse.down();
                    const dir = sd === "right" ? 1 : -1;
                    for (let i = 1; i <= 8; i += 1) { await page.mouse.move(g.x + dir * 40 * i, g.y); await sleep(8); }
                    await page.evaluate(() => window.__c.rec.mark("up"));
                    await page.mouse.up();
                    await sleep(1100);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    const s = holdSummary(rec, "left");
                    return { after: await state(page), ...s, widths: [...new Set(rec.frames.filter((x) => x.present).map((x) => Math.round(x.w)))].slice(0, 20) };
                });
            }
        }
        // ── the wheel, non-modal, at 1440 ──────────────────────────────────────
        if (groups.has("wheel")) {
            for (const k of ["side", "det", "nest"]) {
                const opts = { viewport: { width: 1440, height: 900 } };
                await cell(`${label} wheel ${k}`, opts, async (page) => {
                    await load(page, label, `s=wheel&k=${k}`);
                    await page.evaluate(() => {
                        window.__w = [];
                        window.addEventListener("wheel", (e) => window.__w.push({ prevented: e.defaultPrevented }), { passive: true });
                    });
                    const o = await center(page, '[data-c="open"]');
                    await page.mouse.click(o.x, o.y);
                    await sleep(1000);
                    const read = () =>
                        page.evaluate(() => {
                            const g = (s) => document.querySelector(s);
                            const last = window.__w[window.__w.length - 1];
                            const st = (el) => (el ? Math.round(el.scrollTop) : null);
                            return {
                                page: Math.round(document.scrollingElement.scrollTop),
                                list: st(g('[data-c="list"]')),
                                outer: st(g('[data-c="outer"]')),
                                inner: st(g('[data-c="inner"]')),
                                strip: g('[data-c="strip"]') ? Math.round(g('[data-c="strip"]').scrollLeft) : null,
                                prevented: last ? last.prevented : null,
                                present: !!g('[data-slot="sheet-content"]'),
                            };
                        });
                    const set = (pairs) =>
                        page.evaluate((pairs) => {
                            for (const [sel, prop, value] of pairs) {
                                const el = document.querySelector(sel);
                                if (!el) continue;
                                const max = prop === "scrollTop" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
                                el[prop] = value === "max" ? max : value === "max-50" ? max - 50 : value;
                            }
                            document.scrollingElement.scrollTop = 0;
                        }, pairs);
                    const wheelAt = async (sel, dx, dy) => {
                        const p = await center(page, sel);
                        await page.mouse.move(p.x, p.y);
                        await page.mouse.wheel(dx, dy);
                        await sleep(450);
                        return read();
                    };
                    const r = {};
                    if (k !== "nest") {
                        await set([['[data-c="list"]', "scrollTop", 0]]);
                        r.head = await wheelAt('[data-c="title"]', 0, 200);
                        await set([['[data-c="list"]', "scrollTop", "max-50"]]);
                        r.listNearEnd = await wheelAt('[data-c="list"]', 0, 200);
                        await set([['[data-c="list"]', "scrollTop", "max"]]);
                        r.listAtEnd = await wheelAt('[data-c="list"]', 0, 200);
                        await set([['[data-c="list"]', "scrollTop", 30]]);
                        r.listNearTopUp = await wheelAt('[data-c="list"]', 0, -200);
                        await set([['[data-c="strip"]', "scrollLeft", "max"]]);
                        r.stripAtEnd = await wheelAt('[data-c="strip"]', 200, 0);
                        await set([['[data-c="strip"]', "scrollLeft", 0]]);
                        r.stripVertical = await wheelAt('[data-c="strip"]', 0, 200);
                        r.area = await wheelAt('[data-c="area"]', 0, 200);
                        r.foot = await wheelAt('[data-c="foot"]', 0, 200);
                        r.close = await wheelAt('[data-slot="dialog-close"]', 0, 200);
                    } else {
                        // the inner list with room; at its end with the outer's room; both at their ends
                        // the inner list sits at the outer's end: scrolled into view with the outer's room above it
                        const pause = () => sleep(800);
                        await set([['[data-c="outer"]', "scrollTop", "max-50"], ['[data-c="inner"]', "scrollTop", 0]]);
                        await pause();
                        r.innerRoom = await wheelAt('[data-c="inner"]', 0, 120);
                        await set([['[data-c="outer"]', "scrollTop", "max-50"], ['[data-c="inner"]', "scrollTop", "max"]]);
                        await pause();
                        r.innerEndOuterRoom = await wheelAt('[data-c="inner"]', 0, 120);
                        await pause();
                        await set([['[data-c="outer"]', "scrollTop", "max"], ['[data-c="inner"]', "scrollTop", "max"]]);
                        await pause();
                        r.bothEnd = await wheelAt('[data-c="inner"]', 0, 120);
                        await set([['[data-c="outer"]', "scrollTop", "max"], ['[data-c="inner"]', "scrollTop", 40]]);
                        await pause();
                        r.innerUpRoom = await wheelAt('[data-c="inner"]', 0, -120);
                        r.innerVisible = await page.evaluate(() => { const r = document.querySelector('[data-c="inner"]').getBoundingClientRect(); const s = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect(); return { inner: [Math.round(r.top), Math.round(r.bottom)], sheet: [Math.round(s.top), Math.round(s.bottom), Math.round(s.left)] }; });
                        r.head = await wheelAt('[data-c="title"]', 0, 200);
                    }
                    await set([]);
                    const beside = k === "det" ? { x: 300, y: 40 } : { x: 300, y: 450 };
                    await page.mouse.move(beside.x, beside.y);
                    await page.mouse.wheel(0, 200);
                    await sleep(450);
                    r.beside = await read();
                    await page.evaluate(() => (document.scrollingElement.scrollTop = 0));
                    const h = await center(page, '[data-c="title"]');
                    await page.mouse.move(h.x, h.y);
                    const seq = [];
                    for (let i = 0; i < 16; i += 1) {
                        if (i === 3) await page.keyboard.press("Escape");
                        await page.mouse.wheel(0, 40);
                        await sleep(70);
                        seq.push(await read());
                    }
                    r.closeMidWheel = seq.map((x) => `${x.prevented ? "P" : "-"}${x.present ? "s" : "_"}${x.page}`).join(" ");
                    return r;
                });
            }
        }
        // ── Home Assistant's rung written during the open ──────────────────────
        if (groups.has("ha")) {
            for (const c of [{ n: 6 }, { n: 12 }, { n: 1e9 }, { n: 6, rm: true }, { n: 6, dark: true }]) {
                const opts = {
                    viewport: { width: 390, height: 844 },
                    reducedMotion: c.rm ? "reduce" : "no-preference",
                    colorScheme: c.dark ? "dark" : "light",
                };
                await cell(`${label} ha write@${c.n > 1e6 ? "none" : c.n}${c.rm ? " rm" : ""}${c.dark ? " dark" : ""}`, opts, async (page) => {
                    await load(page, label, `s=ha${c.dark ? "&dark=1" : ""}`);
                    await sleep(300);
                    const frames = await page.evaluate((n) => window.__c.openWrite(n), c.n);
                    return summarize(frames, c.n);
                });
            }
        }
        if (groups.has("grab")) {
            for (const n of [4, 7, 12]) {
                const opts = { viewport: { width: 390, height: 844 } };
                await cell(`${label} grab@${n}`, opts, async (page) => {
                    await load(page, label, "s=rev");
                    await sleep(300);
                    const frames = await page.evaluate((n) => window.__c.grab(n), n);
                    return summarize(frames, n);
                });
            }
        }
        if (groups.has("rev")) {
            const plans = [
                { name: "reopen@8", pre: true, plan: [[0, false], [8, true]], ms: 1500 },
                { name: "early-close@5", pre: false, plan: [[0, true], [5, false]], ms: 1200 },
                { name: "close-at-rest", pre: true, plan: [[0, false]], ms: 900 },
            ];
            for (const rm of [false, true]) {
                for (const dark of [false, true]) {
                    if (rm && dark) continue;
                    const opts = { viewport: { width: 390, height: 844 }, reducedMotion: rm ? "reduce" : "no-preference", colorScheme: dark ? "dark" : "light" };
                    for (const p of plans) {
                        await cell(`${label} rev ${p.name}${rm ? " rm" : ""}${dark ? " dark" : ""}`, opts, async (page) => {
                            await load(page, label, `s=rev${dark ? "&dark=1" : ""}`);
                            await sleep(300);
                            if (p.pre) {
                                await page.evaluate(() => (window.__c.open.value = true));
                                await sleep(1100);
                            }
                            const frames = await page.evaluate(({ plan, ms }) => window.__c.film(plan, ms), p);
                            return summarize(frames, null);
                        });
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, results }, null, 1));
}

function sideSummary(frames, sd, vw) {
    const f = frames.filter((x) => x.present && x.left !== null);
    let maxStep = 0, maxAt = null, scrimStep = 0, scrimAt = null;
    for (let i = 1; i < f.length; i += 1) {
        const d = Math.abs(f[i].left - f[i - 1].left);
        if (d > maxStep) { maxStep = d; maxAt = f[i].t; }
        if (f[i].scrim !== null && f[i - 1].scrim !== null) {
            const e = Math.abs(f[i].scrim - f[i - 1].scrim);
            if (e > scrimStep) { scrimStep = e; scrimAt = f[i].t; }
        }
    }
    // how much of the box is on screen on the first and last present frames
    const onScreen = (x) => Math.max(0, Math.min(vw, x.left + x.w) - Math.max(0, x.left));
    return {
        frames: f.length,
        widths: [...new Set(f.map((x) => Math.round(x.w)))].slice(0, 16),
        maxLeftStep: Math.round(maxStep * 100) / 100,
        maxLeftAt: maxAt,
        scrimStep: Math.round(scrimStep * 1000) / 1000,
        scrimAt,
        firstOnScreen: f.length ? Math.round(onScreen(f[0])) : null,
        lastOnScreen: f.length ? Math.round(onScreen(f[f.length - 1])) : null,
        lastPresentT: f.length ? f[f.length - 1].t : null,
        end: frames[frames.length - 1],
        film: f.map((x) => `${x.t}|${x.scrim === null ? "-" : x.scrim.toFixed(3)}|${x.left}|${x.w}`).join(" "),
    };
}

function summarize(frames, n) {
    let maxScrim = 0, maxScrimAt = -1, maxTop = 0, maxTopAt = -1;
    const heights = new Set();
    for (let i = 1; i < frames.length; i += 1) {
        const a = frames[i - 1], b = frames[i];
        if (n !== null && n < 1e6 && i === n) continue; // the step's own frame is read before render
        if (a.scrim !== null && b.scrim !== null) {
            const d = Math.abs(b.scrim - a.scrim);
            if (d > maxScrim) { maxScrim = d; maxScrimAt = i; }
        }
        if (a.top !== null && b.top !== null) {
            const d = Math.abs(b.top - a.top);
            if (d > maxTop) { maxTop = d; maxTopAt = i; }
        }
        if (b.h !== null && b.present) heights.add(Math.round(b.h));
    }
    const near = n !== null && n < 1e6 ? frames.slice(Math.max(0, n - 2), n + 4).map((f) => `${f.t}:${f.scrim?.toFixed(3)}:${f.top}`) : undefined;
    return {
        frames: frames.length,
        maxScrimStep: Math.round(maxScrim * 1000) / 1000,
        maxScrimAt: maxScrimAt >= 0 ? `${maxScrimAt} (${frames[maxScrimAt].t} ms)` : null,
        maxTopStep: Math.round(maxTop * 10) / 10,
        maxTopAt: maxTopAt >= 0 ? `${maxTopAt} (${frames[maxTopAt].t} ms)` : null,
        heights: [...heights].slice(0, 12),
        last: frames[frames.length - 1],
        near,
        film: frames.map((f) => `${f.t}|${f.scrim === null ? "-" : f.scrim.toFixed(3)}|${f.top ?? "-"}|${f.h ?? "-"}`).join(" "),
    };
}
