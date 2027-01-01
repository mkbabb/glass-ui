// The plate of a menu whose button has a long name, in a phone's window, in a REAL ENGINE.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Fixture = { fixture: { mount(): void } };

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-menu-room.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(() => (window as unknown as Fixture).fixture.mount());
    await page.waitForTimeout(600);
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it("a menu is no wider than the window's room, whatever its button is called", async () => {
    await page.click("[data-more]");
    await page.waitForTimeout(900);
    const [plate, close] = await page.evaluate(() => [".grow-plate", ".grow-head__close"].map((s) => document.querySelector(s)!.getBoundingClientRect().toJSON() as DOMRect));
    expect(plate!.left).toBeGreaterThanOrEqual(15.5);
    expect(plate!.right).toBeLessThanOrEqual(344.5);
    expect(close!.right).toBeLessThanOrEqual(plate!.right + 0.5);
}, 30_000);
