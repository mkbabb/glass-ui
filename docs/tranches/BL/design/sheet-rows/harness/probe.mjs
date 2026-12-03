// probe.mjs: the sheet-rows witnesses, one built page per label (harness/app).
//
//   node probe.mjs <chromium|webkit> <port> <out.json> <groups> [labels per group]
//
//   head    a control in a detented sheet's header (atlas's title and Clear 2, lifted or in
//           its wrapper) at 320, 390 and 430: a press on Clear, a drag from the title, a
//           drag from the grip, a press on the close. Chromium by CDP touch and by mouse,
//           WebKit by mouse.
//   wheel   a wheel at 1440 on each part of a sheet (the crown, the close, the grip, a list
//           that fits or scrolls, one in a shadow root, at its ends, the foot, the plate's
//           padding), beside the sheet, and where the sheet was once it has gone. A mouse
//           opens the sheet.
//   swipe   Chromium at 390: a CDP touch swipe on each part of a sheet a tap opened.
//   script  WebKit at 390: a swipe's events in script order on each part of a sheet a tap
//           opened, reading the root's hold while the finger moves.
//   close   at 390, a detented sheet a tap opened, closed by Escape: the plate's box on every
//           frame until it has gone (its height, and where its top stands).
//
// One browser per run, a new context per cell, each context and the browser closed in a
// finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, groupList, labelSpec] = process.argv.slice(2);
const GROUPS = groupList.split(",");
// labelSpec: "head=base,hs3,cure;wheel=base,wheel,cure;..." (defaults below)
const LABELS = {
    head: ["base", "hs3", "cure"],
    wheel: ["base", "wheel", "cure"],
    swipe: ["base", "cure"],
    script: ["base", "cure"],
    close: ["base", "cure"],
};
for (const part of (labelSpec || "").split(";").filter(Boolean)) {
    const [g, l] = part.split("=");
    LABELS[g] = l.split(",");
}
// KINDS=<kind,...> narrows the wheel, swipe and script kinds; REPEAT=<n> runs each cell n times.
const KINDS = process.env.KINDS ? process.env.KINDS.split(",") : null;
const REPEAT = Number(process.env.REPEAT || 1);
const pick = (list) => (KINDS ? list.filter((k) => KINDS.includes(k)) : list);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => (typeof n === "number" ? Math.round(n * 100) / 100 : n);

async function open(page, label, query) {
    await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__cError ?? null);
    if (err) throw new Error(`page error: ${err}`);
}

/** Waits for the sheet's box to hold still for 10 frames (4 s at most). */
const rest = (page) =>
    page.evaluate(async () => {
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        let last = "";
        let still = 0;
        const end = performance.now() + 4000;
        while (performance.now() < end) {
            await frame();
            const el = document.querySelector('[data-slot="sheet-content"]');
            const box = el ? JSON.stringify(el.getBoundingClientRect()) : "none";
            still = box === last ? still + 1 : 0;
            last = box;
            if (still >= 10) return true;
        }
        return false;
    });

/** The centres of the sheet's parts, in the viewport. */
const parts = (page) =>
    page.evaluate(() => {
        const sheet = document.querySelector('[data-slot="sheet-content"]');
        if (!sheet) return null;
        const mid = (el) => {
            if (!el) return null;
            const b = el.getBoundingClientRect();
            return { x: b.left + b.width / 2, y: b.top + b.height / 2, top: b.top, bottom: b.bottom, h: b.height };
        };
        const plate = sheet.getBoundingClientRect();
        const body = sheet.querySelector('[data-c="body"]');
        const bodyBox = body?.getBoundingClientRect();
        const style = getComputedStyle(sheet);
        const pad = parseFloat(style.paddingInlineStart) || 0;
        return {
            plate: { left: plate.left, top: plate.top, right: plate.right, bottom: plate.bottom },
            title: mid(sheet.querySelector('[data-c="title"]')),
            clear: mid(sheet.querySelector('[data-c="clear"]')),
            close: mid(sheet.querySelector(':scope > [data-slot="dialog-close"]')),
            grip: mid(sheet.querySelector('[data-slot="sheet-detent-grip"]')),
            foot: mid(sheet.querySelector('[data-c="foot"]')),
            body: bodyBox ? { x: bodyBox.left + bodyBox.width / 2, y: Math.min(bodyBox.top + 20, (bodyBox.top + bodyBox.bottom) / 2) } : null,
            padding: { x: plate.left + Math.max(2, pad / 2), y: (plate.top + plate.bottom) / 2, pad },
            hit: null,
        };
    });

