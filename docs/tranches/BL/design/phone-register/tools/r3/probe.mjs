// probe.mjs: round 3's witnesses for the phone-register rows (the round 2 critic's probe, with
// round 3's cells), one built page per tree.
//
//   node probe.mjs <chromium|webkit|firefox> <port> <out.json> <labels> [groups]
//
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Phone cells are 390 x 844 (320 and 430 where named) with isMobile and hasTouch;
// desktop cells 1440 x 900 with a mouse. Firefox takes no isMobile, so its cells are 390 with
// a mouse. Groups: sheet, nohas, wrap, low, type, tabs, hold, scrim, backdrop, shadow, events,
// tap, count.
import { chromium, firefox, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelList, groupList] = process.argv.slice(2);
const LABELS = labelList.split(",");
const GROUPS = (groupList || "sheet,nohas,wrap,low,type,tabs,hold,scrim,backdrop,shadow,events,tap,count").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const round = (n) => (typeof n === "number" ? Math.round(n * 100) / 100 : n);

function ctx(width, { fine = width >= 1024, dark = false, reduce = false } = {}) {
    const height = width >= 1024 ? 900 : 844;
    const base = { viewport: { width, height }, colorScheme: dark ? "dark" : "light", reducedMotion: reduce ? "reduce" : "no-preference" };
    if (fine || engine === "firefox") return { ...base, deviceScaleFactor: 1 };
    return { ...base, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
}

async function open(page, label, query) {
    await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__cError ?? null);
    if (err) throw new Error(`page error: ${err}`);
}

async function rest(page) {
    return page.evaluate(async () => {
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        let last = "";
        let still = 0;
        const end = performance.now() + 4000;
        while (performance.now() < end) {
            await frame();
            const el = document.querySelector('[data-slot="sheet-content"]');
            const box = el ? JSON.stringify(el.getBoundingClientRect()) : "";
            still = box && box === last ? still + 1 : 0;
            last = box;
            if (still >= 10) return true;
        }
        return false;
    });
}

const readSheet = (page) =>
    page.evaluate(() => {
        const sheet = document.querySelector('[data-slot="sheet-content"]');
        const box = (el) => (el ? el.getBoundingClientRect().toJSON() : null);
        const close = sheet.querySelector(':scope > [data-slot="dialog-close"]');
        const handle = sheet.querySelector(':scope > [data-slot="sheet-detent-handle"]');
        const grip = handle?.querySelector('[data-slot="sheet-detent-grip"]') ?? null;
        const titleEl = sheet.querySelector('[data-c="title"]');
        let title = null;
        if (titleEl) {
            const range = document.createRange();
            range.selectNodeContents(titleEl);
            const rects = [...range.getClientRects()];
            title = rects.length ? rects[0].toJSON() : null; // the first line
        }
        const header = sheet.querySelector('[data-c="header"]');
        const first = sheet.querySelector('[data-c="first"]');
        let firstText = null;
        if (first) {
            const range = document.createRange();
            range.selectNodeContents(first);
            firstText = range.getBoundingClientRect().toJSON();
        }
        const c = close.getBoundingClientRect();
        const on = (el, x, y) => {
            const hit = document.elementFromPoint(x, y);
            return !!hit && (hit === el || el.contains(hit));
        };
        const cx = c.left + c.width / 2;
        const cy = c.top + c.height / 2;
        const rr = c.width / 2 - 3;
        const closeHits = [[cx, cy], [cx, cy - rr], [cx + rr, cy], [cx, cy + rr], [cx - rr, cy]].map(([x, y]) => on(close, x, y));
        const hs = header ? getComputedStyle(header) : null;
        return {
            sheet: box(sheet), close: box(close), handle: box(handle), grip: box(grip), title, header: box(header),
            headerPadEnd: hs ? hs.paddingInlineEnd : null, headerPadLR: hs ? [hs.paddingLeft, hs.paddingRight] : null, firstText,
            dir: document.documentElement.getAttribute("dir"),
            closeHits, rows: getComputedStyle(sheet).gridTemplateRows, coarse: matchMedia("(pointer: coarse)").matches,
            dark: document.documentElement.classList.contains("dark"),
            detent: window.__c.detent.value,
            closeColor: getComputedStyle(close).color,
            gripOpacity: grip ? getComputedStyle(grip).opacity : null,
        };
    });

