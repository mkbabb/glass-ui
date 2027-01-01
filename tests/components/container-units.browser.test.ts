// A text that changes beside a Slider, a Deck or a depth scene moves none of them, at rest or under
// the hand, and none is wider than its box. In Chromium a grid measures its content at the width of
// its longest word, and a part that only travels by its container's width kept that width: a knob
// at 80 % was drawn at 6.

import { expect, it } from "vitest";
import { buildPage, launch } from "./presentations/harness";

it("keeps every travel and every width when a text beside it changes", async () => {
    const built = await buildPage(false, "../container-units.fixture.ts");
    const browser = await launch();
    try {
        const page = await browser.newPage({ viewport: { width: 1700, height: 1600 } });
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: `${built.bundle};fixture.mount()` });
        await page.waitForTimeout(300);
        const ask = <T>(call: string): Promise<T> => page.evaluate(`fixture.${call}`) as Promise<T>;
        const before = await ask<Record<string, string>>("travels()");
        expect(Object.entries(before).filter(([, at]) => at === "none"), "every part has its sheet").toEqual([]);
        expect.soft(await ask("off('least')"), "a vertical knob in a box with a least height").toBeLessThan(2);
        for (const words of ["Remind me to plug in the car at night", "Remind"]) {
            await ask(`say("${words}")`);
            await page.waitForTimeout(300);
            expect.soft(await ask("travels()"), words).toEqual(before);
            const { "fit-none": box, ...parts } = await ask<Record<string, number>>("widths()");
            expect.soft(parts, `as wide as their box: ${words}`).toEqual({ "fit-slider": box, "fit-deck": box, "fit-caption": box });
        }

        // The words say the value, so they change as the knob is dragged and its body floats.
        const track = (await page.locator("#knob .slider-track").boundingBox())!;
        const to = (part: number) => page.mouse.move(track.x + part * track.width, track.y + track.height / 2, { steps: 3 });
        await to(0.8);
        await page.mouse.down();
        for (const part of [0.7, 0.5, 0.3]) {
            await to(part);
            await page.waitForTimeout(250);
            expect.soft([await ask("afloat()"), await ask("off('knob')")], `dragged to ${part}`).toEqual([true, 0]);
        }
        await page.mouse.up();

        const tall = (await page.locator("#columns .slider-track").boundingBox())!;
        await page.mouse.move(tall.x + tall.width / 2, tall.y + 0.25 * tall.height);
        await page.mouse.down();
        await page.mouse.move(tall.x + tall.width / 2, tall.y + 0.5 * tall.height, { steps: 4 });
        await page.waitForTimeout(250);
        const value = Number(await page.locator("#columns [role=slider]").getAttribute("aria-valuenow"));
        expect.soft(Math.abs(value - 50), `dragged to its middle in text columns: ${value}`).toBeLessThan(3);
        await page.mouse.up();
    } finally {
        await browser.close();
    }
}, 180_000);
