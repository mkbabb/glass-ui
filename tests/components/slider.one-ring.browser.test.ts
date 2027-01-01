// A range reached with Tab shows one ring, round the knob the keys move: none round its
// track, at rest, in the expanded view and under forced colours. A Slider with one value
// rings its track, and a range that draws no knob rings its track and the focused end.

import type { Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch, type Built } from "./presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../slider.range.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

const ONE_RING = {
    range: [["first"], ["second"]],
    "range at rest": [["first"], ["second"]],
    "no knobs": [["track", "first"], ["track", "second"]],
    "one value": [["track"]],
};

it.each(["none", "active"] as const)("one ring on a range, forced colours %s", async (forcedColors) => {
    const context = await browser.newContext({ viewport: { width: 800, height: 600 }, forcedColors });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: `${built.bundle};fixture.mount()` });
        const seen: Record<string, string[][]> = {};
        for (const [name, ends] of Object.entries(ONE_RING)) {
            seen[name] = [];
            for (const _ of ends) {
                await page.keyboard.press("Tab");
                await page.waitForTimeout(350);
                seen[name].push(
                    await page.evaluate((id) => {
                        const root = document.getElementById(id)!;
                        const ringed = (el: Element) => {
                            const s = getComputedStyle(el);
                            return s.outlineStyle === "solid" && parseFloat(s.outlineWidth) > 0 && !/, 0\)$|^transparent$/.test(s.outlineColor);
                        };
                        const parts = [root.querySelector(".slider-track")!, ...root.querySelectorAll(".slider-thumb")];
                        return ["track", "first", "second"].filter((_, i) => parts[i] && ringed(parts[i]));
                    }, name),
                );
            }
        }
        expect(seen).toEqual(ONE_RING);
    } finally {
        await context.close();
    }
});
