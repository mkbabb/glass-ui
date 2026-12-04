// critic9/probe.mjs: the build seat's r9/probe.mjs (the round-7 critic's, copied whole) on
// critic9/app, with the round-9 critic's groups:
//   ctxmore   a real Control-press on Clear, nothing eaten: on a page that cancels every
//             contextmenu at 150 and 300 ms, and at 220 dark, under Reduce Motion, not modal,
//             on the side sheet (modal and not); at 220 with Clear cancelling its own menu
//             (&ctxbtn=1); at 220 with a window capture listener added at load that cancels and
//             stops every menu (&ctxwin=cancel), or stops it without cancelling (&ctxwin=stop).
//   dragmore  the link dragged at 220 on a page that cancels every dragstart: dark, under
//             Reduce Motion, not modal, and on the side sheet.
// critic7/probe.mjs: round 6's r6/probe.mjs on critic7/app, with the round-7 critic's groups:
//   dragcancel  linkdrag on a page that cancels every dragstart (&nodrag=1), at 150, 220 and
//               300 ms: the native drag does not start, so the press's release and click still
//               come; the link's click is counted.
//   linkplain   linkdrag at 220 with nothing cancelled, the link's click counted (the control).
//   ctxcancel   a real Control-press on Clear at 220 on a page that cancels every contextmenu
//               (&noctx=1), nothing eaten.
//   sideref     refuse 'no' on the side sheet and the bottom sheet, four times each, every
//               pointermove marked with its timeStamp and position.
//   hs3         the sheet at rest: Clear pressed and dragged 150 px up, Clear tapped, the title
//               dragged, the grip dragged; by mouse, and by CDP touch in Chromium.
//   longpress   (Chromium, CDP touch) a finger on the link at 150 ms held 800 ms, then lifted,
//               with the page's contextmenu cancelled (&noctx=1) and not.
// Round 6's header follows.
// r6/probe.mjs: the round-5 critic's critic5/probe.mjs on r6/app, with round 6's changes:
//   lostall  takes plan.end: "none" (the critic's cell as it was), "menu" (a contextmenu sent
//            at Clear on the press, as a Control-click sends it: a PointerEvent naming the
//            mouse in Chromium, a MouseEvent in WebKit), "drag" (a dragstart sent at Clear
//            40 ms into the press), "ctrl" (a real press with Control held, read for whether
//            the engine sends a contextmenu itself), "ctrlfree" (the same real press with
//            nothing eaten: what the engine itself gives the page after a Control-click).
//            Release and click are eaten in every other variant.
//   linkdrag a real press on the body's link during the open, moved 40 px and let go, with
//            nothing eaten: a native drag where the engine starts one.
//   armctx   the sheet at rest: a real press with Control held on the title (the header's
//            bare surface, where a press arms the drag), let go, then the mouse moved 150 px
//            up with no button held: whether the arm outlives a release the engine keeps.
//   close    the sheet at rest, closed by the host: the box's size on every frame of the close.
//   Every cell also marks contextmenu, dragstart and dragend.
// The critic's header follows.
// critic5/probe.mjs: the build seat's r5/probe.mjs, with the round-5 critic's groups reopen,
// losttouch and lostall added (below). Originally: the round-4 critic's probe
// (critic4/probe.mjs, made by r5/mkprobe.py) with round 5's groups lost, uoh2 and sel2 (the select
// cell at 220 and 300 ms), on
// critic4/app, served by serve.mjs. The round-3 critic's groups, and:
//   uoh      open, close, open again with the Dialog root's unmount-on-hide false (and not):
//            the scrim's opacity and animations at rest after each open and close
//   sidehold a press on Clear in the right sheet's header during its open
//   holdesc  a press on Clear held during the open, Escape pressed under it, then let go
//   flip     a close at rest reversed 8 frames in, closed again 6 frames into the reopen
// One browser per run, a context per cell, each closed in a finally. Groups:
//   freeze   a press that holds the open, then a second press before it is let go
//            (ctl: one press; two: a second pointer on Act; dbl: one pointer down, up, down,
//            up in one task; busy: the same by real input while the page's thread is held;
//            offdrag: a press on Clear moved 150 px up before it is let go)
//   select   a press on a native <select> in the body during the open
//   refuse   the sheet at rest, dragged from the grip to its edge and let go; the host
//            refuses (no), refuses and sets the lowest rung (park), or refuses and closes
//            150 ms later (later); bottom and side, modal and not; light, dark, Reduce Motion
//   rev      a close at rest reversed 8 frames in
//   wclose   a wheel over the right sheet's title every 30 ms while the host closes it
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, groupsArg, labelsArg] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = labelsArg.split(",");
const W = 390, H = 844;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];

