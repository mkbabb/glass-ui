// Critic round 5, in a real engine (critic5.fixture.ts: a Constellation with pinnedDrift,
// durMs 2400, minIdle 1200, jitter 800, whose count and pin a parent changes live). The cure's
// own edges, light and dark, at 1440 and 390, each without and with Reduce Motion. Each cell
// prints one JSON line ("critic5-browser <case> {...}"). The src under test is GLASS_SRC.
// - dip0: pinned true, count 10 -> 0 -> 10 (a page in Reduce Motion, or not), against a load.
// - toggle: pinned true -> false -> true -> false -> true mid-leg; "reduce" holds the field by
//   Reduce Motion through the toggles and lets it go after. Node 0 never jumps, and the last
//   pin anchors where node 0 stands and rests, as a load does.
// - pinNodeNew: pinNode(7) mid-leg ("reduce": while Reduce Motion holds the leg). Node 7 is
//   held where it stands, anchors there and rests; it never runs the old pin's leg.
// - pinNodeSameRest: pinNode to the pin while it rests between legs ("reduce": under a Reduce
//   Motion hold). The rest's end and the anchor are kept, and the next leg starts.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./critic5.fixture");
type Read = ReturnType<Fixture["read"]>;
type Win = { fixture: Fixture; reads: Read[]; stop: boolean };
type Props = { count?: number; pinned?: boolean | number };

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const SRC = process.env.GLASS_SRC ?? at("../../src");

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": SRC } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./critic5.fixture.ts"), formats: ["iife"], name: "fixture" },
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

const rd = (page: Page, watch = -1) => page.evaluate((i) => (window as unknown as Win).fixture.read(i), watch);
const set = (page: Page, props: Props) => page.evaluate((p) => (window as unknown as Win).fixture.set(p), props);
const pinNode = (page: Page, i: number) => page.evaluate((n) => (window as unknown as Win).fixture.pinNode(n), i);
const until = (page: Page, fn: string, timeout = 8000) => page.waitForFunction(fn, null, { timeout });
const onLeg = (page: Page) => until(page, "window.fixture.read().leg >= 0");
const record = (page: Page, watch: number) =>
    page.evaluate((i) => {
        const w = window as unknown as Win;
        w.reads = [];
        w.stop = false;
        const step = () => {
            w.reads.push(w.fixture.read(i));
            if (!w.stop) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, watch);
const recorded = (page: Page) => page.evaluate(() => (window as unknown as Win).reads.length);
const stopRecording = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Win;
        w.stop = true;
        return w.reads;
    });
const nodeSteps = (reads: Read[]) => reads.slice(1).map((r, i) => Math.hypot(r.nx - reads[i]!.nx, r.ny - reads[i]!.ny));
const r2 = (n: number) => +n.toFixed(2);
const JUMP = 5; // px in one frame; a leg's step is at most about 1.4 px at 1440

