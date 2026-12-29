// The tab strip on /navigation/tabs by press and by keyboard: one tab stop, the arrows move
// the focus and choose, Home and End jump, and a vertical strip answers on its own axis.

import { expect, test } from "@playwright/test";

for (const [orientation, next] of [
    ["Horizontal", "ArrowRight"],
    ["Vertical", "ArrowDown"],
] as const) {
    test(`a ${orientation.toLowerCase()} strip is chosen by a press and by the keys`, async ({
        page,
    }) => {
        await page.goto("/navigation/tabs", { waitUntil: "networkidle" });
        await page.getByRole("radio", { name: orientation, exact: true }).or(
            page.getByRole("button", { name: orientation, exact: true }),
        ).first().click();
        const strips = page.locator(".segmented-tabs[aria-label='View']");
        const strip = strips.and(page.locator(`[aria-orientation="${orientation.toLowerCase()}"]`));
        // The story swaps one strip for the other; wait for the one that leaves.
        await expect(strip).toBeVisible();
        await expect(strips).toHaveCount(1);
        const tabs = strip.locator(".segmented-tab");
        const last = (await tabs.count()) - 1;

        await tabs.nth(1).click();
        await expect(tabs.nth(1)).toHaveAttribute("data-active", "");
        expect(
            await tabs.evaluateAll((els) => els.filter((e) => (e as HTMLElement).tabIndex === 0).length),
        ).toBe(1);

        await tabs.nth(0).click();
        await page.keyboard.press(next);
        await expect(tabs.nth(1)).toBeFocused();
        await expect(tabs.nth(1)).toHaveAttribute("data-active", "");
        await page.keyboard.press("End");
        await expect(tabs.nth(last)).toBeFocused();
        await page.keyboard.press("Home");
        await expect(tabs.nth(0)).toBeFocused();
        await expect(tabs.nth(0)).toHaveAttribute("data-active", "");
    });
}