async function cell(label, plan) {
    const ctx = await browser.newContext({
        viewport: plan.group === "wheel" || plan.group === "wclose" ? { width: 1440, height: 900 } : { width: plan.s === "side" ? 1024 : W, height: H },
        hasTouch: plan.group !== "wheel" && plan.group !== "wclose",
        reducedMotion: plan.rm ? "reduce" : "no-preference",
        colorScheme: plan.dark ? "dark" : "light",
    });
    const row = { label, engine, ...plan };
    try {
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        const qs = new URLSearchParams({ c: "1", s: plan.s ?? "bot" });
        if (plan.nm) qs.set("nm", "1");
        if (plan.dark) qs.set("dark", "1");
        if (plan.refuse) qs.set("refuse", plan.refuse);
        if (plan.uoh) qs.set("uoh", "1");
        if (plan.how) qs.set(plan.how, "1");
        if (plan.nodrag) qs.set("nodrag", "1");
        if (plan.noctx) qs.set("noctx", "1");
        if (plan.ctxbtn) qs.set("ctxbtn", "1");
        if (plan.ctxwin) qs.set("ctxwin", plan.ctxwin);
        if (plan.group === "hs3" || plan.group === "refuse" || plan.group === "rev" || plan.group === "flip" || plan.group === "armctx" || plan.group === "close") qs.set("open", "1");
        await page.goto(`http://127.0.0.1:${port}/${label}/?${qs}`, { timeout: 30000 });
        await page.waitForFunction(() => window.__cReady === true, null, { timeout: 30000 });
        await page.evaluate(() => {
            for (const type of ["pointerdown", "pointerup", "pointercancel", "click", "contextmenu", "dragstart", "dragend"])
                window.addEventListener(type, (e) => window.__c.rec.mark(`${type}:${e.pointerId ?? ""}:${e.target?.dataset?.c ?? e.target?.tagName}`), true);
        });
        if (plan.group === "freeze") await freeze(page, ctx, plan, row);
        else if (plan.group === "select") await select(page, plan, row);
        else if (plan.group === "refuse") await refuse(page, ctx, plan, row);
        else if (plan.group === "rev") await rev(page, plan, row);
        else if (plan.group === "uoh") await uoh(page, plan, row);
        else if (plan.group === "holdesc") await holdesc(page, plan, row);
        else if (plan.group === "flip") await flip(page, plan, row);
        else if (plan.group === "wheel") await wheel(page, plan, row);
        else if (plan.group === "lost") await lost(page, plan, row);
        else if (plan.group === "reopen") await reopenCell(page, plan, row);
        else if (plan.group === "losttouch") await lostTouch(page, ctx, plan, row);
        else if (plan.group === "lostall") await lostAll(page, plan, row);
        else if (plan.group === "linkdrag") await linkDrag(page, plan, row);
        else if (plan.group === "armctx") await armCtx(page, plan, row);
        else if (plan.group === "close") await closeCell(page, plan, row);
        else if (plan.group === "wclose") await wclose(page, plan, row);
        else if (plan.group === "longpress") await longPress(page, ctx, plan, row);
        else if (plan.group === "hs3") await hs3(page, ctx, plan, row);
        row.errors = errors;
    } catch (e) {
        row.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    results.push(row);
    console.log(JSON.stringify(summary(row)));
}

const center = (page, sel) =>
    page.evaluate((s) => {
        const r = document.querySelector(s)?.getBoundingClientRect();
        return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
    }, sel);

async function film(page, fn, ms) {
    await page.evaluate(() => window.__c.rec.start());
    await fn();
    await sleep(ms);
    return page.evaluate(() => window.__c.rec.stop());
}

async function freeze(page, ctx, plan, row) {
    const cdp = page.context().browser().browserType().name() === "chromium" ? await ctx.newCDPSession(page) : null;
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="clear"]');
            row.aim = c;
            if (plan.kind === "ctl") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                await sleep(120);
                await page.mouse.up();
            } else if (plan.kind === "two") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                await sleep(60);
                const a = await center(page, '[data-c="act"]');
                if (cdp) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: a.x, y: a.y, id: 5 }] });
                    await sleep(50);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                } else {
                    // WebKit: a second pointer by script (Playwright's WebKit tap sends no pointerdown).
                    await page.evaluate(() => {
                        const el = document.querySelector('[data-c="act"]');
                        const o = { bubbles: true, composed: true, cancelable: true, button: 0, pointerId: 7, pointerType: "touch", isPrimary: false };
                        el.dispatchEvent(new PointerEvent("pointerdown", { ...o, buttons: 1 }));
                        el.dispatchEvent(new PointerEvent("pointerup", { ...o, buttons: 0 }));
                    });
                    row.second = "script";
                }
                await sleep(80);
                await page.mouse.up();
            } else if (plan.kind === "dbl") {
                await page.evaluate(() => window.__c.doublePress());
            } else if (plan.kind === "busy") {
                await page.mouse.move(c.x, c.y);
                await page.evaluate(() => window.__c.busy(150));
                await Promise.all([page.mouse.down(), page.mouse.up(), page.mouse.down(), page.mouse.up()]);
            } else if (plan.kind === "offdrag") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                for (let i = 1; i <= 10; i += 1) {
                    await page.mouse.move(c.x, c.y - 15 * i);
                    await sleep(20);
                }
                await sleep(60);
                await page.mouse.up();
            }
        },
        plan.tail ?? 1600,
    );
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function select(page, plan, row) {
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="select"]');
            row.aim = c;
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            await sleep(80);
            await page.mouse.up();
            await sleep(900);
            await page.evaluate(() => window.__c.rec.mark("escape"));
            await page.keyboard.press("Escape");
            await sleep(300);
            await page.evaluate(() => window.__c.rec.mark("page-click"));
            await page.mouse.click(30, 20);
        },
        900,
    );
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function refuse(page, ctx, plan, row) {
    // Wait for rest: the plate's box still for 10 frames.
    await page.waitForTimeout(900);
    const grip = await center(page, '[data-slot="sheet-detent-handle"]');
    row.grip = grip;
    const side = plan.s === "side";
    const to = side ? { x: 1020, y: grip.y } : { x: grip.x, y: H - 2 };
    const cdp = plan.touch ? await ctx.newCDPSession(page) : null;
    if (plan.pm)
        await page.evaluate(() => addEventListener("pointermove", (e) => window.__c.rec.mark(`pm:${Math.round(e.timeStamp * 10) / 10}:${Math.round(e.clientX)}:${Math.round(e.clientY)}`), true));
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => window.__c.rec.mark("press"));
            const steps = 8;
            if (cdp) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: grip.x, y: grip.y, id: 3 }] });
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(14);
                    const x = grip.x + ((to.x - grip.x) * i) / steps;
                    const y = grip.y + ((to.y - grip.y) * i) / steps;
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 3 }] });
                }
                await page.evaluate(() => window.__c.rec.mark("release"));
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } else {
                await page.mouse.move(grip.x, grip.y);
                await page.mouse.down();
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(14);
                    await page.mouse.move(grip.x + ((to.x - grip.x) * i) / steps, grip.y + ((to.y - grip.y) * i) / steps);
                }
                await page.evaluate(() => window.__c.rec.mark("release"));
                await page.mouse.up();
            }
        },
        1300,
    );
    row.asks = await page.evaluate(() => window.__c.asks.value);
    row.open = await page.evaluate(() => window.__c.open.value);
    row.detent = await page.evaluate(() => window.__c.detent.value);
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function rev(page, plan, row) {
    await page.waitForTimeout(900);
    const rec = await film(
        page,
        async () => {
            // Set up in the page and returned at once: an evaluate held across frames lost its
            // context now and then in Chromium with no navigation (critic3/readings/diag-rev-*.log).
            await page.evaluate(() => {
                window.__c.rec.mark("close");
                window.__c.open.value = false;
                let n = 0;
                const tick = () => {
                    n += 1;
                    if (n === 8) {
                        window.__c.rec.mark("reopen");
                        window.__c.open.value = true;
                    } else requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
        },
        1200,
    );
    row.marks = rec.marks;
    row.frames = rec.frames;
}


async function uoh(page, plan, row) {
    const read = () => page.evaluate(() => ({ scrim: window.__c.scrim(), plate: window.__c.plate(), open: window.__c.open.value }));
    row.reads = [];
    await page.evaluate(() => { window.__c.open.value = true; });
    await sleep(1400);
    row.reads.push({ at: "open1", ...(await read()) });
    await page.evaluate(() => { window.__c.open.value = false; });
    await sleep(1400);
    row.reads.push({ at: "close1", ...(await read()) });
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("open2"); window.__c.open.value = true; });
    }, 1500);
    row.reads.push({ at: "open2", ...(await read()) });
    row.frames = rec.frames;
    row.marks = rec.marks;
    await page.evaluate(() => { window.__c.open.value = false; });
    await sleep(1400);
    await page.evaluate(() => { window.__c.open.value = true; });
    await sleep(1400);
    row.reads.push({ at: "open3", ...(await read()) });
}

