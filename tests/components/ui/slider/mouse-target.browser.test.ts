// A Slider takes a press at least 24 px across under a mouse and 44 under a finger, on its
// band and on each thumb, and nothing it draws is larger: the band and the thumb keep their
// sizes, and so does the box under a mouse. A mark a site draws in a thumb's `::after`
// stands where the site put it under either. Read by what the engine finds under a point,
// and by a press past the small band's edge. Light and dark, at 1440 and 390, and at 390
// under a finger, in the engine `GLASS_BROWSER` names.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../ui/slider/mouse-target.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

/** Each slider's box, band and thumbs, and how far a press reaches each on either axis. */
const read = (page: Page) =>
    page.evaluate(() => {
        const run = (x: number, y: number, dx: number, dy: number, hit: (el: Element | null) => boolean) => {
            let n = 0;
            while (n < 200 && hit(document.elementFromPoint(x + dx * n * 0.25, y + dy * n * 0.25))) n++;
            return n * 0.25;
        };
        return Object.fromEntries(
            [...document.querySelectorAll<HTMLElement>("main .glass-slider")].map((root) => {
                root.scrollIntoView({ block: "center", behavior: "instant" });
                const upright = root.dataset.orientation === "vertical";
                const box = root.getBoundingClientRect();
                const band = root.querySelector(".slider-track")!.getBoundingClientRect();
                const on = (el: Element | null) => !!el && root.contains(el);
                const at = upright
                    ? { x: band.x + band.width / 2, y: band.y + band.height * 0.5 }
                    : { x: band.x + band.width * 0.5, y: band.y + band.height / 2 };
                const [dx, dy] = upright ? [1, 0] : [0, 1];
                return [
                    root.parentElement!.id,
                    {
                        box: upright ? box.width : box.height,
                        band: run(at.x, at.y, dx, dy, on) + run(at.x, at.y, -dx, -dy, on),
                        thumbs: [...root.querySelectorAll(".slider-thumb")].map((thumb) => {
                            const t = thumb.getBoundingClientRect();
                            const [x, y] = [t.x + t.width / 2, t.y + t.height / 2];
                            const mine = (el: Element | null) => !!el && thumb.contains(el);
                            return {
                                drawn: t.width,
                                wide: run(x, y, 1, 0, mine) + run(x, y, -1, 0, mine),
                                tall: run(x, y, 0, 1, mine) + run(x, y, 0, -1, mine),
                            };
                        }),
                    },
                ];
            }),
        );
    });

const DRAWN: Record<string, number> = { medium: 20, large: 28, marked: 36 };

const HANDS = [
    [1440, false],
    [390, false],
    [390, true],
] as const;

describe("a Slider's target", () => {
    for (const scheme of ["light", "dark"] as const)
        for (const [width, touch] of HANDS)
            it(`${touch ? "44 px under a finger" : "24 px under a mouse"}, ${engineName} ${scheme} ${width}`, async () => {
                const floor = touch ? 44 : 24;
                const context = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch });
                try {
                    const page = await context.newPage();
                    await page.setContent(`<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>${built.sheet}</style></head><body></body></html>`);
                    await page.addScriptTag({ content: built.bundle });
                    await page.evaluate((dark) => (window as unknown as { fixture: { mount(d: boolean): void } }).fixture.mount(dark), scheme === "dark");
                    await page.waitForTimeout(150);
                    expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(touch);

                    const all = await read(page);
                    expect(Object.keys(all)).toHaveLength(12);
                    for (const [name, slider] of Object.entries(all)) {
                        const drawn = DRAWN[name] ?? 12;
                        expect(slider.box, `${name}: its box`).toBe(touch ? Math.max(floor, drawn) : drawn);
                        expect(slider.band, `${name}: its band's target`).toBeGreaterThanOrEqual(floor - 0.5);
                        // A site's own mark there is the thumb's reach.
                        if (name === "marked") continue;
                        for (const thumb of slider.thumbs) {
                            expect(thumb.drawn, `${name}: a thumb`).toBe(drawn);
                            expect(Math.min(thumb.wide, thumb.tall), `${name}: a thumb's target`).toBeGreaterThanOrEqual(floor - 0.5);
                        }
                    }

                    // A site's mark in a thumb's pseudo-element stands where the site put it.
                    const mark = await page.evaluate(() => {
                        const { left, top, width, height, translate } = getComputedStyle(document.querySelector("#marked .slider-thumb")!, "::after");
                        return [...[left, top, width, height].map(parseFloat), translate];
                    });
                    expect(mark).toEqual([16, 16, 1, expect.closeTo(13.4, 0), "none"]);
                    if (touch) return;

                    // A press 11 px from the small band's middle, 5 px past its edge, is the slider's.
                    const small = page.locator("#small .glass-slider");
                    await small.scrollIntoViewIfNeeded();
                    const box = (await small.boundingBox())!;
                    await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2 - 11);
                    await expect.poll(() => page.locator('#small [role="slider"]').getAttribute("aria-valuenow")).toMatch(/^(79|8[0-3])$/);
                } finally {
                    await context.close();
                }
            }, 60_000);
});