const state = (page) =>
    page.evaluate(() => {
        const sheet = document.querySelector('[data-slot="sheet-content"]');
        const body = sheet?.querySelector('[data-c="body"]');
        const candidates = [body?.shadowRoot?.querySelector(".l"), body, sheet?.querySelector('[data-slot="sheet-content-region"]')];
        const scroller = candidates.find((el) => el && /auto|scroll/.test(getComputedStyle(el).overflowY)) ?? null;
        return {
            scrollY: window.scrollY,
            open: window.__c.open.value,
            detent: window.__c.detent.value,
            clears: window.__c.clears.value,
            top: sheet ? sheet.getBoundingClientRect().top : null,
            list: scroller ? { top: scroller.scrollTop, max: scroller.scrollHeight - scroller.clientHeight, slot: scroller.getAttribute("data-c") || scroller.getAttribute("data-slot") } : null,
            root: document.documentElement.style.overflow,
        };
    });

// ── head ──────────────────────────────────────────────────────────────────────
async function headCell(browser, label, width, shape, input) {
    const touch = input === "touch";
    const context = await browser.newContext({
        viewport: { width, height: 844 },
        deviceScaleFactor: 2,
        ...(touch ? { isMobile: true, hasTouch: true } : {}),
    });
    try {
        const page = await context.newPage();
        await open(page, label, `s=head&h=${shape}`);
        await rest(page);
        const cdp = touch ? await context.newCDPSession(page) : null;
        const press = async (pt) => {
            if (cdp) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pt.x, y: pt.y }] });
                await sleep(60);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } else await page.mouse.click(pt.x, pt.y);
            await sleep(250);
            await rest(page);
        };
        const drag = async (pt, dy) => {
            const steps = 8;
            if (cdp) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pt.x, y: pt.y }] });
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(16);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: pt.x, y: pt.y + (dy * i) / steps }] });
                }
                await sleep(16);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } else {
                await page.mouse.move(pt.x, pt.y);
                await page.mouse.down();
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(16);
                    await page.mouse.move(pt.x, pt.y + (dy * i) / steps);
                }
                await page.mouse.up();
            }
            await sleep(250);
            await rest(page);
        };
        const o = { at: await parts(page), s0: await state(page) };
        const hit = (pt) => page.evaluate(([x, y]) => {
            const el = document.elementFromPoint(x, y);
            return el ? (el.getAttribute("data-c") || el.getAttribute("data-slot") || el.tagName.toLowerCase()) : null;
        }, [pt.x, pt.y]);
        o.hitClear = await hit(o.at.clear);
        await press(o.at.clear);
        o.afterClear = await state(page);
        o.at2 = await parts(page);
        o.hitTitle = await hit(o.at2.title);
        await drag(o.at2.title, -160);
        o.afterTitle = await state(page);
        const at3 = await parts(page);
        o.hitGrip = await hit(at3.grip);
        await drag(at3.grip, 160);
        o.afterGrip = await state(page);
        const at4 = await parts(page);
        o.hitClose = await hit(at4.close);
        await press(at4.close);
        await sleep(400);
        o.afterClose = await state(page);
        return {
            clearPressed: o.afterClear.clears - o.s0.clears,
            clearMoved: r2(o.afterClear.top - o.s0.top),
            titleMoved: r2(o.afterClear.top - o.afterTitle.top),
            titleDetent: o.afterTitle.detent,
            gripMoved: r2(o.afterTitle.top - o.afterGrip.top),
            gripDetent: o.afterGrip.detent,
            closed: o.afterClose.open === false,
            hits: [o.hitClear, o.hitTitle, o.hitGrip, o.hitClose],
            detent0: o.s0.detent,
        };
    } finally {
        await context.close();
    }
}

