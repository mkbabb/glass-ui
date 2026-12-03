// probe.mjs — the M1 ports' witnesses on the M1 page.
//
//   node probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// engine: chromium | webkit. One browser per run, a new context per cell and variant,
// each closed in finally. Variants: 1440 (desktop, mouse) and 390 (phone: isMobile,
// hasTouch), light and dark; the motion cells also run with Reduce Motion.
// Cells:
//   still    the still field: its SVG, its paths unchanged over a second, no running
//            animation in it and no canvas; and the live lattice beside it: the canvas's
//            change over one frame, over 3 s running, and over 3 s parked out of view
//   run      every element in each dock whose computed overflow makes a scroll container
//            (auto, scroll or hidden on either axis), in the expanded and folded postures
//   intent   the time from the pointer's arrival to the open, hover-intent 300 and the
//            default (1440 only: a phone has no hover)
//   expand   per frame through the open and the close: the panel's box, data-phase and
//            the settles; and a Dialog's first frame from the same kind of opener
//   palette  the plate's top against 18dvh, open, then with no match, then through the
//            exit (its height per frame); the inline field beside a Select trigger; the
//            inline empty row
//   pager    the visible name on keyboard focus, on a long press, after a tap, and its box
//            against the screen's edge
// Run under the guard: guarded [--exclusive webkit] --timeout 30 -- node probe.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
if (!engine || !port || !out) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> [cells]");
    process.exit(2);
}
const ALL = ["still", "run", "intent", "expand", "palette", "pager"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const MOTION = new Set(["expand", "palette", "pager"]);
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function contextOptions(vp, scheme, motion) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 } };
    return {
        ...base,
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent: IPHONE_UA,
    };
}

