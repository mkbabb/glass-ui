// The round-4 critic's unit cases: a slow stretch that ended less than a quarter second
// before a motion starts, the page painting fast frames between that no clock reads. Copied into a tree's tests/components/custom/dock/ to run. Each
// case asserts what v11.1.1 does (a lone long frame covers one 60 Hz frame), so a case
// that fails names a frame that covered more.
import { SpringProgress } from "@mkbabb/keyframes.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DOCK_SPRING } from "@glass/components/dock/constants";
import type { useDockSpring as UseDockSpring } from "@glass/components/dock/composables/useDockSpring";
import type { runExitClock as RunExitClock } from "@glass/composables/motion/spring/exitClock";

let queue: FrameRequestCallback[] = [];
let useDockSpring: typeof UseDockSpring;
let runExitClock: typeof RunExitClock;
const F = 1000 / 60;

function frameAt(now: number): void {
    const due = queue;
    queue = [];
    for (const callback of due) callback(now);
}
function springAt(ms: number): number {
    const reference = new SpringProgress({ response: DOCK_SPRING.response, dampingFraction: DOCK_SPRING.dampingFraction });
    reference.reset(0, 0);
    reference.target = 1;
    const value = reference.tickToTime(ms / 1000);
    reference.dispose();
    return value;
}
const now = (ms: number) => vi.spyOn(performance, "now").mockReturnValue(ms);

beforeEach(async () => {
    queue = [];
    now(1000);
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
        queue.push(callback);
        return queue.length;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {
        queue = [];
    });
    vi.resetModules();
    ({ useDockSpring } = await import("@glass/components/dock/composables/useDockSpring"));
    ({ runExitClock } = await import("@glass/composables/motion/spring/exitClock"));
});
afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

/** A dock motion on a page painting every 80 ms, whose last frame is at 1400. */
function slowStretch(): void {
    const slow = useDockSpring(DOCK_SPRING);
    slow.playTo(0, 1, { onFrame: () => {} });
    for (const t of [1080, 1160, 1240, 1320, 1400]) frameAt(t);
    slow.dispose();
}

describe("critic, round 4: a slow stretch that ended under a quarter second ago", () => {
    it("dock: a motion set out 100 ms after it, whose first frame comes 88 ms later, covers a 60 Hz frame", () => {
        slowStretch();
        // The page then paints at 120 Hz, with no clock of glass's running to read it.
        for (let t = 1408; t < 1500; t += 8) frameAt(t);
        now(1500);
        const spring = useDockSpring(DOCK_SPRING);
        const values: number[] = [];
        spring.playTo(0, 1, { onFrame: (value) => values.push(value) });
        frameAt(1588);
        console.log("dock first frame: value", values[0], "springAt(80)", springAt(80), "springAt(F)", springAt(F));
        expect(values[0], "v11.1.1 takes 16.667 ms").toBeCloseTo(springAt(F), 4);
        spring.dispose();
    });

    it("exit: an exit set out 100 ms after it, with a lone 88 ms second frame, covers a 60 Hz frame there", () => {
        slowStretch();
        // The page then paints at 120 Hz, with no clock of glass's running to read it.
        for (let t = 1408; t < 1500; t += 8) frameAt(t);
        now(1500);
        const eased: number[] = [];
        const clock = { ms: 180, ease: (k: number) => k };
        const stop = runExitClock(clock, (k) => eased.push(k), () => {});
        frameAt(1508);
        frameAt(1596);
        frameAt(1604);
        stop();
        const steps = eased.slice(1).map((k, i) => (k - eased[i]!) * clock.ms);
        console.log("exit steps (ms of the run)", steps.map((s) => +s.toFixed(2)));
        expect(Math.max(...steps)).toBeLessThanOrEqual(F + 1e-6);
    });

    it("past the quarter second, the same exit covers a 60 Hz frame", () => {
        slowStretch();
        now(1700);
        const eased: number[] = [];
        const clock = { ms: 180, ease: (k: number) => k };
        const stop = runExitClock(clock, (k) => eased.push(k), () => {});
        frameAt(1708);
        frameAt(1796);
        frameAt(1804);
        stop();
        const steps = eased.slice(1).map((k, i) => (k - eased[i]!) * clock.ms);
        expect(Math.max(...steps)).toBeLessThanOrEqual(F + 1e-6);
    });
});
