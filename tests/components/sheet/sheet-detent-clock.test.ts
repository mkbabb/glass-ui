// The detent engine's frame clock: each frame advances what script moves on the page's frames
// by its interval held to one 30 Hz frame, as `useSpring` and the exit clock do, so a long
// frame covers at most 33 ms of it instead of skipping a stretch. With a box the open and the
// close slide on the compositor; the engine on its own plays the same path on the page's
// frames, and a rung change rides the spring.
import { effectScope, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSheetSlide } from "@glass/components/sheet/detents/use";

// A frame clock the test runs by hand: each `frame(at)` fires the callbacks queued since the
// last one at that timestamp. `performance.now()` reads 1000 ms.
let queue: FrameRequestCallback[] = [];
const frame = (at: number) => {
    const run = queue;
    queue = [];
    for (const cb of run) cb(at);
};
const hz30 = 1000 / 30;

beforeEach(() => {
    queue = [];
    const request = (cb: FrameRequestCallback): number => queue.push(cb);
    vi.stubGlobal("requestAnimationFrame", request);
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
    Object.defineProperty(window, "requestAnimationFrame", {
        configurable: true,
        writable: true,
        value: request,
    });
    vi.spyOn(performance, "now").mockReturnValue(1000);
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

/** An engine with no box, opened at `rung` of `ladder`. */
async function opened(ladder: number[], rung: number) {
    const scope = effectScope();
    const engine = scope.run(() => {
        const open = ref(false);
        const engine = useSheetSlide({
            open,
            side: () => "bottom",
            ladder: () => ladder,
            detent: ref<number | null>(rung),
            requestClose: () => undefined,
        }, null);
        open.value = true;
        return engine;
    })!;
    // The open waits for the render that would lay a box out.
    await nextTick();
    return { engine, stop: () => (scope.stop(), (queue = [])) };
}

describe("the detent engine's frame clock", () => {
    it("plays the open on its own across a long frame by at most one 30 Hz frame", async () => {
        const rise = async (gaps: number[]) => {
            const { engine, stop } = await opened([1], 1);
            let at = 1000;
            frame(at);
            for (const gap of gaps) frame((at += gap));
            const value = engine.t.value;
            stop();
            return value;
        };
        // A 200 ms frame (a table that mounts as the sheet rises) moves the sheet as far as
        // one 30 Hz frame does, not six.
        const steady = await rise([hz30, hz30]);
        const long = await rise([hz30, 200]);
        expect(steady).toBeGreaterThan(0);
        expect(steady).toBeLessThan(1);
        expect(long).toBeCloseTo(steady, 9);
        // At 30 Hz the rise keeps its clock: six 33 ms frames land where one 200 ms span of
        // 60 Hz frames does.
        expect(await rise(Array(6).fill(hz30))).toBeCloseTo(await rise(Array(12).fill(1000 / 60)), 9);
    });

    it("steps a rung change across a long frame by at most one 30 Hz frame", async () => {
        const change = async (gaps: number[]) => {
            const { engine, stop } = await opened([0.5, 1], 0.5);
            // The open lands at its rung on frames before the change sets out.
            for (let at = 0; at < 990 && engine.t.value !== 0.5; at += 1000 / 60) frame(at);
            expect(engine.t.value).toBe(0.5);
            engine.snapTo(1);
            let at = 1000;
            frame(at);
            for (const gap of gaps) frame((at += gap));
            const value = engine.t.value;
            stop();
            return value;
        };
        const steady = await change([hz30, hz30]);
        const long = await change([hz30, 200]);
        expect(steady).toBeGreaterThan(0.5);
        expect(steady).toBeLessThan(1);
        expect(long).toBeCloseTo(steady, 9);
        expect(await change(Array(6).fill(hz30))).toBeCloseTo(
            await change(Array(12).fill(1000 / 60)),
            9,
        );
    });
});