const mid = (b) => b.top + b.height / 2;

// An engine without `:has()` drops every rule whose selector carries one. This deletes those
// rules from every sheet the page loaded and returns how many went.
const dropHas = (page) =>
    page.evaluate(() => {
        let n = 0;
        const walk = (owner, list) => {
            for (let i = list.length - 1; i >= 0; i -= 1) {
                const r = list[i];
                if (r.selectorText !== undefined && r.selectorText.includes(":has(")) {
                    owner.deleteRule(i);
                    n += 1;
                } else if (r.cssRules) walk(r, r.cssRules);
            }
        };
        for (const sheet of document.styleSheets) {
            try {
                walk(sheet, sheet.cssRules);
            } catch {}
        }
        return n;
    });

async function sheetCell(browser, label, shape, width, opts = {}, extra = "") {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}${extra}`);
        const dropped = opts.nohas ? await dropHas(page) : undefined;
        const settled = await rest(page);
        const m = await readSheet(page);
        const cell = {
            dropped, settled, coarse: m.coarse, dark: m.dark, rows: m.rows,
            closeBox: [round(m.close.width), round(m.close.height)], closeTakesItsPress: m.closeHits.every(Boolean),
            handleBox: m.handle ? [round(m.handle.width), round(m.handle.height)] : null,
            closeColor: m.closeColor, gripOpacity: m.gripOpacity,
            closeSide: m.close.left < m.sheet.left + m.sheet.width / 2 ? "left" : "right", headerPadLR: m.headerPadLR,
            sheetHeight: round(m.sheet.height), closeTop: round(m.close.top - m.sheet.top),
        };
        if (m.title) {
            cell.titleTop = round(m.title.top - m.sheet.top);
            cell.titleMidToCloseMid = round(mid(m.title) - mid(m.close));
        }
        if (m.header) {
            cell.headerTop = round(m.header.top - m.sheet.top);
            cell.headerHeight = round(m.header.height);
            cell.headerMidToCloseMid = round(mid(m.header) - mid(m.close));
            cell.headerRightToCloseLeft = round(m.close.left - m.header.right);
            cell.headerPadEnd = m.headerPadEnd;
        }
        if (m.firstText) {
            cell.firstTop = round(m.firstText.top - m.sheet.top);
            // Does the body's first line stand under the ✕ (overlap in both axes)?
            cell.firstUnderClose = m.firstText.top < m.close.bottom && m.firstText.bottom > m.close.top && m.firstText.right > m.close.left;
            cell.firstClearsClose = m.firstText.top >= m.close.bottom - 0.5 || m.firstText.right <= m.close.left;
        }
        return cell;
    } finally {
        await context.close();
    }
}

// A drag from a point, by mouse or (Chromium) by CDP touch: 160 px up, held, let go.
async function dragCell(browser, label, shape, from, input, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}`);
        await rest(page);
        const m = await readSheet(page);
        let x;
        let y;
        if (from === "grip") [x, y] = [m.grip.left + m.grip.width / 2, mid(m.grip)];
        else if (from === "band-left") [x, y] = [m.sheet.left + 24, m.sheet.top + 5];
        else if (from === "title") [x, y] = [m.title.left + 10, mid(m.title)];
        else if (from === "clear") {
            const k = await page.locator('[data-c="clear"]').boundingBox();
            [x, y] = [k.x + k.width / 2, k.y + k.height / 2];
        }
        const target = await page.evaluate(([px, py]) => {
            const el = document.elementFromPoint(px, py);
            return el ? `${el.tagName.toLowerCase()}[${el.getAttribute("data-slot") ?? el.getAttribute("data-c") ?? el.className}]` : null;
        }, [x, y]);
        const before = m.sheet.height;
        if (input === "touch") {
            const cdp = await context.newCDPSession(page);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            for (let i = 1; i <= 16; i += 1) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - i * 10 }] });
                await sleep(16);
            }
            await sleep(150);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            await page.mouse.move(x, y);
            await page.mouse.down();
            await page.mouse.move(x, y - 160, { steps: 16 });
            await sleep(150);
            await page.mouse.up();
        }
        await rest(page);
        const after = await page.evaluate(() => ({
            height: document.querySelector('[data-slot="sheet-content"]')?.getBoundingClientRect().height ?? null,
            detent: window.__c.detent.value, open: window.__c.open.value, clears: window.__c.clears.value,
            scrollY: Math.round(window.scrollY),
        }));
        return { from, input, at: [round(x), round(y)], target, before: round(before), after: { ...after, height: round(after.height) }, dragged: after.detent !== 0.6 };
    } finally {
        await context.close();
    }
}