describe.each([1440, 390])("at %i px", (width) => {
    describe.each([false, true])("dark %s", (dark) => {
        it.each(["no-preference", "reduce"] as const)("dip0: pinned true, count 10 -> 0 -> 10 (motion %s)", async (motion) => {
            const props = { count: 10, pinned: true };
            const live = await open(width, dark, motion, props, async (page) => {
                await page.waitForTimeout(400);
                await set(page, { count: 0 });
                await until(page, "window.fixture.read().nodes === 0");
                await page.waitForTimeout(600);
                const dipped = await rd(page);
                await set(page, { count: 10 });
                await until(page, "window.fixture.read().nodes === 10");
                await page.waitForTimeout(1200);
                return { dipped, end: await rd(page) };
            });
            const loaded = await open(width, dark, motion, props, async (page) => {
                await page.waitForTimeout(400);
                return rd(page);
            });
            const gap = Math.hypot(live.end.anchorX - loaded.anchorX, live.end.anchorY - loaded.anchorY);
            const out = {
                width,
                dark,
                motion,
                dipped: [live.dipped.index, live.dipped.nodes, live.dipped.errors],
                end: [live.end.index, live.end.nodes, live.end.armed, live.end.errors],
                load: [loaded.index, loaded.nodes, loaded.armed],
                anchorGap: r2(gap),
            };
            console.log("critic5-browser dip0", JSON.stringify(out));
            expect(live.dipped.nodes).toBe(0);
            expect(live.end.errors, JSON.stringify(out)).toBe(0);
            expect([live.end.index, live.end.nodes, live.end.armed], JSON.stringify(out)).toEqual([loaded.index, loaded.nodes, loaded.armed]);
            expect(gap, JSON.stringify(out)).toBeLessThan(1);
        }, 40_000);

        it.each(["no-preference", "reduce"] as const)("toggle: pinned true, false, true, false, true mid-leg (hold %s)", async (hold) => {
            const r = await open(width, dark, "no-preference", { count: 24, pinned: true }, async (page) => {
                await onLeg(page);
                await page.waitForTimeout(500);
                await record(page, 0);
                await page.waitForTimeout(250);
                const startAt = await recorded(page);
                if (hold === "reduce") {
                    await page.emulateMedia({ reducedMotion: "reduce" });
                    await page.waitForTimeout(250);
                }
                for (const pinned of [false, true, false, true]) {
                    await set(page, { pinned });
                    await page.waitForTimeout(300);
                }
                const lastAt = await recorded(page);
                if (hold === "reduce") await page.emulateMedia({ reducedMotion: "no-preference" });
                await page.waitForTimeout(700);
                return { all: await stopRecording(page), startAt, lastAt };
            });
            const before = nodeSteps(r.all.slice(0, r.startAt));
            const during = nodeSteps(r.all.slice(r.startAt - 1));
            const tail = r.all.slice(r.lastAt - 4);
            const armedAt = tail.findIndex((x) => x.index === 0 && x.armed);
            const armed = armedAt < 0 ? undefined : tail[armedAt]!;
            const afterArm = armedAt < 0 ? [] : tail.slice(armedAt);
            const end = r.all.at(-1)!;
            const out = {
                width,
                dark,
                hold,
                before: before.slice(-4).map(r2),
                largestDuring: r2(Math.max(...during)),
                heldTravel: hold === "reduce" ? r2(nodeSteps(r.all.slice(r.startAt + 15, r.lastAt)).reduce((a, b) => a + b, 0)) : null,
                end: [end.index, end.armed, end.leg],
                anchorGap: armed ? r2(Math.hypot(armed.anchorX - armed.nx, armed.anchorY - armed.ny)) : null,
                travelAfterArm: r2(nodeSteps(afterArm).reduce((a, b) => a + b, 0)),
                errors: end.errors,
            };
            console.log("critic5-browser toggle", JSON.stringify(out));
            expect(Math.max(...before), "the pin moves on its leg before").toBeGreaterThan(0);
            expect(Math.max(...during), JSON.stringify(out)).toBeLessThan(JUMP);
            expect(end.index).toBe(0);
            expect(armed, JSON.stringify(out)).toBeDefined();
            expect(Math.hypot(armed!.anchorX - armed!.nx, armed!.anchorY - armed!.ny), "anchored where it stands").toBeLessThan(0.01);
            expect(nodeSteps(afterArm).reduce((a, b) => a + b, 0), "it rests after the new pin").toBe(0);
            expect(end.leg, "resting before its first leg").toBe(-1);
            expect(end.errors).toBe(0);
        }, 40_000);

        it.each(["no-preference", "reduce"] as const)("pinNodeNew: pinNode(7) mid-leg (hold %s)", async (hold) => {
            const r = await open(width, dark, "no-preference", { count: 24, pinned: true }, async (page) => {
                await onLeg(page);
                await page.waitForTimeout(700);
                await record(page, 7);
                await page.waitForTimeout(250);
                if (hold === "reduce") {
                    await page.emulateMedia({ reducedMotion: "reduce" });
                    await page.waitForTimeout(250);
                }
                const calledAt = await recorded(page);
                await pinNode(page, 7);
                await page.waitForTimeout(400);
                if (hold === "reduce") await page.emulateMedia({ reducedMotion: "no-preference" });
                await page.waitForTimeout(600);
                return { all: await stopRecording(page), calledAt };
            });
            const before = nodeSteps(r.all.slice(0, r.calledAt));
            const after = nodeSteps(r.all.slice(r.calledAt - 1));
            const tail = r.all.slice(r.calledAt - 1);
            const armedAt = tail.findIndex((x) => x.index === 7 && x.armed);
            const armed = armedAt < 0 ? undefined : tail[armedAt]!;
            const afterArm = armedAt < 0 ? [] : tail.slice(armedAt);
            const end = r.all.at(-1)!;
            const out = {
                width,
                dark,
                hold,
                node7Before: before.slice(-4).map(r2),
                node7After: after.slice(0, 6).map(r2),
                largestAfter: r2(Math.max(...after)),
                end: [end.index, end.armed, end.leg],
                anchorGap: armed ? r2(Math.hypot(armed.anchorX - armed.nx, armed.anchorY - armed.ny)) : null,
                travelAfterArm: r2(nodeSteps(afterArm).reduce((a, b) => a + b, 0)),
            };
            console.log("critic5-browser pinNodeNew", JSON.stringify(out));
            expect(Math.max(...after), JSON.stringify(out)).toBeLessThan(JUMP);
            expect(end.index).toBe(7);
            expect(armed, JSON.stringify(out)).toBeDefined();
            expect(Math.hypot(armed!.anchorX - armed!.nx, armed!.anchorY - armed!.ny), "anchored where it stands").toBeLessThan(0.01);
            expect(nodeSteps(afterArm).reduce((a, b) => a + b, 0), "it rests after the new pin").toBe(0);
            expect(end.leg, "resting before its first leg").toBe(-1);
        }, 40_000);

        it.each(["no-preference", "reduce"] as const)("pinNodeSameRest: pinNode to the pin at rest (hold %s)", async (hold) => {
            const r = await open(width, dark, "no-preference", { count: 24, pinned: true }, async (page) => {
                await onLeg(page);
                await until(page, "window.fixture.read().leg < 0 && window.fixture.read().armed", 8000);
                await page.waitForTimeout(150);
                await record(page, 0);
                await page.waitForTimeout(150);
                if (hold === "reduce") {
                    await page.emulateMedia({ reducedMotion: "reduce" });
                    await page.waitForTimeout(250);
                }
                const before = await rd(page, 0);
                await pinNode(page, 0);
                await page.waitForTimeout(150);
                const after = await rd(page, 0);
                if (hold === "reduce") await page.emulateMedia({ reducedMotion: "no-preference" });
                let nextLeg = true;
                await until(page, "window.fixture.read().leg >= 0", 6000).catch(() => (nextLeg = false));
                await page.waitForTimeout(300);
                return { all: await stopRecording(page), before, after, nextLeg };
            });
            const steps = nodeSteps(r.all);
            const out = {
                width,
                dark,
                hold,
                restEndKept: r.after.nextAt === r.before.nextAt,
                restEndShift: r2(r.after.nextAt - r.before.nextAt),
                anchorShift: r2(Math.hypot(r.after.anchorX - r.before.anchorX, r.after.anchorY - r.before.anchorY)),
                largestStep: r2(Math.max(...steps)),
                nextLeg: r.nextLeg,
            };
            console.log("critic5-browser pinNodeSameRest", JSON.stringify(out));
            expect(Math.max(...steps), JSON.stringify(out)).toBeLessThan(JUMP);
            expect(r.nextLeg, "the next leg starts").toBe(true);
            expect(r.after.nextAt, JSON.stringify(out)).toBe(r.before.nextAt);
            expect(Math.hypot(r.after.anchorX - r.before.anchorX, r.after.anchorY - r.before.anchorY)).toBe(0);
        }, 40_000);
    });
});
