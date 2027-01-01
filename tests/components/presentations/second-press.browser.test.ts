// A second quick press where a plate has grown over its button chooses nothing in it, by touch and by
// mouse, 120 and 300 ms after the first. Once the plate is half a second old the same place is the
// plate's, a slide from the press that opened it chooses, and so does a key at once. Real presses, in
// the engine `GLASS_BROWSER` names.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import type { Kind } from "./second-press.fixture";
import { buildPage, launch, type Built } from "./harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "./second-press.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

const PLATE = ':is([data-slot="select-content"], [data-slot="popover-content"], [data-slot="menu-content"], [data-slot="dialog-content"], [data-slot="sheet-content"])[data-state="open"]';
const chosen = (page: Page) => page.evaluate(() => [...(window as any).fixture.said.chosen] as string[]);
async function on(kind: Kind, touch: boolean, body: (page: Page, at: { x: number; y: number }) => Promise<void>, reducedMotion: "reduce" | "no-preference" = "no-preference"): Promise<void> {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: touch, reducedMotion });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate((k) => (window as any).fixture.mount(k), kind);
        await page.waitForTimeout(400);
        const box = (await page.locator("[data-press]").boundingBox())!;
        await body(page, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
    } finally {
        await context.close();
    }
}

it.each(["select", "popover", "menu", "dialog", "sheet"] as const)("%s", async (kind) => {
    for (const touch of [true, false]) {
        const press = (page: Page, { x, y }: { x: number; y: number }) => (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
        for (const gap of [120, 300])
            await on(kind, touch, async (page, at) => {
                await press(page, at);
                await page.waitForTimeout(gap);
                await press(page, at);
                await page.waitForTimeout(900);
                expect(await chosen(page), `${touch ? "touch" : "mouse"} ${gap}`).toEqual([]);
                // A Dialog's button only opens it, so the second press does nothing; any other part's closes it.
                expect(await page.locator(PLATE).count(), `${touch ? "touch" : "mouse"} ${gap}, open`).toBe(kind === "dialog" || kind === "sheet" ? 1 : 0);
            });
        // Elsewhere in the plate a press counts from the start, and on the same spot after half a second.
        await on(kind, touch, async (page, at) => {
            await press(page, at);
            await page.waitForTimeout(300);
            await press(page, { x: at.x, y: at.y + 100 });
            await page.waitForTimeout(50);
            expect(await chosen(page)).toHaveLength(1);
        });
        if (kind !== "menu")
            await on(kind, touch, async (page, at) => {
                await press(page, at);
                await page.waitForTimeout(700);
                await press(page, { x: at.x, y: at.y });
                await page.waitForTimeout(50);
                expect(await chosen(page)).toHaveLength(1);
            });
    }
}, 90_000);

it.each([["card", "no-preference"], ["card", "reduce"], ["card-in-place", "no-preference"], ["card-in-place", "reduce"]] as const)("an enlarged %s, motion %s", async (kind, motion) => {
    for (const [gap, count] of [[120, 0], [300, 0], [700, 1]] as const)
        await on(kind, true, async (page, { x, y }) => {
            await page.touchscreen.tap(x, y);
            await page.waitForTimeout(gap);
            await page.touchscreen.tap(x, y);
            await page.waitForTimeout(600);
            expect(await chosen(page), `${gap}`).toHaveLength(count);
            expect(await page.locator('#card[data-state="expanded"]').count(), `${gap}, open`).toBe(1);
        }, motion);
}, 60_000);

it("a slide from the press that opens a list, and a key, choose at once", async () => {
    await on("select", false, async (page, { x, y }) => {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.waitForTimeout(200);
        const row = (await page.locator('[role="option"][data-row="2020"]').boundingBox())!;
        await page.mouse.move(x, row.y + row.height / 2, { steps: 4 });
        await page.mouse.up();
        await page.waitForTimeout(50);
        expect(await chosen(page)).toEqual(["2020"]);
    });
    await on("select", false, async (page) => {
        await page.focus("[data-press]");
        await page.keyboard.press("Enter");
        await page.waitForTimeout(120);
        await page.keyboard.press("ArrowUp");
        // The list hands the focus on in a task of its own.
        await page.waitForTimeout(40);
        await page.keyboard.press("Enter");
        await page.waitForTimeout(50);
        expect(await chosen(page)).toEqual(["2022"]);
    });
}, 30_000);
