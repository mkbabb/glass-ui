// What glass does on the ground it is given, read from the page's pixels: a press moves a glass
// Button as far as a hover did, and glass on a Card's own picture blurs that picture.
//
// `GLASS_BROWSER=webkit` runs it in Playwright's WebKit, which paints no backdrop filter: there
// the picture's half reads the declared filter alone.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engine, engineName, type Built } from "../presentations/harness";

declare const fixture: { mount(dark: boolean): void };
let built: Built;
let browser: Browser;

beforeAll(async () => {
    built = await buildPage(false, "../button/ground.fixture.ts");
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

/** The pixels of one row of the page, each in oklab, times 100. */
async function row(page: Page, x: number, y: number, width: number): Promise<number[][]> {
    const shot = (await page.screenshot({ clip: { x: Math.round(x), y: Math.round(y), width, height: 1 } })).toString("base64");
    return page.evaluate(async (data) => {
        const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
        const ink = new OffscreenCanvas(image.width, 1).getContext("2d")!;
        ink.drawImage(image, 0, 0);
        const bytes = ink.getImageData(0, 0, image.width, 1).data;
        return Array.from({ length: image.width }, (_, i) => {
            const [r, g, b] = [0, 1, 2].map((k) => bytes[i * 4 + k]! / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
            const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
            const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
            const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
            return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s].map((v) => v * 100);
        });
    }, shot);
}

it.each(["light", "dark"] as const)("%s: a press moves a glass Button as its hover did, and a picture in a Card is blurred", async (colorScheme) => {
    const context = await browser.newContext({ viewport: { width: 1000, height: 480 }, colorScheme });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate((dark) => fixture.mount(dark), colorScheme === "dark");

        const short: string[] = [];
        for (const button of await page.locator("[data-step]").all()) {
            const box = (await button.boundingBox())!;
            const plate = async () => {
                await page.waitForTimeout(230);
                return (await row(page, box.x + 20, box.y + box.height / 2, 1))[0]!;
            };
            const apart = (a: number[], b: number[]) => Math.hypot(...a.map((v, i) => v - b[i]!));
            await page.mouse.move(999, 479);
            const rest = await plate();
            await page.mouse.move(box.x + 45, box.y + 10);
            const hover = await plate();
            await page.mouse.down();
            const held = await plate();
            await page.mouse.up();
            const [step, press] = [apart(rest, hover), apart(hover, held)];
            // Up to 2.4 in oklab is under what an eye takes for a press. The layer is laid on in sRGB
            // and the hover mixed in oklab, and one that is on has less way left to go, so the second
            // step reads up to a quarter less than the first.
            if (press < 3.5 || press < step * 0.7) short.push(`${await button.getAttribute("data-step")}: hover ${step.toFixed(1)}, press ${press.toFixed(1)}`);
        }
        expect(short).toEqual([]);

        const swing = (pixels: number[][]) => Math.max(...pixels.map(([l]) => l!)) - Math.min(...pixels.map(([l]) => l!));
        const picture = (await page.locator("[data-picture]").boundingBox())!;
        const sharp = swing(await row(page, picture.x + 220, picture.y + 75, 60));
        for (const glass of await page.locator("[data-on-picture]").all()) {
            expect(await glass.evaluate((e) => getComputedStyle(e).backdropFilter)).toContain("blur(");
            const box = (await glass.boundingBox())!;
            const through = swing(await row(page, box.x + 12, box.y + 5, Math.floor(box.width) - 24));
            if (engineName === "chromium") expect(through).toBeLessThan(sharp * 0.25);
        }
    } finally {
        await context.close();
    }
}, 60_000);
