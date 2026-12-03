// probe.mjs: the round 3 critic's witnesses for the phone-register rows, one built page per tree.
//
//   node probe.mjs <chromium|webkit> <port> <out.json> <labels> [groups]
//
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Phone cells are 390 x 844 (320 and 430 where named) with isMobile and hasTouch;
// desktop cells 1440 x 900 with a mouse. Groups: sheet, scroll, nohas, atlas, type, tabs,
// touch (Chromium CDP), tap, script, count.
import { chromium, firefox, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelList, groupList] = process.argv.slice(2);
const LABELS = labelList.split(",");
const GROUPS = (groupList || "sheet,scroll,nohas,atlas,type,tabs,touch,tap,script,count").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const round = (n) => (typeof n === "number" ? Math.round(n * 100) / 100 : n);

function ctx(width, { fine = width >= 1024, dark = false, reduce = false } = {}) {
    const height = width >= 1024 ? 900 : 844;
    const base = { viewport: { width, height }, colorScheme: dark ? "dark" : "light", reducedMotion: reduce ? "reduce" : "no-preference" };
    // Playwright's Firefox has no mobile viewport: its phone cells take a mouse at the phone's width.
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
        const titleEl = sheet.querySelector('[data-c="title"]');
        let title = null;
        if (titleEl) {
            const range = document.createRange();
            range.selectNodeContents(titleEl);
            const rects = [...range.getClientRects()];
            title = rects.length ? rects[0].toJSON() : null;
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
            sheet: box(sheet), close: box(close), handle: box(handle), title, header: box(header),
            headerDisplay: hs ? hs.display : null, headerStyleAttr: header ? header.getAttribute("style") : null,
            headerPadEnd: hs ? hs.paddingInlineEnd : null, firstText, closeHits,
            rows: getComputedStyle(sheet).gridTemplateRows, coarse: matchMedia("(pointer: coarse)").matches,
            dropped: window.__cDropped ?? null,
        };
    });

const mid = (b) => b.top + b.height / 2;

async function sheetCell(browser, label, shape, width, opts = {}, extra = "") {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}${extra}`);
        await rest(page);
        if (shape === "nospace") await sleep(200);
        await rest(page);
        const m = await readSheet(page);
        const cell = {
            coarse: m.coarse, rows: m.rows, dropped: m.dropped,
            closeBox: [round(m.close.width), round(m.close.height)], closeTakesItsPress: m.closeHits.every(Boolean),
            handleH: m.handle ? round(m.handle.height) : null,
            closeSide: m.close.left < m.sheet.left + m.sheet.width / 2 ? "left" : "right",
            closeTop: round(m.close.top - m.sheet.top), headerDisplay: m.headerDisplay, headerStyleAttr: m.headerStyleAttr,
        };
        if (m.title) {
            cell.titleTop = round(m.title.top - m.sheet.top);
            cell.titleMidToCloseMid = round(mid(m.title) - mid(m.close));
        }
        if (m.header && m.header.height > 0) {
            cell.headerTop = round(m.header.top - m.sheet.top);
            cell.headerH = round(m.header.height);
            cell.headerPadEnd = m.headerPadEnd;
        }
        if (m.firstText) {
            cell.firstTop = round(m.firstText.top - m.sheet.top);
            cell.firstOnCloseRow = m.firstText.top < m.close.bottom - 0.5;
        }
        return cell;
    } finally {
        await context.close();
    }
}

// A scroller that holds the rows (a site's wrapper, a form, or the region under `scroll`):
// does a row's trailing control pass under the ✕, at rest and scrolled 300 px?
async function scrollCell(browser, label, shape, width, opts = {}) {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}`);
        await page.evaluate(() => (window.__c.detent.value = 0.9));
        await rest(page);
        const read = () =>
            page.evaluate(() => {
                const sheet = document.querySelector('[data-slot="sheet-content"]');
                const close = sheet.querySelector(':scope > [data-slot="dialog-close"]');
                const scroller = sheet.querySelector('[data-c="wrap"]') ?? sheet.querySelector('[data-slot="sheet-content-region"]');
                const c = close.getBoundingClientRect();
                const w = scroller.getBoundingClientRect();
                const s0 = sheet.getBoundingClientRect();
                const hits = [];
                for (const el of sheet.querySelectorAll('[data-c="row-ctl"]')) {
                    const b = el.getBoundingClientRect();
                    const r = { left: b.left, right: b.right, top: Math.max(b.top, w.top), bottom: Math.min(b.bottom, w.bottom) };
                    if (r.bottom <= r.top) continue;
                    const ix = Math.min(r.right, c.right) - Math.max(r.left, c.left);
                    const iy = Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top);
                    if (ix > 0 && iy > 0) {
                        const at = document.elementFromPoint(Math.max(r.left, c.left) + ix / 2, Math.max(r.top, c.top) + iy / 2);
                        hits.push({ row: el.dataset.i, overlap: [Math.round(ix), Math.round(iy)], pressGoesTo: at === el ? "row control" : close.contains(at) ? "close" : at?.tagName });
                    }
                }
                const header = sheet.querySelector('[data-c="header"]').getBoundingClientRect();
                return {
                    rows: getComputedStyle(sheet).gridTemplateRows,
                    scroller: scroller.matches('[data-slot="sheet-content-region"]') ? "region" : scroller.tagName.toLowerCase(),
                    overflowY: getComputedStyle(scroller).overflowY,
                    scrolls: scroller.scrollHeight > scroller.clientHeight + 1, scrollTop: Math.round(scroller.scrollTop),
                    closeTop: Math.round(c.top - s0.top), scrollerTop: Math.round(w.top - s0.top), headerTop: Math.round(header.top - s0.top),
                    controlsUnderClose: hits,
                };
            });
        const atRest = await read();
        await page.evaluate(() => {
            const sheet = document.querySelector('[data-slot="sheet-content"]');
            const scroller = sheet.querySelector('[data-c="wrap"]') ?? sheet.querySelector('[data-slot="sheet-content-region"]');
            scroller.scrollTop = 300;
        });
        await sleep(200);
        const scrolled = await read();
        return { atRest, scrolled, underClose: atRest.controlsUnderClose.length + scrolled.controlsUnderClose.length > 0 };
    } finally {
        await context.close();
    }
}

