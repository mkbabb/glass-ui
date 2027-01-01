// The lens goes with its row. A place chosen by a slide may take its row away: the dock turns to
// that page's tools, or folds, or the seat leaves. The lens stayed over what came next, at full
// strength, until it had landed, and then went in one frame. A REAL ENGINE, because happy-dom
// plays no animation and lays nothing out. `GLASS_BROWSER=webkit` runs it in Playwright's
// WebKit. The page is dock-lens-leaves.fixture.ts, built by Vite in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Leaving } from "./dock-lens-leaves.fixture";

type Fixture = typeof import("./dock-lens-leaves.fixture");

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
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./dock-lens-leaves.fixture.ts"), formats: ["iife"], name: "fixture" },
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

/** One frame after the hand lets go: how strongly the lens and its row are drawn, and how far the
 *  lens's frame stands from the seat it landed on, against where it stood before. */
interface Frame {
    t: number;
    lens: number;
    row: number;
    off: number | null;
}

/** The lens is dragged from the first place to the fourth, and still held there. */
async function held(page: Page, leaving: Leaving): Promise<void> {
    await page.setContent(`<style>${sheet}</style>`);
    await page.addScriptTag({ content: bundle });
    await page.evaluate((leaving) => (window as unknown as { fixture: Fixture }).fixture.mount(leaving), leaving);
    await page.waitForTimeout(600);
    const [from, to] = [await page.locator(".place-0").first().boundingBox(), await page.locator(".place-3").first().boundingBox()];
    const middle = (b: typeof from) => [b!.x + b!.width / 2, b!.y + b!.height / 2] as const;
    const [a, b] = [middle(from), middle(to)];
    await page.mouse.move(...a);
    await page.waitForTimeout(100);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(a[0] + ((b[0] - a[0]) * i) / 12, a[1] + ((b[1] - a[1]) * i) / 12);
    await page.waitForTimeout(500);
}

describe("the lens lands on a place that stays", () => {
    // The seat's mark came back by the seat's own transition: gone in one frame, then a fade in.
    it.each(["no-preference", "reduce"] as const)("and that seat has its whole mark in the first frame after, motion %s", async (reducedMotion) => {
        const context = await browser.newContext({ reducedMotion, viewport: { width: 900, height: 400 } });
        try {
            const page = await context.newPage();
            await held(page, "none");
            await page.evaluate(() => {
                const seat = document.querySelector(".dock-run .place-3")!;
                const marks: string[] = ((window as unknown as { marks: string[] }).marks = []);
                const start = performance.now();
                const read = () => {
                    const { backgroundColor, color, webkitTextStrokeColor } = getComputedStyle(seat);
                    if (!document.querySelector(".glass-lens[data-drawn]")) marks.push([backgroundColor, color, webkitTextStrokeColor].join(" "));
                    if (performance.now() - start < 1000) next();
                };
                const next = () => requestAnimationFrame(() => setTimeout(read));
                next();
            });
            await page.mouse.up();
            await page.waitForTimeout(1200);
            const marks = await page.evaluate(() => (window as unknown as { marks: string[] }).marks);
            expect(marks.length).toBeGreaterThan(5);
            expect(marks.at(-1)).not.toMatch(/^(rgba\(0, 0, 0, 0\)|transparent)/);
            expect([...new Set(marks)]).toEqual([marks.at(-1)]);
        } finally {
            await context.close();
        }
    });
});

describe("the lens goes with its row", () => {
    it.each<[string, Leaving]>([
        ["a layer swap", "layer"],
        ["a fold", "fold"],
        ["a seat taken out", "seat"],
        ["a dock taken out", "dock"],
        ["a side dock's fold, where the place stays", "side"],
    ])("%s", async (_name, leaving) => {
        const context = await browser.newContext({ viewport: { width: 900, height: 400 } });
        try {
            const page = await context.newPage();
            await held(page, leaving);
            await page.evaluate(() => {
                const seat = document.querySelector(".dock-run .place-3")!;
                const frames: Frame[] = ((window as unknown as { frames: Frame[] }).frames = []);
                const left = () => (seat.isConnected ? seat.getBoundingClientRect().left : Number.NaN);
                const lens = document.querySelector(".glass-lens")!;
                const apart = lens.getBoundingClientRect().left - left();
                const start = performance.now();
                const drawn = (from: Element) => {
                    let by = from.isConnected ? 1 : 0;
                    for (let el: Element | null = from; el; el = el.parentElement) by *= Number(getComputedStyle(el).opacity);
                    return by;
                };
                const read = () => {
                    frames.push({ t: performance.now() - start, lens: drawn(lens), row: drawn(seat), off: lens.getBoundingClientRect().left - left() - apart });
                    if (performance.now() - start < 900) next();
                };
                // After the frame's own observers, so what is read is what was painted.
                const next = () => requestAnimationFrame(() => setTimeout(read));
                next();
            });
            await page.mouse.up();
            await page.waitForTimeout(1100);
            const frames = await page.evaluate(() => (window as unknown as { frames: Frame[] }).frames);
            expect(frames.at(-1)!.lens).toBe(0);
            for (const f of frames) if (f.lens > 0 && f.off !== null) expect(Math.abs(f.off)).toBeLessThan(1);
            if (leaving === "side") {
                expect(frames.every((f) => f.row === 1 && (f.lens === 0 || f.lens === 1))).toBe(true);
                return;
            }
            // As strong as its row on every frame.
            expect(Math.max(...frames.map((f) => f.lens - f.row))).toBeLessThan(0.15);
            expect(frames.some((f) => f.lens > 0.1 && f.lens < 0.9)).toBe(true);
        } finally {
            await context.close();
        }
    });
});