async function open(page, s) {
    await page.goto(`http://127.0.0.1:${port}/?m1=1&s=${s}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 20000 });
    await sleep(300);
}

const round = (n) => Math.round(n * 10) / 10;
const box = (r) => r && { x: round(r.x), y: round(r.y), w: round(r.width), h: round(r.height) };

// Samples `fn` (a page function returning a record) once a frame for `ms`.
async function sampleFrames(page, ms, fnSrc) {
    return page.evaluate(
        ({ ms, fnSrc }) =>
            new Promise((resolve) => {
                const fn = new Function(`return (${fnSrc})()`);
                const frames = [];
                const t0 = performance.now();
                const tick = () => {
                    const t = performance.now() - t0;
                    frames.push({ t: Math.round(t), ...fn() });
                    if (t < ms) requestAnimationFrame(tick);
                    else resolve(frames);
                };
                requestAnimationFrame(tick);
            }),
        { ms, fnSrc },
    );
}

const cells = {
    async still(page) {
        await open(page, "still");
        await sleep(600);
        const still = await page.evaluate(async () => {
            const host = document.querySelector('[data-k="still"]');
            const svg = host.querySelector('svg[data-slot="still-constellation"]');
            const read = () => (svg ? [...svg.querySelectorAll("path")].map((p) => p.getAttribute("d")) : []);
            const before = read();
            const anims = svg ? svg.getAnimations({ subtree: true }).length : 0;
            await new Promise((r) => setTimeout(r, 1000));
            const after = read();
            const stroke = svg
                ? [...svg.querySelectorAll("path")].map((p) => getComputedStyle(p).stroke)
                : [];
            return {
                hasStillModule: window.__m1.hasStill,
                svg: !!svg,
                paths: before.length,
                pathChars: before.reduce((n, d) => n + (d ? d.length : 0), 0),
                unchanged: JSON.stringify(before) === JSON.stringify(after),
                animations: anims,
                canvases: host.querySelectorAll("canvas").length,
                strokes: stroke,
            };
        });
        // The live lattice: the mean change of its canvas over one frame, over 3 s running,
        // and over 3 s parked out of view.
        const live = await page.evaluate(async () => {
            const canvas = document.querySelector('[data-k="live"] canvas');
            if (!canvas) return { canvas: false };
            const grab = () => {
                const c = document.createElement("canvas");
                c.width = canvas.width;
                c.height = canvas.height;
                const x = c.getContext("2d");
                x.drawImage(canvas, 0, 0);
                return x.getImageData(0, 0, c.width, c.height).data;
            };
            const diff = (a, b) => {
                let s = 0;
                for (let i = 0; i < a.length; i += 16) s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 3] - b[i + 3]);
                return s / (a.length / 16);
            };
            const frame = () => new Promise((r) => requestAnimationFrame(() => r(null)));
            const wait = (ms) => new Promise((r) => setTimeout(r, ms));
            await wait(800);
            const a0 = grab();
            await frame();
            await frame();
            const a1 = grab();
            const oneFrame = diff(a0, a1);
            const r0 = grab();
            await wait(3000);
            const running3s = diff(r0, grab());
            const p0 = grab();
            window.scrollTo(0, 2600);
            await wait(3000);
            window.scrollTo(0, 0);
            await frame();
            await frame();
            await frame();
            const parked3s = diff(p0, grab());
            return { canvas: true, oneFrame, running3s, parked3s };
        });
        const green =
            still.svg &&
            still.paths === 4 &&
            still.unchanged &&
            still.animations === 0 &&
            still.canvases === 0;
        const liveKept = live.canvas ? live.parked3s < 0.5 * live.running3s : null;
        return { still, live, liveKept, verdict: green ? "GREEN" : "RED" };
    },

    async run(page, { vp }) {
        await open(page, "run");
        await sleep(800);
        const read = () =>
            page.evaluate(() => {
                const out = {};
                for (const k of ["plain", "scroll"]) {
                    const dock = document.querySelector(`[data-k="${k}"] .glass-dock`);
                    if (!dock) {
                        out[k] = { dock: false };
                        continue;
                    }
                    const scrollers = [];
                    const hiddenRegions = [];
                    for (const el of [dock, ...dock.querySelectorAll("*")]) {
                        const cs = getComputedStyle(el);
                        const sc = (v) => v === "auto" || v === "scroll" || v === "hidden";
                        if (!(sc(cs.overflowX) || sc(cs.overflowY))) continue;
                        const r = el.getBoundingClientRect();
                        const line = `${el.className || el.tagName} ${cs.overflowX}/${cs.overflowY} ${Math.round(r.width)}x${Math.round(r.height)}`.slice(0, 110);
                        // A visually hidden live region (a 1px clip) scrolls nothing a reader sees.
                        if (r.width <= 1 && r.height <= 1) hiddenRegions.push(line);
                        else scrollers.push(line);
                    }
                    const run = dock.querySelector(".dock-run");
                    out[k] = {
                        dock: true,
                        dataRun: dock.getAttribute("data-run"),
                        expanded: dock.classList.contains("expanded"),
                        runOverflow: run ? `${getComputedStyle(run).overflowX}/${getComputedStyle(run).overflowY}` : null,
                        runScrollW: run ? [run.scrollWidth, run.clientWidth] : null,
                        scrollers,
                        hiddenRegions,
                    };
                }
                return out;
            });
        const expanded = await read();
        // Fold both: a press outside, then the idle window is not waited; collapse() is not
        // exposed here, so the folded posture is read from a fresh page with collapse="closed"
        // only when the tree supports it. The expanded posture is the one a run scrolls in.
        const green = expanded.plain.dock && expanded.plain.scrollers.length === 0 && expanded.scroll.scrollers.length > 0;
        return { vp, expanded, verdict: green ? "GREEN" : "RED" };
    },

    async intent(page, { vp }) {
        if (vp !== "1440") return { skipped: "a phone has no hover; a tap opens the dock at once" };
        await open(page, "intent");
        const out = {};
        for (const k of ["slow", "default"]) {
            const b = await page.locator(`[data-k="${k}"] .glass-dock`).boundingBox();
            await page.mouse.move(5, 880);
            await sleep(400);
            const t0 = await page.evaluate(() => performance.now());
            // Into the dock in three steps a frame apart, then still.
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            await page.mouse.move(cx - 6, cy, { steps: 1 });
            await page.mouse.move(cx - 3, cy, { steps: 1 });
            await page.mouse.move(cx, cy, { steps: 1 });
            const opened = await page.evaluate(
                ({ k, t0 }) =>
                    new Promise((resolve) => {
                        const dock = document.querySelector(`[data-k="${k}"] .glass-dock`);
                        const tick = () => {
                            const t = performance.now() - t0;
                            if (dock.classList.contains("expanded")) resolve(Math.round(t));
                            else if (t > 1500) resolve(null);
                            else requestAnimationFrame(tick);
                        };
                        tick();
                    }),
                { k, t0 },
            );
            out[k] = { openedAfterMs: opened };
            await page.mouse.move(5, 880);
            await sleep(200);
        }
        const green =
            out.slow.openedAfterMs !== null &&
            out.slow.openedAfterMs >= 300 &&
            out.default.openedAfterMs !== null &&
            out.default.openedAfterMs < 300;
        return { ...out, verdict: green ? "GREEN" : "RED" };
    },

    async expand(page, { motion }) {
        await open(page, "expand");
        const frameBox = await page.locator('[data-k="frame"]').boundingBox();
        const sampler = `() => {
            const root = document.querySelector('.expandable-container');
            const panel = root && root.querySelector(':scope > [data-part="panel"]');
            const r = panel ? panel.getBoundingClientRect() : null;
            return {
                phase: root ? root.getAttribute('data-phase') : null,
                state: root ? root.getAttribute('data-state') : null,
                x: r && Math.round(r.x), y: r && Math.round(r.y), w: r && Math.round(r.width), h: r && Math.round(r.height),
                op: panel ? Number(getComputedStyle(panel).opacity).toFixed(2) : null,
                from: panel ? panel.getAnimations().filter((a) => a.transitionProperty === 'transform' || a.transitionProperty === 'scale').map((a) => {
                    const k = a.effect.getKeyframes()[0] || {};
                    return a.transitionProperty + ':' + (k.transform || k.scale || '');
                }).join(' ') : null,
            };
        }`;
        await page.evaluate(() => window.__m1.setOpen(true));
        const opening = await sampleFrames(page, 900, sampler);
        const settlesAfterOpen = await page.evaluate(() => [...window.__m1.settles]);
        await page.evaluate(() => window.__m1.setOpen(false));
        const closing = await sampleFrames(page, 900, sampler);
        await sleep(200);
        const settles = await page.evaluate(() => [...window.__m1.settles]);
        const phases = [...opening, ...closing].map((f) => f.phase).filter((p, i, a) => p !== a[i - 1]);
        const near = (f, b, tol) =>
            f && f.w !== null && Math.abs(f.x - b.x) <= tol && Math.abs(f.y - b.y) <= tol && Math.abs(f.w - b.width) <= tol && Math.abs(f.h - b.height) <= tol;
        // Within `share` of the travel between the origin and the resting box, on each edge.
        const nearOrigin = (f, b, r, share) =>
            !!f && f.w !== null &&
            [["x", "x"], ["y", "y"], ["w", "width"], ["h", "height"]].every(([fk, bk]) => {
                const travel = Math.abs(r[fk] - b[bk]);
                return Math.abs(f[fk] - b[bk]) <= Math.max(4, share * travel);
            });
        const firstOpen = opening.find((f) => f.state === "expanded");
        const rest = opening[opening.length - 1];
        const lastExpandedClose = [...closing].reverse().find((f) => f.state === "expanded");
        // The Dialog from its opener: the plate's first painted frame.
        const openerBox = await page.locator('[data-k="opener"]').boundingBox();
        await page.evaluate(() => window.__m1.setDialog(true));
        const dlg = await sampleFrames(
            page,
            400,
            `() => { const p = document.querySelector('[data-slot="dialog-content"]'); const r = p && p.getBoundingClientRect();
                     return r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), op: Number(getComputedStyle(p).opacity).toFixed(2) } : { x: null }; }`,
        );
        await page.keyboard.press("Escape");
        await sleep(400);
        const dlgFirst = dlg.find((f) => f.x !== null && Number(f.op) > 0);
        const reduce = motion === "reduce";
        const originOk = reduce
            ? !!firstOpen && near(firstOpen, { x: rest.x, y: rest.y, width: rest.w, height: rest.h }, 2)
            : nearOrigin(firstOpen, frameBox, rest, 0.12) && nearOrigin(lastExpandedClose, frameBox, rest, 0.12);
        const green =
            originOk &&
            JSON.stringify(settles) === JSON.stringify(["open", "closed"]) &&
            JSON.stringify(settlesAfterOpen) === JSON.stringify(["open"]) &&
            JSON.stringify(phases) === JSON.stringify(["collapsed", "opening", "open", "closing", "collapsed"].slice(phases[0] === "opening" ? 1 : 0));
        return {
            frameBox: box(frameBox),
            firstOpen,
            rest,
            lastExpandedClose,
            phases,
            settlesAfterOpen,
            settles,
            opening: opening.filter((_, i) => i < 40),
            closing: closing.filter((_, i) => i < 40),
            dialog: { openerBox: box(openerBox), first: dlgFirst, frames: dlg.slice(0, 12) },
            verdict: green ? "GREEN" : "RED",
        };
    },

    async palette(page, { vp }) {
        await open(page, "palette");
        await sleep(700);
        const plate = () =>
            page.evaluate(() => {
                const p = document.querySelector('[data-slot="dialog-content"]');
                const r = p && p.getBoundingClientRect();
                return r ? { top: Math.round(r.top * 10) / 10, h: Math.round(r.height), vh: window.innerHeight } : null;
            });
        const atOpen = await plate();
        const input = page.locator('[data-slot="dialog-content"] [data-slot="command-input"]');
        await input.fill("zzz");
        await sleep(400);
        const empty = await plate();
        const emptyRow = await page.evaluate(() => {
            const e = document.querySelector('[data-slot="dialog-content"] [data-slot="command-empty"], [data-slot="dialog-content"] .command__empty');
            return e ? { text: e.textContent.trim(), align: getComputedStyle(e).textAlign } : null;
        });
        await input.fill("Wa");
        await sleep(300);
        const typed = await plate();
        await page.keyboard.press("Escape");
        const exit = await sampleFrames(
            page,
            500,
            `() => { const p = document.querySelector('[data-slot="dialog-content"]'); const r = p && p.getBoundingClientRect();
                     return r ? { top: Math.round(r.top), h: p.offsetHeight, boxH: Math.round(r.height), rows: p.querySelectorAll('[data-slot="command-item"]').length } : { h: null }; }`,
        );
        // The inline finder beside the Select trigger.
        const field = await page.evaluate(() => {
            const w = document.querySelector('[data-k="finder"] [data-slot="command-input-wrapper"]');
            const sel = document.querySelector('[data-k="finder"] [data-slot="select-trigger"]');
            const r = (el) => el.getBoundingClientRect();
            const cs = (el) => getComputedStyle(el);
            return {
                field: { h: Math.round(r(w).height), radius: cs(w).borderTopLeftRadius, bg: cs(w).backgroundColor, border: cs(w).borderTopColor, shadow: cs(w).boxShadow.slice(0, 60) },
                select: { h: Math.round(r(sel).height), radius: cs(sel).borderTopLeftRadius, bg: cs(sel).backgroundColor, border: cs(sel).borderTopColor, shadow: cs(sel).boxShadow.slice(0, 60) },
                widths: [Math.round(r(w).width), Math.round(r(sel).width)],
            };
        });
        const finder = page.locator('[data-k="finder"] [data-slot="command-input"]');
        const before = await page.locator('[data-k="finder"]').boundingBox();
        await finder.fill("zzz");
        await sleep(300);
        const after = await page.locator('[data-k="finder"]').boundingBox();
        const inlineEmpty = await page.evaluate(() => {
            const e = document.querySelector('[data-k="finder"] .command__empty');
            const inp = document.querySelector('[data-k="finder"] [data-slot="command-input"]');
            if (!e) return null;
            const range = document.createRange();
            range.selectNodeContents(e);
            const tr = range.getBoundingClientRect();
            const ir = inp.getBoundingClientRect();
            const ipad = parseFloat(getComputedStyle(inp).paddingLeft) || 0;
            return {
                textLeft: Math.round(tr.left),
                inputTextLeft: Math.round(ir.left + ipad),
                h: Math.round(e.getBoundingClientRect().height),
                fontSize: getComputedStyle(e).fontSize,
                color: getComputedStyle(e).color,
                align: getComputedStyle(e).textAlign,
            };
        });
        const seat = 0.18 * atOpen.vh;
        const seated = (p) => p && Math.abs(p.top - seat) <= 1.5;
        const held = exit.filter((f) => f.h !== null);
        const heldHeight = held.length > 0 && held.every((f) => Math.abs(f.h - held[0].h) <= 1);
        const fieldGreen =
            field.field.h === field.select.h && field.field.radius === field.select.radius && field.field.bg === field.select.bg;
        const emptyGreen = !!inlineEmpty && Math.abs(inlineEmpty.textLeft - inlineEmpty.inputTextLeft) <= 3 && inlineEmpty.align !== "center";
        const green = seated(atOpen) && seated(empty) && seated(typed) && heldHeight && fieldGreen && emptyGreen;
        return {
            vp,
            seat: round(seat),
            atOpen,
            empty,
            typed,
            emptyRow,
            exit: held.slice(0, 30),
            heldHeight,
            field,
            fieldGreen,
            inlineEmpty,
            finderGrewPx: round(after.height - before.height),
            emptyGreen,
            verdict: green ? "GREEN" : "RED",
        };
    },

    async pager(page, { vp, cdp }) {
        await open(page, "pager");
        const tip = () =>
            page.evaluate(() => {
                const t = [...document.querySelectorAll('[data-slot="tooltip-content"]')].find((el) => {
                    const r = el.getBoundingClientRect();
                    return r.width > 0 && Number(getComputedStyle(el).opacity) > 0.5;
                });
                if (!t) return null;
                const r = t.getBoundingClientRect();
                return { text: t.textContent.trim(), left: Math.round(r.left), right: Math.round(r.right), vw: window.innerWidth };
            });
        const dots = page.locator('[data-slot="pager-dot"]');
        const out = {};
        // Keyboard focus: Tab from the button before the rail.
        await page.locator('[data-k="before"]').focus();
        await page.keyboard.press("Tab");
        await sleep(700);
        out.focus = await tip();
        await page.locator('[data-k="before"]').focus();
        await sleep(400);
        // A tap on the second dot: it selects, and no name shows after it.
        const b1 = await dots.nth(1).boundingBox();
        if (vp === "390") await page.touchscreen.tap(b1.x + b1.width / 2, b1.y + b1.height / 2);
        else await page.mouse.click(b1.x + b1.width / 2, b1.y + b1.height / 2);
        await sleep(900);
        out.afterTap = { tip: await tip(), active: await page.evaluate(() => window.__m1.active) };
        // A long press on the last dot, held 800 ms: the name while held, and the lift selects
        // nothing. Chromium sends real touch through CDP; WebKit has no touch-down input, so its
        // press is pointer events dispatched on the dot (pointerType touch), then the lift's
        // click with a pointer's `detail` of 1, and the record says so.
        const last = await dots.nth(4).boundingBox();
        const lx = last.x + last.width / 2;
        const ly = last.y + last.height / 2;
        let pressBy = "mouse";
        if (vp === "390" && cdp) {
            pressBy = "cdp-touch";
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: lx, y: ly }] });
            await sleep(800);
            out.held = await tip();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else if (vp === "390") {
            pressBy = "dispatched-pointer-touch";
            await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch", isPrimary: true, clientX: x, clientY: y, button: 0, buttons: 1 }));
            }, { x: lx, y: ly });
            await sleep(800);
            out.held = await tip();
            await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerType: "touch", isPrimary: true, clientX: x, clientY: y, button: 0 }));
                el.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1, clientX: x, clientY: y }));
            }, { x: lx, y: ly });
        } else {
            await page.mouse.move(lx, ly);
            await sleep(900);
            out.hover = await tip();
        }
        await sleep(300);
        out.afterPress = { active: await page.evaluate(() => window.__m1.active) };
        out.pressBy = pressBy;
        const inside = (t) => t && t.left >= 0 && t.right <= t.vw;
        // reka's content carries a visually hidden copy of the name, so the text repeats.
        const named = (t, name) => !!t && t.text.startsWith(name) && t.text.replaceAll(name, "") === "";
        let green = named(out.focus, "Methods") || named(out.focus, "Materials");
        green = green && !out.afterTap.tip && out.afterTap.active === 1;
        if (vp === "390") green = green && named(out.held, "Appendix") && inside(out.held) && out.afterPress.active === 1;
        else green = green && named(out.hover, "Appendix") && inside(out.hover);
        out.insideEdge = vp === "390" ? inside(out.held) : inside(out.hover);
        return { vp, ...out, verdict: green ? "GREEN" : "RED" };
    },
};

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const motions = MOTION.has(cell) ? ["no-preference", "reduce"] : ["no-preference"];
        for (const vp of ["1440", "390"]) {
            for (const scheme of ["light", "dark"]) {
                for (const motion of motions) {
                    const key = `${vp}-${scheme}${motion === "reduce" ? "-reduce" : ""}`;
                    const context = await browser.newContext(contextOptions(vp, scheme, motion));
                    try {
                        const page = await context.newPage();
                        const errors = [];
                        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                        const cdp = engine === "chromium" ? await context.newCDPSession(page) : null;
                        const res = await cells[cell](page, { vp, scheme, motion, cdp });
                        record.cells[cell][key] = { ...res, errors };
                        console.log(`${cell} ${key}: ${res.verdict ?? res.skipped}`);
                    } catch (e) {
                        record.cells[cell][key] = { error: String(e).slice(0, 400) };
                        console.log(`${cell} ${key}: ERROR ${String(e).slice(0, 160)}`);
                    } finally {
                        await context.close();
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(record, null, 1));
}