// atlas's lifted Filters, read as atlas's drawer spec reads it (FilterPanel.drawer.browser.spec.ts).
async function atlasCell(browser, label, shape, width, opts = {}) {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}`);
        await rest(page);
        return await page.evaluate(() => {
            const sheet = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect();
            const close = document.querySelector('[data-slot="sheet-content"] > [data-slot="dialog-close"]').getBoundingClientRect();
            const head = document.querySelector('[data-c="header"]').getBoundingClientRect();
            const body = document.querySelector('[data-c="fbody"]').getBoundingClientRect();
            const clear = document.querySelector('[data-c="clear"]').getBoundingClientRect();
            const t = document.querySelector('[data-c="title"]');
            const range = document.createRange();
            range.selectNodeContents(t);
            const title = range.getBoundingClientRect();
            const mid = (r) => r.top + r.height / 2;
            const r2 = (n) => Math.round(n * 100) / 100;
            return {
                "one row (title mid to close mid, spec <= 2)": r2(mid(title) - mid(close)),
                "head inset (spec 12 +- 2 on a phone)": r2(head.top - sheet.top),
                "close centred on the head (spec <= 1)": r2(mid(head) - mid(close)),
                "HF-8 head's row (spec <= 24)": r2(head.height),
                "HF-8 chrome above the body (spec <= 100)": r2(body.top - sheet.top),
                "HF-8 Clear N clear of the close by 8 (gap)": r2(close.left - clear.right),
                "HF-8 Clear N ends above the body (spec <= body.top + 0.5)": r2(clear.bottom - body.top),
            };
        });
    } finally {
        await context.close();
    }
}

// atlas's Filters at a desk, head in the wrapper or lifted out of it: does the side sheet move?
async function sideCell(browser, label, shape, width) {
    const context = await browser.newContext(ctx(width, { fine: true }));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${shape}`);
        await rest(page);
        return await page.evaluate(() => {
            const r2 = (n) => Math.round(n * 100) / 100;
            const sh = document.querySelector('[data-slot="sheet-content"]');
            const sheet = sh.getBoundingClientRect();
            const close = sh.querySelector(':scope > [data-slot="dialog-close"]').getBoundingClientRect();
            const head = document.querySelector('[data-c="header"]');
            const hb = head.getBoundingClientRect();
            const body = document.querySelector('[data-c="fbody"]');
            const bb = body.getBoundingClientRect();
            const foot = document.querySelector('[data-c="foot"]').getBoundingClientRect();
            const t = document.querySelector('[data-c="title"]');
            const range = document.createRange();
            range.selectNodeContents(t);
            const title = range.getBoundingClientRect();
            const clear = document.querySelector('[data-c="clear"]').getBoundingClientRect();
            const mid = (r) => r.top + r.height / 2;
            const hit = document.elementFromPoint(close.left + close.width / 2, close.top + close.height / 2);
            return {
                sheetH: r2(sheet.height), headTop: r2(hb.top - sheet.top), headH: r2(hb.height), headPadEnd: getComputedStyle(head).paddingInlineEnd,
                titleMidToClose: r2(mid(title) - mid(close)), clearRightToCloseLeft: r2(close.left - clear.right),
                bodyTop: r2(bb.top - sheet.top), bodyH: r2(bb.height), bodyScrolls: body.scrollHeight > body.clientHeight + 1,
                footBottomToSheetBottom: r2(sheet.bottom - foot.bottom), closeTakesPress: hit === sh.querySelector(':scope > [data-slot="dialog-close"]') || sh.querySelector(':scope > [data-slot="dialog-close"]').contains(hit),
            };
        });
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
                captions: [px(at('[data-c="text-caption"]')), px(at('[data-c="mono-caption"]')), px(at('[data-c="label"] .label-requirement')), px(at('[data-c="badge-sm"]')), px(at('[data-c="chip-sm"]')), px(at('[data-c="avatar"] .avatar__fallback')), px(at(".metric__context")), px(at(".metric__unit")), px(at(".metric__delta"))],
                micro: px(at('[data-c="chip-xs"]')),
                small: [px(at('[data-c="button-sm"]')), px(at('[data-c="button-xs"]')), px(at('[data-c="toggle-sm"]'))],
                fields: [px(field('[data-c="input"]')), px(field('[data-c="input-sm"]')), px(field('[data-c="textarea"]')), px(field('[data-c="number"]')), px(field('[data-c="command"]'))],
                buttonSmHeight: Math.round(at('[data-c="button-sm"]').getBoundingClientRect().height * 100) / 100,
                captionFloor: getComputedStyle(document.documentElement).getPropertyValue("--type-caption-floor").trim(),
            };
        });
    } finally {
        await context.close();
    }
}