async function typeCell(browser, label, width, opts = {}) {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, "s=type");
        return await page.evaluate(() => {
            const px = (el) => (el ? Math.round(parseFloat(getComputedStyle(el).fontSize) * 100) / 100 : null);
            const at = (sel) => document.querySelector(sel);
            const field = (sel) => {
                const el = at(sel);
                if (!el) return null;
                return el.matches("input, textarea") ? el : el.querySelector("input, textarea");
            };
            return {
                coarse: matchMedia("(pointer: coarse)").matches,
                captions: {
                    "text-caption": px(at('[data-c="text-caption"]')), "text-mono-caption": px(at('[data-c="mono-caption"]')),
                    "Label optional": px(at('[data-c="label"] .label-requirement')), "Badge sm": px(at('[data-c="badge-sm"]')),
                    "Chip sm": px(at('[data-c="chip-sm"]')), "Avatar letters": px(at('[data-c="avatar"] .avatar__fallback')),
                    "Metric context": px(at(".metric__context")), "Metric unit": px(at(".metric__unit")), "Metric delta": px(at(".metric__delta")),
                },
                micro: { "Chip xs": px(at('[data-c="chip-xs"]')) },
                small: { "Button sm": px(at('[data-c="button-sm"]')), "Button xs": px(at('[data-c="button-xs"]')), "ToggleGroup sm": px(at('[data-c="toggle-sm"]')) },
                fields: {
                    Input: px(field('[data-c="input"]')), "Input sm": px(field('[data-c="input-sm"]')), Textarea: px(field('[data-c="textarea"]')),
                    NumberField: px(field('[data-c="number"]')), "Command field": px(field('[data-c="command"]')),
                },
                buttonSmHeight: Math.round(at('[data-c="button-sm"]').getBoundingClientRect().height * 100) / 100,
            };
        });
    } finally {
        await context.close();
    }
}

const rootRead = (page) =>
    page.evaluate(() => ({ overflow: document.documentElement.style.overflow, scrollY: Math.round(window.scrollY), view: window.__c.view.value, dialog: window.__c.dialog.value }));

async function touchSwipe(context, page, x, y0) {
    const cdp = await context.newCDPSession(page);
    const out = {};
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
    await sleep(60);
    out.pressed = await rootRead(page);
    for (let i = 1; i <= 10; i += 1) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 - i * 25 }] });
        await sleep(20);
    }
    await sleep(600);
    out.swiped = await rootRead(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(200);
    out.lifted = await rootRead(page);
    await sleep(800);
    out.later = await rootRead(page);
    // The next swipe on the page, from a fresh press.
    const before = out.later.scrollY;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: 600 }] });
    await sleep(60);
    out.nextPressed = await rootRead(page);
    for (let i = 1; i <= 10; i += 1) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: 600 - i * 25 }] });
        await sleep(20);
    }
    await sleep(600);
    out.nextSwiped = await rootRead(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(300);
    out.nextLifted = await rootRead(page);
    out.nextMoved = out.nextSwiped.scrollY - before;
    return out;
}