// ── wheel ─────────────────────────────────────────────────────────────────────
const PAGE_AT = 600;

async function wheelCell(browser, label, kind) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    try {
        const page = await context.newPage();
        await open(page, label, `s=wheel&k=${kind}`);
        const btn = await page.locator('[data-c="open"]').boundingBox();
        await page.mouse.click(btn.x + btn.width / 2, btn.y + btn.height / 2);
        await sleep(300);
        await rest(page);
        const at = await parts(page);
        const o = { opened: (await state(page)).open, root: (await state(page)).root, spots: {} };
        const reset = (bodyTop) =>
            page.evaluate(([y, b]) => {
                window.scrollTo(0, y);
                const body = document.querySelector('[data-c="body"]');
                const region = document.querySelector('[data-slot="sheet-content-region"]');
                for (const el of [body?.shadowRoot?.querySelector(".l"), body, region]) if (el) el.scrollTop = b === "end" ? el.scrollHeight : 0;
            }, [PAGE_AT, bodyTop]);
        const wheelAt = async (name, pt, dy, bodyTop = "top") => {
            if (!pt) return;
            await reset(bodyTop);
            await sleep(80);
            const s0 = await state(page);
            const hit = await page.evaluate(([x, y]) => {
                const el = document.elementFromPoint(x, y);
                return el ? (el.getAttribute("data-c") || el.getAttribute("data-slot") || el.tagName.toLowerCase()) : null;
            }, [pt.x, pt.y]);
            await page.mouse.move(pt.x, pt.y);
            await page.mouse.wheel(0, dy);
            await sleep(450);
            const s1 = await state(page);
            o.spots[name] = {
                page: r2(s1.scrollY - s0.scrollY),
                list: s0.list && s1.list ? r2(s1.list.top - s0.list.top) : null,
                fits: s0.list ? s0.list.max <= 1 : null,
                hit,
            };
        };
        await wheelAt("crown", at.title, 200);
        await wheelAt("crownUp", at.title, -200);
        await wheelAt("close", at.close, 200);
        await wheelAt("grip", at.grip, 200);
        await wheelAt("list", at.body, 200);
        await wheelAt("listUp", at.body, -200);
        await wheelAt("listEnd", at.body, 200, "end");
        await wheelAt("foot", at.foot, 200);
        await wheelAt("padding", at.padding, 200);
        await wheelAt("beside", { x: 240, y: 100 }, 200);
        // Closed: the sheet has gone, and a wheel where it stood is the page's.
        await page.evaluate(() => (window.__c.open.value = false));
        await sleep(600);
        await rest(page);
        await sleep(300);
        o.closedRoot = (await state(page)).root;
        o.mounted = await page.evaluate(() => !!document.querySelector('[data-slot="sheet-content"]'));
        await wheelAt("gone", at.title, 200);
        await wheelAt("goneList", at.body, 200);
        o.padding = r2(at.padding.pad);
        return o;
    } finally {
        await context.close();
    }
}

// ── swipe (Chromium CDP touch) and script (WebKit) at 390 ────────────────────
async function touchContext(browser) {
    return browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
}

async function openByTap(page) {
    const btn = await page.locator('[data-c="open"]').boundingBox();
    await page.touchscreen.tap(btn.x + btn.width / 2, btn.y + btn.height / 2);
    await sleep(300);
    await rest(page);
}

