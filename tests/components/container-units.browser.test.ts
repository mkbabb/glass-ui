// A text that changes beside a Slider, a Deck or a depth scene moves none of them. In Chromium
// a grid measures its content at the width of its longest word, and a part that only travels by
// its container's width kept that width: a knob at 80 % was drawn at 6.

import { expect, it } from "vitest";
import { buildPage, launch } from "./presentations/harness";

it("keeps every travel where it was when a text beside it changes", async () => {
    const built = await buildPage(false, "../container-units.fixture.ts");
    const browser = await launch();
    try {
        const page = await browser.newPage({ viewport: { width: 1440, height: 1400 } });
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: `${built.bundle};fixture.mount()` });
        await page.waitForTimeout(300);
        const read = () => page.evaluate("fixture.travels()") as Promise<Record<string, string>>;
        const before = await read();
        expect(Object.entries(before).filter(([, at]) => at === "none"), "every part has its sheet").toEqual([]);
        for (const words of ["Remind me to plug in the car at night", "Remind"]) {
            await page.evaluate((text) => (window as any).fixture.say(text), words);
            await page.waitForTimeout(300);
            expect(await read(), words).toEqual(before);
        }
    } finally {
        await browser.close();
    }
}, 180_000);