// A press whose release the page never sees: the page eats the pointerup at the window before
// the sheet's listener, so only the press's click can end a hold. Every click's kind and
// pointerId is read.
async function lost(page, plan, row) {
    await page.evaluate(() => {
        window.__clicks = [];
        addEventListener("click", (e) => window.__clicks.push({ kind: e.constructor.name, id: e.pointerId ?? null, type: e.pointerType ?? null, on: e.target?.dataset?.c ?? e.target?.tagName }), true);
    });
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="clear"]');
            row.aim = c;
            await page.evaluate(() => {
                window.__eat = (e) => e.stopImmediatePropagation();
                addEventListener("pointerup", window.__eat, true);
                addEventListener("pointercancel", window.__eat, true);
            });
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            await sleep(80);
            await page.mouse.up();
            await sleep(900);
            await page.evaluate(() => {
                removeEventListener("pointerup", window.__eat, true);
                removeEventListener("pointercancel", window.__eat, true);
                window.__c.rec.mark("eat-off");
            });
        },
        700,
    );
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.reads = [{ at: "clicks", clicks: await page.evaluate(() => window.__clicks) }];
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function holdesc(page, plan, row) {
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="clear"]');
            row.aim = c;
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            await sleep(60);
            await page.evaluate(() => window.__c.rec.mark("escape"));
            await page.keyboard.press("Escape");
            await sleep(200);
            await page.evaluate(() => window.__c.rec.mark("up"));
            await page.mouse.up();
        },
        1400,
    );
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.open = await page.evaluate(() => window.__c.open.value);
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function flip(page, plan, row) {
    await page.waitForTimeout(900);
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("close");
                window.__c.open.value = false;
                let n = 0;
                const tick = () => {
                    n += 1;
                    if (n === 8) {
                        window.__c.rec.mark("reopen");
                        window.__c.open.value = true;
                    }
                    if (n === 14) {
                        window.__c.rec.mark("reclose");
                        window.__c.open.value = false;
                        return;
                    }
                    requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
        },
        1400,
    );
    row.marks = rec.marks;
    row.frames = rec.frames;
}

