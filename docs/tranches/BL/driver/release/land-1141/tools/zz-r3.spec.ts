// Untracked readings: where a run with a focused seat rests after a resize, over widths, seats,
// the current seat and how the focus came. Prints a line a case; two trees' lines are compared.
import { test, type Page } from "@playwright/test";
const at = (page: Page, i: number) => page.evaluate((i) => { const el = document.querySelector<HTMLElement>(".dock-run")!; const p = el.getBoundingClientRect(), r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect(); return `${Math.round(el.scrollLeft)}/${el.scrollWidth - el.clientWidth} off ${Math.round((r.left + r.right) / 2 - p.left - p.width / 2)}${r.left < p.left - 0.5 || r.right > p.right + 0.5 ? " CUT" : ""}`; }, i);
const cur = (process.env.R3_CUR ?? "none,5,20").split(",");
for (const [from, to] of [[844, 390], [932, 430], [390, 844]] as const)
    for (const c of cur)
        test(`focus sweep ${from}>${to} current ${c}`, async ({ page }) => {
            test.setTimeout(240_000);
            for (const i of [3, 6, 33, 36]) for (const how of ["focus", "keys", "press", "left", "wheel", "grow"]) {
                await page.setViewportSize({ width: from, height: 844 });
                await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=40${c === "none" ? "" : `&current=${c}`}`);
                const seat = page.locator(`[data-witness="seat-${i}"]`);
                await seat.waitFor(); await page.waitForTimeout(500);
                if (how === "keys") {
                    const back = i < 20; await page.locator(`[data-witness="seat-${back ? i + 3 : i - 3}"]`).focus(); await page.waitForTimeout(500);
                    for (let k = 0; k < 3; k++) { await page.keyboard.press(back ? "ArrowLeft" : "ArrowRight"); await page.waitForTimeout(120); }
                } else if (how === "press") { await seat.click(); } else await seat.focus();
                await page.waitForTimeout(900);
                if (how === "left") { await page.evaluate(() => (document.activeElement as HTMLElement).blur()); await page.waitForTimeout(250); }
                if (how === "wheel") { await page.mouse.move(from / 2, 800); await page.mouse.wheel(i < 20 ? -150 : 150, 0); await page.waitForTimeout(700); }
                const a = await at(page, i);
                if (how === "grow") await page.evaluate((i) => (window as unknown as { __grow: (i: number) => void }).__grow(i > 20 ? 38 : 2), i);
                else await page.setViewportSize({ width: to, height: 844 });
                await page.waitForTimeout(400);
                console.log(`SW ${from}>${to} cur ${c} seat ${i} ${how}: ${a} => ${await at(page, i)}`);
            }
        });
