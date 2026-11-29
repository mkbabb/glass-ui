// The critic's unit cases for the shared frame pace (round 3). Copied into a tree's
// tests/components/custom/dock/ and run there with vitest; not part of the patch.
//   stale     the page's intervals are kept from one motion to the next with no age, so a
//             motion that starts after a slow stretch has ended takes that stretch's cap.
//   drop      on a 60 Hz page, one dropped frame among the three before a lone long frame
//             doubles what that frame may cover.
import { SpringProgress } from "@mkbabb/keyframes.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DOCK_SPRING } from "@glass/components/dock/constants";
import type { useDockSpring as UseDockSpring } from "@glass/components/dock/composables/useDockSpring";
import type { runExitClock as RunExitClock } from "@glass/composables/motion/spring/exitClock";

let queue: FrameRequestCallback[] = [];
let useDockSpring: typeof UseDockSpring;
let runExitClock: typeof RunExitClock;
function frameAt(now: number): void {
    const due = queue;
    queue = [];
    for (const callback of due) callback(now);
}
function springAt(ms: number): number {
    const s = new SpringProgress({ response: DOCK_SPRING.response, dampingFraction: DOCK_SPRING.dampingFraction });
    s.reset(0, 0);
    s.target = 1;
    const v = s.tickToTime(ms / 1000);
    s.dispose();
    return v;
}
/** The spring time (ms) a value was reached at, by bisection on the reference. */
function timeOf(value: number): number {
    let lo = 0, hi = 400;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (springAt(mid) < value) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
}
const now = (ms: number) => vi.spyOn(performance, "now").mockReturnValue(ms);

beforeEach(async () => {
    queue = [];
    now(1000);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.push(cb); return queue.length; });
    vi.stubGlobal("cancelAnimationFrame", () => { queue = []; });
    vi.resetModules();
    ({ useDockSpring } = await import("@glass/components/dock/composables/useDockSpring"));
    ({ runExitClock } = await import("@glass/composables/motion/spring/exitClock"));
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

/** One dock motion on frames at the given times; the spring time each frame covered. */
function covered(times: number[]): number[] {
    const spring = useDockSpring(DOCK_SPRING);
    const values: number[] = [];
    spring.playTo(0, 1, { onFrame: (v) => values.push(v) });
    for (const t of times) frameAt(t);
    spring.dispose();
    const at = values.map(timeOf);
    return at.map((t, i) => +(t - (i ? at[i - 1]! : 0)).toFixed(2));
}

describe("critic: the shared pace", () => {
    it("fresh page: a lone 80 ms second frame covers one 60 Hz frame", () => {
        const steps = covered([1008, 1096, 1104, 1112]);
        console.log("fresh", JSON.stringify(steps));
        expect(steps[1]).toBeLessThanOrEqual(1000 / 60 + 0.05);
    });

    it("stale: after a motion at 80 ms frames, a fast page's lone long second frame covers 80 ms", () => {
        covered([1080, 1160, 1240, 1320, 1400]);
        // 1.6 s with no motion, then a fresh motion on a 120 Hz page with an 80 ms second frame.
        now(3000);
        const steps = covered([3008, 3096, 3104, 3112, 3120, 3128]);
        console.log("stale", JSON.stringify(steps));
        expect(steps[1], "covers what the earlier slow page's frame was").toBeGreaterThan(70);
    });

    it("drop: on a 60 Hz page, one 33 ms frame among the three before a lone 100 ms frame lets it cover 33 ms", () => {
        const f = 1000 / 60;
        let t = 1000;
        const times = [(t += f), (t += f), (t += 2 * f), (t += f), (t += 100), (t += f)];
        const steps = covered(times);
        console.log("drop", JSON.stringify(steps));
        expect(steps[4]).toBeGreaterThan(30);
    });

    it("exit, stale: after the page's frames were noted at 80 ms, a fast page's exit covers 80 ms in a lone long frame", () => {
        covered([1080, 1160, 1240, 1320, 1400]);
        now(3000);
        const eased: number[] = [];
        runExitClock({ ms: 180, ease: (k) => k }, (k) => eased.push(k), () => {});
        frameAt(3008); frameAt(3096); frameAt(3104); frameAt(3112);
        const steps = eased.slice(1).map((k, i) => +((k - eased[i]!) * 180).toFixed(2));
        console.log("exit stale", JSON.stringify(eased.map((k) => +(k * 180).toFixed(2))), JSON.stringify(steps));
        expect(Math.max(...steps)).toBeGreaterThan(70);
    });

    it("exit, stale: a close whose own task runs 100 ms covers the stale cap in its first frame", () => {
        covered([1080, 1160, 1240, 1320, 1400]);
        now(3000);
        const eased: number[] = [];
        runExitClock({ ms: 180, ease: (k) => k }, (k) => eased.push(k), () => {});
        frameAt(3100);
        console.log("exit first after a 100 ms close task, stale", +(eased[0]! * 180).toFixed(2));
        expect(eased[0]! * 180).toBeGreaterThan(70);
    });
});
