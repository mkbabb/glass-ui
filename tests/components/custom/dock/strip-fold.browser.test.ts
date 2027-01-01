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

it("a folded strip in a dock has no field's line or fill, and its line back with more contrast", async () => {
    const built = await buildPage(false, "../custom/dock/strip-fold.fixture.ts");
    const browser = await launch();
    try {
        for (const contrast of ["no-preference", "more"] as const) {
            const page = await browser.newPage({ viewport: { width: 390, height: 300 }, contrast });
            await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
            await page.addScriptTag({ content: built.bundle });
            await page.evaluate(() => (window as unknown as { fixture: { mountTabs(): void } }).fixture.mountTabs());
            await page.waitForSelector(".segmented-tabs__trigger");
            const [line, fill] = await page.locator(".segmented-tabs__trigger").evaluate((el) => [getComputedStyle(el).borderTopColor, getComputedStyle(el).backgroundColor]);
            expect(line === "rgba(0, 0, 0, 0)", `${contrast}: ${line}`).toBe(contrast === "no-preference");
            expect(fill).toBe("rgba(0, 0, 0, 0)");
            await page.close();
        }
    } finally {
        await browser.close();
    }
}, 180_000);
