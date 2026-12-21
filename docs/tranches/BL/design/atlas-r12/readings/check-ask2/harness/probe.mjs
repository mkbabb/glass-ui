// The ask-2 check probe: one browser per run, a new context per cell, each closed in finally.
// node check/probe.mjs <chromium|webkit> <base-url> <out.json>
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
if (!engine) throw new Error(`engine? ${engineName}`);

const result = { engine: engineName, base, version: null, cells: {} };

async function cell(browser, name, query, fn) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const r = { errors: [], console: [] };
    result.cells[name] = r;
    try {
        const page = await context.newPage();
        await page.addInitScript(() => {
            window.__errors = [];
            window.addEventListener("error", (e) => window.__errors.push(`${Math.round(performance.now())}ms ${e.message}`));
        });
        page.on("console", (m) => r.console.push(`${m.type()}: ${m.text()}`));
        page.on("pageerror", (e) => r.errors.push(String(e)));
        await page.goto(`${base}/${query}`, { waitUntil: "networkidle" });
        await page.waitForSelector('[data-seat="Menu"]');
        await page.waitForTimeout(700);
        const h = helpers(page);
        r.windowErrorsAtLoad = await page.evaluate(() => window.__errors.slice());
        await fn(page, h, r);
        r.windowErrorsAtEnd = await page.evaluate(() => window.__errors.slice());
    } catch (e) {
        r.failed = String(e);
    } finally {
        await context.close();
    }
}

function helpers(page) {
    const active = () =>
        page.evaluate(() => {
            const a = document.activeElement;
            return a?.getAttribute?.("data-seat") ?? a?.tagName ?? null;
        });
    const stops = () =>
        page.evaluate(() =>
            [...document.querySelectorAll(".two-row-dock [data-seat]")]
                .filter((el) => el.hasAttribute("data-glass-dock-seat"))
                .map((el) => `${el.getAttribute("data-seat")}:${el.tabIndex}`)
                .join(" "),
        );
    const call = (fn, ...args) =>
        page.evaluate(([fn, args]) => window.__check[fn](...args), [fn, args]);
    const focusBy = (seat) =>
        page.evaluate((s) => document.querySelector(`[data-seat="${s}"]`).focus(), seat);
    const walk = async (from, n, key = "Tab") => {
        await focusBy(from);
        const seen = [await active()];
        for (let i = 0; i < n; i++) {
            await page.keyboard.press(key);
            seen.push(await active());
        }
        return seen.join(" > ");
    };
    const keys = async (list) => {
        const seen = [];
        for (const k of list) {
            await page.keyboard.press(k);
            seen.push(`${k}>${await active()}`);
        }
        return seen.join(" ");
    };
    const frames = (on, ms) =>
        page.evaluate(
            ([on, ms]) =>
                new Promise((resolve) => {
                    const root = document.querySelector(".two-row-dock");
                    const first = root.querySelector('[data-seat="Find"]');
                    const rows = [];
                    let t0 = 0;
                    const tick = (now) => {
                        if (!t0) {
                            t0 = now;
                            window.__check.setSecond(on);
                        }
                        const r = root.getBoundingClientRect();
                        const plate = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                        rows.push({ ms: now - t0, h: r.height, plate: plate.height, w: r.width, top: first.getBoundingClientRect().top });
                        if (now - t0 < ms) requestAnimationFrame(tick);
                        else resolve(rows);
                    };
                    requestAnimationFrame(tick);
                }),
            [on, ms],
        );
    const summarize = (rows) => {
        const hs = rows.map((r) => r.h);
        let moved = 0;
        let maxStep = 0;
        for (let i = 1; i < hs.length; i++) {
            const d = Math.abs(hs[i] - hs[i - 1]);
            if (d > 0.01) moved++;
            maxStep = Math.max(maxStep, d);
        }
        let max60 = 0;
        for (let i = 0; i < rows.length; i++)
            for (let j = i + 1; j < rows.length && rows[j].ms - rows[i].ms <= 16.7; j++)
                max60 = Math.max(max60, Math.abs(rows[j].h - rows[i].h));
        const total = Math.abs(hs.at(-1) - hs[0]);
        return {
            from: +hs[0].toFixed(2),
            to: +hs.at(-1).toFixed(2),
            frames: rows.length,
            framesMoved: moved,
            maxStepPx: +maxStep.toFixed(2),
            max60HzPx: +max60.toFixed(2),
            max60HzShare: total ? +(max60 / total).toFixed(3) : null,
            plateIsBox: rows.every((r) => Math.abs(r.plate - r.h) < 0.5),
            firstRowStill: rows.every((r) => Math.abs(r.top - rows[0].top) < 0.5),
            widthStill: rows.every((r) => Math.abs(r.w - rows[0].w) < 0.5),
        };
    };
    return { active, stops, call, focusBy, walk, keys, frames, summarize };
}