// A press beside a site's view, which closes it on pointerdown, then a swipe (Chromium).
async function holdCell(browser, label, opts = {}, scenario = "hold") {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}`);
        const held = await rootRead(page);
        const r = await touchSwipe(context, page, 195, 300);
        return { hasPublic: await page.evaluate(() => window.__c.hasPublic), held, ...r, pageStill: r.swiped.scrollY === 0, letGoAtLift: r.lifted.overflow === "" };
    } finally {
        await context.close();
    }
}

// Glass's own modal: a finger on its scrim closes it on the press, then swipes (Chromium).
async function scrimCell(browser, label, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, "s=scrim");
        await page.waitForSelector('[data-slot="dialog-content"]');
        await sleep(900);
        const held = await rootRead(page);
        const r = await touchSwipe(context, page, 195, 800);
        return { held, ...r, pageStill: r.swiped.scrollY === 0, letGoAtLift: r.lifted.overflow === "" };
    } finally {
        await context.close();
    }
}

// The same orders built in script, in either engine: a touch's pointerdown, then its
// touchstart, the surface closed under the finger, then the touch's end.
// `model`: "task" puts a task between the press and the touch's start (the round 2 critic's
// order); "press" sends the start in the press's own task, after its microtasks, which is
// the order the engines send (the `events` cells read it).
async function scriptCell(browser, label, scenario, opts = {}, model = "press") {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}`);
        if (scenario === "scrim") {
            await page.waitForSelector('[data-slot="dialog-content"]');
            await sleep(900);
        }
        return await page.evaluate(async ([scen, model]) => {
            const root = document.documentElement;
            const read = () => root.style.overflow;
            const out = { hasTouchEvents: "ontouchstart" in window, held: read() };
            const at =
                scen === "scrim" ? document.elementFromPoint(195, 800)
                : scen === "backdrop" ? document.querySelector('[data-c="backdrop"]')
                : scen.startsWith("shadow") ? window.__inner
                : document.querySelector(".c-line");
            out.pressedOn = at ? `${at.tagName.toLowerCase()}[${at.getAttribute("data-slot") ?? at.className}]` : null;
            const touch = (type, n, target) => {
                const e = new Event(type, { bubbles: true, composed: true });
                Object.defineProperty(e, "touches", { value: { length: n } });
                Object.defineProperty(e, "changedTouches", { value: { length: 1 } });
                target.dispatchEvent(e);
            };
            at.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 7, button: 0, buttons: 1, clientX: 195, clientY: 800 }));
            // A browser runs the microtasks between the press's pointerdown and its touchstart,
            // so a view that closes on the press has already left the page when its start comes.
            for (let i = 0; i < 4; i += 1) await Promise.resolve();
            if (model === "task") await new Promise((r) => setTimeout(r, 0));
            out.model = model;
            out.pressedStillInPage = at.isConnected;
            touch("touchstart", 1, at);
            await new Promise((r) => setTimeout(r, 1200));
            out.closed = scen === "scrim" ? !window.__c.dialog.value : !window.__c.view.value;
            out.underFinger = read();
            touch("touchend", 0, at);
            out.lifted = read();
            out.waitsForLift = out.held === "hidden" && out.underFinger === "hidden" && out.lifted === "";
            return out;
        }, [scenario, model]);
    } finally {
        await context.close();
    }
}

async function countCell(browser, label, order, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, "s=count");
        const read = () => page.evaluate(() => document.documentElement.style.overflow);
        const set = (key, value) => page.evaluate(([k, v]) => (window.__c[k].value = v), [key, value]);
        const steps = { hasPublic: await page.evaluate(() => window.__c.hasPublic) };
        await set("site", true);
        steps.site = await read();
        await set("dialog", true);
        await sleep(800);
        steps.both = await read();
        if (order === "site-first") {
            await set("site", false);
            await sleep(50);
            steps.oneLeft = await read();
            await set("dialog", false);
        } else {
            await set("dialog", false);
            await sleep(1500);
            steps.oneLeft = await read();
            await set("site", false);
        }
        await sleep(1500);
        steps.none = await read();
        steps.oneLock = steps.site === "hidden" && steps.both === "hidden" && steps.oneLeft === "hidden" && steps.none === "";
        return steps;
    } finally {
        await context.close();
    }
}


