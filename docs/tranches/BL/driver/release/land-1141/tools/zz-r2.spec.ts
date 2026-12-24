// Untracked readings: where a run rests after a resize, over current seats, widths and how it
// came to rest. Prints a line a case; the two trees' lines are then compared.
import { test, type Page } from "@playwright/test";
const at = (page: Page, i: number) => page.evaluate((i) => { const el = document.querySelector<HTMLElement>(".dock-run")!; const p = el.getBoundingClientRect(), r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect(); return `${Math.round(el.scrollLeft)}/${el.scrollWidth - el.clientWidth} seat ${i} off ${Math.round((r.left + r.right) / 2 - p.left - p.width / 2)}`; }, i);
for (const [from, to] of [[844, 390], [932, 430], [390, 844], [1024, 600], [430, 390]] as const)
    for (const i of [2, 5, 9, 20, 33, 37])
        test(`sweep ${from}>${to} current ${i}`, async ({ page }) => {
            for (const how of ["opens", "mark", "home", "wheel", "back"]) {
                await page.setViewportSize({ width: from, height: 844 });
                const open = how === "mark" ? (i < 20 ? i + 2 : i - 2) : i;
                await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=40&current=${open}`);
                await page.locator('[data-witness="seat-0"]').waitFor();
                await page.waitForTimeout(700);
                if (how === "mark") { await page.evaluate((i) => (window as unknown as { __current: (i: number) => void }).__current(i), i); await page.waitForTimeout(900); }
                if (how === "home") { await page.locator('[data-witness="seat-15"]').focus(); await page.waitForTimeout(700); await page.keyboard.press("Home"); await page.waitForTimeout(1000); }
                if (how === "wheel") { await page.mouse.move(from / 2, 800); await page.mouse.wheel(250, 0); await page.waitForTimeout(900); }
                const a = await at(page, i);
                await page.setViewportSize({ width: to, height: 844 });
                await page.waitForTimeout(500);
                let b = await at(page, i);
                if (how === "back") { await page.setViewportSize({ width: from, height: 844 }); await page.waitForTimeout(500); b += " back " + (await at(page, i)); }
                console.log(`SW ${from}>${to} ${i} ${how}: ${a} => ${b}`);
            }
        });
