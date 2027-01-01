// What a site draws in a Slider's `plot` slot stands over the knobs: its places at 0, 50 and
// 100 % are the centres of knobs at those values, inverted and right to left too. It is
// clear of the track in use, a press on it sets nothing, and it follows a drag.

import type { Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "./presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../slider.range.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it("stands over the knobs, and takes no press", async () => {
    const context = await browser.newContext({ viewport: { width: 800, height: 700 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: `${built.bundle};fixture.mount(true)` });
        const read = () =>
            page.evaluate(() =>
                [...document.querySelectorAll<HTMLElement>("main .glass-slider")].map((root) => {
                    const middle = (el: Element) => {
                        const r = el.getBoundingClientRect();
                        return r.left + r.width / 2;
                    };
                    const plot = root.querySelector(".slider-plot")!;
                    const thumbs = [...root.querySelectorAll(".slider-thumb")];
                    return {
                        name: root.parentElement!.id,
                        off: [...plot.querySelectorAll("i")].map((bar, i) => middle(bar) - middle(thumbs[i])),
                        height: plot.getBoundingClientRect().height,
                        clear: root.querySelector(".slider-track")!.getBoundingClientRect().top - plot.getBoundingClientRect().bottom,
                        hidden: plot.getAttribute("aria-hidden"),
                        values: plot.querySelector("b")!.textContent,
                    };
                }),
            );
        for (const plot of await read()) {
            for (const off of plot.off) expect(Math.abs(off), plot.name).toBeLessThan(0.1);
            expect(plot.height, plot.name).toBe(40);
            expect(plot.clear, plot.name).toBeCloseTo(plot.name === "plot small" ? 6 : 10, 1);
            expect(plot.hidden).toBe("true");
        }

        const at = await page.evaluate(() => {
            const r = document.querySelector("#plot .slider-plot")!.getBoundingClientRect();
            const t = document.querySelector("#plot .slider-track")!.getBoundingClientRect();
            return { left: r.left, width: r.width, over: r.top + 20, band: t.top + t.height / 2 };
        });
        // A press on the plot sets nothing and opens nothing.
        await page.mouse.click(at.left + at.width * 0.3, at.over);
        expect((await read())[0].values).toBe("0,50,100");
        expect(await page.locator("#plot .slider-body:popover-open").count()).toBe(0);
        // A drag of the middle knob reaches the plot while it is held, and the plot stays.
        await page.mouse.move(at.left + at.width * 0.5, at.band);
        await page.mouse.down();
        await page.mouse.move(at.left + at.width * 0.7, at.band, { steps: 4 });
        await page.waitForTimeout(300);
        const held = await page.evaluate(() => {
            const plot = document.querySelector("#plot .slider-plot")!.getBoundingClientRect();
            const shell = document.querySelector("#plot .slider-shell")!.getBoundingClientRect();
            return { top: plot.top, clear: shell.top - plot.bottom };
        });
        expect((await read())[0].values).toBe("0,70,100");
        expect(held.clear).toBeCloseTo(2, 1);
        expect(held.top + 20).toBeCloseTo(at.over, 1);
        await page.mouse.up();
    } finally {
        await context.close();
    }
});

it("takes no tap down to its foot, and the track's target starts there", async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 900 }, hasTouch: true, isMobile: true });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: `${built.bundle};fixture.mount(true)` });
        expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(true);
        for (const name of ["plot", "plot small"]) {
            const root = page.locator(`[id="${name}"]`);
            const values = () => root.locator("b").textContent();
            const at = await root.evaluate((el) => {
                const plot = el.querySelector(".slider-plot")!.getBoundingClientRect();
                const slider = el.querySelector(".glass-slider")!;
                // How far down a column the Slider answers, from the plot's top.
                const span = (x: number) => {
                    const hits: number[] = [];
                    for (let y = plot.top + 0.5; y < plot.bottom + 80; y += 1)
                        if (slider.contains(document.elementFromPoint(x, y))) hits.push(y - plot.bottom);
                    return [hits[0], hits.length];
                };
                const x = (share: number) => plot.left + plot.width * share;
                return { foot: plot.bottom, bare: x(0.3), knob: x(0.5), spans: [span(x(0.3)), span(x(0.5))] };
            });
            for (const [first, tall] of at.spans) {
                // Less than the one pixel the foot falls in, which a hit test rounds.
                expect(first, name).toBeGreaterThan(-1);
                expect(tall, name).toBeGreaterThanOrEqual(44);
            }
            await root.locator(".glass-slider").evaluate((slider) => {
                const marks = ["data-held", "data-pressed"];
                new MutationObserver((all) => all.forEach(() => (document.title += "taken "))).observe(slider, { attributeFilter: marks });
                document.title = "";
            });
            await page.touchscreen.tap(at.bare, at.foot - 1);
            // Chromium gives a tap this near a knob to the knob.
            await page.touchscreen.tap(at.knob + 10, at.foot - 2);
            await page.waitForTimeout(500);
            expect(await values(), name).toBe("0,50,100");
            expect(await page.title(), name).toBe("");
            if (engineName === "chromium") {
                // A finger that lands there and slides on: the knob it was given to stays too.
                const cdp = await context.newCDPSession(page);
                const touch = (type: string, x?: number) =>
                    cdp.send("Input.dispatchTouchEvent", { type: type as "touchMove", touchPoints: x === undefined ? [] : [{ x, y: at.foot - 3 }] });
                await touch("touchStart", at.knob + 10);
                for (let i = 1; i <= 8; i++) await touch("touchMove", at.knob + 10 + i * 8);
                expect(await values(), name).toBe("0,50,100");
                await touch("touchEnd");
                await cdp.detach();
                expect(await page.title(), name).toBe("");
            }
            await page.touchscreen.tap(at.bare, at.foot + 2);
            await expect.poll(values, { message: name }).toBe("0,30,100");
        }
    } finally {
        await context.close();
    }
});
