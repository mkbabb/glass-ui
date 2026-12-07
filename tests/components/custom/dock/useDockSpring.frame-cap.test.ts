// The dock's spring and the exit clock advance each frame by its interval, held to one 30 Hz
// frame (`frameStep`), and keep nothing from frame to frame. So a page painting at 30 Hz or
// faster runs a motion on the wall clock, a lone long frame covers at most 33 ms of it and
// delays the rest by what it overran, a page painting slower stretches the motion by its
// frame over 33 ms, and a reversal's clock runs on from the last frame the reversed spring
// painted, in the frame it was asked for.
// On keyframes.js's own loop a frame covered the whole time since the last one: under a
// 4x CPU throttle the second frame of a close came 24 to 92 ms after the first, and the
// leaving face went from 0.91 to 0 in that one frame. Capped at a 60 Hz frame, a dock
// motion on a page painting at 30 Hz took twice its time.

import { SpringProgress } from "@mkbabb/keyframes.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DOCK_SPRING } from "@glass/components/dock/constants";
import { useDockSpring } from "@glass/components/dock/composables/useDockSpring";
import { runExitClock } from "@glass/composables/motion/spring/exitClock";

const CAP = 1000 / 30;
let queue: FrameRequestCallback[] = [];

/** Run every pending animation-frame callback with the frame's timestamp. */
function frameAt(now: number): void {
    const due = queue;
    queue = [];
    for (const callback of due) callback(now);
}

/** The dock spring's position `ms` after it set out from `from` toward 1. */
function springAt(ms: number, from = 0, velocity = 0): number {
    const reference = new SpringProgress({
        response: DOCK_SPRING.response,
        dampingFraction: DOCK_SPRING.dampingFraction,
    });
    reference.reset(from, velocity);
    reference.target = 1;
    const value = reference.tickToTime(ms / 1000);
    reference.dispose();
    return value;
}

const now = (ms: number) => vi.spyOn(performance, "now").mockReturnValue(ms);

beforeEach(() => {
    queue = [];
    now(1000);
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
        queue.push(callback);
        return queue.length;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {
        queue = [];
    });
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("useDockSpring — each frame advances by its interval, held to one 30 Hz frame", () => {
    it("covers one 30 Hz frame of the spring in a lone 80 ms frame, and the wall clock after it", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        spring.playTo(0, 1, { onFrame: (value) => values.push(value) });

        frameAt(1008);
        expect(values[0], "the first frame covers the time since the spring set out").toBeCloseTo(springAt(8), 6);
        frameAt(1088);
        expect(values.at(-1), "an 80 ms frame covers 1000 / 30 ms of the spring").toBeCloseTo(springAt(8 + CAP), 6);
        frameAt(1096);
        expect(values.at(-1), "the next 8 ms frame covers 8 ms: nothing is kept").toBeCloseTo(springAt(16 + CAP), 6);
        spring.dispose();
    });

    it("holds the first frame to one 30 Hz frame, and paints the start for a frame begun before it set out", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        spring.playTo(0, 1, { onFrame: (value) => values.push(value) });
        frameAt(996);
        expect(values[0], "a frame begun before the spring set out").toBe(0);
        spring.dispose();

        const late = useDockSpring(DOCK_SPRING);
        const lateValues: number[] = [];
        late.playTo(0, 1, { onFrame: (value) => lateValues.push(value) });
        frameAt(1090);
        expect(lateValues[0], "a first frame 90 ms late").toBeCloseTo(springAt(CAP), 6);
        late.dispose();
    });

    it("keeps the wall clock at 120 Hz and at 30 Hz, from its first frame", () => {
        for (const hz of [120, 30]) {
            const interval = 1000 / hz;
            const spring = useDockSpring(DOCK_SPRING);
            const values: number[] = [];
            spring.playTo(0, 1, { onFrame: (value) => values.push(value) });
            for (let i = 1; i <= 9; i++) frameAt(1000 + i * interval);
            expect(values.at(-1), `${hz} Hz`).toBeCloseTo(springAt(9 * interval), 6);
            spring.dispose();
        }
    });

    it("keeps the wall clock at 45 Hz, on a 120 Hz screen (17 and 25 ms in turn) and a 60 Hz one (17 and 33)", () => {
        for (const intervals of [[50 / 3, 25], [50 / 3, 100 / 3]]) {
            const spring = useDockSpring(DOCK_SPRING);
            const values: number[] = [];
            spring.playTo(0, 1, { onFrame: (value) => values.push(value) });
            let t = 1000;
            for (let i = 0; i < 12; i++) frameAt((t += intervals[i % 2]!));
            expect(values.at(-1)).toBeCloseTo(springAt(t - 1000), 6);
            spring.dispose();
        }
    });

    it("stretches a motion on a page painting every 80 ms by 80 / 33.3", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        spring.playTo(0, 1, { onFrame: (value) => values.push(value) });
        for (let i = 1; i <= 6; i++) frameAt(1000 + i * 80);
        expect(values.at(-1), "six frames cover six 30 Hz frames").toBeCloseTo(springAt(6 * CAP), 6);
        spring.dispose();
    });

    it("runs a second reversal before any frame from the last frame painted", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        let velocity = 0;
        spring.playTo(0, 1, { onFrame: (value, v) => ((velocity = v), values.push(value)) });
        frameAt(1008);
        frameAt(1016);
        const at = values.at(-1)!;

        // Reversed at 1020, and back again at 1022, before the reversed episode's frame.
        now(1020);
        spring.playTo(1 - at, 1, { inheritVelocityScale: -1, onFrame: () => {} });
        now(1022);
        const back: number[] = [];
        spring.playTo(at, 1, { inheritVelocityScale: -1, onFrame: (value) => back.push(value) });
        frameAt(1024);

        expect(back[0], "the first motion's own 24 ms, not 2 ms after the second call").toBeCloseTo(springAt(8, at, velocity), 6);
        spring.dispose();
    });

    it("runs a reversal's clock from the last frame the live spring painted", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        let velocity = 0;
        spring.playTo(0, 1, { onFrame: (value, v) => ((velocity = v), values.push(value)) });
        frameAt(1008);
        frameAt(1016);
        const at = values.at(-1)!;

        // The reversal arms 6 ms after that frame; the next frame comes 8 ms after it.
        now(1022);
        const reversed: number[] = [];
        spring.playTo(1 - at, 1, { inheritVelocityScale: -1, onFrame: (value) => reversed.push(value) });
        frameAt(1024);

        expect(reversed[0], "8 ms of the new episode, not 2 and not a still frame").toBeCloseTo(springAt(8, 1 - at, -velocity), 6);
        spring.dispose();
    });

    it("moves in the frame a reversal is asked for from inside a frame callback", () => {
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        let velocity = 0;
        spring.playTo(0, 1, { onFrame: (value, v) => ((velocity = v), values.push(value)) });
        frameAt(1008);
        frameAt(1016);
        const at = values.at(-1)!;

        // A page's own frame callback, queued before the spring's, reverses the dock.
        const reversed: number[] = [];
        queue.unshift(() => {
            now(1024);
            spring.playTo(1 - at, 1, { inheritVelocityScale: -1, onFrame: (value) => reversed.push(value) });
        });
        frameAt(1024);

        expect(reversed.length, "the spring writes in that same frame").toBe(1);
        expect(reversed[0]).toBeCloseTo(springAt(8, 1 - at, -velocity), 6);
        spring.dispose();
    });
});

