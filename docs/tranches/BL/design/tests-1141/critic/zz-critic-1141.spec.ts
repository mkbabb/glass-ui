// Untracked critic readings for the two 11.4.1 rows. Prints CRIT lines; asserts only its
// own set-up.
import { expect, test, type Page } from "@playwright/test";

type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
const EDIT = '[data-witness="Edit contour"]';
const SUMMARY = '[data-witness="summary"]';

async function openEdge(page: Page, query = ""): Promise<void> {
    await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator(EDIT).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
    await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
}

const state = (page: Page) =>
    page.evaluate(() => {
        const d = document.querySelector(".glass-dock")!;
        const a = document.activeElement as HTMLElement | null;
        const w = window as unknown as { __opened?: boolean; __outs?: string[] };
        return {
            posture: d.classList.contains("expanded") ? "expanded" : d.classList.contains("collapsed") ? "collapsed" : "?",
            active: a ? (a.getAttribute("aria-label") ?? a.getAttribute("data-witness") ?? a.tagName) : "null",
            opened: w.__opened,
            outs: w.__outs,
            media: `hover:${matchMedia("(hover: hover)").matches} dark:${matchMedia("(prefers-color-scheme: dark)").matches} reduce:${matchMedia("(prefers-reduced-motion: reduce)").matches}`,
        };
    });

// C1: Escape, then a mouse hover, with no touch press before it. Does the hover-open drop
// focus held on the folded face to <body>, and does that fold the dock?
for (const ctx of ["mouse", "touch"] as const) {
    for (const arm of ["as-is", "blur"] as const) {
        test.describe(`crit1 · escape then hover · ${ctx} · ${arm}`, () => {
            test.use({ viewport: { width: 390, height: 844 }, hasTouch: ctx === "touch" });
            test(`crit1 · escape then hover (${ctx}, ${arm})`, async ({ page }, info) => {
                await openEdge(page);
                const dock = page.locator(".glass-dock");
                const s = mid(await rect(page, SUMMARY));
                if (ctx === "touch") await page.touchscreen.tap(s.x, s.y);
                else await page.mouse.move(s.x, s.y, { steps: 3 });
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/expanded/);
                await page.locator('[data-witness="Equation"]').focus();
                await page.keyboard.press("Escape");
                await page.mouse.move(4, 700);
                await page.waitForTimeout(1300);
                await expect(dock).toHaveClass(/collapsed/);
                const afterEscape = await state(page);
                if (arm === "blur") await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
                await dock.evaluate((el) => {
                    const w = window as unknown as { __opened?: boolean; __outs?: string[] };
                    w.__opened = false;
                    w.__outs = [];
                    new MutationObserver(() => {
                        if (el.classList.contains("expanded")) w.__opened = true;
                    }).observe(el, { attributes: true, attributeFilter: ["class"] });
                    el.addEventListener("focusout", (e) => {
                        const t = e.target as HTMLElement;
                        const r = e.relatedTarget as HTMLElement | null;
                        w.__outs!.push(`${t.getAttribute("aria-label") ?? t.tagName}->${r ? (r.getAttribute("aria-label") ?? r.tagName) : "null"}`);
                    });
                });
                const h = mid(await rect(page, SUMMARY));
                await page.mouse.move(h.x, h.y, { steps: 3 });
                await page.waitForTimeout(250);
                const at250 = await state(page);
                await page.waitForTimeout(750);
                const at1000 = await state(page);
                console.log(
                    `CRIT1 ${info.project.name} ${ctx} ${arm} | escape: ${JSON.stringify(afterEscape)} | +250: ${JSON.stringify(at250)} | +1000: ${JSON.stringify(at1000)}`,
                );
            });
        });
    }
}

