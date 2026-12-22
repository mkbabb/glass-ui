// Build seat round 4, readings only: each cell prints a B4 line and asserts only its own set-up.
import { expect, test, type Page } from "@playwright/test";

const say = (...a: unknown[]) => console.log("B4", ...a);
type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
const SUMMARY = '[data-witness="summary"]';

// ── row 2: what the keyboard meets after Escape and a hover ──────────────────────────

const state = (page: Page) =>
    page.evaluate(() => {
        const at = document.activeElement as HTMLElement | null;
        const d = document.querySelector(".glass-dock");
        const run = document.querySelector<HTMLElement>(".dock-run");
        return {
            open: d?.classList.contains("expanded") ?? false,
            at: at?.getAttribute("data-witness") ?? at?.getAttribute("aria-label") ?? at?.tagName ?? null,
            inDock: !!at && !!d?.contains(at),
            ring: at ? at.matches(":focus-visible") : false,
            tips: [...document.querySelectorAll("[data-tip]")]
                .filter((el) => el.getClientRects().length > 0)
                .map((el) => el.getAttribute("data-tip")),
            run: run ? Math.round(run.scrollLeft) : null,
        };
    });

for (const screen of ["touch", "hover"] as const) {
    for (const key of ["none", "Tab", "Shift+Tab"] as const) {
        test.describe(`b4a · 390 · ${screen} · Escape, a hover, then ${key}`, () => {
            test.use({ viewport: { width: 390, height: 844 }, hasTouch: screen === "touch" });
            test(`b4a ${screen} ${key}`, async ({ page }, info) => {
                await page.goto("/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored&tips=1");
                await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
                await page.locator('[data-witness="Edit contour"]').waitFor();
                await page.evaluate(() => document.fonts.ready);
                await page.mouse.move(4, 700);
                await page.waitForTimeout(300);
                const dock = page.locator(".glass-dock");
                await expect(dock).toHaveClass(/collapsed/);
                const s = mid(await rect(page, SUMMARY));
                if (screen === "touch") await page.touchscreen.tap(s.x, s.y);
                else await page.mouse.click(s.x, s.y);
                await page.waitForTimeout(1300);
                await expect(dock, "the press expanded the dock").toHaveClass(/expanded/);
                await page.locator('[data-witness="Equation"]').focus();
                await page.keyboard.press("Escape");
                await page.waitForTimeout(1300);
                await expect(dock, "Escape collapsed the dock").toHaveClass(/collapsed/);
                const folded = await state(page);
                await page.mouse.move(4, 700);
                await page.waitForTimeout(300);
                await page.mouse.move(s.x, s.y, { steps: 3 });
                await page.waitForTimeout(1000);
                const hovered = await state(page);
                const reads: Record<string, unknown> = { folded, hovered };
                if (key !== "none") {
                    await page.keyboard.press(key);
                    await page.waitForTimeout(300);
                    reads.key = await state(page);
                    await page.waitForTimeout(900);
                    reads.later = await state(page);
                    await page.keyboard.press(key);
                    await page.waitForTimeout(300);
                    reads.key2 = await state(page);
                }
                say("tab", info.project.name, screen, key, JSON.stringify(reads));
            });
        });
    }
}

// ── row 3: rests the run reaches by its own glide (the round-3 critic's cells) ───────

async function scrollScene(page: Page, width: number, n: number): Promise<void> {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(900);
}

const restOf = (page: Page) =>
    page.locator(".dock-run").evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')];
        const gaps = seats.map((s) => {
            const r = s.getBoundingClientRect();
            return r.width > 0 ? Math.abs((r.left + r.right) / 2 - centre) : Infinity;
        });
        const i = gaps.indexOf(Math.min(...gaps));
        return { offset: el.scrollLeft, centred: i };
    });

const growFrames = (page: Page, seat: number, count = 10) =>
    page.evaluate(
        ({ seat, count }) =>
            new Promise<number[]>((resolve) => {
                const el = document.querySelector<HTMLElement>(".dock-run")!;
                (window as unknown as { __grow: (i: number) => void }).__grow(seat);
                const out: number[] = [];
                const tick = () =>
                    requestAnimationFrame(() =>
                        setTimeout(() => {
                            out.push(el.scrollLeft);
                            if (out.length < count) tick();
                            else resolve(out);
                        }, 0),
                    );
                tick();
            }),
        { seat, count },
    );

for (const width of [390, 393]) {
    for (const how of ["key1", "key2", "press", "wheel"] as const) {
        test(`b4b ${how} (${width})`, async ({ page }, info) => {
            await scrollScene(page, width, 20);
            const run = page.locator(".dock-run");
            if (how === "key1" || how === "key2") {
                await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
                await page.waitForTimeout(500);
                const r = await restOf(page);
                await page.locator(`[data-witness="seat-${r.centred}"]`).focus();
                await page.waitForTimeout(600);
                await page.keyboard.press("ArrowRight");
                if (how === "key2") {
                    await page.waitForTimeout(80);
                    await page.keyboard.press("ArrowRight");
                }
            } else if (how === "press") {
                const cut = await run.evaluate((el) => {
                    const port = el.getBoundingClientRect();
                    return { x: port.right - 6, y: (port.top + port.bottom) / 2 };
                });
                await page.mouse.click(cut.x, cut.y);
            } else {
                const p = mid(await rect(page, ".dock-run"));
                await page.mouse.move(p.x, p.y);
                await page.mouse.wheel(150, 0);
                await page.waitForTimeout(1500);
                await page.mouse.move(4, 4);
                await page.waitForTimeout(300);
            }
            await page.waitForTimeout(1500);
            const before = await restOf(page);
            const frames = await growFrames(page, 2);
            await page.waitForTimeout(300);
            const after = await restOf(page);
            const kept = after.centred === before.centred;
            say("glide", how, width, info.project.name, kept ? "kept" : "MOVED", JSON.stringify({ before, after, frames: [...new Set(frames)] }));
        });
    }
}
