// A Select in a frame on a phone, its button at 81% of the reader's window, or at 94%. Down a tall figure the
// list opens above it, whole. Near the figure's top the figure has 80px above the button and the
// window 90 below it, two rows: the list lies over the button, with all the height of the strip.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser } from "playwright";
import { buildPage, launch, record, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "../select/framed.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

async function open(frameHeight: number, button: number, share = 0.81) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><body style="margin:0;padding:1000px 0"><iframe style="display:block;border:0;width:390px;height:${frameHeight}px"></iframe></body>`);
        const frame = page.frames()[1]!;
        await frame.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await frame.addScriptTag({ content: built.bundle });
        await frame.evaluate((top) => (window as any).fixture.mount(top, 13), button);
        await page.evaluate((to) => scrollTo(0, to), 1000 + button - 844 * share);
        await frame.locator("[role=combobox]").tap();
        await frame.waitForSelector("[data-slot=select-content]:not([data-seating])");
        await page.waitForTimeout(600);
        return await frame.evaluate(() => {
            const at = (s: string) => {
                const { top, bottom, height } = document.querySelector(s)!.getBoundingClientRect();
                return { top, bottom, height };
            };
            const off = parent.document.querySelector("iframe")!.getBoundingClientRect().top;
            return { list: at("[data-slot=select-content]"), button: at("[role=combobox]"), chosen: at('[role=option][data-state="checked"]'), foot: Math.min(innerHeight, 844 - off) };
        });
    } finally {
        await context.close();
    }
}

it("takes the side with room, or all the height there is where neither side has any", async () => {
    const [deep, top, low] = [await open(1200, 700), await open(1200, 100), await open(1200, 100, 0.94)];
    await record("framed", { deep, top, low });
    expect(deep.list.height).toBeCloseTo(320, 0);
    expect(deep.button.top - deep.list.bottom).toBeCloseTo(4, 0);
    // From 16px under the figure's top to 16px over the window's foot, and never past it.
    for (const { list, foot } of [top, low]) {
        expect(list.top).toBeCloseTo(16, 0);
        expect(Math.abs(foot - list.bottom - 16)).toBeLessThan(1);
    }
    expect(top.list.height).toBeGreaterThan(220);
    expect(top.chosen.top).toBeGreaterThanOrEqual(top.list.top);
    expect(top.chosen.bottom).toBeLessThanOrEqual(top.list.bottom);
}, 60_000);
