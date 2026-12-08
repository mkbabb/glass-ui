// Critic probe: a scheme turned from dark to light under an open light glass Sheet
// (tests/components/sheet/sheet-flip.fixture.ts). Each frame reads the muted line's ink and the
// ground under it (the page, the scrim at its opacity, the plate's fill at its opacity, composited
// on a canvas), and the WCAG contrast of the ink over that ground; the title's too. Printed, not
// asserted. `GLASS_BROWSER=webkit` runs WebKit.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, expect, it } from "vitest";

const engineName = process.env.GLASS_BROWSER === "webkit" ? "webkit" : "chromium";
const engine = engineName === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT = process.env.CRITIC_OUT ?? "";

let browser: Browser;
let bundle = "";
let sheet = "";
const results: Record<string, unknown> = {};

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("../components/sheet/sheet-flip.fixture.ts"), formats: ["iife"], name: "fixture" },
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
    try {
        await browser?.close();
    } finally {
        if (OUT) writeFileSync(OUT, JSON.stringify(results, null, 1));
    }
});

for (const marked of [false, true])
for (const motion of ["no-preference", "reduce"] as const)
    for (const shape of ["right", "right-strong", "detented"] as const)
        it(`${engineName} ${motion} ${shape} marked=${marked}`, async () => {
            const context = await browser.newContext({ reducedMotion: motion, viewport: { width: 1440, height: 900 } });
            try {
                const page = await context.newPage();
                await page.setContent(`<style>${sheet}</style>`);
                await page.addScriptTag({ content: bundle });
                await page.evaluate((s) => (window as any).fixture.mount(s), shape);
                await page.waitForTimeout(900);
                const reads = await page.evaluate(
                    ([n, marked]) =>
                        new Promise<unknown[]>((done) => {
                            const cv = document.createElement("canvas");
                            cv.width = cv.height = 1;
                            const ctx = cv.getContext("2d", { willReadFrequently: true })!;
                            const px = (layers: [string, number][]) => {
                                ctx.globalAlpha = 1;
                                ctx.fillStyle = "#fff";
                                ctx.fillRect(0, 0, 1, 1);
                                for (const [c, a] of layers) {
                                    ctx.globalAlpha = a;
                                    ctx.fillStyle = "#000";
                                    ctx.fillStyle = c;
                                    ctx.fillRect(0, 0, 1, 1);
                                }
                                const d = ctx.getImageData(0, 0, 1, 1).data;
                                return [d[0]!, d[1]!, d[2]!];
                            };
                            const lum = ([r, g, b]: number[]) => {
                                const f = (v: number) => {
                                    const s = v / 255;
                                    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
                                };
                                return 0.2126 * f(r!) + 0.7152 * f(g!) + 0.0722 * f(b!);
                            };
                            const ratio = (a: number[], b: number[]) => {
                                const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
                                return (x! + 0.05) / (y! + 0.05);
                            };
                            const line = document.querySelector('[data-testid="muted"]') as HTMLElement;
                            const plate = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
                            const title = plate.querySelector('[data-slot="dialog-title"]') as HTMLElement | null;
                            const overlay = document.querySelector('[data-slot$="overlay"]') as HTMLElement | null;
                            const read = () => {
                                const pageBg = getComputedStyle(document.body).backgroundColor;
                                const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
                                const layers: [string, number][] = [[htmlBg, 1], [pageBg, 1]];
                                if (overlay) {
                                    const o = getComputedStyle(overlay);
                                    layers.push([o.backgroundColor, Number(o.opacity)]);
                                }
                                const p = getComputedStyle(plate);
                                layers.push([p.backgroundColor, Number(p.opacity)]);
                                const ground = px(layers);
                                const muted = getComputedStyle(line).color;
                                const ink = px([...layers, [muted, Number(getComputedStyle(line).opacity)]]);
                                const tcol = title ? getComputedStyle(title).color : "";
                                const tink = title ? px([...layers, [tcol, 1]]) : ground;
                                return {
                                    muted,
                                    plateBg: p.backgroundColor,
                                    ground,
                                    ink,
                                    contrast: +ratio(ink, ground).toFixed(2),
                                    titleContrast: +ratio(tink, ground).toFixed(2),
                                };
                            };
                            const out: unknown[] = [read()];
                            // As glass's own toggle does (useGlobalDark): the flip marked on
                            // <html> for the frame it paints in, removed two frames later.
                            const root = document.documentElement;
                            if (marked) {
                                root.setAttribute("data-glass-scheme-flip", "");
                                requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute("data-glass-scheme-flip")));
                            }
                            (window as any).fixture.toLight();
                            const step = () => {
                                out.push(read());
                                if (out.length <= n) requestAnimationFrame(step);
                                else done(out);
                            };
                            requestAnimationFrame(step);
                        }),
                    [45, marked] as const,
                );
                const r = reads as { contrast: number; titleContrast: number; muted: string; plateBg: string }[];
                results[`${motion} ${shape} marked=${marked}`] = {
                    rest: r[0],
                    contrasts: r.map((x) => x.contrast),
                    titleContrasts: r.map((x) => x.titleContrast),
                    mutedFrames: r.slice(0, 12).map((x) => x.muted),
                    plateFrames: r.slice(0, 12).map((x) => x.plateBg),
                    end: r.at(-1),
                };
                expect(true).toBe(true);
            } finally {
                await context.close();
            }
        }, 60_000);
