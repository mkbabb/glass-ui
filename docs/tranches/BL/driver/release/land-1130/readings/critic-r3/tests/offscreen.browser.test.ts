// Critic round 3, in a real engine, on the page constellation-rerender.browser.test.ts drives
// (constellation-rerender.fixture.ts: a pinned Constellation, durMs 2400).
// - A pin parked mid-leg by the field scrolling out of view (the IntersectionObserver park, the
//   same unmarked park a hidden tab takes) for 1.2 s, then scrolled back: it holds still while
//   parked and runs its leg on from where it stood. The CHANGELOG: "a pinned node also runs its
//   leg on from where it stood after ... a hidden tab comes back".
// - `pinNode` mid-leg: the newly pinned node's step on each frame after.
// Light and dark, at 1440 and 390. Each cell prints one JSON line ("critic3-browser ...").
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("../components/custom/constellation/constellation-rerender.fixture");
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

async function open<T>(width: number, dark: boolean, body: (page: Page) => Promise<T>): Promise<T> {
    const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((d) => (window as unknown as { fixture: Fixture }).fixture.mount(d), dark);
        await page.waitForFunction(() => (window as unknown as { fixture: Fixture }).fixture.read().ready);
        await page.waitForFunction(() => (window as unknown as { fixture: Fixture }).fixture.read().leg >= 0, null, {
            timeout: 8000,
        });
        return await body(page);
    } finally {
        await context.close();
    }
}

type Recorder = { fixture: Fixture; reads: Read[]; stop: boolean };
function record(page: Page): Promise<void> {
    return page.evaluate(() => {
        const w = window as unknown as Recorder;
        w.reads = [];
        w.stop = false;
        const step = () => {
            w.reads.push(w.fixture.read());
            if (!w.stop) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}
const recorded = (page: Page) => page.evaluate(() => (window as unknown as Recorder).reads.length);
const stopRecording = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Recorder;
        w.stop = true;
        return w.reads;
    });
const stepsOf = (reads: Read[]) => reads.slice(1).map((r, i) => Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y));
const travel = (reads: Read[]) => stepsOf(reads).reduce((sum, s) => sum + s, 0);
const r2 = (n: number) => +n.toFixed(2);

describe.each([1440, 390])("at %i px", (width) => {
    describe.each([false, true])("dark %s", (dark) => {
        it("a pin parked mid-leg off screen runs its leg on from where it stood", async () => {
            const r = await open(width, dark, async (page) => {
                await page.evaluate(() => {
                    const spacer = document.createElement("div");
                    spacer.style.height = "4000px";
                    document.body.append(spacer);
                });
                await record(page);
                await page.waitForTimeout(300);
                const heldAt = await recorded(page);
                await page.evaluate(() => window.scrollTo(0, 2500));
                await page.waitForTimeout(1200);
                const releasedAt = await recorded(page);
                await page.evaluate(() => window.scrollTo(0, 0));
                await page.waitForTimeout(500);
                return { all: await stopRecording(page), heldAt, releasedAt };
            });
            const before = r.all.slice(0, r.heldAt);
            const held = r.all.slice(r.heldAt + 10, r.releasedAt);
            const after = r.all.slice(r.releasedAt - 1);
            const largest = Math.max(...stepsOf(before));
            const out = {
                width,
                dark,
                before: stepsOf(before).slice(-4).map(r2),
                heldTravel: r2(travel(held)),
                after: stepsOf(after).slice(0, 10).map(r2),
                maxAfter: r2(Math.max(...stepsOf(after))),
            };
            console.log("critic3-browser offscreen", JSON.stringify(out));
            expect(largest).toBeGreaterThan(0);
            expect(travel(held), "the pin holds still while parked").toBe(0);
            expect(Math.max(...stepsOf(after)), JSON.stringify(out)).toBeLessThanOrEqual(3 * largest);
            expect(travel(after)).toBeGreaterThan(0);
        }, 30_000);

        it("pinNode mid-leg: the newly pinned node's step on each frame after", async () => {
            const r = await open(width, dark, async (page) => {
                await record(page);
                await page.waitForTimeout(700);
                const before = await stopRecording(page);
                const after = await page.evaluate(
                    () =>
                        new Promise<Read[]>((done) => {
                            const f = (window as unknown as { fixture: Fixture }).fixture;
                            f.pinNode(7);
                            const reads = [f.read()];
                            const step = () => {
                                reads.push(f.read());
                                if (reads.length < 12) requestAnimationFrame(step);
                                else done(reads);
                            };
                            requestAnimationFrame(step);
                        }),
                );
                return { before, after };
            });
            const largest = Math.max(...stepsOf(r.before));
            const out = {
                width,
                dark,
                pinBefore: stepsOf(r.before).slice(-4).map(r2),
                index: r.after.at(-1)!.index,
                after: stepsOf(r.after).map(r2),
            };
            console.log("critic3-browser pinNode", JSON.stringify(out));
            expect(r.after.at(-1)!.index).toBe(7);
            expect(Math.max(...stepsOf(r.after)), JSON.stringify(out)).toBeLessThanOrEqual(3 * largest);
        }, 30_000);
    });
});
