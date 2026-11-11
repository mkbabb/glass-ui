// GS-05 (U/OW glass-shell): a pill SegmentedTabs inside a dock draws no track; the dock
// is the track and selection is the gliding indicator, never a weight change. A toggle
// moves no box.
import { expect, test } from "@playwright/test";

test("a segmented strip in a 52px dock: no track, a 36px capsule indicator, weight 500, no box moves", async ({ page }) => {
    await page.goto("/tests-visual/b7-shape/harness.html?scene=gs-segmented&theme=dark");
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(300);
    const read = () =>
        page.evaluate(() => {
            const seg = document.querySelector<HTMLElement>('[data-witness="seg"] .segmented-tabs, [data-witness="seg"].segmented-tabs')!;
            const cs = getComputedStyle(seg);
            const ind = seg.querySelector<HTMLElement>(".segmented-indicator")!.getBoundingClientRect();
            const tabs = [...seg.querySelectorAll<HTMLElement>(".segmented-tab")].map((t) => {
                const b = t.getBoundingClientRect();
                const c = getComputedStyle(t);
                return { x: b.left, w: b.width, weight: c.fontWeight, size: c.fontSize };
            });
            const label = document.querySelector<HTMLElement>('[data-witness="trigger-label"]')!;
            const dock = document.querySelector<HTMLElement>('[data-witness="dock"]')!.getBoundingClientRect();
            return { bg: cs.backgroundColor, border: cs.borderTopWidth, shadow: cs.boxShadow, indH: ind.height, tabs, labelSize: getComputedStyle(label).fontSize, dockH: dock.height };
        });
    const a = await read();
    expect(a.dockH).toBeGreaterThanOrEqual(51);
    expect(a.dockH).toBeLessThanOrEqual(57);
    expect(a.bg).toBe("rgba(0, 0, 0, 0)");
    expect(a.border).toBe("0px");
    expect(a.shadow).toBe("none");
    expect(Math.abs(a.indH - 36)).toBeLessThanOrEqual(0.5);
    for (const t of a.tabs) {
        expect(t.weight).toBe("500");
        expect(t.size).toBe(a.labelSize);
    }
    await page.evaluate(() => (window as unknown as { __pick: (v: string) => void }).__pick("per"));
    await page.waitForTimeout(600);
    const b = await read();
    b.tabs.forEach((t, i) => {
        expect(Math.abs(t.x - a.tabs[i]!.x), `tab ${i} x`).toBeLessThanOrEqual(0.01);
        expect(Math.abs(t.w - a.tabs[i]!.w), `tab ${i} w`).toBeLessThanOrEqual(0.01);
        expect(t.weight).toBe("500");
    });
});

test("toggling a ToggleGroupItem moves no box", async ({ page }) => {
    await page.goto("/tests-visual/b7-shape/harness.html?scene=gs-segmented&theme=dark");
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    const boxes = () =>
        page.evaluate(() =>
            ["t-a", "t-b", "t-c"].map((k) => {
                const b = document.querySelector(`[data-witness="${k}"]`)!.getBoundingClientRect();
                return { x: b.left, w: b.width };
            }),
        );
    const a = await boxes();
    await page.evaluate(() => (window as unknown as { __toggle: (v: string) => void }).__toggle("b"));
    await page.waitForTimeout(300);
    const b = await boxes();
    b.forEach((box, i) => {
        expect(Math.abs(box.x - a[i]!.x), `item ${i} x`).toBeLessThan(1);
        expect(Math.abs(box.w - a[i]!.w), `item ${i} w`).toBeLessThan(1);
    });
});
