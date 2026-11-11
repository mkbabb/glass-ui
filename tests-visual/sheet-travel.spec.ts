// GS-04 (U/OW glass-shell): the sheet's slide travel is a CSS length, so a floating
// inset sheet starts wholly off screen; a plain side sheet packs its content at the top;
// the ✕ takes a press over its whole face.
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, variant: string): Promise<void> {
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=gs-sheet&variant=${variant}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
}

test("an inset right sheet with --sheet-travel clearing its inset opens from wholly off screen", async ({ page }) => {
    await open(page, "inset");
    const first = await page.evaluate(
        () =>
            new Promise<{ left: number; vw: number; translate: string } | null>((resolve) => {
                (window as unknown as { __open: (v: boolean) => void }).__open(true);
                const tick = () => {
                    const el = document.querySelector<HTMLElement>('[data-witness="sheet"]');
                    if (!el) return requestAnimationFrame(tick);
                    const r = el.getBoundingClientRect();
                    resolve({ left: r.left, vw: document.documentElement.clientWidth, translate: getComputedStyle(el).translate });
                };
                requestAnimationFrame(tick);
            }),
    );
    expect(first).not.toBeNull();
    expect(first!.left, `first frame left ${first!.left} (translate ${first!.translate})`).toBeGreaterThanOrEqual(first!.vw);
    // And it arrives: at rest it sits at its 20px inset.
    await page.waitForTimeout(900);
    const rest = await page.locator('[data-witness="sheet"]').evaluate((el) => ({ right: el.getBoundingClientRect().right, vw: document.documentElement.clientWidth }));
    expect(Math.abs(rest.vw - rest.right - 20)).toBeLessThanOrEqual(1);
});

test("a plain right sheet taller than its content packs it at the top; the ✕ takes the press", async ({ page }) => {
    await open(page, "tall");
    await page.evaluate(() => (window as unknown as { __open: (v: boolean) => void }).__open(true));
    await page.waitForTimeout(900);
    // Force the sheet 200px taller than its content.
    await page.evaluate(() => {
        const el = document.querySelector<HTMLElement>('[data-witness="sheet"]')!;
        const region = el.querySelector<HTMLElement>('[data-slot="sheet-content-region"]')!;
        el.style.setProperty("--gs-tall", `${el.offsetHeight + 200}px`);
        void region.offsetHeight;
    });
    const g = await page.evaluate(() => {
        const el = document.querySelector<HTMLElement>('[data-witness="sheet"]')!;
        const region = el.querySelector<HTMLElement>('[data-slot="sheet-content-region"]')!;
        const first = el.querySelector<HTMLElement>('[data-witness="first"]')!.getBoundingClientRect();
        const last = el.querySelector<HTMLElement>('[data-witness="last"]')!.getBoundingClientRect();
        const r = region.getBoundingClientRect();
        const sheet = el.getBoundingClientRect();
        const close = el.querySelector<HTMLElement>('[data-slot="dialog-close"]')!;
        const c = close.getBoundingClientRect();
        const hit = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2);
        return {
            firstGap: first.top - r.top,
            spareBelow: sheet.bottom - last.bottom,
            rows: getComputedStyle(el).gridTemplateRows,
            hitIsClose: !!hit && (hit === close || close.contains(hit)),
        };
    });
    expect(Math.abs(g.firstGap), `first child ${g.firstGap}px from the region top (rows ${g.rows})`).toBeLessThanOrEqual(1);
    expect(g.spareBelow).toBeGreaterThanOrEqual(190);
    expect(g.hitIsClose, "elementFromPoint at the ✕ centre").toBe(true);
});
