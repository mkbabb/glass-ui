// A drag that starts in the frame of its press stays under the hand: the thumb is still
// travelling to the press then, and the grab is read from where it will stand. And a finger
// that lands while a mouse rests on the Slider keeps its grab until it lifts: its press lands
// on the root, since the floating body takes no pointer, and the thumb takes it from there.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../ui/slider/mouse-target.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

async function open(touch: boolean, run: (page: Page) => Promise<void>): Promise<void> {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: touch });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => {
            const { mount, HANDS } = (window as unknown as { fixture: { mount(d: boolean, s: unknown): void; HANDS: object } }).fixture;
            mount(false, HANDS);
        });
        await page.waitForTimeout(150);
        await run(page);
    } finally {
        await context.close();
    }
}

const values = (page: Page, id: string) =>
    page.locator(`#${id} [role="slider"]`).evaluateAll((all) => all.map((end) => Number(end.getAttribute("aria-valuenow"))));

describe("a Slider's press and drag", () => {
    it(`a move right after a press on the track carries on from the press, ${engineName}`, async () => {
        await open(false, async (page) => {
            const box = (await page.locator("#one .glass-slider").boundingBox())!;
            const y = box.y + box.height / 2;
            const at = box.x + box.width * 0.8;
            await page.mouse.move(at, y);
            await page.mouse.down();
            await page.mouse.move(at + 3, y);
            await page.waitForTimeout(40);
            const [first] = await values(page, "one");
            // Another part's rule for its own mark hid what a hand holds (`data-held`).
            expect(await page.locator("#one .glass-slider").isVisible()).toBe(true);
            expect(first).toBeGreaterThanOrEqual(80);
            expect(first).toBeLessThanOrEqual(86);
            await page.mouse.move(at - 22, y);
            await page.waitForTimeout(300);
            const thumb = (await page.locator("#one .slider-thumb").boundingBox())!;
            expect(Math.abs(thumb.x + thumb.width / 2 - (at - 22))).toBeLessThan(2);
            await page.mouse.up();
        });
    });

    // Playwright drags a finger over Chromium's protocol alone.
    it.runIf(engineName === "chromium")("a finger keeps its grab while a mouse rests on the Slider", async () => {
        await open(true, async (page) => {
            const client = await page.context().newCDPSession(page);
            const box = (await page.locator("#one .glass-slider").boundingBox())!;
            const y = box.y + box.height / 2;
            const thumb = (await page.locator("#one .slider-thumb").boundingBox())!;
            const x = thumb.x + thumb.width / 2;
            await page.mouse.move(box.x + box.width * 0.6, y);
            await page.mouse.move(box.x + box.width * 0.62, y);
            await page.waitForTimeout(500);
            const touch = (type: string, tx?: number) =>
                client.send("Input.dispatchTouchEvent", { type: type as "touchStart", touchPoints: tx === undefined ? [] : [{ x: tx, y }] });
            await touch("touchStart", x);
            for (let i = 1; i <= 10; i++) {
                await touch("touchMove", x + i * 8);
                await page.waitForTimeout(16);
            }
            await page.waitForTimeout(250);
            const held = await page.evaluate(() => [...(window as unknown as { said: string[] }).said]);
            const [value] = await values(page, "one");
            await touch("touchEnd");
            await page.waitForTimeout(50);
            expect(held).toEqual(["grab"]);
            expect(value).toBeGreaterThan(50);
            expect(await page.evaluate(() => (window as unknown as { said: string[] }).said)).toEqual(["grab", "commit", "release"]);
        });
    });
});