// C2: the scroll scene's geometry and the restated clauses at forced offsets.
for (const [width, n] of [
    [390, 20],
    [1440, 60],
] as const) {
    test(`crit2 · the scroll scene's re-snap and the restated clauses (${width})`, async ({ page }, info) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
        await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
        await page.locator('[data-witness="seat-0"]').waitFor();
        await page.waitForTimeout(600);
        const run = page.locator(".dock-run");
        const read = () =>
            run.evaluate((el) => {
                const port = el.getBoundingClientRect();
                const centre = port.left + port.width / 2;
                const seats = [...el.querySelectorAll('[data-witness^="seat-"]')].map((s) => s.getBoundingClientRect());
                const d = seats.map((r) => Math.abs((r.left + r.right) / 2 - centre));
                const off = Math.min(...d);
                const cs = getComputedStyle(el);
                const max = el.scrollWidth - el.clientWidth;
                const pos = seats.map((r) => Math.round(Math.min(max, Math.max(0, el.scrollLeft + (r.left + r.right) / 2 - centre))));
                return {
                    offset: el.scrollLeft,
                    client: el.clientWidth,
                    pad: `${cs.scrollPaddingLeft}/${cs.scrollPaddingRight}`,
                    align: getComputedStyle(el.querySelector('[data-witness="seat-5"]')!.closest(".dock-run > *") ?? el).scrollSnapAlign,
                    pitch: seats[4].left - seats[3].left,
                    off,
                    centred: d.indexOf(off),
                    sharedZero: pos.filter((p) => p === 0).length,
                    pos: pos.slice(0, 12).join(","),
                };
            });
        await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(400);
        const before = await read();
        const at = before.offset;
        await page.evaluate(() => (window as unknown as { __grow: () => void }).__grow());
        await page.waitForTimeout(400);
        const after = await read();
        const verdict = (r: typeof after) =>
            `offset ${r.offset} centred-seat ${r.centred} off ${r.off.toFixed(2)} | restated: centred ${r.off <= 1} above ${r.offset > at - r.pitch} | original ${r.offset >= at}`;
        const lines = [`before ${JSON.stringify(before)}`, `after ${JSON.stringify(after)}`, `grow: ${verdict(after)}`];
        for (const force of [0, 24, after.offset - after.pitch]) {
            await run.evaluate((el, v) => el.scrollTo({ left: v, behavior: "instant" }), force);
            await page.waitForTimeout(400);
            lines.push(`forced ${force}: ${verdict(await read())}`);
        }
        console.log(`CRIT2 ${info.project.name} ${width}\n  ${lines.join("\n  ")}`);
    });
}

// C3: the restated D-1 hover cell's whole sequence (seats=4, the CDP swipe, Escape), then
// the hover, with focus left on the folded face (as-is) or blurred first: the dock's
// posture 1 s after the hover.
for (const arm of ["as-is", "blur"] as const) {
    test.describe(`crit3 · D-1 hover sequence · ${arm}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`crit3 · swipe, Escape, hover (${arm})`, async ({ page, browserName }, info) => {
            test.skip(browserName !== "chromium", "a CDP touch swipe");
            await openEdge(page, "&seats=4");
            const dock = page.locator(".glass-dock");
            const s = mid(await rect(page, SUMMARY));
            await page.touchscreen.tap(s.x, s.y);
            await page.waitForTimeout(1300);
            await expect(dock).toHaveClass(/expanded/);
            const cdp = await page.context().newCDPSession(page);
            const q = mid(await rect(page, '[data-witness="Equation"]'));
            const at = (dy: number) => [{ x: q.x, y: q.y + dy, id: 1 }];
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
            for (let i = 1; i <= 8; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(i * 8) });
                await page.waitForTimeout(16);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await page.waitForTimeout(400);
            await page.locator('[data-witness="Equation"]').focus();
            await page.keyboard.press("Escape");
            await page.waitForTimeout(1300);
            await expect(dock).toHaveClass(/collapsed/);
            const afterEscape = await state(page);
            if (arm === "blur") await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
            await page.mouse.move(4, 700);
            const h = mid(await rect(page, SUMMARY));
            await page.mouse.move(h.x, h.y, { steps: 3 });
            await page.waitForTimeout(1000);
            console.log(`CRIT3 ${info.project.name} ${arm} | escape: ${JSON.stringify(afterEscape)} | +1000: ${JSON.stringify(await state(page))}`);
        });
    });
}
