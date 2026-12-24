// Untracked critic readings (round 2). Prints C2 lines; asserts nothing but its set-up.
import { test, type Page } from "@playwright/test";
type W = { __current: (i: number) => void; __grow: (i: number) => void };
const run = (page: Page) => page.locator(".dock-run");
const at = (page: Page, i: number) => run(page).evaluate((el, i) => {
    const p = el.getBoundingClientRect(), r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
    const f = document.activeElement?.getAttribute("data-witness") ?? "none";
    return `${Math.round(el.scrollLeft)}/${el.scrollWidth - el.clientWidth} seat ${i} off ${Math.round((r.left + r.right) / 2 - p.left - p.width / 2)} ${r.left < p.left - 0.5 || r.right > p.right + 0.5 ? "CUT" : "whole"} focus ${f}`;
}, i);
async function open(page: Page, width: number, current?: number) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=40${current === undefined ? "" : `&current=${current}`}`);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(900);
}
const focus = async (page: Page, i: number) => { await page.locator(`[data-witness="seat-${i}"]`).focus(); await page.waitForTimeout(800); };
async function turn(page: Page, name: string, i: number, to = 390) {
    const a = await at(page, i);
    await page.setViewportSize({ width: to, height: 844 });
    await page.waitForTimeout(600);
    console.log(`C2 | ${name} | ${a} => ${await at(page, i)}`);
}
for (const [name, cur, from, key, times] of [
    ["no current, keys to seat 6 at the start", undefined, 0, "ArrowRight", 6],
    ["no current, keys from 12 back to 6", undefined, 12, "ArrowLeft", 6],
    ["current 20, keys from 12 back to 6", 20, 12, "ArrowLeft", 6],
    ["no current, keys to seat 33 at the end", undefined, 27, "ArrowRight", 6],
    ["current 20, keys to seat 33 at the end", 20, 27, "ArrowRight", 6],
    ["current 5, keys to seat 7 at the start", 5, 0, "ArrowRight", 7],
    ["current 5, End", 5, 5, "End", 1],
    ["current 34, End from 34", 34, 34, "End", 1],
] as const)
    test(name, async ({ page }) => {
        await open(page, 844, cur);
        await focus(page, from);
        for (let i = 0; i < times; i++) { await page.keyboard.press(key); await page.waitForTimeout(350); }
        await page.waitForTimeout(900);
        const seat = key === "End" ? 39 : key === "ArrowLeft" ? from - times : from + times;
        await turn(page, name, seat);
    });
for (const [name, cur, i] of [["no current, focus 7", undefined, 7], ["no current, focus 32", undefined, 32]] as const)
    test(name, async ({ page }) => { await open(page, 844, cur); if (i > 20) { await run(page).evaluate((e) => e.scrollTo({ left: 1e5, behavior: "instant" })); await page.waitForTimeout(500); } await focus(page, i); await turn(page, name, i); });
for (const i of [0, 7, 20])
    test(`no current, opens, seat ${i}`, async ({ page }) => { await open(page, 844); if (i === 20) { await focus(page, 20); } await turn(page, `no current, opens, seat ${i}`, i); });
test("a wheel left at the start, current 5", async ({ page }) => {
    await open(page, 844, 5);
    const b = (await run(page).boundingBox())!;
    await page.mouse.move(b.x + 60, b.y + b.height / 2); await page.mouse.wheel(-200, 0); await page.waitForTimeout(700);
    await turn(page, "a wheel left at the start, current 5", 5);
});
test("mark removed then a rotation", async ({ page }) => {
    await open(page, 844, 5);
    await page.evaluate(() => (window as unknown as W).__current(99)); await page.waitForTimeout(600);
    await turn(page, "mark removed then a rotation", 5);
});
test("mark moves during a held press", async ({ page }) => {
    await open(page, 844, 3);
    const s = (await page.locator('[data-witness="seat-2"]').boundingBox())!;
    await page.mouse.move(s.x + s.width / 2, s.y + s.height / 2); await page.mouse.down(); await page.waitForTimeout(300);
    await page.evaluate(() => (window as unknown as W).__current(5)); await page.waitForTimeout(400); await page.mouse.up(); await page.waitForTimeout(600);
    await turn(page, "mark moves during a held press", 5);
});
test("mark moves and the turn follows at once", async ({ page }) => {
    await open(page, 844, 3);
    await page.evaluate(() => (window as unknown as W).__current(5));
    await turn(page, "mark moves and the turn follows at once", 5);
});
test("mark moves mid glide, then a turn", async ({ page }) => {
    await open(page, 844, 3);
    await page.evaluate(() => (window as unknown as W).__current(25)); await page.waitForTimeout(120);
    await page.evaluate(() => (window as unknown as W).__current(12)); await page.waitForTimeout(1200);
    await turn(page, "mark moves mid glide, then a turn", 12);
});
test("steps", async ({ page }) => {
    await open(page, 844, 5);
    for (const w of [700, 560, 430, 844, 390]) await turn(page, `steps to ${w}`, 5, w);
});

// The focused seat shares the run's start or end with others, and the run is not on its current seat.
for (const [from, to] of [[844, 390], [932, 430]] as const)
    for (const [name, cur, start, key, times] of [
        ["no current, keys back to 7", undefined, 12, "ArrowLeft", 5],
        ["current 20, keys back to 7", 20, 12, "ArrowLeft", 5],
        ["no current, keys on to 32", undefined, 27, "ArrowRight", 5],
        ["current 20, keys on to 32", 20, 27, "ArrowRight", 5],
        ["no current, a press then keys on to 32", undefined, 28, "press", 4],
    ] as const)
        test(`focus ${from} ${to} ${name}`, async ({ page }) => {
            await open(page, from, cur);
            if (key === "press") {
                await run(page).evaluate((e) => e.scrollTo({ left: 1000, behavior: "instant" })); await page.waitForTimeout(500);
                await page.locator(`[data-witness="seat-${start}"]`).click(); await page.waitForTimeout(700);
            } else await focus(page, start);
            for (let i = 0; i < times; i++) { await page.keyboard.press(key === "press" ? "ArrowRight" : key); await page.waitForTimeout(350); }
            await page.waitForTimeout(900);
            await turn(page, `focus ${from}>${to} ${name}`, key === "ArrowLeft" ? start - times : start + times, to);
        });