// A non-modal right sheet at 1440 opened by a mouse: a wheel on the head, the foot, the body
// (its rows scroll, so it keeps its own to its end) and the page beside it; one during the
// open's slide; one where the sheet stood after it has gone. Reads the page's scroll.
async function wheel(page, plan, row) {
    const y = () => page.evaluate(() => Math.round(document.scrollingElement.scrollTop));
    const at = (sel) => center(page, sel);
    row.reads = [];
    // Opened by a mouse click on the page's Open button: a sheet opened with no pointer yet
    // seen holds the page's scroll as on touch.
    const o = await at('[data-c="open"]');
    await page.mouse.click(o.x, o.y);
    await sleep(90);
    const mid = await page.evaluate(() => { const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect(); return { x: Math.min(1430, r.left + r.width / 2), y: r.top + r.height / 2 }; });
    let y0 = await y();
    await page.mouse.move(mid.x, mid.y);
    await page.mouse.wheel(0, 200);
    await sleep(120);
    row.reads.push({ at: "during-open", dy: (await y()) - y0, x: Math.round(mid.x) });
    await sleep(1200);
    for (const [name, sel] of [["head", '[data-c="title"]'], ["foot", '[data-c="foot"]']]) {
        const c = await at(sel);
        y0 = await y();
        await page.mouse.move(c.x, c.y);
        await page.mouse.wheel(0, 200);
        await sleep(250);
        row.reads.push({ at: name, dy: (await y()) - y0 });
    }
    const b = await at('[data-c="body"]');
    const region = () => page.evaluate(() => { let n = document.querySelector('[data-c="body"]'); while (n && !(n.scrollHeight > n.clientHeight + 1 && getComputedStyle(n).overflowY !== "visible")) n = n.parentElement; return n ? Math.round(n.scrollTop) : null; });
    for (let i = 0; i < 6; i += 1) {
        y0 = await y();
        const r0 = await region();
        await page.mouse.move(b.x, b.y);
        await page.mouse.wheel(0, 400);
        await sleep(250);
        row.reads.push({ at: `body${i}`, dy: (await y()) - y0, region: [r0, await region()] });
    }
    y0 = await y();
    await page.mouse.move(200, 450);
    await page.mouse.wheel(0, 200);
    await sleep(250);
    row.reads.push({ at: "beside", dy: (await y()) - y0 });
    await page.evaluate(() => { window.__c.open.value = false; });
    await sleep(1200);
    y0 = await y();
    await page.mouse.move(mid.x, mid.y);
    await page.mouse.wheel(0, 200);
    await sleep(250);
    row.reads.push({ at: "after-gone", dy: (await y()) - y0, present: await page.evaluate(() => !!document.querySelector('[data-slot="sheet-content"]')) });
}

