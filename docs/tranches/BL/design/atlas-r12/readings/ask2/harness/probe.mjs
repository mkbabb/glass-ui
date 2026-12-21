// The ask-2 probe: one browser for the run, one context, everything closed in finally.
// node ask2/probe.mjs <chromium|webkit> <url> <out.json> <shots-dir>
import { chromium, webkit } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";

const [engineName, url, out, shots] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
if (!engine) throw new Error(`engine? ${engineName}`);
mkdirSync(shots, { recursive: true });

const result = { engine: engineName, url, version: null, steps: {}, console: [], errors: [] };

const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    try {
        const page = await context.newPage();
        page.on("console", (m) => result.console.push(`${m.type()}: ${m.text()}`));
        page.on("pageerror", (e) => result.errors.push(String(e)));
        await page.goto(url, { waitUntil: "networkidle" });
        await page.waitForSelector(".two-row-dock .dock-run [data-seat]");
        await page.waitForTimeout(600);

        const active = () =>
            page.evaluate(() => {
                const a = document.activeElement;
                return a?.getAttribute?.("data-seat") ?? a?.tagName ?? null;
            });
        const stops = () =>
            page.evaluate(() =>
                [...document.querySelectorAll(".two-row-dock [data-seat]")].map(
                    (el) => `${el.getAttribute("data-seat")}:${el.tabIndex}`,
                ),
            );
        const tabWalk = async (from, n, key = "Tab") => {
            await page.focus(`[data-seat="${from}"]`);
            const walk = [await active()];
            for (let i = 0; i < n; i++) {
                await page.keyboard.press(key);
                walk.push(await active());
            }
            return walk;
        };
        const keys = async (list) => {
            const seen = [];
            for (const k of list) {
                await page.keyboard.press(k);
                seen.push(`${k}>${await active()}`);
            }
            return seen;
        };
        // Per-frame readings of the plate while `act` runs, from the frame it runs in.
        const frames = (act, ms) =>
            page.evaluate(
                ([act, ms]) =>
                    new Promise((resolve) => {
                        const root = document.querySelector(".two-row-dock");
                        const plate = root.querySelector(":scope > .dock-plate");
                        const first = root.querySelector('[data-seat="Statewide"]');
                        const rows = [];
                        let t0 = 0;
                        const tick = (now) => {
                            if (!t0) {
                                t0 = now;
                                window.__ask2.setSecond(act === "show");
                            }
                            const second = root.querySelector(".two-row-dock__second");
                            const p = plate.getBoundingClientRect();
                            const r = root.getBoundingClientRect();
                            rows.push({
                                ms: Math.round(now - t0),
                                plateH: +p.height.toFixed(2),
                                plateW: +p.width.toFixed(2),
                                rootH: +r.height.toFixed(2),
                                firstTop: +first.getBoundingClientRect().top.toFixed(2),
                                secondH: second ? +second.getBoundingClientRect().height.toFixed(2) : null,
                                secondOpacity: second ? getComputedStyle(second).opacity : null,
                                secondInert: second ? second.inert : null,
                            });
                            if (now - t0 < ms) requestAnimationFrame(tick);
                            else resolve(rows);
                        };
                        requestAnimationFrame(tick);
                    }),
                [act, ms],
            );
        const summarize = (rows) => {
            const hs = rows.map((r) => r.plateH);
            let maxStep = 0;
            let moving = 0;
            for (let i = 1; i < hs.length; i++) {
                const d = Math.abs(hs[i] - hs[i - 1]);
                if (d > 0.01) moving++;
                maxStep = Math.max(maxStep, d);
            }
            const total = Math.abs(hs[hs.length - 1] - hs[0]);
            // The most the plate moved within any 16.7 ms (one 60 Hz frame), whatever the
            // engine's own frame rate.
            let max60 = 0;
            for (let i = 0; i < rows.length; i++) {
                for (let j = i + 1; j < rows.length && rows[j].ms - rows[i].ms <= 16.7; j++) {
                    max60 = Math.max(max60, Math.abs(rows[j].plateH - rows[i].plateH));
                }
            }
            const gaps = rows.slice(1).map((r, i) => r.ms - rows[i].ms).sort((a, b) => a - b);
            return {
                frames: rows.length,
                from: hs[0],
                to: hs[hs.length - 1],
                total: +total.toFixed(2),
                framesThatMoved: moving,
                maxStepPx: +maxStep.toFixed(2),
                maxStepShare: total ? +(maxStep / total).toFixed(3) : null,
                medianFrameMs: gaps[Math.floor(gaps.length / 2)] ?? null,
                max60HzStepPx: +max60.toFixed(2),
                max60HzStepShare: total ? +(max60 / total).toFixed(3) : null,
                plateEqualsRoot: rows.every((r) => Math.abs(r.plateH - r.rootH) < 0.5),
                firstRowStill: rows.every((r) => Math.abs(r.firstTop - rows[0].firstTop) < 0.5),
                widthStill: rows.every((r) => Math.abs(r.plateW - rows[0].plateW) < 0.5),
            };
        };

        const S = result.steps;

        // 1. One row: the stops, the toolbars, the Tab walk, the arrows.
        S.oneRowStops = await stops();
        S.toolbars = await page.evaluate(() =>
            [...document.querySelectorAll('.two-row-dock [role="toolbar"]')].map((el) => ({
                label: el.getAttribute("aria-label"),
                orientation: el.getAttribute("aria-orientation"),
                groupLabel: el.closest('[role="group"]')?.getAttribute("aria-label") ?? null,
            })),
        );
        S.namedToolbarPage = await page.getByRole("toolbar", { name: "Page" }).count();
        S.namedGroupPage = await page.getByRole("group", { name: "Page" }).count();
        S.oneRowTab = await tabWalk("before", 3);
        S.oneRowShiftTab = await tabWalk("toggle", 2, "Shift+Tab");
        await page.focus('[data-seat="before"]');
        await page.keyboard.press("Tab");
        S.oneRowArrows = await keys(["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "Home", "End", "ArrowLeft"]);
        await page.screenshot({ path: `${shots}/${engineName}-one-row.png`, clip: { x: 0, y: 0, width: 1280, height: 200 } });

        // 2. The second row mounts: per-frame plate height.
        const showRows = await frames("show", 900);
        S.showFrames = summarize(showRows);
        S.showFramesHead = showRows.slice(0, 24);
        await page.waitForTimeout(300);
        await page.screenshot({ path: `${shots}/${engineName}-two-rows.png`, clip: { x: 0, y: 0, width: 1280, height: 200 } });
        S.twoRowStops = await stops();
        S.toolbarCount = await page.evaluate(() => document.querySelectorAll('.two-row-dock [role="toolbar"]').length);
        S.twoRowTab = await tabWalk("before", 4);
        S.twoRowShiftTab = await tabWalk("toggle", 3, "Shift+Tab");
        // Arrows in the first row stop at its end; arrows in the second stay in it.
        await page.focus('[data-seat="Menu"]');
        S.firstRowEnd = await keys(["ArrowRight", "ArrowDown"]);
        await page.focus('[data-seat="before"]');
        await page.keyboard.press("Tab");
        await page.keyboard.press("Tab");
        S.secondRowArrows = await keys(["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowLeft", "Home", "ArrowLeft", "ArrowUp"]);

        // 3. The second row leaves: per-frame plate height; inert while it leaves.
        const hideRows = await frames("hide", 900);
        S.hideFrames = summarize(hideRows);
        S.hideFramesHead = hideRows.slice(0, 24);
        // The first row is read in the frame the flag is set, before Vue patches.
        S.inertWhileLeaving = hideRows.slice(1).filter((r) => r.secondH !== null).every((r) => r.secondInert === true);
        S.afterHideStops = await stops();
        S.afterHideTab = await tabWalk("before", 3);

        // 4. A reversal mid-flight turns in place.
        await page.evaluate(() => window.__ask2.setSecond(true));
        await page.waitForTimeout(90);
        const turnRows = await frames("hide", 700);
        S.reversal = summarize(turnRows);
        await page.waitForTimeout(200);

        // 5. THE QUESTION: a script's focus on a seat that is not its row's stop.
        // The stop is the seat with aria-current ("Schools and districts").
        const q = {};
        q.stopsBefore = await stops();
        await page.focus('[data-seat="drawer-last"]');
        q.sync = await page.evaluate(() => {
            const menu = document.querySelector('[data-seat="Menu"]');
            menu.focus();
            return {
                active: document.activeElement?.getAttribute("data-seat"),
                menuTabIndex: menu.tabIndex,
                currentTabIndex: document.querySelector('[data-seat="Schools and districts"]').tabIndex,
            };
        });
        await page.waitForTimeout(400);
        q.after400ms = await stops();
        q.tabFromMenu = (await keys(["Tab"]))[0];
        q.shiftTabBack = (await keys(["Shift+Tab"]))[0];
        // The same with a seat before the stop: Tab from it reaches the stop of the same row.
        await page.focus('[data-seat="drawer-last"]');
        await page.evaluate(() => document.querySelector('[data-seat="Statewide"]').focus());
        q.statewideStops = await stops();
        q.tabFromStatewide = (await keys(["Tab"]))[0];
        // A script's focus on a seat after the stop: Shift+Tab from it reaches the stop.
        await page.focus('[data-seat="drawer-last"]');
        await page.evaluate(() => document.querySelector('[data-seat="Menu"]').focus());
        q.stopsWhenMenuFocused = await stops();
        q.shiftTabFromMenu = (await keys(["Shift+Tab"]))[0];
        // Once focus has left, the next syncRoving puts the stop back on aria-current.
        await page.focus('[data-seat="drawer-last"]');
        await page.evaluate(() => window.__ask2.setCount(0));
        await page.waitForTimeout(100);
        q.afterMutationFocusOutside = await stops();
        await page.evaluate(() => window.__ask2.setCount(2));
        await page.waitForTimeout(100);
        // A mutation in the row while the script's seat holds focus runs syncRoving.
        await page.focus('[data-seat="drawer-last"]');
        await page.evaluate(() => document.querySelector('[data-seat="Menu"]').focus());
        await page.evaluate(() => window.__ask2.setCount(0));
        await page.waitForTimeout(100);
        q.afterChildListMutation = await stops();
        await page.evaluate(() => window.__ask2.setCount(2));
        await page.waitForTimeout(100);
        // An arrow key moves the stop at once.
        await page.focus('[data-seat="drawer-last"]');
        await page.evaluate(() => document.querySelector('[data-seat="Find"]').focus());
        await page.keyboard.press("ArrowRight");
        q.afterArrow = await stops();
        q.afterArrowActive = await active();
        // A pointer press on a seat that changes nothing else (Chromium focuses a button
        // on press; WebKit does not).
        await page.focus('[data-seat="drawer-last"]');
        await page.click('[data-seat="Find"]');
        q.afterClickActive = await active();
        q.afterClickStops = await stops();
        // Atlas's way at 11.3.1: write the row's stop, then focus. Shift+Tab from the seat
        // then leaves the row, and Shift+Tab from the page comes back to it.
        await page.focus('[data-seat="drawer-last"]');
        q.workaround = await page.evaluate(() => {
            const seat = document.querySelector('[data-seat="Menu"]');
            for (const el of seat.parentElement.querySelectorAll(":scope > [data-glass-dock-seat]")) {
                el.tabIndex = el === seat ? 0 : -1;
            }
            seat.focus();
            return document.activeElement?.getAttribute("data-seat");
        });
        await page.waitForTimeout(300);
        q.workaroundStops = await stops();
        q.workaroundShiftTab = (await keys(["Shift+Tab"]))[0];
        await page.focus('[data-seat="toggle"]');
        q.workaroundBackFromPage = (await keys(["Shift+Tab"]))[0];
        // A mutation in the row while the seat holds focus keeps it (the focused rule).
        await page.evaluate(() => document.querySelector('[data-seat="Menu"]').focus());
        await page.evaluate(() => window.__ask2.setCount(0));
        await page.waitForTimeout(100);
        q.workaroundAfterMutation = await stops();
        await page.evaluate(() => window.__ask2.setCount(2));
        await page.waitForTimeout(100);
        // Put the stop back on the current seat for the next readings.
        await page.evaluate(() => document.querySelector('[data-seat="before"]').focus());
        // While the second row is leaving it is inert, and a script's focus does not land.
        await page.evaluate(() => window.__ask2.setSecond(true));
        await page.waitForTimeout(500);
        q.leaving = await page.evaluate(
            () =>
                new Promise((resolve) => {
                    document.querySelector('[data-seat="drawer-last"]').focus();
                    window.__ask2.setSecond(false);
                    requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                            const map = document.querySelector('[data-seat="Map"]');
                            map?.focus();
                            resolve({
                                mapPresent: !!map,
                                inert: document.querySelector(".two-row-dock__second")?.inert ?? null,
                                active: document.activeElement?.getAttribute("data-seat"),
                            });
                        }),
                    );
                }),
        );
        await page.waitForTimeout(600);
        // Focus inside the second row when it starts to leave: inert drops it.
        await page.evaluate(() => window.__ask2.setSecond(true));
        await page.waitForTimeout(500);
        await page.focus('[data-seat="Map"]');
        q.focusInLeavingRow = await page.evaluate(
            () =>
                new Promise((resolve) => {
                    window.__ask2.setSecond(false);
                    requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                            const a = document.activeElement;
                            resolve({ active: a?.getAttribute("data-seat") ?? a?.tagName ?? null });
                        }),
                    );
                }),
        );
        await page.waitForTimeout(600);
        q.unmounted = await page.evaluate(() => ({ mapPresent: !!document.querySelector('[data-seat="Map"]') }));
        // A folded dock: its run is inert, so a script's focus on its seat does not land.
        await page.focus('[data-seat="drawer-last"]');
        q.folded = await page.evaluate(() => {
            const dock = document.querySelector(".folded-dock");
            const seat = document.querySelector('[data-seat="F2"]');
            seat.focus();
            return {
                folded: dock.classList.contains("collapsed"),
                runInert: dock.querySelector(".dock-run").inert,
                active: document.activeElement?.getAttribute("data-seat"),
                tabIndexes: [...dock.querySelectorAll("[data-seat]")].map((el) => `${el.getAttribute("data-seat")}:${el.tabIndex}`),
            };
        });
        S.question = q;
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}

writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.steps, null, 1).slice(0, 200));
