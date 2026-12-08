// A scheme turned from dark to light under an open light glass Sheet (sheet-flip.fixture.ts).
//
// The Sheet's muted line keeps its ink through the turn: in no frame does it fall under the
// alpha it rests at, and it arrives at the light ink. Its two muted inks ride registered
// carriers that tween on the scrim's clock; given a value only in light, they rested at
// their initial transparent in dark, so the turn tweened them up from transparent and the
// muted lines blanked for a third of a second. With and without Reduce Motion, since the
// plate's legs keep their clock under it.
//
// A REAL ENGINE, because happy-dom resolves no registered property and runs no transition.
// `GLASS_BROWSER=webkit` runs it in Playwright's WebKit. The page is built by Vite in memory
// with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Shape } from "./sheet-flip.fixture";

type Fixture = typeof import("./sheet-flip.fixture");

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./sheet-flip.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

/** The muted line's alpha at rest in dark, then its alpha and colour each frame for `frames`
 *  frames after the turn to light. */
async function turn(shape: Shape, motion: "no-preference" | "reduce", frames: number) {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width: 1440, height: 900 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((s) => (window as unknown as { fixture: Fixture }).fixture.mount(s), shape);
        await page.waitForTimeout(900);
        return await page.evaluate(
            (n) =>
                new Promise<{ rest: number; restColour: string; alphas: number[]; colours: string[] }>((done) => {
                    const line = document.querySelector('[data-testid="muted"]')!;
                    const alpha = (c: string) => {
                        if (c === "transparent") return 0;
                        const slash = c.match(/\/\s*([\d.]+)(%?)\s*\)$/);
                        if (slash) return slash[2] ? Number(slash[1]) / 100 : Number(slash[1]);
                        const rgba = c.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);
                        return rgba ? Number(rgba[1]) : 1;
                    };
                    const restColour = getComputedStyle(line).color;
                    const rest = alpha(restColour);
                    const alphas: number[] = [];
                    const colours: string[] = [];
                    (window as unknown as { fixture: Fixture }).fixture.toLight();
                    const step = () => {
                        const c = getComputedStyle(line).color;
                        colours.push(c);
                        alphas.push(alpha(c));
                        if (alphas.length < n) requestAnimationFrame(step);
                        else done({ rest, restColour, alphas, colours });
                    };
                    requestAnimationFrame(step);
                }),
            frames,
        );
    } finally {
        await context.close();
    }
}

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    it.each(["right", "right-strong", "detented"] as const)(
        "a %s light glass Sheet's muted line keeps its ink as the scheme turns to light",
        async (shape) => {
            const { rest, restColour, alphas, colours } = await turn(shape, motion, 45);
            expect(rest).toBeGreaterThan(0.99);
            const low = Math.min(...alphas);
            expect(low, `lowest alpha ${low} at frame ${alphas.indexOf(low) + 1}: ${colours.join(" | ")}`).toBeGreaterThanOrEqual(rest - 0.01);
            // It arrives at the light ink: the last frames read one colour, not the dark one.
            expect(colours.at(-1)).toBe(colours.at(-2));
            expect(colours.at(-1)).not.toBe(restColour);
        },
        30_000,
    );
});