// What reaches window during a press and a swipe (Chromium, CDP touch): every pointer and
// touch event with the root's overflow as it came, and for the touchstart whether the press's
// microtask, its next task and a posted message had run.
async function eventsCell(browser, label, scenario, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}&rec=1`);
        const r = await touchSwipe(context, page, 195, 300);
        const rec = await page.evaluate(() => window.__c.rec);
        return { swipe: { pressed: r.pressed.overflow, swiped: r.swiped.scrollY, lifted: r.lifted.overflow, later: r.later.overflow, nextMoved: r.nextMoved }, events: squash(rec) };
    } finally {
        await context.close();
    }
}

// Runs of one type collapse to one entry with its count, so a swipe's moves read as one line.
function squash(rec) {
    const out = [];
    for (const e of rec) {
        const last = out[out.length - 1];
        if (last && last.type === e.type && e.type.endsWith("move")) last.n += 1;
        else out.push({ ...e, n: 1 });
    }
    return out;
}

// A driver tap (`page.touchscreen.tap`), in either engine: what reaches window, and the root's
// overflow after the tap and 800 ms later.
async function tapCell(browser, label, scenario, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}&rec=1`);
        const before = await rootRead(page);
        await page.touchscreen.tap(195, 300);
        await sleep(100);
        const after = await rootRead(page);
        await sleep(800);
        const later = await rootRead(page);
        const rec = await page.evaluate(() => window.__c.rec);
        return { before: before.overflow, viewBefore: before.view, after: after.overflow, viewAfter: after.view, later: later.overflow, events: squash(rec) };
    } finally {
        await context.close();
    }
}

// A site's wrapper that holds the header and the rows, with glass's own scroll on it: does a
// row's trailing control pass under the ✕ once the wrapper scrolls?
async function wrapCell(browser, label, width, opts = {}) {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, "s=sheet&h=wrap");
        await page.evaluate(() => (window.__c.detent.value = 0.9));
        await rest(page);
        const read = () =>
            page.evaluate(() => {
                const sheet = document.querySelector('[data-slot="sheet-content"]');
                const close = sheet.querySelector(':scope > [data-slot="dialog-close"]');
                const wrap = sheet.querySelector('[data-c="wrap"]');
                const c = close.getBoundingClientRect();
                const w = wrap.getBoundingClientRect();
                const hits = [];
                for (const el of sheet.querySelectorAll('[data-c="row-ctl"]')) {
                    // The part of the control the wrapper shows (it clips what it scrolls past).
                    const b = el.getBoundingClientRect();
                    const r = { left: b.left, right: b.right, top: Math.max(b.top, w.top), bottom: Math.min(b.bottom, w.bottom) };
                    if (r.bottom <= r.top) continue;
                    const ix = Math.min(r.right, c.right) - Math.max(r.left, c.left);
                    const iy = Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top);
                    if (ix > 0 && iy > 0) {
                        const px = Math.max(r.left, c.left) + ix / 2;
                        const py = Math.max(r.top, c.top) + iy / 2;
                        const at = document.elementFromPoint(px, py);
                        hits.push({ row: el.dataset.i, overlap: [Math.round(ix), Math.round(iy)], pressGoesTo: at === el ? "row control" : close.contains(at) ? "close" : at?.tagName });
                    }
                }
                const ws = getComputedStyle(wrap);
                return {
                    rows: getComputedStyle(sheet).gridTemplateRows, wrapOverflowY: ws.overflowY,
                    wrapScrolls: wrap.scrollHeight > wrap.clientHeight + 1, scrollTop: Math.round(wrap.scrollTop),
                    closeBox: [Math.round(c.top - sheet.getBoundingClientRect().top), Math.round(c.height)],
                    wrapTop: Math.round(wrap.getBoundingClientRect().top - sheet.getBoundingClientRect().top),
                    controlsUnderClose: hits,
                };
            });
        const before = await read();
        await page.evaluate(() => (document.querySelector('[data-c="wrap"]').scrollTop = 300));
        await sleep(200);
        const scrolled = await read();
        return { before, scrolled, regress: scrolled.controlsUnderClose.length > 0 };
    } finally {
        await context.close();
    }
}