// wclose: the right sheet at rest, opened by a mouse click; the pointer on its title; a
// wheel of 40 px every 30 ms for 1.5 s, the host closing the sheet 150 ms in. Each wheel is
// read on the window after the sheet's own handler (kept or not, the plate's left edge at
// that moment); the page's scroll is read on each scroll event; the box is filmed.
async function wclose(page, plan, row) {
    const o = await center(page, '[data-c="open"]');
    await page.mouse.click(o.x, o.y);
    await sleep(1300);
    const c = await center(page, '[data-c="title"]');
    row.aim = c;
    await page.mouse.move(c.x, c.y);
    await page.evaluate(() => {
        window.addEventListener("wheel", (e) => {
            const p = document.querySelector('[data-slot="sheet-content"]');
            const r = p?.getBoundingClientRect();
            window.__c.rec.mark(`wheel:${e.defaultPrevented ? "kept" : "page"}:${r ? Math.round(r.left) : "gone"}`);
        });
        window.addEventListener("scroll", () => window.__c.rec.mark(`scroll:${Math.round(document.scrollingElement.scrollTop)}`), { passive: true });
    });
    const y0 = await page.evaluate(() => Math.round(document.scrollingElement.scrollTop));
    const rec = await film(page, async () => {
        for (let i = 0; i < 50; i += 1) {
            if (i === 5) await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
            await page.mouse.wheel(0, 40);
            await sleep(30);
        }
    }, 600);
    row.frames = rec.frames;
    row.marks = rec.marks;
    row.reads = [{ at: "end", y0, y: await page.evaluate(() => Math.round(document.scrollingElement.scrollTop)), present: await page.evaluate(() => !!document.querySelector('[data-slot="sheet-content"]')) }];
}

// reopen: the sheet at rest; closed, and opened again at the close's landing, by the page's
// own open ref: in the sheet's leave-finished (relf) or once the plate has left the document
// (remo). The reopen is filmed (the plate's and the frost sampler's edge per frame); then the
// sheet is closed and opened once more and read at rest.
async function reopenCell(page, plan, row) {
    const read = () => page.evaluate(() => ({ scrim: window.__c.scrim(), plate: window.__c.plate(), halo: window.__c.halo(), open: window.__c.open.value }));
    row.reads = [];
    await page.evaluate(() => { window.__c.open.value = true; });
    await sleep(1400);
    row.reads.push({ at: "rest1", ...(await read()) });
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.reopen.armed = true; window.__c.rec.mark("close"); window.__c.open.value = false; });
    }, 1900);
    row.frames = rec.frames;
    row.marks = rec.marks;
    row.reads.push({ at: "after-reopen", ...(await read()) });
    await page.evaluate(() => { window.__c.open.value = false; });
    await sleep(1400);
    row.reads.push({ at: "closed", ...(await read()) });
    await page.evaluate(() => { window.__c.open.value = true; });
    await sleep(1400);
    row.reads.push({ at: "rest3", ...(await read()) });
}

// losttouch (Chromium, CDP touch): a tap on Clear during the open whose pointerup the page
// eats before the sheet sees it; only the tap's click can end the hold.
async function lostTouch(page, ctx, plan, row) {
    const cdp = await ctx.newCDPSession(page);
    await page.evaluate(() => {
        window.__clicks = [];
        addEventListener("click", (e) => window.__clicks.push({ kind: e.constructor.name, id: e.pointerId ?? null, type: e.pointerType ?? null, on: e.target?.dataset?.c ?? e.target?.tagName }), true);
    });
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
        await sleep(plan.lead);
        const c = await center(page, '[data-c="clear"]');
        row.aim = c;
        await page.evaluate(() => {
            window.__eat = (e) => e.stopImmediatePropagation();
            addEventListener("pointerup", window.__eat, true);
            addEventListener("pointercancel", window.__eat, true);
        });
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c.x, y: c.y, id: 4 }] });
        await sleep(80);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await sleep(900);
        await page.evaluate(() => {
            removeEventListener("pointerup", window.__eat, true);
            removeEventListener("pointercancel", window.__eat, true);
            window.__c.rec.mark("eat-off");
        });
    }, 700);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.reads = [{ at: "clicks", clicks: await page.evaluate(() => window.__clicks) }];
    row.marks = rec.marks;
    row.frames = rec.frames;
}

