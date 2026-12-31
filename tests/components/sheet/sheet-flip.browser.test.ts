// A scheme turned from dark to light under an open light glass Sheet, through glass's own dark
// mode (sheet-flip.fixture.ts).
//
// The Sheet's muted line holds its contrast through the turn. Each frame reads the line's ink
// and the ground under it (the page, the scrim and the plate's fill at their opacities,
// composited): in no frame does the line read under what its resting light ink reads on that
// frame's ground, so the ground may still turn but the ink never lags it. The two muted inks
// ride registered carriers that
// tween on the scrim's clock when the weight changes. On a scheme flip, which glass marks for
// the frame it paints in, they take no time, so the line changes with the plate; tweened, it
// kept the dark scheme's light ink on the new light plate, or rose from transparent, for a
// third of a second. With and without Reduce Motion, since the plate's legs keep their clock
// under it.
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
import { partSheets } from "../../../vite.part-sheets";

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
        plugins: [tailwindcss(), vue(), ...partSheets()],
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

/** Each frame for `frames` frames from the one the turn to light lands in (glass writes the
 *  scheme inside the turn's view transition, a frame after the write): the muted line's contrast over its
 *  ground (the page, the scrim and the plate's fill at their opacities, composited), and the
 *  contrast its resting ink, the colour it holds in the last frame, has over the same ground. */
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
                new Promise<{ line: number[]; resting: number[] }>((done) => {
                    // One pixel of a canvas composites the layers, each at its opacity.
                    const canvas = document.createElement("canvas");
                    canvas.width = canvas.height = 1;
                    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
                    type Layer = [colour: string, alpha: number];
                    const paint = (layers: Layer[]) => {
                        ctx.globalAlpha = 1;
                        ctx.fillStyle = "#fff";
                        ctx.fillRect(0, 0, 1, 1);
                        for (const [colour, alpha] of layers) {
                            ctx.globalAlpha = alpha;
                            ctx.fillStyle = "#000";
                            ctx.fillStyle = colour;
                            ctx.fillRect(0, 0, 1, 1);
                        }
                        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
                        return [r!, g!, b!];
                    };
                    const luminance = (rgb: number[]) => {
                        const f = (v: number) => {
                            const s = v / 255;
                            return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
                        };
                        return 0.2126 * f(rgb[0]!) + 0.7152 * f(rgb[1]!) + 0.0722 * f(rgb[2]!);
                    };
                    const ratio = (a: number[], b: number[]) => {
                        const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
                        return (hi! + 0.05) / (lo! + 0.05);
                    };
                    const contrast = (ground: Layer[], ink: Layer) =>
                        +ratio(paint([...ground, ink]), paint(ground)).toFixed(2);
                    const line = document.querySelector('[data-testid="muted"]') as HTMLElement;
                    const plate = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
                    const scrim = document.querySelector('[data-slot="modal-scrim"]') as HTMLElement | null;
                    const read = (): { ground: Layer[]; ink: Layer } => {
                        const ground: Layer[] = [
                            [getComputedStyle(document.documentElement).backgroundColor, 1],
                            [getComputedStyle(document.body).backgroundColor, 1],
                        ];
                        if (scrim) {
                            const s = getComputedStyle(scrim);
                            ground.push([s.backgroundColor, Number(s.opacity)]);
                        }
                        const p = getComputedStyle(plate);
                        ground.push([p.backgroundColor, Number(p.opacity)]);
                        const l = getComputedStyle(line);
                        return { ground, ink: [l.color, Number(l.opacity)] };
                    };
                    const reads: ReturnType<typeof read>[] = [];
                    (window as unknown as { fixture: Fixture }).fixture.toLight();
                    const step = () => {
                        if (document.documentElement.classList.contains("dark")) return void requestAnimationFrame(step);
                        reads.push(read());
                        if (reads.length < n) return void requestAnimationFrame(step);
                        const rest = reads.at(-1)!.ink;
                        done({
                            line: reads.map((r) => contrast(r.ground, r.ink)),
                            resting: reads.map((r) => contrast(r.ground, rest)),
                        });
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
        "a %s light glass Sheet's muted line reads as its resting ink does as the scheme turns to light",
        async (shape) => {
            const { line, resting } = await turn(shape, motion, 45);
            const at = line.map((c, i) => `${i + 1}:${c}/${resting[i]}`).join(" ");
            // In no frame does the line read under what its resting ink reads on that frame's
            // ground.
            expect(line.every((c, i) => c >= resting[i]! - 0.05), at).toBe(true);
        },
        30_000,
    );
});
