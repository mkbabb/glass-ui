// probe.mjs <engine> <port> <out.json> <groups> [labels]: the sheet-rows build seat's round-2
// cells, from the round-1 critic's probe, over a dist of r2/app per label. One browser per
// run; a context per cell, closed in a finally.
//   groups: head (mouse), touch (Chromium CDP touch), wheel, ha, grab, rev, hold, closeat
// Every film drops the sample taken in the same frame callback as a scripted step (it reads
// the style before Vue's render, which is what is painted), so each step is read from the
// frame before it to the frame after it.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, groupsArg, labelsArg] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = (labelsArg || "base,cure").split(",");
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
        log(name, JSON.stringify(r).slice(0, 300));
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
        return {
            counts: { ...c.counts.value },
            open: c.open.value,
            detent: c.detent.value,
            top: plate ? Math.round(plate.getBoundingClientRect().top * 10) / 10 : null,
        };
    });

try {
    for (const label of labels) {
        // ── a control in the header (mouse), both engines ─────────────────────
        // headclick: the click cells alone (Clear, a shadow root's button, a div role=button)
        if (groups.has("head") || groups.has("headclick")) {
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
                        await sleep(1000);
                        const p = await center(page, `[data-c="${which}"]`);
                        const hit = await page.evaluate(({ x, y }) => {
                            const el = document.elementFromPoint(x, y);
                            return el ? (el.getAttribute("data-c") ?? el.tagName) : null;
                        }, p);
                        const before = await state(page);
                        await page.mouse.click(p.x, p.y);
                        await sleep(400);
                        const after = await state(page);
                        return { hit, before, after };
                    });
                }
                if (v.dark || !groups.has("head")) continue;
                // pressed on Clear, dragged off upward 160 px, let go
                await cell(`${tag} clear-drag-off`, opts, async (page) => {
                    await load(page, label, q);
                    await sleep(1000);
                    const p = await center(page, '[data-c="clear"]');
                    const before = await state(page);
                    await page.mouse.move(p.x, p.y);
                    await page.mouse.down();
                    for (let i = 1; i <= 10; i += 1) await page.mouse.move(p.x, p.y - 16 * i);
                    const mid = await state(page);
                    await page.mouse.up();
                    await sleep(900);
                    return { before, mid, after: await state(page) };
                });
                for (const [which, sel] of [
                    ["grip", '[data-slot="sheet-detent-handle"]'],
                    ["title", '[data-c="title"]'],
                ]) {
                    await cell(`${tag} drag ${which}`, opts, async (page) => {
                        await load(page, label, q);
                        await sleep(1000);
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
                    await sleep(1000);
                    const p = await center(page, '[data-slot="dialog-close"]');
                    await page.mouse.click(p.x, p.y);
                    await sleep(900);
                    return { after: await state(page) };
                });
            }
        }
        // ── a control in the header, by touch (Chromium) ───────────────────────
        if (groups.has("touch") && engine === "chromium") for (const w of [320, 390, 430]) {
            const opts = { viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true };
            const touch = async (cdp, type, x, y) =>
                cdp.send("Input.dispatchTouchEvent", {
                    type,
                    touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }],
                });
            for (const which of ["clear", "sbtn", "rbtn", "close"]) {
                await cell(`${label} touch ${w} tap ${which}`, opts, async (page, context) => {
                    await load(page, label, "s=head");
                    await sleep(1000);
                    const cdp = await context.newCDPSession(page);
                    const sel = which === "close" ? '[data-slot="dialog-close"]' : `[data-c="${which}"]`;
                    const p = await center(page, sel);
                    await touch(cdp, "touchStart", p.x, p.y);
                    await sleep(60);
                    await touch(cdp, "touchEnd", p.x, p.y);
                    await sleep(500);
                    return { after: await state(page) };
                });
            }
            for (const which of ["clear", "title"]) {
                await cell(`${label} touch ${w} swipe-from ${which}`, opts, async (page, context) => {
                    await load(page, label, "s=head");
                    await sleep(1000);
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
        // ── the wheel, non-modal, at 1440 ──────────────────────────────────────
        if (groups.has("wheel")) {
            for (const k of ["side", "det"]) {
                const opts = { viewport: { width: 1440, height: 900 } };
                await cell(`${label} wheel ${k}`, opts, async (page) => {
                    await load(page, label, `s=wheel&k=${k}`);
                    await page.evaluate(() => {
                        window.__w = [];
                        window.addEventListener(
                            "wheel",
                            (e) => window.__w.push({ prevented: e.defaultPrevented, cancelable: e.cancelable }),
                            { passive: true },
                        );
                    });
                    const o = await center(page, '[data-c="open"]');
                    await page.mouse.click(o.x, o.y);
                    await sleep(1000);
                    const read = () =>
                        page.evaluate(() => {
                            const list = document.querySelector('[data-c="list"]');
                            const strip = document.querySelector('[data-c="strip"]');
                            const last = window.__w[window.__w.length - 1];
                            return {
                                page: Math.round(document.scrollingElement.scrollTop),
                                list: list ? Math.round(list.scrollTop) : null,
                                listMax: list ? list.scrollHeight - list.clientHeight : null,
                                strip: strip ? Math.round(strip.scrollLeft) : null,
                                stripMax: strip ? strip.scrollWidth - strip.clientWidth : null,
                                prevented: last ? last.prevented : null,
                                n: window.__w.length,
                                present: !!document.querySelector('[data-slot="sheet-content"]'),
                            };
                        });
                    const set = (sel, prop, value) =>
                        page.evaluate(
                            ({ sel, prop, value }) => {
                                const el = document.querySelector(sel);
                                if (value === "max-50") el[prop] = (prop === "scrollTop" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth) - 50;
                                else if (value === "max") el[prop] = prop === "scrollTop" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
                                else el[prop] = value;
                                document.scrollingElement.scrollTop = 0;
                            },
                            { sel, prop, value },
                        );
                    const wheelAt = async (sel, dx, dy) => {
                        const p = await center(page, sel);
                        await page.mouse.move(p.x, p.y);
                        await page.mouse.wheel(dx, dy);
                        await sleep(450);
                        return read();
                    };
                    const r = {};
                    const ov = await page.evaluate(() => {
                        const out = [];
                        let el = document.querySelector('[data-c="list"]');
                        while (el && el !== document.body) {
                            const s = getComputedStyle(el);
                            out.push(`${el.getAttribute("data-slot") ?? el.className ?? el.tagName}:${s.overflowY}/${s.overscrollBehaviorY}`);
                            el = el.parentElement;
                        }
                        return out;
                    });
                    r.chain = ov;
                    await set('[data-c="list"]', "scrollTop", 0);
                    r.head = await wheelAt('[data-c="title"]', 0, 200);
                    await set('[data-c="list"]', "scrollTop", "max-50");
                    r.listNearEnd = await wheelAt('[data-c="list"]', 0, 200);
                    await set('[data-c="list"]', "scrollTop", "max");
                    r.listAtEnd = await wheelAt('[data-c="list"]', 0, 200);
                    await set('[data-c="list"]', "scrollTop", 30);
                    r.listNearTopUp = await wheelAt('[data-c="list"]', 0, -200);
                    await set('[data-c="list"]', "scrollTop", 100);
                    r.listSideways = await wheelAt('[data-c="list"]', 200, 0);
                    await set('[data-c="strip"]', "scrollLeft", 0);
                    r.strip = await wheelAt('[data-c="strip"]', 200, 0);
                    await set('[data-c="strip"]', "scrollLeft", "max");
                    r.stripAtEnd = await wheelAt('[data-c="strip"]', 200, 0);
                    await set('[data-c="strip"]', "scrollLeft", 0);
                    r.stripVertical = await wheelAt('[data-c="strip"]', 0, 200);
                    await set('[data-c="list"]', "scrollTop", "max");
                    r.listDiagonalAtEnd = await wheelAt('[data-c="list"]', 40, 200);
                    await set('[data-c="list"]', "scrollTop", 0);
                    r.area = await wheelAt('[data-c="area"]', 0, 200);
                    r.foot = await wheelAt('[data-c="foot"]', 0, 200);
                    // beside the sheet
                    await set('[data-c="list"]', "scrollTop", 0);
                    const beside = k === "side" ? { x: 300, y: 450 } : { x: 300, y: 40 };
                    await page.mouse.move(beside.x, beside.y);
                    await page.mouse.wheel(0, 200);
                    await sleep(450);
                    r.beside = await read();
                    // the sheet closes mid-wheel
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
            const cells = [
                { n: 6, rm: false, dark: false },
                { n: 12, rm: false, dark: false },
                { n: 1e9, rm: false, dark: false },
                { n: 6, rm: false, dark: true },
                { n: 6, rm: true, dark: false },
            ];
            for (const c of cells) {
                const opts = {
                    viewport: { width: 390, height: 844 },
                    reducedMotion: c.rm ? "reduce" : "no-preference",
                    colorScheme: c.dark ? "dark" : "light",
                };
                for (const run of [1, 2]) {
                    await cell(`${label} ha write@${c.n > 1e6 ? "none" : c.n}${c.rm ? " rm" : ""}${c.dark ? " dark" : ""} #${run}`, opts, async (page) => {
                        await load(page, label, `s=ha${c.dark ? "&dark=1" : ""}`);
                        await sleep(300);
                        const frames = await page.evaluate((n) => window.__c.openWrite(n), c.n);
                        return summarize(frames, c.n, [0, c.n]);
                    });
                }
            }
        }
        // ── a press on the title while the sheet rises (a grab) ────────────────
        if (groups.has("grab")) {
            for (const n of [4, 7, 12]) {
                for (const dark of [false, true]) {
                    if (dark && n !== 7) continue;
                    const opts = { viewport: { width: 390, height: 844 }, colorScheme: dark ? "dark" : "light" };
                    for (const run of [1, 2]) {
                        await cell(`${label} grab@${n}${dark ? " dark" : ""} #${run}`, opts, async (page) => {
                            await load(page, label, `s=rev${dark ? "&dark=1" : ""}`);
                            await sleep(300);
                            const frames = await page.evaluate((n) => window.__c.grab(n), n);
                            const err = await page.evaluate(() => window.__cStepError ?? null);
                            return { ...summarize(frames, n, [0, n, n + 24]), stepError: err };
                        });
                    }
                }
            }
        }
        // ── the close reversed, the close during the open, the close at rest ──
        if (groups.has("rev")) {
            const plans = [
                { name: "reopen@8", pre: true, plan: [[0, false], [8, true]], ms: 1500 },
                { name: "early-close@5", pre: false, plan: [[0, true], [5, false]], ms: 1200 },
                { name: "close-at-rest", pre: true, plan: [[0, false]], ms: 900 },
            ];
            for (const rm of [false, true]) {
                for (const dark of [false, true]) {
                    if (rm && dark) continue;
                    const opts = {
                        viewport: { width: 390, height: 844 },
                        reducedMotion: rm ? "reduce" : "no-preference",
                        colorScheme: dark ? "dark" : "light",
                    };
                    for (const p of plans) {
                        await cell(`${label} rev ${p.name}${rm ? " rm" : ""}${dark ? " dark" : ""}`, opts, async (page) => {
                            await load(page, label, `s=rev${dark ? "&dark=1" : ""}`);
                            await sleep(300);
                            if (p.pre) {
                                await page.evaluate(() => (window.__c.open.value = true));
                                await sleep(1100);
                            }
                            const frames = await page.evaluate(({ plan, ms }) => window.__c.film(plan, ms), p);
                            return summarize(frames, null, p.plan.map(([at]) => at));
                        });
                    }
                }
            }
        }
        // ── a press on a control while the sheet rises: held, then on ─────────
        if (groups.has("hold")) {
            for (const n of [4, 7, 12]) {
                for (const dark of [false, true]) {
                    if (dark && n !== 7) continue;
                    const opts = { viewport: { width: 390, height: 844 }, colorScheme: dark ? "dark" : "light" };
                    for (const run of [1, 2]) {
                        await cell(`${label} hold@${n}${dark ? " dark" : ""} #${run}`, opts, async (page) => {
                            await load(page, label, `s=rev${dark ? "&dark=1" : ""}`);
                            await sleep(300);
                            const frames = await page.evaluate((n) => window.__c.hold(n), n);
                            const err = await page.evaluate(() => window.__cStepError ?? null);
                            const counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
                            return { ...summarize(frames, n, [0, n, n + 10]), held: heldFrames(frames, n), counts, stepError: err };
                        });
                    }
                }
            }
        }
        // ── a press and a click on the close while the sheet rises ────────────
        if (groups.has("closeat")) {
            for (const n of [4, 7, 12]) {
                const opts = { viewport: { width: 390, height: 844 } };
                for (const run of [1, 2]) {
                    await cell(`${label} closeat@${n} #${run}`, opts, async (page) => {
                        await load(page, label, "s=rev");
                        await sleep(300);
                        const frames = await page.evaluate((n) => window.__c.closeAt(n), n);
                        const open = await page.evaluate(() => window.__c.open.value);
                        return { ...summarize(frames, n, [0, n, n + 2]), open };
                    });
                }
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, version: browser.version?.() ?? null, results }, null, 1));
}

/** The box's top over the 10 frames from the press: how far it moved while held. */
function heldFrames(frames, n) {
    const tops = frames.slice(n + 1, n + 10).map((f) => f.top).filter((v) => v !== null);
    return { from: tops[0] ?? null, to: tops[tops.length - 1] ?? null, spread: tops.length ? Math.round((Math.max(...tops) - Math.min(...tops)) * 10) / 10 : null };
}

function summarize(frames, n, steps = []) {
    let maxScrim = 0, maxScrimAt = -1, maxTop = 0, maxTopAt = -1;
    const heights = new Set();
    // The sample taken in a step's own callback is not what is painted: read across it.
    const drop = new Set(steps.filter((s) => s > 0));
    const kept = frames.map((f, i) => (drop.has(i) ? null : f));
    for (let i = 1; i < frames.length; i += 1) {
        const b = kept[i];
        if (!b) continue;
        let j = i - 1;
        while (j >= 0 && !kept[j]) j -= 1;
        if (j < 0) continue;
        const a = kept[j];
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
    const near = n !== null && n < 1e6 ? frames.slice(Math.max(0, n - 2), n + 4).map((f) => `${f.t}:${f.scrim?.toFixed(3)}`) : undefined;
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
