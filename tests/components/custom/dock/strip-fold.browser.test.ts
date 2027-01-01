// A strip that folds in a dock as the page loads raises no "ResizeObserver loop" error. The dock
// began to watch the new seat inside the strip's own delivery, where the browser cannot tell it
// of a size before the next frame. A REAL ENGINE, since only one delivers sizes.

import { expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

it("a strip that folds in a dock raises no ResizeObserver loop", async () => {
    const built = await buildPage(false, "../custom/dock/strip-fold.fixture.ts");
    const browser = await launch();
    try {
        const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as unknown as { fixture: { mount(): void } }).fixture.mount());
        await page.waitForSelector("#one");
        await page.waitForTimeout(400);
        expect(await page.evaluate(() => (window as unknown as { loops: number }).loops)).toBe(0);
        // The seat it folded to is the run's: whole in the dock, and watched.
        const held = await page.evaluate(() => {
            const [seat, dock] = ["#one", ".glass-dock"].map((s) => document.querySelector(s)!.getBoundingClientRect());
            return seat!.left >= dock!.left && seat!.right <= dock!.right;
        });
        expect(held).toBe(true);
    } finally {
        await browser.close();
    }
}, 180_000);
