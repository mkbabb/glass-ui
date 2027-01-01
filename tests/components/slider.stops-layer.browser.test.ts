// A Slider's stop wears the shared mark's class too, and both sheets are in one layer. In a
// built app the foundation can load after the Slider's own sheet: a stop keeps the Slider's.
import { readFileSync } from "node:fs";
import { chromium, type Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";

const css = ["components/slider/styles", "styles/glass/value-marks"].map((name) => readFileSync(`src/${name}.css`, "utf8").replace(/^@(import|reference)[^;]*;/gm, "")).join("\n");
const TOKENS = ":root { --foreground: rgb(1, 2, 3); --background: rgb(250, 251, 252); --slider-stop-passed: rgb(9, 8, 7); --duration-fast: 200ms; --duration-instant: 100ms; --duration-control: 300ms; --ease-standard: linear; }";

let browser: Browser;
beforeAll(async () => void (browser = await chromium.launch()), 60_000);
afterAll(async () => void (await browser?.close()));

it("draws a passed stop in the Slider's colour with the foundation loaded last", async () => {
    const page = await browser.newPage();
    try {
        await page.setContent(`<style>${TOKENS}${css}</style><div class="glass-slider" data-stops><span class="glass-value-marks slider-stops"><i class="glass-value-mark slider-stop" data-passed></i><i class="glass-value-mark slider-stop"></i><b style="color:HighlightText"></b><b style="color:CanvasText"></b></span></div>`);
        const read = () =>
            page.evaluate(async () => {
                const dots = [...document.querySelectorAll(".slider-stop")];
                getComputedStyle(dots[0]!).color; // starts the tween a changed setting brings
                await Promise.all(document.getAnimations().map((tween) => tween.finished));
                return {
                    dots: dots.map((stop) => getComputedStyle(stop, "::before").backgroundColor),
                    system: [...document.querySelectorAll("b")].map((ink) => getComputedStyle(ink).color),
                    tweens: getComputedStyle(dots[0]!).transitionProperty,
                };
            });
        const plain = await read();
        expect(plain.dots).toEqual(["rgb(9, 8, 7)", "rgb(1, 2, 3)"]);
        expect(plain.tweens).toBe("color, opacity");

        await page.emulateMedia({ forcedColors: "active" });
        const forced = await read();
        expect(forced.dots).toEqual(forced.system);
    } finally {
        await page.close();
    }
});
