// probe.mjs: the phone-register rows' witnesses, read off one built page per tree.
//
//   node probe.mjs <chromium|webkit> <port> <out.json> <labels> [cells]
//
// <port> serves every build under /<label>/ (serve.mjs). One browser per run, a new
// context per cell, each context and the browser closed in finally. Phone cells run at
// 320, 390 and 430 x 844 with isMobile and hasTouch; desktop cells at 1440 x 900 and
// 1024 x 768 with a mouse. [cells] is a comma list of cell groups (sheet, type, hold,
// count); all four by default. "hold" needs Chromium's touch input and is skipped in
// WebKit, which has no touch move in Playwright.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelList, cellList] = process.argv.slice(2);
if (!engine || !port || !out || !labelList) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> <labels> [cells]");
    process.exit(2);
}
const LABELS = labelList.split(",");
const GROUPS = (cellList || "sheet,type,hold,count").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PHONES = [320, 390, 430];

// A phone below 1024 and a mouse from 1024 up, unless the pointer is named: a mouse at a
// phone's width (a narrow desktop window), or a touch screen at a tablet's.
function contextOptions(width, pointer = width >= 1024 ? "fine" : "coarse") {
    const height = width === 1440 ? 900 : width >= 1024 ? 768 : 844;
    if (pointer === "fine") return { viewport: { width, height }, deviceScaleFactor: width >= 1024 ? 1 : 2 };
    return { viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
}

async function open(page, label, query) {
    await page.goto(`http://127.0.0.1:${port}/${label}/?pr=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__prReady === true, null, { timeout: 20000 });
    if (query.startsWith("s=sheet"))
        await page.waitForSelector('[data-slot="sheet-content"] [data-slot="sheet-content-region"]', { timeout: 10000 });
}

/** Wait until the sheet's box holds still for ten frames (or three seconds pass). */
async function rest(page) {
    return page.evaluate(async () => {
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        let last = "";
        let still = 0;
        const end = performance.now() + 3000;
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

async function readSheet(page) {
    return page.evaluate(() => {
        const sheet = document.querySelector('[data-slot="sheet-content"]');
        const r = (el) => (el ? el.getBoundingClientRect().toJSON() : null);
        const close = sheet.querySelector(':scope > [data-slot="dialog-close"]');
        const handle = sheet.querySelector(':scope > [data-slot="sheet-detent-handle"]');
        const grip = handle?.querySelector('[data-slot="sheet-detent-grip"]') ?? null;
        const titleEl = sheet.querySelector('[data-pr="title"]');
        let title = null;
        if (titleEl) {
            const range = document.createRange();
            range.selectNodeContents(titleEl);
            title = range.getBoundingClientRect().toJSON();
        }
        const c = close.getBoundingClientRect();
        const on = (el, x, y) => {
            const hit = document.elementFromPoint(x, y);
            return !!hit && (hit === el || el.contains(hit));
        };
        // The centre and four points 3px inside the round face (its corners are not its face).
        const cx = c.left + c.width / 2;
        const cy = c.top + c.height / 2;
        const rr = c.width / 2 - 3;
        const closeHits = [
            [cx, cy],
            [cx, cy - rr],
            [cx + rr, cy],
            [cx, cy + rr],
            [cx - rr, cy],
        ].map(([x, y]) => on(close, x, y));
        const clearEl = sheet.querySelector('[data-pr="clear"]');
        let clearHit = null;
        if (clearEl) {
            const k = clearEl.getBoundingClientRect();
            clearHit = on(clearEl, k.left + k.width / 2, k.top + k.height / 2);
        }
        let gripHit = null;
        if (grip) {
            const g = grip.getBoundingClientRect();
            gripHit = on(handle, g.left + g.width / 2, g.top + g.height / 2);
        }
        return {
            sheet: r(sheet),
            close: r(close),
            handle: r(handle),
            grip: r(grip),
            title,
            header: r(sheet.querySelector('[data-pr="header"]')),
            first: r(sheet.querySelector('[data-pr="first"]')),
            closeHits,
            clearHit,
            gripHit,
            rows: getComputedStyle(sheet).gridTemplateRows,
            coarse: matchMedia("(pointer: coarse)").matches,
            detent: window.__pr.detent.value,
        };
    });
}

const mid = (b) => b.top + b.height / 2;
const round = (n) => (n === null || n === undefined ? n : Math.round(n * 100) / 100);

async function sheetCell(browser, label, h, width) {
    const context = await browser.newContext(contextOptions(width));
    try {
        const page = await context.newPage();
        await open(page, label, `s=sheet&h=${h}`);
        const settled = await rest(page);
        const m = await readSheet(page);
        const cell = {
            settled,
            coarse: m.coarse,
            rows: m.rows,
            sheetTop: round(m.sheet.top),
            closeBox: [round(m.close.width), round(m.close.height)],
            closeTakesItsPress: m.closeHits.every(Boolean),
            closeHits: m.closeHits,
            gripHit: m.gripHit,
        };
        if (m.title) {
            cell.titleTopInSheet = round(m.title.top - m.sheet.top);
            cell.titleMidToCloseMid = round(Math.abs(mid(m.title) - mid(m.close)));
            cell.titleRightToCloseLeft = round(m.close.left - m.title.right);
            cell.titleOnCloseRow =
                cell.titleMidToCloseMid <= 2 && m.title.right <= m.close.left + 0.5;
        }
        if (m.header) cell.headerTopInSheet = round(m.header.top - m.sheet.top);
        if (m.first) {
            cell.bodyTopInSheet = round(m.first.top - m.sheet.top);
            cell.bodyClearsClose = m.first.top >= m.close.bottom - 0.5;
        }
        if (m.grip) cell.gripMidInSheet = round(mid(m.grip) - m.sheet.top);
        if (m.handle) cell.handleBox = [round(m.handle.width), round(m.handle.height)];
        if (m.clearHit !== null) {
            cell.clearTakesItsPoint = m.clearHit;
            const k = await page.locator('[data-pr="clear"]').boundingBox();
            if (width >= 1024) await page.mouse.click(k.x + k.width / 2, k.y + k.height / 2);
            else await page.touchscreen.tap(k.x + k.width / 2, k.y + k.height / 2);
            await sleep(300);
            cell.clearPressed = await page.evaluate(() => window.__pr.clears.value);
            cell.detentAfterClear = await page.evaluate(() => window.__pr.detent.value);
        }
        // The grip still drags: a mouse press on the mark, 160 px up, held, then let go.
        // Up, so a fast release never reads as a dismissal; the sheet should rest higher.
        if (m.grip) {
            const x = m.grip.left + m.grip.width / 2;
            const y = m.grip.top + m.grip.height / 2;
            const before = m.sheet.height;
            await page.mouse.move(x, y);
            await page.mouse.down();
            await page.mouse.move(x, y - 40, { steps: 8 });
            await page.mouse.move(x, y - 160, { steps: 16 });
            await sleep(120);
            const during = await page.evaluate(
                () => document.querySelector('[data-slot="sheet-content"]')?.getBoundingClientRect().height ?? null,
            );
            await page.mouse.up();
            await rest(page);
            const after = await page.evaluate(() => ({
                height: document.querySelector('[data-slot="sheet-content"]')?.getBoundingClientRect().height ?? null,
                detent: window.__pr.detent.value,
                open: window.__pr.open.value,
            }));
            cell.dragHeight = [round(before), round(during), round(after.height)];
            cell.dragDetent = [0.6, after.detent];
            cell.gripDrags = during !== null && during > before + 100 && after.open && after.detent !== 0.6;
        }
        return cell;
    } finally {
        await context.close();
    }
}

async function typeCell(browser, label, width, pointer) {
    const context = await browser.newContext(contextOptions(width, pointer));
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
                    "text-caption": px(at('[data-pr="text-caption"]')),
                    "text-mono-caption": px(at('[data-pr="mono-caption"]')),
                    "Label optional": px(at('[data-pr="label"] .label-requirement')),
                    "Badge sm": px(at('[data-pr="badge-sm"]')),
                    "Metric context": px(at(".metric__context")),
                    "Metric unit": px(at(".metric__unit")),
                    "Metric delta": px(at(".metric__delta")),
                },
                small: {
                    "Button sm": px(at('[data-pr="button-sm"]')),
                    "Button xs": px(at('[data-pr="button-xs"]')),
                    "ToggleGroup sm": px(at('[data-pr="toggle-sm"]')),
                },
                fields: {
                    Input: px(field('[data-pr="input"]')),
                    Textarea: px(field('[data-pr="textarea"]')),
                    NumberField: px(field('[data-pr="number"]')),
                    "Command field": px(field('[data-pr="command"]')),
                },
            };
        });
    } finally {
        await context.close();
    }
}

const rootRead = (page) =>
    page.evaluate(() => ({
        overflow: document.documentElement.style.overflow,
        scrollY: Math.round(window.scrollY),
        view: window.__pr.view.value,
    }));

// The release waits for the lift: a press on the page closes the view on the press
// (as a site's dismissal does), then the finger swipes up 250 px before it lifts.
async function holdCell(browser, label) {
    const context = await browser.newContext(contextOptions(390));
    try {
        const page = await context.newPage();
        await open(page, label, "s=hold");
        const cdp = await context.newCDPSession(page);
        const x = 195;
        const y0 = 420;
        const held = await rootRead(page);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
        await sleep(60);
        const pressed = await rootRead(page);
        for (let i = 1; i <= 10; i += 1) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 - i * 25 }] });
            await sleep(20);
        }
        await sleep(100);
        const swiped = await rootRead(page);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await sleep(150);
        const lifted = await rootRead(page);
        return {
            hasHold: await page.evaluate(() => window.__pr.hasHold),
            held,
            pressed,
            swiped,
            lifted,
            pageHeldUnderFinger: swiped.scrollY === 0 && swiped.overflow === "hidden",
            letGoAtLift: lifted.overflow === "",
        };
    } finally {
        await context.close();
    }
}

// The same order in script, in either engine: a touch's start, the view closed under it,
// then the touch's end. Events built in script, so this reads the lock's order, not a
// scroll.
async function holdScriptCell(browser, label) {
    const context = await browser.newContext(contextOptions(390));
    try {
        const page = await context.newPage();
        await open(page, label, "s=hold");
        return await page.evaluate(() => {
            const touch = (type, n, target) => {
                const e = new Event(type, { bubbles: true });
                Object.defineProperty(e, "touches", { value: { length: n } });
                target.dispatchEvent(e);
            };
            const line = document.querySelector(".pr-line");
            const root = document.documentElement;
            const read = () => root.style.overflow;
            const out = { hasHold: window.__pr.hasHold, held: read() };
            touch("touchstart", 1, line);
            window.__pr.view.value = false;
            out.closedUnderFinger = read();
            touch("touchend", 0, line);
            out.lifted = read();
            out.waitsForLift = out.held === "hidden" && out.closedUnderFinger === "hidden" && out.lifted === "";
            return out;
        });
    } finally {
        await context.close();
    }
}

// A site's hold and a modal Dialog's scrim: one lock, released in either order.
async function countCell(browser, label, order) {
    const context = await browser.newContext(contextOptions(390));
    try {
        const page = await context.newPage();
        await open(page, label, "s=count");
        const read = () => page.evaluate(() => document.documentElement.style.overflow);
        const set = (key, value) => page.evaluate(([k, v]) => (window.__pr[k].value = v), [key, value]);
        const steps = {};
        await set("site", true);
        steps.site = await read();
        await set("dialog", true);
        await sleep(700);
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

const launcher = engine === "webkit" ? webkit : chromium;
const result = { engine, labels: LABELS, groups: GROUPS, at: new Date().toISOString(), cells: {} };
const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        const cells = (result.cells[label] = {});
        if (GROUPS.includes("sheet")) {
            for (const h of ["title", "desc", "row", "none"])
                for (const w of PHONES) cells[`sheet:${h}:${w}`] = await sheetCell(browser, label, h, w);
            cells["sheet:title:1440"] = await sheetCell(browser, label, "title", 1440);
        }
        if (GROUPS.includes("type")) {
            for (const w of [...PHONES, 1024, 1440]) cells[`type:${w}`] = await typeCell(browser, label, w);
            cells["type:390:fine"] = await typeCell(browser, label, 390, "fine");
            cells["type:1024:coarse"] = await typeCell(browser, label, 1024, "coarse");
        }
        if (GROUPS.includes("hold")) {
            if (engine === "chromium") cells["hold:touch:390"] = await holdCell(browser, label);
            cells["hold:script:390"] = await holdScriptCell(browser, label);
        }
        if (GROUPS.includes("count"))
            for (const order of ["site-first", "scrim-first"])
                cells[`count:${order}:390`] = await countCell(browser, label, order);
        console.log(`${engine} ${label}: ${Object.keys(cells).length} cells`);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(`wrote ${out}`);
