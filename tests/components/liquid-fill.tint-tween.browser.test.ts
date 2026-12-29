// A host's range colour change tweens on the fast clock. The slider's fill now paints
// `--slider-range-bg` flat and transitions its own `background-color`; the cells below
// keep the liquid fill's class on the element, and the slider's rule, the later of the
// two in this page, is the one that paints. The register's own history follows.
//
// A host's range colour reaches the liquid fill through `--liquid-fill-tint`, and a
// change to it tweens on the fast clock. The fill's background is a `color-mix()` over
// the tint, and the fill transitions only its box-shadow (a `transition: background`
// would ease the grasp register's 0 ms shed), so an unregistered tint swapped the
// fill's colour in one frame. The tint the fill paints is now a registered `<color>`
// set from the knob and transitioned, and the mix recomputes from it each frame.
//
// A REAL ENGINE, because the witness is a registered property's transition: happy-dom
// computes neither. The page is the bundled Chromium Playwright installs; the CSS is
// the source bytes of the two files.

import { readFileSync } from "node:fs";
import { chromium, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const FILL = readFileSync("src/components/progress/liquid-fill.css", "utf8");
const SLIDER = readFileSync("src/components/slider/styles.css", "utf8");

// A linear clock long enough to sample: the tween's shape is not under test, only that
// the fill passes through colours between its two ends. The slider's transition lists
// read the other motion tokens too, and one unset token voids a whole list.
const CLOCK = `:root {
    --duration-fast: 400ms; --duration-normal: 300ms; --ease-standard: linear;
    --ease-cartoon-punch: linear; --motion-tempo: 1;
    --spring-press-duration: 200ms; --spring-press: linear;
    --spring-present-duration: 200ms; --spring-present: linear;
}`;

const BODY = `<div class="glass-slider" id="host" style="--slider-range-bg: oklch(0.6 0.2 25)">
    <span class="slider-range glass-liquid-fill" id="fill" style="display:block;width:200px;height:12px"></span>
</div>`;

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
    await page.setContent(`<style>${CLOCK}</style><style>${FILL}</style><style>${SLIDER}</style>${BODY}`);
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** The fill's computed background on each frame for `frames` frames after the host's
 *  range colour changes to `to`. */
async function film(to: string, frames: number) {
    return page.evaluate(
        async ({ to, frames }) => {
            const host = document.getElementById("host")!;
            const fill = document.getElementById("fill")!;
            const read = () => getComputedStyle(fill).backgroundColor;
            const out = [read()];
            host.style.setProperty("--slider-range-bg", to);
            for (let i = 0; i < frames; i++) {
                await new Promise((r) => requestAnimationFrame(() => r(null)));
                out.push(read());
            }
            return out;
        },
        { to, frames },
    );
}

describe("the liquid fill's tint", () => {
    it("a host's range colour change passes through colours between its ends", async () => {
        const seen = await film("oklch(0.7 0.15 250)", 40);
        const first = seen[0];
        const last = seen[seen.length - 1];
        expect(last).not.toBe(first);
        const between = seen.filter((c) => c !== first && c !== last);
        expect(between.length).toBeGreaterThan(5);
    });

    it("tweens under the hand too, where a range leaves its bound mid-drag", async () => {
        await page.evaluate(() => document.getElementById("host")!.setAttribute("data-held", ""));
        const seen = await film("oklch(0.65 0.18 60)", 40);
        await page.evaluate(() => document.getElementById("host")!.removeAttribute("data-held"));
        const first = seen[0];
        const last = seen[seen.length - 1];
        expect(seen.filter((c) => c !== first && c !== last).length).toBeGreaterThan(5);
    });

    it("settles on the new colour", async () => {
        const settled = await film("oklch(0.5 0.1 140)", 60);
        const again = await film("oklch(0.5 0.1 140)", 2);
        expect(again[0]).toBe(settled[settled.length - 1]);
    });
});
