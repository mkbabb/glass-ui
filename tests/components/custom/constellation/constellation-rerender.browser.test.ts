// A pinned Constellation whose parent re-renders with equal behaviour objects
// (constellation-rerender.fixture.ts). The pinned node's drift runs on through the re-render
// with its anchor and its leg, and a pin set by `pinNode` stays. A pin held mid-leg by
// `pause()`, once that has eased to a stop, by a freeze or by Reduce Motion turned on stays still, and runs its leg on from
// where it stood when let go. A new pin set by `pinNode` mid-leg, and a new seed under the pin,
// paused or running, start its drift afresh where the pin stands, as a load does. A count that
// drops below the pin and comes back pins the node a load pins. The node already pinned, named
// again by `pinNode` or by `pinned` (true, then 0), is not a new pin: its leg runs on, and a leg
// held by Reduce Motion runs on when it turns off. Light and dark, at 1440 and 390, with and
// without Reduce Motion for the pin (under Reduce Motion nothing drifts).
//
// A REAL ENGINE, so the field runs on the engine's own frames. `GLASS_BROWSER=webkit` runs it
// in Playwright's WebKit. The page is built by Vite in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { partSheets } from "../../../../vite.part-sheets";

type Fixture = typeof import("./constellation-rerender.fixture");
type Read = ReturnType<Fixture["read"]>;
type Props = Parameters<Fixture["mount"]>[1];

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
    props: Props = {},
): Promise<T> {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            ([d, p]) => (window as unknown as { fixture: Fixture }).fixture.mount(d, p),
            [dark, props] as const,
        );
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

type Point = { x: number; y: number };
const stepsOf = (reads: Point[]) => reads.slice(1).map((r, i) => Math.hypot(r.x - reads[i]!.x, r.y - reads[i]!.y));
const travel = (reads: Point[]) => stepsOf(reads).reduce((sum, s) => sum + s, 0);

/** A pause eases the field's clock to a stop over this long, a frame counting for a 30 Hz frame at most. */
const EASE_MS = 400;
/** The first frame by which a field paused at frame `from` has stopped, two frames to spare. */
function stopped(reads: Timed[], from: number): number {
    let eased = 0;
    let i = from;
    while (i < reads.length - 1 && eased < EASE_MS) eased += Math.min(1000 / 30, reads[++i]!.t - reads[i - 1]!.t);
    return i + 2;
}

