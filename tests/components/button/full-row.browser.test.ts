// An icon Button keeps its size in a row that is full, and takes a width the site sets.

import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser } from "playwright";
import { buildPage, engineName, launch, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../button/full-row.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it(`${engineName}: an icon Button is not squeezed`, async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><meta name=viewport content="width=device-width"><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as unknown as { fixture: { mount(): void } }).fixture.mount());
        const box = (id: string) =>
            page.locator(`#${id}`).evaluate((el) => {
                const { width, height } = el.getBoundingClientRect();
                return { width, height };
            });
        const full = await box("full");
        expect(full.width).toBe(full.height);
        expect(full.width).toBeGreaterThanOrEqual(44);
        expect((await box("own")).width).toBe(28);
    } finally {
        await context.close();
    }
}, 60_000);
