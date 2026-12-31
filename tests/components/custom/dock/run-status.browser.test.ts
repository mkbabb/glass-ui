// One press on a dock's seat is spoken once, by the dock that holds the seat, with the name
// the seat ends with. A dock inside another dock's seat spoke through both, and each named
// the seat before the page's handler had renamed it: a press on Play said "Play" twice while
// the seat read Pause. A press is a mouse's, held as a hand holds one, a finger's tap, or a
// key. Read off the docks' own status nodes. A REAL ENGINE, because the order of a press's
// focus, its click and the page's patch is the engine's own. Light and dark, at 1440 with a
// mouse and at 390 with a finger, with and without Reduce Motion, in the engine
// `GLASS_BROWSER` names.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, CELLS, cellName, launch, type Built } from "../../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../custom/dock/run-status.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

/** What the docks said while `act` ran and for 200 ms after it. */
async function said(page: Page, act: () => Promise<void>): Promise<string[]> {
    await page.evaluate(() => void ((window as unknown as { said: string[] }).said.length = 0));
    await act();
    await page.waitForTimeout(200);
    return page.evaluate(() => [...(window as unknown as { said: string[] }).said]);
}

describe("a dock names the seat a press ends on, once", () => {
    for (const cell of CELLS)
        it(cellName(cell), async () => {
            const touch = cell.width === 390;
            const context = await browser.newContext({
                colorScheme: cell.scheme,
                reducedMotion: cell.motion,
                viewport: { width: cell.width, height: 844 },
                hasTouch: touch,
            });
            try {
                const page = await context.newPage();
                await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
                await page.addScriptTag({ content: built.bundle });
                const mount = async () => {
                    await page.evaluate((dark) => {
                        document.body.replaceChildren();
                        (window as unknown as { fixture: { mount(d: boolean): void } }).fixture.mount(dark);
                    }, cell.scheme === "dark");
                    await page.waitForTimeout(400);
                };
                await mount();
                const press = (id: string) => async () => {
                    if (touch) return page.tap(`#${id}`);
                    const box = (await page.locator(`#${id}`).boundingBox())!;
                    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
                    await page.mouse.down();
                    await page.waitForTimeout(120);
                    await page.mouse.up();
                };
                expect(await said(page, press("play")), "a press in the inner dock").toEqual(["inner: Pause"]);
                expect(await said(page, press("play")), "the press after it").toEqual(["inner: Play"]);
                expect(await said(page, press("next")), "a seat that keeps its name").toEqual(["inner: Next"]);
                await page.evaluate(() => (document.activeElement as HTMLElement).blur());
                expect(await said(page, () => page.locator("#play").focus()), "the focus on a seat").toEqual(["inner: Play"]);
                expect(await said(page, () => page.keyboard.press("Enter")), "a key's press").toEqual(["inner: Pause"]);
                expect(await said(page, () => page.keyboard.press("ArrowRight")), "a key's move").toEqual(["inner: Next"]);
                expect(await said(page, press("leave")), "a seat that leaves").toEqual([]);
                // The focus left with that seat, so the docks soon fold: a fresh page for the last press.
                await mount();
                expect(await said(page, press("next")), "a press before one in the outer dock").toEqual(["inner: Next"]);
                // The press outside the inner dock folds it, and it hands the focus to its folded face.
                expect(await said(page, press("mute")), "a press in the outer dock").toEqual(["outer: Unmute"]);
            } finally {
                await context.close();
            }
        }, 60_000);
});
