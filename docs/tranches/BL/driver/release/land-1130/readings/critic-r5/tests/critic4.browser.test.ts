// Critic round 4, in a real engine (critic4.fixture.ts: a Constellation with pinnedDrift,
// durMs 2400, whose seed, count, pin and freeze a parent changes live). Light and dark, at 1440
// and 390. Each cell prints one JSON line ("critic4-browser <case> {...}").
// - countDip: pinned 5 with count 10, the count taken to 3 and back to 10 live (with and without
//   Reduce Motion): the field's pin against a page loaded with count 10 and pinned 5. The
//   CHANGELOG: "a seeded field replaced this way is the one a load with those props shows", and
//   the pin of a replaced field starts its drift "where the pin stands, as a load does".
// - pinNodeSame: pinNode to the node already pinned, mid-leg: does the pin keep moving?
// - reseedFrozen: frozen mid-leg, given a new seed, thawed: the pin's steps after.
// - reseedOffscreen: scrolled out of view mid-leg (the IntersectionObserver park), given a new
//   seed, scrolled back: the new field's anchor against a load's, and the pin's steps after.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./critic4.fixture");
type Read = ReturnType<Fixture["read"]>;
type Win = { fixture: Fixture; reads: Read[]; stop: boolean };
type Props = { seed?: string; count?: number; pinned?: boolean | number };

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
        resolve: { alias: { "@glass": process.env.GLASS_SRC ?? at("../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./critic4.fixture.ts"), formats: ["iife"], name: "fixture" },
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

async function open<T>(
    width: number,
    dark: boolean,
    motion: "no-preference" | "reduce",
    props: Props,
    body: (page: Page) => Promise<T>,
): Promise<T> {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(([d, p]) => (window as unknown as Win).fixture.mount(d, p), [dark, props] as const);
        await page.waitForFunction(() => (window as unknown as Win).fixture.read().ready);
        return await body(page);
    } finally {
        await context.close();
    }
}

const fx = (page: Page) => page.evaluate.bind(page);
const onLeg = (page: Page) =>
    page.waitForFunction(() => (window as unknown as Win).fixture.read().leg >= 0, null, { timeout: 8000 });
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
const recorded = (page: Page) => page.evaluate(() => (window as unknown as Win).reads.length);
const stopRecording = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Win;
        w.stop = true;
        return w.reads;
    });
const stepsOf = (reads: { x: number; y: number }[]) =>
    reads.slice(1).map((r, i) => Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y));
const r2 = (n: number) => +n.toFixed(2);

