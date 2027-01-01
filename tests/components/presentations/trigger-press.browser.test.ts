// A second press on the button of an open panel closes it, with a mouse, wherever the press leaves the focus.
// WebKit gives a pressed button no focus: it goes to the nearest thing above it that takes some, here the page's main.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser } from "playwright";
import type { Kind } from "./clock.fixture";
import { buildPage, launch, type Built } from "./harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "./clock.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

it("a popover beside its button", async () => {
    const [kind, size]: [Kind, number] = ["plain", 200];
    const context = await browser.newContext({ viewport: { width: 1000, height: 900 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(([k, n]) => (window as any).fixture.mount(k, n), [kind, size] as const);
        await page.evaluate(() => document.querySelector("main")!.setAttribute("tabindex", "-1"));
        const open = () => page.evaluate(() => (window as any).fixture.open.it as boolean);
        const seen: boolean[] = [];
        for (let i = 0; i < 4; i++) {
            await page.mouse.move(60, 46);
            await page.mouse.down();
            await page.waitForTimeout(60);
            await page.mouse.up();
            await page.waitForTimeout(600);
            seen.push(await open());
        }
        expect(seen).toEqual([true, false, true, false]);
    } finally {
        await context.close();
    }
}, 30_000);
