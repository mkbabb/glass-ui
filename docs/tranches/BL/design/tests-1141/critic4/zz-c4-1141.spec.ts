// Untracked critic readings (round 4). Prints C4 lines; asserts only its own set-up.
import { expect, test, type Page } from "@playwright/test";

const log = (...parts: unknown[]) => console.log(["C4", ...parts].join(" | "));

// ── Row 3: rests that end with no scroll and no glide's landing ─────────────────────
const run = (page: Page) => page.locator(".dock-run");

async function scrollScene(page: Page, width: number, n = 20): Promise<void> {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(900);
}

const restOf = (page: Page) =>
    run(page).evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')];
        const gaps = seats.map((s) => {
            const r = s.getBoundingClientRect();
            return r.width > 0 ? Math.abs((r.left + r.right) / 2 - centre) : Infinity;
        });
        return { offset: el.scrollLeft, centred: gaps.indexOf(Math.min(...gaps)) };
    });

/** Grow seat 2 and read the run's offset in each of the next 12 frames. */
const growFrames = (page: Page) =>
    page.evaluate(
        () =>
            new Promise<number[]>((resolve) => {
                const el = document.querySelector<HTMLElement>(".dock-run")!;
                (window as unknown as { __grow: (i: number) => void }).__grow(2);
                const out: number[] = [];
                const tick = () =>
                    requestAnimationFrame(() =>
                        setTimeout(() => {
                            out.push(el.scrollLeft);
                            if (out.length < 12) tick();
                            else resolve(out);
                        }, 0),
                    );
                tick();
            }),
    );

async function afterGrow(page: Page, name: string, width: number, before: { offset: number; centred: number }) {
    const frames = await growFrames(page);
    await page.waitForTimeout(250);
    const after = await restOf(page);
    const moved = frames.filter((f) => Math.abs(f - after.offset) > 0.5).length;
    log(
        name,
        width,
        `before ${before.offset} seat ${before.centred}`,
        `after ${after.offset} seat ${after.centred}`,
        after.centred === before.centred ? "KEPT" : "MOVED",
        `frames ${[...new Set(frames)].join(",")}`,
        `away ${moved}`,
    );
}

for (const width of [390, 393]) {
    // A press held on a shown seat across the beat after the run's last scroll, then
    // released with no glide: `readRest` returns while the hand holds, and the lift
    // reads nothing.
    test(`c4 r3 press held across the read (${width})`, async ({ page }) => {
        await scrollScene(page, width);
        await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const at = await restOf(page);
        // A fresh scroll to the same rest's neighbour, then the press within the beat.
        const seat = page.locator(`[data-witness="seat-${at.centred}"]`);
        const b = (await seat.boundingBox())!;
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await run(page).evaluate((el) => el.scrollBy({ left: 48, behavior: "instant" }));
        await page.mouse.down();
        await page.waitForTimeout(400);
        await page.mouse.up();
        await page.waitForTimeout(600);
        const before = await restOf(page);
        await afterGrow(page, "press-held", width, before);
    });

    // A wheel in a key glide's tail, by one seat's pitch: the wheel stops the glide, the
    // run lands on a snap position, and `settle` finds it there, so no glide lands.
    test(`c4 r3 wheel in a glide's tail (${width})`, async ({ page }) => {
        await scrollScene(page, width);
        await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const from = (await restOf(page)).centred;
        const geo = await run(page).evaluate(
            (el, from) => {
                const port = el.getBoundingClientRect();
                const c = (i: number) => {
                    const r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
                    return el.scrollLeft + (r.left + r.right) / 2 - (port.left + port.width / 2);
                };
                return { t1: c(from + 1), t2: c(from + 2), y: (port.top + port.bottom) / 2, x: port.left + 20 };
            },
            from,
        );
        await page.mouse.move(geo.x, geo.y);
        await page.locator(`[data-witness="seat-${from}"]`).focus();
        await page.waitForTimeout(600);
        await page.keyboard.press("ArrowRight");
        // The glide's tail: the offset already at the target while the glide holds the snap.
        const tail = await page
            .waitForFunction(
                (t1) => {
                    const el = document.querySelector<HTMLElement>(".dock-run")!;
                    return Math.abs(el.scrollLeft - t1) < 1 && el.style.scrollSnapType === "none";
                },
                geo.t1,
                { timeout: 1500, polling: "raf" },
            )
            .then(() => true)
            .catch(() => false);
        await page.mouse.wheel(Math.round(geo.t2 - geo.t1), 0);
        const snap = await run(page).evaluate((el) => el.style.scrollSnapType || "(none set)");
        await page.waitForTimeout(1200);
        const before = await restOf(page);
        log("wheel-tail", width, `tail ${tail}`, `snap after wheel ${snap}`, `t1 ${geo.t1} t2 ${geo.t2}`);
        await afterGrow(page, "wheel-tail", width, before);
    });
}

// ── Row 2: what the keyboard meets after Escape and a hover ─────────────────────────
const SUMMARY = '[data-witness="summary"]';

async function openDock(page: Page, query: string) {
    await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="Edit contour"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
}

const where = (page: Page) =>
    page.evaluate(() => {
        const a = document.activeElement as HTMLElement | null;
        const name = a?.getAttribute("data-witness") ?? a?.getAttribute("aria-label") ?? a?.tagName ?? "none";
        const ring = !!a && a !== document.body && a.matches(":focus-visible");
        const tips = [...document.querySelectorAll("[data-tip]")]
            .filter((t) => t.getClientRects().length > 0)
            .map((t) => t.getAttribute("data-tip"));
        const dock = document.querySelector(".glass-dock")!;
        const open = dock.classList.contains("expanded");
        const inDock = !!a && dock.contains(a);
        return `${name}${ring ? " ring" : ""}${inDock ? " in-dock" : ""} tips[${tips.join(",")}] ${open ? "open" : "folded"}`;
    });