async function tabsCell(browser, label, width, opts = {}) {
    const context = await browser.newContext(ctx(width, opts));
    try {
        const page = await context.newPage();
        await open(page, label, "s=tabs");
        await sleep(300);
        return await page.evaluate(() => {
            const col = document.querySelector('[data-c="tabs"]');
            const tabs = [...col.querySelectorAll(".segmented-tab")];
            const cb = col.getBoundingClientRect();
            const strip = tabs[0]?.parentElement;
            return {
                font: tabs[0] ? parseFloat(getComputedStyle(tabs[0]).fontSize) : null,
                needs: strip ? strip.scrollWidth : null,
                past: Math.round(Math.max(...tabs.map((t) => t.getBoundingClientRect().right)) - cb.right),
                clipped: tabs.some((t) => t.scrollWidth > t.clientWidth + 0.5),
            };
        });
    } finally {
        await context.close();
    }
}

const rootRead = (page) =>
    page.evaluate(() => ({ overflow: document.documentElement.style.overflow, scrollY: Math.round(window.scrollY), view: window.__c.view.value }));

async function touchSwipe(context, page, x, y0) {
    const cdp = await context.newCDPSession(page);
    const o = {};
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
    await sleep(60);
    o.pressed = await rootRead(page);
    for (let i = 1; i <= 10; i += 1) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 - i * 25 }] });
        await sleep(20);
    }
    await sleep(600);
    o.swiped = await rootRead(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(200);
    o.lifted = await rootRead(page);
    await sleep(800);
    o.later = await rootRead(page);
    const before = o.later.scrollY;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: 600 }] });
    await sleep(60);
    for (let i = 1; i <= 10; i += 1) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: 600 - i * 25 }] });
        await sleep(20);
    }
    await sleep(600);
    o.nextSwiped = await rootRead(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(300);
    o.nextLifted = await rootRead(page);
    o.nextMoved = o.nextSwiped.scrollY - before;
    return o;
}

