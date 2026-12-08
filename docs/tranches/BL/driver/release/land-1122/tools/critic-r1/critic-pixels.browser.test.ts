// The critic's pixel read of the capsule under Reduce Motion (critic.fixture.ts): the screen,
// not an element's opacity, filter or visibility. The capsule's plate box is read open at rest,
// the dock is folded, and it is opened again by the pointer while the box is captured as fast
// as the engine gives frames. Each capture's mean distance from the folded picture, over the
// open picture's, is how far the capsule has come in (0 folded, 1 open). Green when at least
// two captures fall between 5 % and 95 %, on the page and in a house's shadow root, light and
// dark, 1440 and 390.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { PNG } from "pngjs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./critic.fixture");
const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT: Record<string, unknown> = {};

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: at("./critic.fixture.ts"), formats: ["iife"], name: "fixture" } },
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
    const dir = process.env.CRITIC_OUT;
    if (dir) {
        const fs = await import("node:fs");
        fs.writeFileSync(`${dir}/critic-pixels-${process.env.GLASS_BROWSER ?? "chromium"}-${process.env.CRITIC_TAG ?? "x"}.json`, JSON.stringify(OUT, null, 1));
    }
});

function pixels(buf: Buffer): Float32Array {
    const png = PNG.sync.read(buf);
    const out = new Float32Array(png.width * png.height * 3);
    for (let i = 0, j = 0; i < png.data.length; i += 4, j += 3) {
        out[j] = png.data[i]!;
        out[j + 1] = png.data[i + 1]!;
        out[j + 2] = png.data[i + 2]!;
    }
    return out;
}

function distance(a: Float32Array, b: Float32Array): number {
    let d = 0;
    for (let i = 0; i < a.length; i++) d += Math.abs(a[i]! - b[i]!);
    return d / a.length;
}

const box = (page: Page, sel: string) =>
    page.evaluate((s) => {
        const el = (window as unknown as { root: ParentNode }).root.querySelector(s);
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return { x: b.left, y: b.top, width: b.width, height: b.height };
    }, sel);

describe.each(["page", "shadow"] as const)("the capsule's pixels under Reduce Motion (%s root)", (where) => {
    it.each([
        [1440, "light"],
        [1440, "dark"],
        [390, "light"],
        [390, "dark"],
    ] as const)("come in over frames at %i, %s", async (width, scheme) => {
        const context = await browser.newContext({ reducedMotion: "reduce", colorScheme: scheme, viewport: { width, height: 800 } });
        try {
            const page = await context.newPage();
            await page.setContent(`<style>${sheet}</style>`);
            await page.addScriptTag({ content: bundle });
            await page.evaluate(
                (o) => (window as unknown as { fixture: Fixture }).fixture.mount(o.where, { collapse: "closed", current: 2, n: 6, vertical: false }),
                { where },
            );
            await page.waitForTimeout(700);
            await page.mouse.move(5, 5);
            const face = (await box(page, '[data-testid="dock"]'))!;
            const hover = { x: face.x + face.width / 2, y: face.y + face.height / 2 };
            // Open, read the capsule plate's box at rest and its picture.
            await page.mouse.move(hover.x, hover.y, { steps: 3 });
            await page.waitForTimeout(1200);
            const plate = await box(page, ".dock-capsule-plate:not([data-copy])");
            expect(plate, "a capsule plate").not.toBeNull();
            const clip = { x: Math.round(plate!.x) + 2, y: Math.round(plate!.y) + 2, width: Math.max(4, Math.round(plate!.width) - 4), height: Math.max(4, Math.round(plate!.height) - 4) };
            const open = pixels(await page.screenshot({ clip }));
            // Fold, and read the same box folded.
            await page.mouse.move(5, 5, { steps: 3 });
            await page.evaluate(() => (window as unknown as { dock: { collapse: () => void } }).dock.collapse());
            await page.waitForTimeout(1400);
            const shut = pixels(await page.screenshot({ clip }));
            const span = distance(open, shut);
            // Open again by the pointer, capturing the box as fast as frames come.
            await page.mouse.move(hover.x, hover.y, { steps: 3 });
            const t0 = Date.now();
            const seen: number[] = [];
            const times: number[] = [];
            while (Date.now() - t0 < 900) {
                seen.push(distance(pixels(await page.screenshot({ clip })), shut) / (span || 1));
                times.push(Date.now() - t0);
            }
            const between = seen.filter((p) => p > 0.05 && p < 0.95).length;
            OUT[`${where}-${width}-${scheme}`] = { clip, span: Math.round(span * 100) / 100, between, seen: seen.map((p) => Math.round(p * 100) / 100), times };
            expect(span, "the capsule's box differs open and folded").toBeGreaterThan(4);
            expect(between, JSON.stringify(seen.map((p) => p.toFixed(2)))).toBeGreaterThanOrEqual(2);
        } finally {
            await context.close();
        }
    }, 40_000);
});
