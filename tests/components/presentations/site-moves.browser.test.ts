// What the sites that moved to 12.0.0 found, read in a browser: a disabled Button's words on its
// own plate, a Popover wider than 21rem by `--overlay-inline-cap`, and a Card that is no taller
// for a FadingScroll in it.

import type { Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engine, engineName, type Built } from "./harness";

declare const fixture: { mount(dark: boolean): void };
let built: Built;
let browser: Browser;

beforeAll(async () => {
    built = await buildPage(false, "./site-moves.fixture.ts");
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

it(`${engineName}: reads as the sites expect, in dark`, async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => fixture.mount(true));
        await page.waitForTimeout(300);

        // The words' ink laid on the plate under them, both as the browser paints them.
        const ratio = await page.evaluate(() => {
            const button = document.querySelector<HTMLElement>("#off-primary")!;
            const ink = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true })!;
            const painted = (...fills: string[]) => {
                ink.clearRect(0, 0, 1, 1);
                for (const fill of fills) {
                    ink.fillStyle = fill;
                    ink.fillRect(0, 0, 1, 1);
                }
                return [...ink.getImageData(0, 0, 1, 1).data].slice(0, 3);
            };
            const light = (rgb: number[]) => {
                const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
                return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const style = getComputedStyle(button);
            const plate = [getComputedStyle(document.body).backgroundColor, style.backgroundColor];
            const [a, b] = [light(painted(...plate)), light(painted(...plate, style.color))];
            return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        });
        expect(ratio, "a disabled primary Button's words").toBeGreaterThan(3);

        const wide = (id: string) => page.evaluate((s) => document.querySelector<HTMLElement>(s)!.offsetWidth, id);
        for (const [id, width] of [["plain", 336], ["wide", 672]] as const) {
            await page.click(`#open-${id}`);
            await page.waitForSelector(`.pop-${id}`);
            expect(await wide(`.pop-${id}`), `the ${id} Popover`).toBe(width);
            await page.keyboard.press("Escape");
            await page.waitForSelector(`.pop-${id}`, { state: "detached" });
        }

        const tall = (id: string) => page.evaluate((s) => document.querySelector<HTMLElement>(s)!.offsetHeight, id);
        expect(await tall("#card-fade"), "a Card with a FadingScroll").toBe(await tall("#card-plain"));
    } finally {
        await context.close();
    }
}, 60_000);
