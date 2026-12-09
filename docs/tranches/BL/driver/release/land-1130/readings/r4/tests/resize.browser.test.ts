// Round 4's scratch probe (not in the repository): a pinned, drifting Constellation resized
// during a leg, 1440 -> 390 and 390 -> 1440. refitField scales the nodes, the pin included, but
// not the drift's anchor or its leg's ends. Prints the pin's steps either side of the resize
// ("r4-resize {...}"); asserts nothing. Runs from tests/r4-critic/ in trees/r4.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, it } from "vitest";

type Fixture = typeof import("../components/custom/constellation/constellation-rerender.fixture");
type Read = ReturnType<Fixture["read"]>;
type Win = { fixture: Fixture; reads: Read[]; stop: boolean };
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
        resolve: { alias: { "@glass": at("../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("../components/custom/constellation/constellation-rerender.fixture.ts"), formats: ["iife"], name: "fixture" },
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

const steps = (reads: Read[]) => reads.slice(1).map((r, i) => Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y));
const r2 = (n: number) => +n.toFixed(2);

it.each([
    [1440, 390],
    [390, 1440],
])("resized during a leg, %i -> %i", async (from, to) => {
    const context = await browser.newContext({ viewport: { width: from, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(() => (window as unknown as Win).fixture.mount(false));
        await page.waitForFunction(() => (window as unknown as Win).fixture.read().leg >= 0, null, { timeout: 8000 });
        await page.evaluate(() => {
            const w = window as unknown as Win;
            w.reads = [];
            w.stop = false;
            const step = () => {
                w.reads.push(w.fixture.read());
                if (!w.stop) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
        await page.waitForTimeout(300);
        const resizedAt = await page.evaluate(() => (window as unknown as Win).reads.length);
        await page.setViewportSize({ width: to, height: 800 });
        await page.waitForTimeout(500);
        const reads = await page.evaluate(() => {
            const w = window as unknown as Win;
            w.stop = true;
            return w.reads;
        });
        const before = steps(reads.slice(0, resizedAt));
        const after = steps(reads.slice(resizedAt - 1));
        const end = reads.at(-1)!;
        console.log(
            "r4-resize",
            JSON.stringify({
                from,
                to,
                engine: process.env.GLASS_BROWSER ?? "chromium",
                before: before.slice(-3).map(r2),
                largestAfter: r2(Math.max(...after)),
                after: after.filter((s) => s > 0).slice(0, 4).map(r2),
                pin: [r2(end.x), r2(end.y)],
                anchor: [r2(end.anchorX), r2(end.anchorY)],
            }),
        );
    } finally {
        await context.close();
    }
}, 30_000);