async function swipeCell(browser, label, kind) {
    const context = await touchContext(browser);
    try {
        const page = await context.newPage();
        await open(page, label, `s=wheel&k=${kind}`);
        await openByTap(page);
        const cdp = await context.newCDPSession(page);
        const o = { opened: (await state(page)).open, root: (await state(page)).root, spots: {} };
        const swipeAt = async (name, which, dy) => {
            // Each swipe starts from the sheet at rest, the page at PAGE_AT.
            await page.evaluate((y) => window.scrollTo(0, y), PAGE_AT);
            await rest(page);
            const at = await parts(page);
            const pt = which === "beside" ? { x: 195, y: 100 } : at?.[which];
            if (!pt) return;
            const s0 = await state(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pt.x, y: pt.y }] });
            for (let i = 1; i <= 8; i += 1) {
                await sleep(16);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: pt.x, y: pt.y + (dy * i) / 8 }] });
            }
            const mid = await state(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(450);
            const s1 = await state(page);
            o.spots[name] = { page: r2(s1.scrollY - s0.scrollY), held: mid.root, sheetMoved: r2((s0.top ?? 0) - (s1.top ?? 0)), rung: [s0.detent, s1.detent], open: s1.open, at: r2(pt.y) };
            // Put a dragged sheet back at its rung for the next swipe.
            await page.evaluate(() => (window.__c.detent.value = 0.6));
        };
        await swipeAt("crown", "title", -200);
        await swipeAt("list", "body", -200);
        await swipeAt("listDown", "body", 200);
        await swipeAt("foot", "foot", -200);
        await swipeAt("padding", "padding", -200);
        await swipeAt("beside", "beside", -200);
        await page.evaluate(() => (window.__c.open.value = false));
        await sleep(800);
        o.closedRoot = (await state(page)).root;
        Object.assign(o, await letGo(page, 800));
        return o;
    } finally {
        await context.close();
    }
}

async function scriptCell(browser, label, kind) {
    const context = await touchContext(browser);
    try {
        const page = await context.newPage();
        await open(page, label, `s=wheel&k=${kind}`);
        await openByTap(page);
        const at = await parts(page);
        const o = { opened: (await state(page)).open, spots: {} };
        for (const [name, pt] of Object.entries({ crown: at.title, list: at.body, foot: at.foot, padding: at.padding })) {
            if (!pt) continue;
            o.spots[name] = await page.evaluate(async ([x, y]) => {
                const el = document.elementFromPoint(x, y);
                const touch = (type, n, dy) => {
                    const e = new Event(type, { bubbles: true, cancelable: true, composed: true });
                    const t = { identifier: 3, target: el, clientX: x, clientY: y + dy, pageX: x, pageY: y + dy + window.scrollY };
                    Object.defineProperty(e, "touches", { value: n ? [t] : [] });
                    Object.defineProperty(e, "changedTouches", { value: [t] });
                    el.dispatchEvent(e);
                    return e.defaultPrevented;
                };
                el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 3, buttons: 1, clientX: x, clientY: y }));
                await Promise.resolve();
                touch("touchstart", 1, 0);
                let cancelled = false;
                for (let i = 1; i <= 8; i += 1) cancelled = touch("touchmove", 1, -25 * i) || cancelled;
                const held = document.documentElement.style.overflow;
                touch("touchend", 0, -200);
                el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 3, clientX: x, clientY: y - 200 }));
                await new Promise((r) => setTimeout(r, 100));
                return { hit: el.getAttribute("data-c") || el.getAttribute("data-slot") || el.tagName.toLowerCase(), held, cancelled };
            }, [pt.x, pt.y]);
        }
        await page.evaluate(() => (window.__c.open.value = false));
        await sleep(800);
        o.closedRoot = (await state(page)).root;
        Object.assign(o, await letGo(page, 800));
        return o;
    } finally {
        await context.close();
    }
}

/** After a close: when the root's hold went (ms from the close, polled every 50 ms up to
 *  5 s) and whether the sheet is still in the page at the end. */
const letGo = (page, already) =>
    page.evaluate(async (already) => {
        const t0 = performance.now();
        let at = null;
        while (performance.now() - t0 < 5000 - already) {
            if (document.documentElement.style.overflow === "") {
                at = Math.round(performance.now() - t0 + already);
                break;
            }
            await new Promise((r) => setTimeout(r, 50));
        }
        return {
            letGoAt: at,
            lateRoot: document.documentElement.style.overflow,
            lateMounted: !!document.querySelector('[data-slot="sheet-content"]'),
            lateScrim: !!document.querySelector('[data-slot="modal-scrim"]'),
        };
    }, already);

