// The exit clock advances each frame by its interval, held to one 30 Hz frame (`frameStep`),
// and keeps nothing from frame to frame. So a page painting at 30 Hz or faster runs a motion on
// the wall clock, a lone long frame covers at most 33 ms of it and delays the rest by what it
// overran, and a page painting slower stretches the motion by its frame over 33 ms. On
// keyframes.js's own loop a frame covered the whole time since the last one: under a 4x CPU
// throttle the second frame of a close came 24 to 92 ms after the first, and the leaving face
// went from 0.91 to 0 in that one frame.

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { runExitClock } from "@glass/composables/motion/spring/exitClock";

const CAP = 1000 / 30;
let queue: FrameRequestCallback[] = [];

/** Run every pending animation-frame callback with the frame's timestamp. */
function frameAt(now: number): void {
    const due = queue;
    queue = [];
    for (const callback of due) callback(now);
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

describe("runExitClock — each frame advances by its interval, held to one 30 Hz frame", () => {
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
