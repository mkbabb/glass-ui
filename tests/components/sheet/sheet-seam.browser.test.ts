// On a phone a sheet with stops draws no line at rest: one comes under its title as the body
// scrolls under it, and the one over its foot leaves as the body reaches its end.

import { expect, it } from "vitest";
import { buildPage, launch } from "../presentations/harness";

it("draws a line at a pinned row only while content lies under it", async () => {
    const built = await buildPage(false, "../sheet/sheet-grow.fixture.ts");
    const browser = await launch();
    try {
        const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => {
            const { mount, state } = (window as any).fixture;
            Object.assign(state, { foot: true, origin: false });
            mount();
            state.open = true;
        });
        await page.waitForTimeout(900);
        /** Whether the title's line and the foot's are drawn, with the body scrolled to `top`. */
        const lines = (top: number) =>
            page.evaluate(async (top) => {
                const region = document.querySelector('[data-slot="sheet-content-region"]')!;
                const [head, body, foot] = ["dialog-header", null, "dialog-footer"].map((slot) =>
                    slot ? region.querySelector(`[data-slot="${slot}"]`)! : region.children[1]!,
                );
                body!.scrollTop = top;
                for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
                const drawn = (colour: string) => !/(?:,|\/) ?0\)$/.test(colour);
                return [drawn(getComputedStyle(head!).borderBlockEndColor), drawn(getComputedStyle(foot!).borderBlockStartColor)];
            }, top);
        expect({ rest: await lines(0), between: await lines(60), end: await lines(9999) }).toEqual({
            rest: [false, true],
            between: [true, true],
            end: [true, false],
        });
    } finally {
        await browser.close();
    }
}, 180_000);