const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();

    // 1. The answer's form, rebuilt: stops, Tab, arrows, the plate's frames.
    await cell(browser, "rebuild", "", async (page, h, r) => {
        r.stopsAtLoad = await h.stops();
        r.roles = await page.evaluate(() =>
            [...document.querySelectorAll(".two-row-dock [role]")].map(
                (el) => `${el.getAttribute("role")}:${el.getAttribute("aria-label") ?? ""}`,
            ),
        );
        r.tabOneRow = await h.walk("before", 4);
        r.arrival = h.summarize(await h.frames(true, 900));
        await page.waitForTimeout(200);
        r.tabTwoRows = await h.walk("before", 5);
        r.shiftTabTwoRows = await h.walk("after", 4, "Shift+Tab");
        await h.focusBy("Schools and districts");
        r.arrowsRow1 = await h.keys(["Home", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowDown", "Home"]);
        await h.focusBy("Map");
        r.arrowsRow2 = await h.keys(["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowUp", "Home"]);
        r.leave = h.summarize(await h.frames(false, 900));
        r.stopsAfterLeave = await h.stops();
    });

    // 2. The question as the answer read it: a script's focus and a pointer's.
    await cell(browser, "scriptFocus", "", async (page, h, r) => {
        await h.focusBy("drawer-first");
        await h.focusBy("Menu");
        r.activeAfterScript = await h.active();
        r.stopsAtOnce = await h.stops();
        await page.waitForTimeout(400);
        r.stopsAt400 = await h.stops();
        await page.keyboard.press("Shift+Tab");
        r.shiftTabFromMenu = await h.active();
        r.shiftTabFromPage = await h.walk("toggle", 1, "Shift+Tab");
        await page.click('[data-seat="Find"]');
        r.afterPointerFind = await h.stops();
    });

    // 3. The answer's focusSeat, then focus leaves the row and the Filters face changes
    //    (the reader picks a chip in the drawer: a count appears in the seat).
    await cell(browser, "focusSeatThenFace", "", async (page, h, r) => {
        await h.focusBy("drawer-first");
        await h.call("focusSeat", "Menu");
        r.stopsAfterFocusSeat = await h.stops();
        await h.focusBy("drawer-first");
        r.shiftTabFromPageNoChange = await h.walk("toggle", 1, "Shift+Tab");
        await h.call("focusSeat", "Menu");
        await h.focusBy("drawer-first");
        await h.call("setCount", 2);
        await page.waitForTimeout(150);
        r.stopsAfterFaceChange = await h.stops();
        r.shiftTabFromPageAfterChange = await h.walk("toggle", 1, "Shift+Tab");
    });

    // 4. The keyboard reader's own path: arrow to Filters (an arrow writes the stop), the
    //    drawer takes focus, a chip changes the face, Escape returns focus to Filters by script.
    await cell(browser, "arrowThenDrawer", "", async (page, h, r) => {
        await h.walk("before", 1);
        await h.keys(["ArrowRight", "ArrowRight"]);
        r.stopsOnFilters = await h.stops();
        await h.focusBy("drawer-first");
        await h.call("setCount", 2);
        await page.waitForTimeout(150);
        r.stopsAfterFaceChange = await h.stops();
        r.shiftTabFromPage = await h.walk("toggle", 1, "Shift+Tab");
        await h.focusBy("drawer-first");
        await h.focusBy("Filters");
        r.stopsAfterReturnToFilters = await h.stops();
        await page.keyboard.press("Shift+Tab");
        r.shiftTabFromFilters = await h.active();
    });

    // 5. A seat removed while it is the stop, with and without focus.
    await cell(browser, "removeStop", "", async (page, h, r) => {
        await h.walk("before", 1);
        await h.keys(["ArrowRight", "ArrowRight"]);
        await h.focusBy("drawer-first");
        await h.call("setHasFilters", false);
        await page.waitForTimeout(150);
        r.stopsAfterRemoveUnfocused = await h.stops();
        await h.call("setHasFilters", true);
        await page.waitForTimeout(150);
        await h.walk("before", 1);
        await h.keys(["ArrowRight", "ArrowRight"]);
        r.activeBefore = await h.active();
        await h.call("setHasFilters", false);
        await page.waitForTimeout(150);
        r.activeAfterRemoveFocused = await h.active();
        r.stopsAfterRemoveFocused = await h.stops();
        await page.keyboard.press("Tab");
        r.tabFromThere = await h.active();
    });

    // 6. Held seats: the view seats inert while the route's own row shows (SPEC-R12 2.2),
    //    and Filters held empty and out of the Tab order on a view with none (2.3).
    await cell(browser, "held", "", async (page, h, r) => {
        await h.call("setHeldViews", true);
        await page.waitForTimeout(150);
        r.stopsViewsHeld = await h.stops();
        r.tabViewsHeld = await h.walk("before", 3);
        await h.call("setCount", 2);
        await page.waitForTimeout(150);
        r.stopsViewsHeldAfterChange = await h.stops();
        await h.call("setHeldViews", false);
        await h.call("setHeldFilters", true);
        await page.waitForTimeout(150);
        r.stopsFiltersHeld = await h.stops();
        await h.walk("before", 1);
        r.arrowsPastHeldFilters = await h.keys(["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "End"]);
        r.stopsAfterArrows = await h.stops();
    });

    // 7. The view seats inside a <nav> (SPEC-R12 2.2).
    await cell(browser, "nav", "?nav=1", async (page, h, r) => {
        r.stops = await page.evaluate(() =>
            [...document.querySelectorAll(".two-row-dock [data-seat]")]
                .map((el) => `${el.getAttribute("data-seat")}:${el.tabIndex}`)
                .join(" "),
        );
        r.runRole = await page.evaluate(() => document.querySelector(".two-row-dock__row .dock-run").getAttribute("role"));
        r.tab = await h.walk("before", 5);
        await h.focusBy("Schools and districts");
        r.arrowFromView = await h.keys(["ArrowRight", "ArrowRight"]);
    });

    // 8. A list open in the figure line when the line leaves; and Escape.
    await cell(browser, "selectThenLeave", "", async (page, h, r) => {
        await h.call("setSecond", true);
        await page.waitForTimeout(900);
        await page.click('[data-seat="Show"]');
        await page.waitForTimeout(400);
        r.activeWithListOpen = await h.active();
        r.listOpen = await page.evaluate(() => !!document.querySelector('[role="listbox"]'));
        await h.call("setSecond", false);
        await page.waitForTimeout(80);
        r.activeAt80 = await h.active();
        r.listOpenAt80 = await page.evaluate(() => !!document.querySelector('[role="listbox"]'));
        await page.waitForTimeout(1400);
        r.activeAfterLeave = await h.active();
        r.listOpenAfterLeave = await page.evaluate(() => !!document.querySelector('[role="listbox"]'));
    });

    await cell(browser, "selectHandOnFirst", "", async (page, h, r) => {
        await h.call("setSecond", true);
        await page.waitForTimeout(900);
        await page.click('[data-seat="Show"]');
        await page.waitForTimeout(400);
        // Atlas's order: focusAfter hands focus on, then the flag drops.
        await h.call("focusSeat", "Menu");
        r.activeAfterHandOn = await h.active();
        await h.call("setSecond", false);
        await page.waitForTimeout(1500);
        r.activeAfterLeave = await h.active();
        r.listOpenAfterLeave = await page.evaluate(() => !!document.querySelector('[role="listbox"]'));
        r.stops = await h.stops();
    });

    await cell(browser, "selectEscape", "", async (page, h, r) => {
        await h.call("setSecond", true);
        await page.waitForTimeout(900);
        await page.click('[data-seat="Show"]');
        await page.waitForTimeout(400);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(400);
        r.activeAfterEscape = await h.active();
        r.stops = await h.stops();
        await page.keyboard.press("Shift+Tab");
        r.shiftTabFromShow = await h.active();
        r.escapes = await page.evaluate(() => window.__check.escapes.slice());
        await h.focusBy("Menu");
        await page.keyboard.press("Escape");
        r.escapesOnSeat = await page.evaluate(() => window.__check.escapes.slice());
        r.rootClass = await page.evaluate(() => document.querySelector(".two-row-dock").className);
    });

    // 9. The leaving row: a script's focus and a press during the leave.
    await cell(browser, "leavingRow", "", async (page, h, r) => {
        await h.call("setSecond", true);
        await page.waitForTimeout(900);
        await h.focusBy("drawer-first");
        const box = await page.locator('[data-seat="Map"]').boundingBox();
        await page.evaluate(() => {
            window.__clicks = 0;
            document.querySelector('[data-seat="Map"]').addEventListener("click", () => window.__clicks++);
        });
        await h.call("setSecond", false);
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));
        await h.focusBy("Map");
        r.activeAfterScriptFocus = await h.active();
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        r.clicksOnLeavingSeat = await page.evaluate(() => window.__clicks);
        r.activeAfterPress = await h.active();
    });

    // 11. The ResizeObserver notice: at load, and over ten arrivals and leaves, with and
    //     without a pointer press on a seat first.
    await cell(browser, "roLoop", "", async (page, h, r) => {
        const marks = [];
        for (let i = 0; i < 10; i++) {
            if (i % 2 === 1) await page.click('[data-seat="Find"]');
            const before = (await page.evaluate(() => window.__errors.length));
            await h.call("setSecond", true);
            await page.waitForTimeout(700);
            const mid = (await page.evaluate(() => window.__errors.length));
            await h.call("setSecond", false);
            await page.waitForTimeout(700);
            const after = (await page.evaluate(() => window.__errors.length));
            marks.push(`${i}${i % 2 ? "p" : ""}:${mid - before}/${after - mid}`);
        }
        r.perCycle = marks.join(" ");
    });

    // 10. Atlas-side alternative: one focusin listener on the plate.
    await cell(browser, "focusinFix", "?fix=focusin", async (page, h, r) => {
        await h.focusBy("drawer-first");
        await h.focusBy("Menu");
        r.stopsAfterScript = await h.stops();
        await page.keyboard.press("Shift+Tab");
        r.shiftTabFromMenu = await h.active();
        await page.click('[data-seat="Find"]');
        r.stopsAfterPointer = await h.stops();
        const now = () => page.evaluate(() => Math.round(performance.now()));
        r.t = {};
        r.t.arrive = await now();
        await h.call("setSecond", true);
        await page.waitForTimeout(900);
        r.t.openList = await now();
        await page.click('[data-seat="Show"]');
        await page.waitForTimeout(400);
        r.t.escape = await now();
        await page.keyboard.press("Escape");
        await page.waitForTimeout(400);
        r.t.done = await now();
        r.stopsAfterListReturn = await h.stops();
        await page.keyboard.press("Shift+Tab");
        r.shiftTabFromShow = await h.active();
        await h.focusBy("Map");
        r.arrows = await h.keys(["ArrowRight", "ArrowRight"]);
        r.stopsAfterArrows = await h.stops();
    });
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