// ── close (the slide): the plate's box on every frame from an Escape ────────
async function closeCell(browser, label, kind) {
    const context = await touchContext(browser);
    try {
        const page = await context.newPage();
        await open(page, label, `s=wheel&k=${kind}`);
        await openByTap(page);
        await page.evaluate(() => {
            const frames = [];
            let on = true;
            const t0 = performance.now();
            const loop = () => {
                const el = document.querySelector('[data-slot="sheet-content"]');
                if (el) {
                    const b = el.getBoundingClientRect();
                    frames.push({ t: performance.now() - t0, top: b.top, h: b.height });
                } else frames.push({ t: performance.now() - t0, gone: true });
                if (on) requestAnimationFrame(loop);
            };
            requestAnimationFrame(loop);
            window.__stopFilm = () => {
                on = false;
                return frames;
            };
        });
        await sleep(100);
        await page.keyboard.press("Escape");
        await sleep(1300);
        const frames = await page.evaluate(() => window.__stopFilm());
        const vh = 844;
        const shown = frames.filter((f) => !f.gone && f.top < vh - 0.5);
        const h0 = frames.find((f) => !f.gone)?.h ?? null;
        const steps = shown.slice(1).map((f, i) => Math.abs(f.h - shown[i].h));
        const gone = frames.find((f) => f.gone);
        return {
            h0: r2(h0),
            hMinShown: shown.length ? r2(Math.min(...shown.map((f) => f.h))) : null,
            hMaxStep: steps.length ? r2(Math.max(...steps)) : 0,
            shownFrames: shown.length,
            lastShownAt: shown.length ? Math.round(shown[shown.length - 1].t) : null,
            lastShownTop: shown.length ? r2(shown[shown.length - 1].top) : null,
            goneAt: gone ? Math.round(gone.t) : null,
            heights: shown.map((f) => Math.round(f.h)),
        };
    } finally {
        await context.close();
    }
}

const browserType = { chromium, webkit }[engine];
const browser = await browserType.launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
const run = async (key, fn) => {
    for (let i = 1; i <= REPEAT; i += 1) {
        const k = REPEAT > 1 ? `${key}#${i}` : key;
        try {
            result.cells[k] = await fn();
        } catch (err) {
            result.cells[k] = { error: String(err).slice(0, 300) };
        }
    }
};
try {
    if (GROUPS.includes("head"))
        for (const label of LABELS.head)
            for (const shape of ["lift", "wrap"])
                for (const width of [320, 390, 430])
                    for (const input of engine === "chromium" ? ["touch", "mouse"] : ["mouse"])
                        await run(`head:${label}:${shape}:${width}:${input}`, () => headCell(browser, label, width, shape, input));
    if (GROUPS.includes("wheel"))
        for (const label of LABELS.wheel)
            for (const kind of pick(["side", "sidem", "sidefit", "sideshadow", "det", "detm", "detfit", "scroll"])) await run(`wheel:${label}:${kind}`, () => wheelCell(browser, label, kind));
    if (GROUPS.includes("swipe") && engine === "chromium")
        for (const label of LABELS.swipe)
            for (const kind of pick(["det", "detm", "detfit", "side", "sidem", "scroll"])) await run(`swipe:${label}:${kind}`, () => swipeCell(browser, label, kind));
    if (GROUPS.includes("close"))
        for (const label of LABELS.close)
            for (const kind of pick(["det", "detm"])) await run(`close:${label}:${kind}`, () => closeCell(browser, label, kind));
    if (GROUPS.includes("script") && engine === "webkit")
        for (const label of LABELS.script)
            for (const kind of pick(["det", "detm", "detfit", "side", "sidem", "scroll"])) await run(`script:${label}:${kind}`, () => scriptCell(browser, label, kind));
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(`${engine} ${result.version}: ${Object.keys(result.cells).length} cells -> ${out}`);