type Timed = Read & { t: number };
type Recorder = { fixture: Fixture; reads: Timed[]; stop: boolean };
/** Read the pinned node, or node `index`, on every frame from now until `stopRecording`. */
function record(page: Page, index = -1): Promise<void> {
    return page.evaluate((i) => {
        const w = window as unknown as Recorder;
        w.reads = [];
        w.stop = false;
        const step = () => {
            w.reads.push({ ...w.fixture.read(), ...(i < 0 ? {} : w.fixture.nodeAt(i)), t: performance.now() });
            if (!w.stop) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, index);
}
const recorded = (page: Page) => page.evaluate(() => (window as unknown as Recorder).reads.length);
const stopRecording = (page: Page) =>
    page.evaluate(() => {
        const w = window as unknown as Recorder;
        w.stop = true;
        return w.reads;
    });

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

        it.each(["pause", "freeze", "reduce"] as const)(
            "a pin held mid-leg by %s stays still and runs its leg on from where it stood",
            async (how) => {
                const reads = await open(width, dark, "no-preference", async (page) => {
                    await page.waitForFunction(
                        () => (window as unknown as { fixture: Fixture }).fixture.read().leg >= 0,
                        null,
                        { timeout: 8000 },
                    );
                    await record(page);
                    await page.waitForTimeout(300);
                    const set = async (on: boolean) => {
                        const at = await recorded(page);
                        if (how === "reduce")
                            await page.emulateMedia({ reducedMotion: on ? "reduce" : "no-preference" });
                        else
                            return page.evaluate(
                                ([h, o]) => {
                                    const w = window as unknown as Recorder;
                                    w.fixture.hold(h, o);
                                    return w.reads.length;
                                },
                                [how, on] as const,
                            );
                        return at;
                    };
                    const heldAt = await set(true);
                    await page.waitForTimeout(1200);
                    const releasedAt = await set(false);
                    await page.waitForTimeout(400);
                    return { all: await stopRecording(page), heldAt, releasedAt };
                });
                const before = reads.all.slice(0, reads.heldAt);
                // A pause eases the field to a stop; the other two stop it at once. Counted in time: as many
                // frames as are 800 ms at 60 Hz are less than the ease where the display runs faster.
                const held = reads.all.slice(how === "pause" ? stopped(reads.all, reads.heldAt - 1) : reads.heldAt + 10, reads.releasedAt);
                const after = stepsOf(reads.all.slice(reads.releasedAt - 1));
                // The first three frames the pin moves on once let go, early in its leg, where
                // the leg's ease-in has not yet grown the steps.
                const moving = after.findIndex((s) => s > 0);
                const firstThree = after.slice(moving, moving + 3);
                const largest = Math.max(...stepsOf(before));
                const note = JSON.stringify({ before: stepsOf(before).slice(-4), after: after.slice(0, 8) });
                expect(largest, "the pin moves on its leg before the hold").toBeGreaterThan(0);
                expect(held.length, "frames read while held").toBeGreaterThan(5);
                expect(travel(held), "the pin holds still while held").toBe(0);
                expect(moving, "the pin moves again once let go").toBeGreaterThanOrEqual(0);
                expect(Math.max(...firstThree), note).toBeLessThanOrEqual(3 * largest);
            },
            30_000,
        );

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

        const onLeg = (page: Page) =>
            page.waitForFunction(() => (window as unknown as { fixture: Fixture }).fixture.read().leg >= 0, null, {
                timeout: 8000,
            });

        it("a pin paused mid-leg and given a new seed runs on from the new field's pin when resumed", async () => {
            const reads = await open(width, dark, "no-preference", async (page) => {
                await onLeg(page);
                await record(page);
                await page.waitForTimeout(300);
                const heldAt = await recorded(page);
                await page.evaluate(() => {
                    const f = (window as unknown as { fixture: Fixture }).fixture;
                    f.hold("pause", true);
                    f.set({ seed: "other" });
                });
                await page.waitForTimeout(1600);
                const resumedAt = await recorded(page);
                await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.hold("pause", false));
                await page.waitForTimeout(400);
                return { all: await stopRecording(page), heldAt, resumedAt };
            });
            const before = reads.all.slice(0, reads.heldAt);
            const shown = reads.all[reads.resumedAt - 1]!;
            const last = before.at(-1)!;
            const largest = Math.max(...stepsOf(before));
            const after = stepsOf(reads.all.slice(reads.resumedAt - 1));
            const note = JSON.stringify({ before: stepsOf(before).slice(-4), after: after.filter((s) => s > 0).slice(0, 4) });
            expect(largest, "the pin moves on its leg before the pause").toBeGreaterThan(0);
            expect(Math.hypot(shown.x - last.x, shown.y - last.y), "the new field is drawn while held").toBeGreaterThan(1);
            expect(Math.max(...after), note).toBeLessThanOrEqual(3 * largest);
        }, 30_000);

        it("a running pin given a new seed anchors its drift where a load with that seed does", async () => {
            const live = await open(width, dark, "no-preference", async (page) => {
                await onLeg(page);
                await page.waitForTimeout(300);
                await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.set({ seed: "other" }));
                await page.waitForTimeout(1800);
                return page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.read());
            });
            const loaded = await open(
                width,
                dark,
                "no-preference",
                async (page) => {
                    await page.waitForFunction(() => (window as unknown as { fixture: Fixture }).fixture.read().armed, null, {
                        timeout: 8000,
                    });
                    return page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.read());
                },
                { seed: "other" },
            );
            const gap = Math.hypot(live.anchorX - loaded.anchorX, live.anchorY - loaded.anchorY);
            expect(gap, JSON.stringify({ live, loaded })).toBeLessThan(1);
        }, 30_000);

        it("pinNode mid-leg starts the new pin's drift where it stands, off the old pin's leg", async () => {
            const reads = await open(width, dark, "no-preference", async (page) => {
                await onLeg(page);
                await page.waitForTimeout(300);
                await record(page, 7);
                await page.waitForTimeout(200);
                const pinnedAt = await recorded(page);
                const at = await page.evaluate(() => {
                    const f = (window as unknown as { fixture: Fixture }).fixture;
                    const node = f.nodeAt(7);
                    f.pinNode(7);
                    return node;
                });
                await page.waitForTimeout(400);
                return { all: await stopRecording(page), pinnedAt, at };
            });
            const before = reads.all.slice(0, reads.pinnedAt);
            const largest = Math.max(...stepsOf(before));
            const after = stepsOf(reads.all.slice(reads.pinnedAt - 1));
            const end = reads.all.at(-1)!;
            const note = JSON.stringify({ before: stepsOf(before).slice(-4), after: after.filter((s) => s > 0).slice(0, 4) });
            expect(largest, "node 7 drifts before it is pinned").toBeGreaterThan(0);
            expect(Math.max(...after), note).toBeLessThanOrEqual(3 * largest);
            expect(end.index).toBe(7);
            expect(Math.hypot(end.anchorX - reads.at.x, end.anchorY - reads.at.y), "anchored where it was pinned").toBeLessThan(0.01);
        }, 30_000);

        it.each(["no-preference", "reduce"] as const)(
            "a count that drops below the pin and comes back pins the node a load pins (motion %s)",
            async (motion) => {
                const props = { count: 10, pinned: 5 };
                const read = (page: Page) => page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.read());
                const live = await open(
                    width,
                    dark,
                    motion,
                    async (page) => {
                        await page.waitForTimeout(400);
                        await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.set({ count: 3 }));
                        await page.waitForTimeout(1500);
                        const dipped = await read(page);
                        await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.set({ count: 10 }));
                        await page.waitForTimeout(1500);
                        return { dipped, end: await read(page) };
                    },
                    props,
                );
                const loaded = await open(
                    width,
                    dark,
                    motion,
                    async (page) => {
                        await page.waitForTimeout(400);
                        return read(page);
                    },
                    props,
                );
                const note = JSON.stringify({ dipped: [live.dipped.index, live.dipped.nodes], end: live.end, loaded });
                expect(live.dipped.nodes, "the field was replaced by three nodes").toBe(3);
                expect([live.end.index, live.end.nodes, live.end.armed], note).toEqual([loaded.index, loaded.nodes, loaded.armed]);
                expect(Math.hypot(live.end.anchorX - loaded.anchorX, live.end.anchorY - loaded.anchorY), note).toBeLessThan(1);
            },
            30_000,
        );

        describe.each(["pinNode", "pinned"] as const)("the node already pinned, named again by %s", (how) => {
            const nameAgain = (page: Page) =>
                page.evaluate((h) => {
                    const f = (window as unknown as { fixture: Fixture }).fixture;
                    if (h === "pinNode") f.pinNode(f.read().index);
                    else f.set({ pinned: 0 });
                }, how);

            it("mid-leg, is not a new pin: its leg runs on", async () => {
                const r = await open(width, dark, "no-preference", async (page) => {
                    await onLeg(page);
                    await page.waitForTimeout(700);
                    await record(page);
                    await page.waitForTimeout(250);
                    const namedAt = await recorded(page);
                    await nameAgain(page);
                    await page.waitForTimeout(400);
                    return { all: await stopRecording(page), namedAt };
                });
                const before = stepsOf(r.all.slice(0, r.namedAt)).slice(-8);
                const after = stepsOf(r.all.slice(r.namedAt - 1)).slice(0, 16);
                const end = r.all.at(-1)!;
                const note = JSON.stringify({ before, after });
                expect(Math.min(...before), "the pin moves on its leg before").toBeGreaterThan(0);
                expect(after.filter((s) => s === 0).length, note).toBeLessThanOrEqual(2);
                expect(end.index).toBe(0);
                expect(end.leg, "the same leg runs on").toBe(r.all[r.namedAt - 1]!.leg);
            }, 30_000);

            it("while Reduce Motion holds it mid-leg, runs its leg on when Reduce Motion turns off", async () => {
                const r = await open(width, dark, "no-preference", async (page) => {
                    await onLeg(page);
                    await record(page);
                    await page.waitForTimeout(300);
                    const heldAt = await recorded(page);
                    await page.emulateMedia({ reducedMotion: "reduce" });
                    await page.waitForTimeout(300);
                    await nameAgain(page);
                    await page.waitForTimeout(600);
                    const releasedAt = await recorded(page);
                    await page.emulateMedia({ reducedMotion: "no-preference" });
                    await page.waitForTimeout(400);
                    return { all: await stopRecording(page), heldAt, releasedAt };
                });
                const before = r.all.slice(0, r.heldAt);
                const held = r.all.slice(r.heldAt + 10, r.releasedAt);
                const after = stepsOf(r.all.slice(r.releasedAt - 1));
                const end = r.all.at(-1)!;
                const largest = Math.max(...stepsOf(before));
                const moving = after.findIndex((s) => s > 0);
                const note = JSON.stringify({ before: stepsOf(before).slice(-4), after: after.slice(0, 8) });
                expect(largest, "the pin moves on its leg before the hold").toBeGreaterThan(0);
                expect(travel(held), "the pin holds still while held").toBe(0);
                // Let go, it moves within a few frames, on the leg it stood on.
                expect(moving, note).toBeGreaterThanOrEqual(0);
                expect(moving, note).toBeLessThanOrEqual(4);
                expect(end.leg, "the same leg runs on").toBe(before.at(-1)!.leg);
            }, 30_000);
        });
    });
});
