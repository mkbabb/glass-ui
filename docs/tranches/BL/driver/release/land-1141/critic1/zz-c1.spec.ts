// Untracked critic readings (round 1). Prints C1 lines; asserts only its set-up.
import { expect, test, type Page } from "@playwright/test";
const log = (...p: unknown[]) => console.log(["C1", ...p].join(" | "));
const run = (page: Page) => page.locator(".dock-run");
async function scene(page: Page, width: number, n: number, current?: number, rtl = false): Promise<void> {
    await page.setViewportSize({ width, height: 844 });
    if (rtl) await page.addInitScript(() => document.addEventListener("DOMContentLoaded", () => (document.documentElement.dir = "rtl")));
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}${current === undefined ? "" : `&current=${current}`}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(1000);
}
const read = (page: Page, i: number) =>
    run(page).evaluate((el, i) => {
        const p = el.getBoundingClientRect();
        const r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
        const off = (r.left + r.right) / 2 - (p.left + p.width / 2);
        const max = el.scrollWidth - el.clientWidth;
        const cut = r.left < p.left - 0.5 || r.right > p.right + 0.5;
        return `offset ${el.scrollLeft} of ${max}, seat ${i} off centre ${off.toFixed(1)} ${cut ? "CUT" : "whole"}`;
    }, i);
const grow = (page: Page, i: number) => page.evaluate((i) => (window as unknown as { __grow: (i: number) => void }).__grow(i), i);

for (const [from, to] of [[844, 390], [932, 430], [1024, 768], [430, 390], [320, 390]] as const)
    for (const c of ["start", "end"] as const)
        test(`rotation ${from} to ${to}, the current seat near the ${c}`, async ({ page }) => {
            const n = 40;
            // the farthest seat from the end that still shares it at `from`
            const k = Math.floor((from / 2 - 28) / 48) - 1;
            const i = c === "start" ? k : n - 1 - k;
            await scene(page, from, n, i);
            const before = await read(page, i);
            await page.setViewportSize({ width: to, height: 844 });
            await page.waitForTimeout(900);
            log(`rotation ${from}>${to} ${c}`, before, "=>", await read(page, i));
        });

for (const c of ["start", "end"] as const)
    test(`the current seat itself widens near the ${c}`, async ({ page }) => {
        const i = c === "start" ? 2 : 17;
        await scene(page, 390, 20, i);
        const before = await read(page, i);
        await grow(page, i);
        await page.waitForTimeout(600);
        log(`current widens ${c}`, before, "=>", await read(page, i));
    });

test("seat 2 widens while a press is held, then lifts", async ({ page }) => {
    await scene(page, 390, 20);
    await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
    await page.waitForTimeout(600);
    const b = (await page.locator('[data-witness="seat-10"]').boundingBox())!;
    const before = await read(page, 10);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(200);
    await grow(page, 2);
    await page.waitForTimeout(300);
    const held = await read(page, 10);
    await page.mouse.up();
    await page.waitForTimeout(700);
    log("grow under a held press", before, "=> held", held, "=> lifted", await read(page, 10));
});

test("rtl: a run at rest, seat 2 widens", async ({ page }) => {
    await scene(page, 390, 20, undefined, true);
    await run(page).evaluate((el) => el.scrollTo({ left: -300, behavior: "instant" }));
    await page.waitForTimeout(600);
    const before = await read(page, 10);
    await grow(page, 2);
    await page.waitForTimeout(400);
    log("rtl grow", before, "=>", await read(page, 10));
});
test("setup", async ({ page }) => { await scene(page, 390, 20); expect(await run(page).count()).toBe(1); });
for (const [n, i] of [[12, 4], [12, 7], [20, 7]] as const)
    test(`narrowing in two steps, ${n} seats, current ${i}`, async ({ page }) => {
        const mid = n === 12 ? 560 : 900;
        await scene(page, 1440, n, i);
        await page.setViewportSize({ width: mid, height: 844 });
        await page.waitForTimeout(900);
        const at = await read(page, i);
        await page.setViewportSize({ width: 390, height: 844 });
        await page.waitForTimeout(900);
        log(`narrowing 1440>${mid}>390 n=${n}`, at, "=>", await read(page, i));
    });