// lostall: a mouse press on Clear during the open whose release and click the page never
// sees (both eaten, as a context menu or a native drag keeps them); after 1.2 s a click on
// the page outside the sheet. plan.end says what else the page sees (the header above).
async function lostAll(page, plan, row) {
    const end = plan.end ?? "none";
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
        await sleep(plan.lead);
        const c = await center(page, '[data-c="clear"]');
        row.aim = c;
        await page.evaluate((eat) => {
            window.__eat = (e) => e.stopImmediatePropagation();
            if (eat) for (const t of ["pointerup", "pointercancel", "click"]) addEventListener(t, window.__eat, true);
        }, end !== "ctrlfree");
        await page.mouse.move(c.x, c.y);
        if (end === "ctrl" || end === "ctrlfree") await page.keyboard.down("Control");
        await page.mouse.down();
        if (end === "menu")
            await page.evaluate(({ x, y, chromium }) => {
                const el = document.querySelector('[data-c="clear"]');
                const init = { bubbles: true, cancelable: true, composed: true, button: 0, buttons: 1, ctrlKey: true, clientX: x, clientY: y };
                window.__c.rec.mark("menu-sent");
                el.dispatchEvent(chromium ? new PointerEvent("contextmenu", { ...init, pointerId: 1, pointerType: "mouse", isPrimary: true }) : new MouseEvent("contextmenu", init));
            }, { ...c, chromium: engine === "chromium" });
        if (end === "drag") {
            await sleep(40);
            await page.evaluate(() => {
                window.__c.rec.mark("drag-sent");
                document.querySelector('[data-c="clear"]').dispatchEvent(new DragEvent("dragstart", { bubbles: true, cancelable: true, composed: true }));
            });
            await sleep(40);
        } else await sleep(80);
        await page.mouse.up();
        if (end === "ctrl" || end === "ctrlfree") await page.keyboard.up("Control");
        await sleep(300);
        await page.evaluate(() => {
            for (const t of ["pointerup", "pointercancel", "click"]) removeEventListener(t, window.__eat, true);
            window.__c.rec.mark("eat-off");
        });
        await sleep(900);
        await page.evaluate(() => window.__c.rec.mark("page-click"));
        await page.mouse.click(20, 20);
    }, 900);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function closeCell(page, plan, row) {
    await sleep(800);
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("close"); window.__c.open.value = false; });
    }, 900);
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function armCtx(page, plan, row) {
    await sleep(800);
    const rec = await film(page, async () => {
        const c = await center(page, '[data-c="title"]');
        row.aim = c;
        await page.evaluate(() => window.__c.rec.mark("press"));
        await page.mouse.move(c.x, c.y);
        await page.keyboard.down("Control");
        await page.mouse.down();
        await sleep(80);
        await page.mouse.up();
        await page.keyboard.up("Control");
        await sleep(300);
        await page.evaluate(() => window.__c.rec.mark("hover"));
        for (let i = 1; i <= 10; i += 1) {
            await page.mouse.move(c.x, c.y - 15 * i);
            await sleep(30);
        }
        await sleep(600);
        await page.evaluate(() => window.__c.rec.mark("eat-off"));
    }, 300);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

// linkdrag: a real press on the body's link during the open, moved 40 px across in 8 steps
// and let go, nothing eaten. Where the engine starts a native drag the page sees dragstart,
// and may see no release.
async function linkDrag(page, plan, row) {
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
        await sleep(plan.lead);
        const c = await center(page, '[data-c="link"]');
        row.aim = c;
        await page.mouse.move(c.x, c.y);
        await page.mouse.down();
        for (let i = 1; i <= 8; i += 1) {
            await page.mouse.move(c.x + 5 * i, c.y);
            await sleep(16);
        }
        await sleep(200);
        await page.mouse.up();
        await page.evaluate(() => window.__c.rec.mark("eat-off"));
        await sleep(900);
    }, 300);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

// longpress (Chromium): a CDP finger on the link during the open, held 800 ms, then lifted.
async function longPress(page, ctx, plan, row) {
    const cdp = await ctx.newCDPSession(page);
    const rec = await film(page, async () => {
        await page.evaluate(() => { window.__c.rec.mark("open"); window.__c.open.value = true; });
        await sleep(plan.lead);
        const c = await center(page, '[data-c="link"]');
        row.aim = c;
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c.x, y: c.y, id: 6 }] });
        await sleep(800);
        await page.evaluate(() => window.__c.rec.mark("lift"));
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await page.evaluate(() => window.__c.rec.mark("eat-off"));
        await sleep(600);
    }, 300);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