for (const touch of [true, false]) {
    for (const seat of ["anchored", "open"] as const) {
        test.describe(`c4 r2 ${touch ? "touch" : "hover"} seat=${seat}`, () => {
            test.use({ viewport: { width: 390, height: 844 }, hasTouch: touch });
            for (const key of ["Tab", "Shift+Tab"]) {
                test(`c4 r2 Escape, hover, then ${key} (${touch ? "touch" : "hover"}, ${seat})`, async ({ page }) => {
                    await openDock(page, `&seat=${seat}&tips=1`);
                    const dock = page.locator(".glass-dock");
                    const s = (await page.locator(SUMMARY).boundingBox())!;
                    if (touch) await page.touchscreen.tap(s.x + s.width / 2, s.y + s.height / 2);
                    else await page.mouse.click(s.x + s.width / 2, s.y + s.height / 2);
                    await page.waitForTimeout(1300);
                    await expect(dock).toHaveClass(/expanded/);
                    await page.mouse.move(4, 700);
                    await page.locator('[data-witness="Equation"]').focus();
                    await page.keyboard.press("Escape");
                    await page.waitForTimeout(1300);
                    await expect(dock).toHaveClass(/collapsed/);
                    const esc = await where(page);
                    const h = (await page.locator(SUMMARY).boundingBox())!;
                    await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2, { steps: 3 });
                    await page.waitForTimeout(1000);
                    const hovered = await where(page);
                    await page.keyboard.press(key);
                    await page.waitForTimeout(900);
                    const next = await where(page);
                    await page.keyboard.press(key);
                    await page.waitForTimeout(600);
                    const second = await where(page);
                    // The pointer leaves: the dock folds after its wait.
                    await page.mouse.move(4, 820, { steps: 3 });
                    await page.waitForTimeout(1500);
                    const left = await where(page);
                    log(
                        "keys",
                        touch ? "touch" : "hover",
                        seat,
                        key,
                        `escape: ${esc}`,
                        `hover+1s: ${hovered}`,
                        `next: ${next}`,
                        `second: ${second}`,
                        `left+1.5s: ${left}`,
                    );
                });
            }
            // The owned drop, then the pointer leaves with no key: the dock still folds.
            test(`c4 r2 Escape, hover, then leave (${touch ? "touch" : "hover"}, ${seat})`, async ({ page }) => {
                await openDock(page, `&seat=${seat}&tips=1`);
                const dock = page.locator(".glass-dock");
                const s = (await page.locator(SUMMARY).boundingBox())!;
                if (touch) await page.touchscreen.tap(s.x + s.width / 2, s.y + s.height / 2);
                else await page.mouse.click(s.x + s.width / 2, s.y + s.height / 2);
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/expanded/);
                await page.mouse.move(4, 700);
                await page.locator('[data-witness="Equation"]').focus();
                await page.keyboard.press("Escape");
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/collapsed/);
                const h = (await page.locator(SUMMARY).boundingBox())!;
                await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2, { steps: 3 });
                await page.waitForTimeout(700);
                const hovered = await where(page);
                await page.mouse.move(4, 820, { steps: 3 });
                const folds: string[] = [];
                for (const ms of [300, 600, 1200, 2500]) {
                    await page.waitForTimeout(ms - (folds.length ? [300, 600, 1200, 2500][folds.length - 1] : 0));
                    folds.push(`${ms}:${(await dock.getAttribute("class"))?.includes("expanded") ? "open" : "folded"}`);
                }
                log("leave", touch ? "touch" : "hover", seat, `hover+0.7s: ${hovered}`, `after leave ${folds.join(" ")}`);
            });
        });
    }
}

// ── Row 2's reach: a persistent face (keyframes' transport dock's shape) ───────────
test.describe("c4 r2p persistent face", () => {
    test.use({ viewport: { width: 1280, height: 800 } });
    test("c4 r2p Escape, then hover (persistent face)", async ({ page }) => {
        await page.goto(`/tests-visual/zz-c4/harness.html`);
        await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
        await page.locator('[data-witness="Play"]').waitFor();
        await page.mouse.move(4, 4);
        await page.waitForTimeout(400);
        const dock = page.locator(".glass-dock");
        const p = (await page.locator('[data-witness="Play"]').boundingBox())!;
        const box = (await dock.boundingBox())!;
        // Hover the plate beside Play to open it, then focus a seat of the full face.
        await page.mouse.move(box.x + box.width - 4, box.y + box.height / 2, { steps: 4 });
        await page.waitForTimeout(1200);
        const opened = (await dock.getAttribute("class"))?.includes("expanded");
        await page.mouse.move(4, 4, { steps: 3 });
        await page.locator('[data-witness="Reset"]').focus();
        await page.keyboard.press("Escape");
        await page.waitForTimeout(1300);
        const esc = await where(page);
        const b = (await dock.boundingBox())!;
        await page.mouse.move(b.x + b.width - 4, b.y + b.height / 2, { steps: 3 });
        await page.waitForTimeout(1000);
        const hovered = await where(page);
        log("persistent", `hover opened ${opened}`, `play at ${Math.round(p.x)}`, `escape: ${esc}`, `hover+1s: ${hovered}`);
    });
});
