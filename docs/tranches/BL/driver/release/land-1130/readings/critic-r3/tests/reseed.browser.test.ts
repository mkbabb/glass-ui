// Critic round 3, in a real engine (reseed.fixture.ts: a pinned Constellation with pinnedDrift,
// durMs 2400, whose seed changes live). Light and dark, at 1440 and 390.
// - Paused mid-leg, given a new seed: the held frames draw the new field; then resume(): the
//   pinned node's step on each frame after, against its steps before the pause. The CHANGELOG:
//   "`resume()` runs it on from there with no jump", and a held field "draws a change of these
//   props until it lands, whether the change came before the pause or during it".
// - Running, given a new seed: where the pinned node's drift is anchored once the new field is
//   in, against a page loaded with that seed. The CHANGELOG: "a seeded field replaced this way
//   is the one a load with those props shows".
// Each cell prints one JSON line ("critic3-browser ...").
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./reseed.fixture");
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
            lib: { entry: at("./reseed.fixture.ts"), formats: ["iife"], name: "fixture" },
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

async function open<T>(width: number, dark: boolean, seed: string, body: (page: Page) => Promise<T>): Promise<T> {
    const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(([d, s]) => (window as unknown as Win).fixture.mount(d, s), [dark, seed] as const);
        await page.waitForFunction(() => (window as unknown as Win).fixture.read().ready);
        return await body(page);
    } finally {
        await context.close();
    }
}

const record = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Win;
        w.reads = [];
        w.stop = false;
        const step = () => {
            w.reads.push(w.fixture.read());
            if (!w.stop) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
const stopRecording = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Win;
        w.stop = true;
        return w.reads;
    });
const stepsOf = (reads: Read[]) => reads.slice(1).map((r, i) => Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y));
const r2 = (n: number) => +n.toFixed(2);

describe.each([1440, 390])("at %i px", (width) => {
    describe.each([false, true])("dark %s", (dark) => {
        it("paused mid-leg and given a new seed, resume() runs the pin on with no jump", async () => {
            const r = await open(width, dark, "glass-ui", async (page) => {
                await page.waitForFunction(() => (window as unknown as Win).fixture.read().leg >= 0, null, { timeout: 8000 });
                await record(page);
                await page.waitForTimeout(300);
                const before = await stopRecording(page);
                await page.evaluate(() => {
                    const f = (window as unknown as Win).fixture;
                    f.pause();
                    f.seed("other");
                });
                await page.waitForTimeout(1600);
                await record(page);
                await page.waitForTimeout(100);
                await page.evaluate(() => (window as unknown as Win).fixture.resume());
                await page.waitForTimeout(300);
                return { before, after: await stopRecording(page) };
            });
            const largest = Math.max(...stepsOf(r.before));
            const after = stepsOf(r.after);
            const out = { width, dark, before: stepsOf(r.before).slice(-4).map(r2), largestAfter: r2(Math.max(...after)), after: after.filter((s) => s > 0).slice(0, 4).map(r2) };
            console.log("critic3-browser reseedPaused", JSON.stringify(out));
            expect(Math.max(...after), JSON.stringify(out)).toBeLessThanOrEqual(3 * largest);
        }, 30_000);

        it("running and given a new seed, the pin's drift is anchored where a load with that seed anchors it", async () => {
            const live = await open(width, dark, "glass-ui", async (page) => {
                await page.waitForFunction(() => (window as unknown as Win).fixture.read().leg >= 0, null, { timeout: 8000 });
                await page.waitForTimeout(300);
                await page.evaluate(() => (window as unknown as Win).fixture.seed("other"));
                await page.waitForTimeout(1800);
                return page.evaluate(() => (window as unknown as Win).fixture.read());
            });
            const loaded = await open(width, dark, "other", async (page) => {
                await page.waitForFunction(() => (window as unknown as Win).fixture.read().armed, null, { timeout: 8000 });
                return page.evaluate(() => (window as unknown as Win).fixture.read());
            });
            const gap = Math.hypot(live.anchorX - loaded.anchorX, live.anchorY - loaded.anchorY);
            const out = {
                width,
                dark,
                liveAnchor: [r2(live.anchorX), r2(live.anchorY)],
                loadAnchor: [r2(loaded.anchorX), r2(loaded.anchorY)],
                anchorGap: r2(gap),
                pinGap: r2(Math.hypot(live.x - loaded.x, live.y - loaded.y)),
            };
            console.log("critic3-browser reseedAnchor", JSON.stringify(out));
            expect(gap, JSON.stringify(out)).toBeLessThan(1);
        }, 30_000);
    });
});