// A segmented strip of four options in a 288 px column.
async function tabsCell(browser, label, width, opts = {}, stripName = "critic") {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=tabs&t=${stripName}`);
        await sleep(300);
        return await page.evaluate(() => {
            const col = document.querySelector('[data-c="tabs"]');
            const tabs = [...col.querySelectorAll(".segmented-tab")];
            const strip = tabs[0]?.parentElement;
            const cb = col.getBoundingClientRect();
            return {
                coarse: matchMedia("(pointer: coarse)").matches,
                font: tabs[0] ? parseFloat(getComputedStyle(tabs[0]).fontSize) : null,
                column: Math.round(cb.width),
                stripRight: strip ? Math.round(strip.getBoundingClientRect().right - cb.left) : null,
                needs: strip ? strip.scrollWidth : null,
                pans: strip ? strip.hasAttribute("data-overflow") : null,
                colScroll: col.scrollWidth,
                tabs: tabs.map((t) => ({ w: Math.round(t.getBoundingClientRect().width * 10) / 10, clipped: t.scrollWidth > t.clientWidth + 0.5, right: Math.round(t.getBoundingClientRect().right - cb.left) })),
                pastColumn: tabs.some((t) => t.getBoundingClientRect().right > cb.right + 0.5),
            };
        });
    } finally {
        await context.close();
    }
}

const SHAPES = ["title", "desc", "row", "none", "sr", "deep", "hidden", "vif", "hiddenattr", "low", "ha", "entity", "filters", "filtersold", "filterslift"];
const NOHAS = ["title", "row", "none", "ha", "entity", "filters", "filterslift"];
const STRIPS = ["critic", "atlas-year", "value-names", "value-mix", "fourier-gallery", "fourier-admin", "ha-schedule"];
const launcher = engine === "webkit" ? webkit : engine === "firefox" ? firefox : chromium;
const result = { engine, labels: LABELS, groups: GROUPS, at: new Date().toISOString(), cells: {} };
const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        const cells = (result.cells[label] = {});
        const run = async (key, fn) => {
            try {
                cells[key] = await fn();
            } catch (e) {
                cells[key] = { error: String(e).slice(0, 300) };
            }
        };
        if (GROUPS.includes("sheet") && engine === "firefox") {
            for (const shape of SHAPES) await run(`sheet:${shape}:390`, () => sheetCell(browser, label, shape, 390));
            await run("sheet:wrap:390", () => sheetCell(browser, label, "wrap", 390));
        } else if (GROUPS.includes("sheet")) {
            for (const shape of SHAPES) await run(`sheet:${shape}:390`, () => sheetCell(browser, label, shape, 390));
            for (const w of [320, 430]) await run(`sheet:title:${w}`, () => sheetCell(browser, label, "title", w));
            await run("sheet:title:1440", () => sheetCell(browser, label, "title", 1440));
            await run("sheet:title:390:dark", () => sheetCell(browser, label, "title", 390, { dark: true }));
            await run("sheet:title:390:reduce", () => sheetCell(browser, label, "title", 390, { reduce: true }));
            await run("sheet:title:390:rtl", () => sheetCell(browser, label, "title", 390, {}, "&rtl=1"));
            await run("sheet:row:390:rtl", () => sheetCell(browser, label, "row", 390, {}, "&rtl=1"));
            await run("sheet:filterslift:390:dark", () => sheetCell(browser, label, "filterslift", 390, { dark: true }));
            await run("sheet:hidden:390:dark", () => sheetCell(browser, label, "hidden", 390, { dark: true }));
            await run("sheet:title:320:reduce:rtl", () => sheetCell(browser, label, "title", 320, { reduce: true }, "&rtl=1"));
        }
        // The head's box beside the ✕: atlas's drawer spec reads the box's middle.
        if (GROUPS.includes("head")) {
            for (const shape of ["filters", "filtersold", "filterslift", "entity", "ha"]) await run(`head:${shape}:390`, () => sheetCell(browser, label, shape, 390));
        }
        if (GROUPS.includes("nohas")) {
            for (const shape of NOHAS) await run(`nohas:${shape}:390`, () => sheetCell(browser, label, shape, 390, { nohas: true }));
        }
        if (GROUPS.includes("wrap")) {
            await run("wrap:390", () => wrapCell(browser, label, 390));
            await run("wrap:320", () => wrapCell(browser, label, 320));
            await run("wrap:390:dark", () => wrapCell(browser, label, 390, { dark: true }));
        }
        if (GROUPS.includes("low")) {
            await run("low:390", () => sheetCell(browser, label, "low", 390));
            await run("low:320", () => sheetCell(browser, label, "low", 320));
        }
        if (GROUPS.includes("type")) {
            for (const w of [320, 390]) await run(`type:${w}`, () => typeCell(browser, label, w));
            await run("type:1440", () => typeCell(browser, label, 1440));
        }
        if (GROUPS.includes("tabs")) {
            for (const name of STRIPS) {
                await run(`tabs:${name}:320`, () => tabsCell(browser, label, 320, {}, name));
                await run(`tabs:${name}:390`, () => tabsCell(browser, label, 390, {}, name));
            }
            await run("tabs:critic:1440", () => tabsCell(browser, label, 1440, {}, "critic"));
        }
        if (GROUPS.includes("hold")) {
            if (engine === "chromium") await run("hold:touch", () => holdCell(browser, label));
            if (engine === "chromium") await run("hold:touch:reduce", () => holdCell(browser, label, { reduce: true }));
            await run("hold:script", () => scriptCell(browser, label, "hold"));
            await run("hold:script:task", () => scriptCell(browser, label, "hold", {}, "task"));
        }
        if (GROUPS.includes("scrim")) {
            if (engine === "chromium") await run("scrim:touch", () => scrimCell(browser, label));
            await run("scrim:script", () => scriptCell(browser, label, "scrim"));
        }
        if (GROUPS.includes("backdrop")) {
            if (engine === "chromium") {
                await run("backdrop:touch", () => holdCell(browser, label, {}, "backdrop"));
                await run("backdrop:touch:reduce", () => holdCell(browser, label, { reduce: true }, "backdrop"));
                await run("backdrop:touch:dark", () => holdCell(browser, label, { dark: true }, "backdrop"));
            }
            await run("backdrop:script", () => scriptCell(browser, label, "backdrop"));
            await run("backdrop:script:task", () => scriptCell(browser, label, "backdrop", {}, "task"));
        }
        if (GROUPS.includes("shadow")) {
            for (const scen of ["shadowo", "shadowc", "shadowcs"]) {
                if (engine === "chromium") await run(`${scen}:touch`, () => holdCell(browser, label, {}, scen));
                if (scen !== "shadowcs") await run(`${scen}:script`, () => scriptCell(browser, label, scen));
            }
            if (engine === "chromium") {
                await run("shadowc:touch:reduce", () => holdCell(browser, label, { reduce: true }, "shadowc"));
                await run("shadowc:touch:dark", () => holdCell(browser, label, { dark: true }, "shadowc"));
            }
        }
        if (GROUPS.includes("events") && engine === "chromium") {
            for (const scen of ["hold", "backdrop", "shadowc", "shadowcs"]) await run(`events:${scen}`, () => eventsCell(browser, label, scen));
        }
        if (GROUPS.includes("tap") && engine !== "firefox") {
            for (const scen of ["hold", "backdrop", "shadowo", "shadowc"]) await run(`tap:${scen}`, () => tapCell(browser, label, scen));
        }
        if (GROUPS.includes("count")) for (const order of ["site-first", "scrim-first"]) await run(`count:${order}`, () => countCell(browser, label, order));
        console.log(`${engine} ${label}: ${Object.keys(cells).length} cells`);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(`wrote ${out}`);