async function touchCell(browser, label, scenario, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}`);
        if (scenario === "scrim") {
            await page.waitForSelector('[data-slot="dialog-content"]');
            await sleep(900);
        }
        const held = await rootRead(page);
        const r = await touchSwipe(context, page, 195, scenario === "scrim" ? 800 : 300);
        const rec = await page.evaluate(() => window.__c.rec.filter((e) => e.type === "touchstart").slice(0, 1));
        return {
            held: held.overflow, pressed: r.pressed.overflow, swipedPage: r.swiped.scrollY, lifted: r.lifted.overflow,
            later: r.later.overflow, nextMoved: r.nextMoved, nextLifted: r.nextLifted.overflow,
            firstTouchstartMarks: rec[0]?.marks ?? null,
        };
    } finally {
        await context.close();
    }
}

// A tap (Playwright's touchscreen, both engines) on the scenario's press point.
async function tapCell(browser, label, scenario, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}`);
        const held = (await rootRead(page)).overflow;
        await page.touchscreen.tap(195, 300);
        const at0 = (await rootRead(page)).overflow;
        await sleep(400);
        const after = await rootRead(page);
        const order = await page.evaluate(() => window.__c.rec.map((e) => e.type).filter((t) => !t.startsWith("ran:task")).join(" "));
        return { held, afterTap: at0, after400: after.overflow, closed: !after.view, order };
    } finally {
        await context.close();
    }
}

// Script order, both engines. "same" sends the touch's start in the press's task after its
// microtasks (the order engines send); "late" sends it a task later.
async function scriptCell(browser, label, scenario, order, opts = {}) {
    const context = await browser.newContext(ctx(390, opts));
    try {
        const page = await context.newPage();
        await open(page, label, `s=${scenario}`);
        return await page.evaluate(async ([scen, ord]) => {
            const root = document.documentElement;
            const read = () => root.style.overflow;
            const o = { held: read() };
            const at =
                scen === "backdrop" ? document.querySelector('[data-c="backdrop"]')
                : scen.startsWith("shadow") ? window.__inner
                : document.querySelector(".c-line");
            const touch = (type, n, target) => {
                const e = new Event(type, { bubbles: true, composed: true });
                Object.defineProperty(e, "touches", { value: { length: n } });
                Object.defineProperty(e, "changedTouches", { value: { length: 1 } });
                target.dispatchEvent(e);
            };
            if (scen === "shadowcs") {
                at.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 7, buttons: 1 }));
                await Promise.resolve();
                touch("touchstart", 1, at);
            } else {
                at.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 7, buttons: 1 }));
                await Promise.resolve();
                await Promise.resolve();
                if (ord === "late") await new Promise((r) => setTimeout(r, 0));
                touch("touchstart", 1, at);
            }
            await new Promise((r) => setTimeout(r, 300));
            o.closed = !window.__c.view.value;
            o.underFinger = read();
            touch("touchend", 0, at);
            o.lifted = read();
            await new Promise((r) => setTimeout(r, 100));
            // The next touch on the page, its press and its start.
            const line = document.querySelector(".c-line");
            line.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerType: "touch", isPrimary: true, pointerId: 8, buttons: 1 }));
            await Promise.resolve();
            touch("touchstart", 1, line);
            o.nextStart = read();
            touch("touchend", 0, line);
            o.nextEnd = read();
            return o;
        }, [scenario, order]);
    } finally {
        await context.close();
    }
}

