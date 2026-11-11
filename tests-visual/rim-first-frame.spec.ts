// GS-02 (U/OW glass-shell): glass 11.1.0's border rim, seated in a dock's #persistent,
// paints its value in its first frame. A scroll tick restyles one element, and a mount
// runs no transition (the flicker the owner saw on the atlas logo ring).
import { expect, test } from "@playwright/test";

test("a border rim mounted at 0.5 paints at 0.5 with no first-mount transition", async ({ page }) => {
    await page.goto("/tests-visual/b7-shape/harness.html?scene=gs-rim&theme=dark");
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    const got = await page.evaluate(
        () =>
            new Promise<{ animations: string[]; clip: string; fill: string; frames: number }>((resolve) => {
                (window as unknown as { __mount: () => void }).__mount();
                const seen = new Set<string>();
                const start = performance.now();
                let frames = 0;
                const tick = () => {
                    frames++;
                    for (const a of document.getAnimations()) {
                        const name = (a as CSSTransition).transitionProperty ?? (a as CSSAnimation).animationName ?? "?";
                        const target = (a.effect as KeyframeEffect | null)?.target as Element | null;
                        if (target?.closest(".scroll-progress-rim")) seen.add(name);
                    }
                    if (performance.now() - start < 100) return requestAnimationFrame(tick);
                    const stroke = document.querySelector<HTMLElement>(".scroll-progress-rim__stroke")!;
                    const cs = getComputedStyle(stroke);
                    resolve({ animations: [...seen], clip: cs.clipPath, fill: cs.getPropertyValue("--scroll-progress-rim-fill").trim(), frames });
                };
                requestAnimationFrame(tick);
            }),
    );
    expect(got.frames).toBeGreaterThan(2);
    expect(got.animations.filter((n) => /clip-path|stroke-dashoffset/.test(n)), "rim transitions in the first 100 ms").toEqual([]);
    expect(got.fill).toBe("50.000%");
    expect(got.clip).toMatch(/inset\(0(px)? 50% 0(px)? 0(px)?\)/);
    // The rim is the border edge, and nothing on the rim is the retired perimeter form.
    expect(await page.locator(".scroll-progress-rim[data-perimeter]").count()).toBe(0);
    expect(await page.locator('.scroll-progress-rim[data-edge="border"]').count()).toBe(1);
});