describe.each([1440, 390])("at %i px", (width) => {
    describe.each([false, true])("dark %s", (dark) => {
        it.each(["no-preference", "reduce"] as const)("countDip: pinned 5, count 10 -> 3 -> 10 (motion %s)", async (motion) => {
            const props = { count: 10, pinned: 5 };
            const live = await open(width, dark, motion, props, async (page) => {
                await page.waitForTimeout(400);
                const first = await fx(page)(() => (window as unknown as Win).fixture.read());
                await fx(page)(() => (window as unknown as Win).fixture.set({ count: 3 }));
                await page.waitForTimeout(1500);
                const dipped = await fx(page)(() => (window as unknown as Win).fixture.read());
                await fx(page)(() => (window as unknown as Win).fixture.set({ count: 10 }));
                await page.waitForTimeout(1500);
                const end = await fx(page)(() => (window as unknown as Win).fixture.read());
                return { first, dipped, end };
            });
            const loaded = await open(width, dark, motion, props, async (page) => {
                await page.waitForTimeout(400);
                return fx(page)(() => (window as unknown as Win).fixture.read());
            });
            const out = {
                width,
                dark,
                motion,
                first: [live.first.index, live.first.nodes],
                dipped: [live.dipped.index, live.dipped.nodes],
                end: [live.end.index, live.end.nodes, live.end.armed],
                load: [loaded.index, loaded.nodes, loaded.armed],
            };
            console.log("critic4-browser countDip", JSON.stringify(out));
            expect(live.end.index, JSON.stringify(out)).toBe(loaded.index);
        }, 30_000);

        it("pinNodeSame: pinNode to the node already pinned, mid-leg, and the pin's steps", async () => {
            const r = await open(width, dark, "no-preference", {}, async (page) => {
                await onLeg(page);
                await page.waitForTimeout(700);
                await record(page);
                await page.waitForTimeout(250);
                const pinnedAt = await recorded(page);
                await fx(page)(() => {
                    const f = (window as unknown as Win).fixture;
                    f.pinNode(f.read().index);
                });
                await page.waitForTimeout(400);
                return { all: await stopRecording(page), pinnedAt };
            });
            const before = stepsOf(r.all.slice(0, r.pinnedAt)).slice(-8);
            const after = stepsOf(r.all.slice(r.pinnedAt - 1)).slice(0, 16);
            const still = after.filter((s) => s === 0).length;
            const out = { width, dark, before: before.map(r2), after: after.map(r2), stillFrames: still, framesRead: after.length };
            console.log("critic4-browser pinNodeSame", JSON.stringify(out));
            expect(Math.min(...before), "the pin is moving on its leg before").toBeGreaterThan(0);
            expect(still, JSON.stringify(out)).toBeLessThanOrEqual(2);
        }, 30_000);

        it("reseedFrozen: frozen mid-leg, given a new seed, thawed", async () => {
            const r = await open(width, dark, "no-preference", {}, async (page) => {
                await onLeg(page);
                await record(page);
                await page.waitForTimeout(300);
                const heldAt = await recorded(page);
                await fx(page)(() => (window as unknown as Win).fixture.set({ freeze: true }));
                await page.waitForTimeout(300);
                await fx(page)(() => (window as unknown as Win).fixture.set({ seed: "other" }));
                await page.waitForTimeout(1600);
                const thawAt = await recorded(page);
                await fx(page)(() => (window as unknown as Win).fixture.set({ freeze: false }));
                await page.waitForTimeout(400);
                return { all: await stopRecording(page), heldAt, thawAt };
            });
            const before = stepsOf(r.all.slice(0, r.heldAt));
            const shown = r.all[r.thawAt - 1]!;
            const after = stepsOf(r.all.slice(r.thawAt - 1));
            const end = r.all.at(-1)!;
            const largest = Math.max(...before);
            const out = {
                width,
                dark,
                before: before.slice(-4).map(r2),
                after: after.slice(0, 6).map(r2),
                largestAfter: r2(Math.max(...after)),
                anchorGap: r2(Math.hypot(end.anchorX - shown.x, end.anchorY - shown.y)),
            };
            console.log("critic4-browser reseedFrozen", JSON.stringify(out));
            expect(Math.max(...after), JSON.stringify(out)).toBeLessThanOrEqual(3 * largest);
            expect(Math.hypot(end.anchorX - shown.x, end.anchorY - shown.y)).toBeLessThan(0.01);
        }, 30_000);

        it("reseedOffscreen: parked out of view mid-leg, given a new seed, scrolled back", async () => {
            const r = await open(width, dark, "no-preference", {}, async (page) => {
                await fx(page)(() => {
                    const spacer = document.createElement("div");
                    spacer.style.height = "4000px";
                    document.body.append(spacer);
                });
                await onLeg(page);
                await record(page);
                await page.waitForTimeout(300);
                const parkAt = await recorded(page);
                await fx(page)(() => window.scrollTo(0, 2500));
                await page.waitForTimeout(300);
                await fx(page)(() => (window as unknown as Win).fixture.set({ seed: "other" }));
                await page.waitForTimeout(900);
                const backAt = await recorded(page);
                await fx(page)(() => window.scrollTo(0, 0));
                await page.waitForTimeout(1800);
                return { all: await stopRecording(page), parkAt, backAt };
            });
            const loaded = await open(width, dark, "no-preference", { seed: "other" }, async (page) => {
                await page.waitForFunction(() => (window as unknown as Win).fixture.read().armed, null, { timeout: 8000 });
                return fx(page)(() => (window as unknown as Win).fixture.read());
            });
            const before = stepsOf(r.all.slice(0, r.parkAt));
            const after = stepsOf(r.all.slice(r.backAt - 1));
            const replacedAt = after.findIndex((s) => s > 20);
            const afterReplace = replacedAt < 0 ? after : after.slice(replacedAt + 1);
            const end = r.all.at(-1)!;
            const gap = Math.hypot(end.anchorX - loaded.anchorX, end.anchorY - loaded.anchorY);
            const largest = Math.max(...before);
            const out = {
                width,
                dark,
                before: before.slice(-4).map(r2),
                firstAfterReturn: after.filter((s) => s > 0).slice(0, 3).map(r2),
                replacedAt,
                largestAfterReplace: r2(Math.max(0, ...afterReplace)),
                anchorGap: r2(gap),
            };
            console.log("critic4-browser reseedOffscreen", JSON.stringify(out));
            expect(gap, JSON.stringify(out)).toBeLessThan(1);
            expect(Math.max(0, ...afterReplace), JSON.stringify(out)).toBeLessThanOrEqual(3 * largest);
        }, 30_000);
    });
});
