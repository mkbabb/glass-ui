// A pinned Constellation whose parent re-renders with equal behaviour objects
// (constellation-rerender.fixture.ts). The pinned node's drift runs on through the re-render
// with its anchor and its leg, and a pin set by `pinNode` stays. Light and dark, at 1440 and
// 390, with and without Reduce Motion for the pin (under Reduce Motion nothing drifts).
//
// A REAL ENGINE, so the field runs on the engine's own frames. `GLASS_BROWSER=webkit` runs it
// in Playwright's WebKit. The page is built by Vite in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./constellation-rerender.fixture");
type Read = ReturnType<Fixture["read"]>;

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
            lib: { entry: at("./constellation-rerender.fixture.ts"), formats: ["iife"], name: "fixture" },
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

const fixture = (page: Page) => page.evaluate.bind(page);

async function open<T>(
    width: number,
    dark: boolean,
    motion: "no-preference" | "reduce",
    body: (page: Page) => Promise<T>,
): Promise<T> {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((d) => (window as unknown as { fixture: Fixture }).fixture.mount(d), dark);
        await page.waitForFunction(() => (window as unknown as { fixture: Fixture }).fixture.read().ready);
        return await body(page);
    } finally {
        await context.close();
    }
}

/** The pinned node each frame for `ms`; with `rerender`, the parent re-renders first. */
function frames(page: Page, ms: number, rerender: boolean): Promise<Read[]> {
    return fixture(page)(
        ([duration, again]) =>
            new Promise<Read[]>((done) => {
                const f = (window as unknown as { fixture: Fixture }).fixture;
                if (again) f.rerender();
                const reads: Read[] = [];
                const t0 = performance.now();
                const step = () => {
                    reads.push(f.read());
                    if (performance.now() - t0 < duration) requestAnimationFrame(step);
                    else done(reads);
                };
                requestAnimationFrame(step);
            }),
        [ms, rerender] as const,
    );
}

const travel = (reads: Read[]) =>
    reads.slice(1).reduce((sum, r, i) => sum + Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y), 0);

describe.each([1440, 390])("at %i px", (width) => {
    describe.each([false, true])("dark %s", (dark) => {
        it("a pinned node's drift runs on through a re-render with equal objects", async () => {
            const { before, after } = await open(width, dark, "no-preference", async (page) => {
                await page.waitForFunction(
                    () => (window as unknown as { fixture: Fixture }).fixture.read().leg >= 0,
                    null,
                    { timeout: 8000 },
                );
                await page.waitForTimeout(400);
                return { before: await frames(page, 250, false), after: await frames(page, 600, true) };
            });
            const last = before.at(-1)!;
            const end = after.at(-1)!;
            // On the leg before: the node moves. After the re-render it moves on, on the same
            // leg (or the next, if this one ended in the read) from the same anchor.
            expect(travel(before)).toBeGreaterThan(1);
            expect(travel(after), JSON.stringify(after.slice(0, 6))).toBeGreaterThan(4);
            expect(Math.hypot(end.anchorX - last.anchorX, end.anchorY - last.anchorY)).toBe(0);
            const steps = after.slice(1, 6).map((r, i) => Math.hypot(r.x - after[i]!.x, r.y - after[i]!.y));
            expect(Math.max(...steps), "the node keeps moving in the frames after the re-render").toBeGreaterThan(0);
        }, 30_000);

        it.each(["no-preference", "reduce"] as const)(
            "a pin set by pinNode stays through a re-render with equal objects (motion %s)",
            async (motion) => {
                const index = await open(width, dark, motion, async (page) => {
                    await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.pinNode(7));
                    await page.waitForTimeout(150);
                    const reads = await frames(page, 200, true);
                    return reads.at(-1)!.index;
                });
                expect(index).toBe(7);
            },
            30_000,
        );
    });
});