// hs3: the sheet at rest; a press on `at` (Clear, the title or the grip) moved 150 px up in 10
// steps and let go (`move`), or a plain click (no move); by mouse, or by CDP touch in Chromium.
async function hs3(page, ctx, plan, row) {
    await sleep(900);
    const sel = { clear: '[data-c="clear"]', title: '[data-c="title"]', grip: '[data-slot="sheet-detent-handle"]' }[plan.at];
    const cdp = plan.touch ? await ctx.newCDPSession(page) : null;
    const rec = await film(page, async () => {
        const c = await center(page, sel);
        row.aim = c;
        const n = plan.move ? 10 : 0;
        if (cdp) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c.x, y: c.y, id: 8 }] });
            for (let i = 1; i <= n; i += 1) { await sleep(16); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: c.x, y: c.y - 15 * i, id: 8 }] }); }
            await sleep(40);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            for (let i = 1; i <= n; i += 1) { await sleep(16); await page.mouse.move(c.x, c.y - 15 * i); }
            await sleep(40);
            await page.mouse.up();
        }
    }, 900);
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.detent = await page.evaluate(() => window.__c.detent.value);
    row.marks = rec.marks;
    row.frames = rec.frames;
}

function summary(row) {
    const f = row.frames ?? [];
    const last = f.at(-1) ?? {};
    let step = 0, dim = 0;
    for (let i = 1; i < f.length; i += 1) {
        if (f[i].top != null && f[i - 1].top != null) step = Math.max(step, Math.abs(f[i].top - f[i - 1].top), Math.abs((f[i].left ?? 0) - (f[i - 1].left ?? 0)));
        if (f[i].scrim != null && f[i - 1].scrim != null) dim = Math.max(dim, Math.abs(f[i].scrim - f[i - 1].scrim));
    }
    return {
        label: row.label, engine: row.engine, group: row.group, kind: row.kind, lead: row.lead,
        refuse: row.refuse, nodrag: row.nodrag, noctx: row.noctx, ctxbtn: row.ctxbtn, ctxwin: row.ctxwin, s: row.s, nm: row.nm, rm: row.rm, dark: row.dark, touch: row.touch,
        end: { top: last.top, left: last.left, h: last.h, w: last.w, scrim: last.scrim, present: last.present, play: last.play },
        frames: f.length, step: Math.round(step * 100) / 100, dim: Math.round(dim * 1000) / 1000,
        counts: row.counts, asks: row.asks, open: row.open, detent: row.detent, error: row.error, uoh: row.uoh, reads: row.reads,
        marks: (row.marks ?? []).filter((m) => !m.what.startsWith("click:") || true).map((m) => `${m.t}:${m.what}`).join(" "),
    };
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const label of labels) {
        if (groups.has("freeze"))
            for (const kind of ["ctl", "two", "dbl", "busy", "offdrag"])
                for (const lead of [150, 220]) await cell(label, { group: "freeze", kind, lead });
        if (groups.has("long")) for (const kind of ["dbl", "two"]) await cell(label, { group: "freeze", kind, lead: 220, tail: 6000 });
        if (groups.has("select")) for (const lead of [150]) await cell(label, { group: "select", kind: "select", lead });
        if (groups.has("refuse")) {
            const plans = [
                { refuse: "no" },
                { refuse: "no", dark: 1 },
                { refuse: "no", rm: 1 },
                { refuse: "park" },
                { refuse: "later" },
                { refuse: "later", rm: 1 },
                { refuse: "no", nm: 1 },
                { refuse: "no", s: "side" },
                { refuse: "park", s: "side", nm: 1 },
            ];
            if (engine === "chromium") plans.push({ refuse: "no", touch: 1 }, { refuse: "later", touch: 1 });
            for (const p of plans) await cell(label, { group: "refuse", kind: "refuse", ...p });
        }
        if (groups.has("uoh"))
            for (const p of [{}, { uoh: 1 }, { uoh: 1, dark: 1 }, { uoh: 1, rm: 1 }, { uoh: 1, s: "side" }])
                await cell(label, { group: "uoh", kind: "uoh", ...p });
        if (groups.has("uoh2"))
            for (const p of [{ uoh: 1, s: "side", dark: 1 }, { uoh: 1, s: "side", rm: 1 }])
                await cell(label, { group: "uoh", kind: "uoh", ...p });
        if (groups.has("sel2")) for (const lead of [220, 300]) await cell(label, { group: "select", kind: "select", lead });
        if (groups.has("lost")) for (const lead of [150, 220]) await cell(label, { group: "lost", kind: "lost", lead });
        if (groups.has("reopen"))
            for (const p of [{ how: "relf" }, { how: "relf", uoh: 1 }, { how: "remo", uoh: 1 }, { how: "relf", uoh: 1, s: "side" }, { how: "relf", uoh: 1, dark: 1 }, { how: "relf", uoh: 1, rm: 1 }])
                await cell(label, { group: "reopen", kind: "reopen", ...p });
        if (groups.has("losttouch") && engine === "chromium") for (const lead of [150, 220]) await cell(label, { group: "losttouch", kind: "losttouch", lead });
        if (groups.has("lostall")) for (const end of ["none", "menu", "drag", "ctrl"]) await cell(label, { group: "lostall", kind: "lostall", lead: 220, end });
        if (groups.has("linkdrag")) for (const lead of [220]) await cell(label, { group: "linkdrag", kind: "linkdrag", lead });
        if (groups.has("ctrlfree")) for (const lead of [150, 220, 300]) await cell(label, { group: "lostall", kind: "lostall", lead, end: "ctrlfree" });
        if (groups.has("hs3"))
            for (const touch of engine === "chromium" ? [0, 1] : [0])
                for (const p of [{ at: "clear", move: 1 }, { at: "clear", move: 0 }, { at: "title", move: 1 }, { at: "grip", move: 1 }])
                    await cell(label, { group: "hs3", kind: `${p.at}${p.move ? "-drag" : "-tap"}`, touch, ...p });
        if (groups.has("sideref"))
            for (let i = 0; i < 4; i += 1) for (const p of [{ refuse: "no", s: "side" }, { refuse: "no" }]) await cell(label, { group: "refuse", kind: "refuse", pm: 1, rep: i, ...p });
        if (groups.has("dragcancel")) for (const lead of [150, 220, 300]) await cell(label, { group: "linkdrag", kind: "linkdrag", lead, nodrag: 1 });
        if (groups.has("linkplain")) for (const lead of [220]) await cell(label, { group: "linkdrag", kind: "linkdrag", lead });
        if (groups.has("ctxcancel")) for (const lead of [220]) await cell(label, { group: "lostall", kind: "lostall", lead, end: "ctrlfree", noctx: 1 });
        if (groups.has("longpress") && engine === "chromium") for (const noctx of [0, 1]) await cell(label, { group: "longpress", kind: "longpress", lead: 150, noctx });
        if (groups.has("armctx")) await cell(label, { group: "armctx", kind: "armctx" });
        if (groups.has("close")) for (const p of [{}, { s: "side" }, { rm: 1 }]) await cell(label, { group: "close", kind: "close", ...p });
        if (groups.has("linkdrag3")) for (const lead of [150, 300]) await cell(label, { group: "linkdrag", kind: "linkdrag", lead });
        if (groups.has("sidehold"))
            for (const kind of ["ctl", "dbl"]) for (const lead of [150, 220]) await cell(label, { group: "freeze", kind, lead, s: "side" });
        if (groups.has("holdesc")) for (const lead of [150, 220]) await cell(label, { group: "holdesc", kind: "holdesc", lead });
        if (groups.has("flip"))
            for (const p of [{}, { dark: 1 }, { rm: 1 }, { s: "side" }, { nm: 1 }]) await cell(label, { group: "flip", kind: "flip", ...p });
        if (groups.has("wclose")) for (const p of [{ s: "side", nm: 1 }, { s: "side" }, { s: "side", nm: 1, rm: 1 }]) await cell(label, { group: "wclose", kind: "wclose", ...p });
        if (groups.has("wheel")) for (const p of [{ s: "side", nm: 1 }, { s: "side", nm: 1, dark: 1 }]) await cell(label, { group: "wheel", kind: "wheel", ...p });
        // The round-9 critic's groups: the cancelled menu and drag in more places and states.
        if (groups.has("ctxmore")) {
            for (const lead of [150, 300]) await cell(label, { group: "lostall", kind: "lostall", lead, end: "ctrlfree", noctx: 1 });
            for (const p of [{ dark: 1 }, { rm: 1 }, { nm: 1 }, { s: "side" }, { s: "side", nm: 1 }])
                await cell(label, { group: "lostall", kind: "lostall", lead: 220, end: "ctrlfree", noctx: 1, ...p });
            await cell(label, { group: "lostall", kind: "lostall", lead: 220, end: "ctrlfree", ctxbtn: 1 });
            for (const ctxwin of ["cancel", "stop"]) await cell(label, { group: "lostall", kind: "lostall", lead: 220, end: "ctrlfree", ctxwin });
        }
        if (groups.has("dragmore"))
            for (const p of [{ dark: 1 }, { rm: 1 }, { nm: 1 }, { s: "side" }])
                await cell(label, { group: "linkdrag", kind: "linkdrag", lead: 220, nodrag: 1, ...p });
        if (groups.has("rev"))
            for (const p of [{}, { dark: 1 }, { rm: 1 }, { nm: 1 }, { s: "side" }])
                await cell(label, { group: "rev", kind: "rev", ...p });
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`wrote ${results.length} cells to ${out}`);