describe("runExitClock — the same step", () => {
    /** The time from the call to the frame whose eased progress first reaches 1. */
    function lastFrame(ms: number, firstFrame: number, interval: number): number {
        const seen = { end: Number.NaN };
        let frame = firstFrame;
        runExitClock(
            { ms, ease: (k) => k },
            (k) => {
                if (k === 1 && Number.isNaN(seen.end)) seen.end = frame;
            },
            () => {},
        );
        for (; Number.isNaN(seen.end) && frame < 6000; frame += interval) frameAt(frame);
        return seen.end - 1000;
    }

    it("ends within its clock and one frame of the call at 30 Hz and at 120 Hz", () => {
        for (const interval of [1000 / 30, 1000 / 120]) {
            const end = lastFrame(180, 1000 + interval / 2, interval);
            expect(end).toBeGreaterThanOrEqual(180);
            expect(end).toBeLessThan(180 + interval);
        }
    });

    it("ends a 250 ms exit 600 ms after the call on a page painting every 80 ms", () => {
        // The first frame 40 ms after the call covers 33.3 ms, and each 80 ms frame after it
        // 33.3: the eighth reaches 250.
        expect(lastFrame(250, 1040, 80)).toBe(600);
    });

    it("covers one 30 Hz frame of the run in a lone 80 ms frame", () => {
        const clock = { ms: 180, ease: (k: number) => k };
        const eased: number[] = [];
        runExitClock(clock, (k) => eased.push(k), () => {});
        frameAt(1008);
        frameAt(1016);
        frameAt(1096);
        frameAt(1104);
        const steps = eased.slice(1).map((k, i) => k - eased[i]!);
        expect(steps[1], "the 80 ms frame").toBeCloseTo(CAP / clock.ms, 9);
        expect(steps[2], "the 8 ms frame after it").toBeCloseTo(8 / clock.ms, 9);
    });

    it("covers the time since the call in its first frame, held to one 30 Hz frame", () => {
        const eased: number[] = [];
        runExitClock({ ms: 180, ease: (k) => k }, (k) => eased.push(k), () => {});
        frameAt(1008);
        expect(eased[0]).toBeCloseTo(8 / 180, 9);

        now(2000);
        const late: number[] = [];
        runExitClock({ ms: 180, ease: (k) => k }, (k) => late.push(k), () => {});
        frameAt(2100);
        expect(late[0], "a close task that ran 100 ms").toBeCloseTo(CAP / 180, 9);
    });
});
