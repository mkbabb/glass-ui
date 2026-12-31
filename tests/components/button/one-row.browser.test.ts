// A Button and a ToggleGroup item of one row are the height of their size whatever stands
// beside the word: an Avatar, a picture or an icon takes the block pad's room, as it did
// before there was one. A label that wraps keeps the pad, and a column and a pad of the
// site's own keep their room round the part.

import type { Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../button/one-row.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it(`${engineName}: what a one-row control holds does not grow it`, async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as unknown as { fixture: { mount(): void } }).fixture.mount());
        await page.waitForTimeout(150);
        const read = await page.evaluate(() =>
            Object.fromEntries(
                [...document.querySelectorAll<HTMLElement>("main button")].map((el) => {
                    const part = el.querySelector("svg, img, .avatar")?.getBoundingClientRect();
                    const box = el.getBoundingClientRect();
                    const label = el.querySelector("span:not([class])")?.getBoundingClientRect();
                    return [el.id, { height: box.height, above: part ? part.top - box.top : 0, gap: part && label ? label.top - part.bottom : 0 }];
                }),
            ),
        );
        for (const kind of ["button", "item"]) {
            const at = (name: string) => read[`${kind} ${name}`]!;
            expect(at("word").height, `${kind}: a word`).toBe(40);
            // An Avatar is 40 px and the control's border is outside it.
            expect(at("avatar").height, `${kind}: an Avatar`).toBeLessThanOrEqual(42);
            expect(at("picture").height, `${kind}: a picture`).toBe(40);
            expect(at("icon").height, `${kind}: an icon`).toBe(40);
            expect(at("wrapped").height, `${kind}: a label that wraps`).toBeGreaterThan(40);
            expect(at("column").above, `${kind}: a column's pad`).toBeGreaterThanOrEqual(6);
            expect(at("column").gap, `${kind}: a column's gap`).toBeGreaterThanOrEqual(4);
            expect(at("padded").above, `${kind}: a pad of the site's own`).toBeGreaterThanOrEqual(12);
        }
    } finally {
        await context.close();
    }
}, 60_000);