async function countCell(browser, label, order) {
    const context = await browser.newContext(ctx(390));
    try {
        const page = await context.newPage();
        await open(page, label, "s=count");
        const read = () => page.evaluate(() => document.documentElement.style.overflow);
        const set = (key, value) => page.evaluate(([k, v]) => (window.__c[k].value = v), [key, value]);
        const steps = {};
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

const SHAPES = ["title", "desc", "row", "none", "sr", "deep", "ha", "entity", "filters", "filtersold", "filterslift", "hidden", "vif", "hiddenattr", "twhidden", "nospace", "scrollbody", "low"];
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
        if (GROUPS.includes("sheet")) {
            for (const shape of SHAPES) await run(`sheet:${shape}:390`, () => sheetCell(browser, label, shape, 390));
            for (const w of [320, 430]) await run(`sheet:title:${w}`, () => sheetCell(browser, label, "title", w));
            await run("sheet:title:1440", () => sheetCell(browser, label, "title", 1440));
            await run("sheet:title:390:dark", () => sheetCell(browser, label, "title", 390, { dark: true }));
            await run("sheet:title:320:reduce", () => sheetCell(browser, label, "title", 320, { reduce: true }));
            await run("sheet:row:390:rtl", () => sheetCell(browser, label, "row", 390, {}, "&rtl=1"));
            await run("sheet:hidden:390:dark", () => sheetCell(browser, label, "hidden", 390, { dark: true }));
        }
        if (GROUPS.includes("scroll")) {
            for (const shape of (process.env.SCROLLS || "wrap,form,scroll").split(",")) {
                await run(`scroll:${shape}:390`, () => scrollCell(browser, label, shape, 390));
                await run(`scroll:${shape}:320`, () => scrollCell(browser, label, shape, 320));
            }
            await run("scroll:scroll:390:dark", () => scrollCell(browser, label, "scroll", 390, { dark: true }));
            await run("scroll:scroll:1440", () => scrollCell(browser, label, "scroll", 1440));
        }
        if (GROUPS.includes("nohas")) {
            for (const shape of ["title", "row", "hidden", "filterslift", "ha"]) await run(`nohas:${shape}:390`, () => sheetCell(browser, label, shape, 390, {}, "&nohas=1"));
        }
        if (GROUPS.includes("atlas")) {
            for (const w of [320, 390]) await run(`atlas:filterslift:${w}`, () => atlasCell(browser, label, "filterslift", w));
            await run("atlas:filtersold:390", () => atlasCell(browser, label, "filtersold", 390));
        }
        if (GROUPS.includes("side")) {
            for (const shape of ["sidewrap", "sidelift"]) for (const w of [820, 1440]) await run(`side:${shape}:${w}`, () => sideCell(browser, label, shape, w));
        }
        if (GROUPS.includes("type")) {
            for (const w of [320, 390]) await run(`type:${w}`, () => typeCell(browser, label, w));
            await run("type:1440", () => typeCell(browser, label, 1440));
        }
        if (GROUPS.includes("tabs")) for (const w of [320, 390]) await run(`tabs:${w}`, () => tabsCell(browser, label, w));
        if (GROUPS.includes("touch") && engine === "chromium") {
            for (const scen of ["hold", "backdrop", "shadowo", "shadowc", "shadowcs", "scrim"]) await run(`touch:${scen}`, () => touchCell(browser, label, scen));
            await run("touch:backdrop:reduce", () => touchCell(browser, label, "backdrop", { reduce: true }));
            await run("touch:shadowc:reduce", () => touchCell(browser, label, "shadowc", { reduce: true }));
            await run("touch:shadowc:dark", () => touchCell(browser, label, "shadowc", { dark: true }));
        }
        if (GROUPS.includes("tap")) for (const scen of ["hold", "backdrop", "shadowc", "shadowcs"]) await run(`tap:${scen}`, () => tapCell(browser, label, scen));
        if (GROUPS.includes("script")) {
            for (const scen of ["hold", "backdrop", "shadowo", "shadowc"]) for (const order of ["same", "late"]) await run(`script:${scen}:${order}`, () => scriptCell(browser, label, scen, order));
            await run("script:shadowcs:same", () => scriptCell(browser, label, "shadowcs", "same"));
        }
        if (GROUPS.includes("count")) for (const order of ["site-first", "scrim-first"]) await run(`count:${order}`, () => countCell(browser, label, order));
        console.log(`${engine} ${label}: ${Object.keys(cells).length} cells`);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(`wrote ${out}`);
