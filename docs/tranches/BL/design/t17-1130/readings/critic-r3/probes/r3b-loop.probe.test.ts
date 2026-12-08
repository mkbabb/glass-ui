// Round-3 critic probe (second seat): the loop, Reduce Motion switched on while an eased
// pause is still easing and a change is still landing. Harness as settlingPaint.test.ts.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ref } from "vue";

const reduce = ref(false);
vi.mock("@glass/composables/motion/core/useReducedMotion", () => ({ useReducedMotion: () => reduce }));

import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";

let clock = 1000;
let frames: Array<() => void> = [];

beforeEach(() => {
    clock = 1000;
    frames = [];
    reduce.value = false;
    let id = 0;
    const pending = new Map<number, () => void>();
    vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
        const mine = ++id;
        pending.set(mine, cb);
        frames.push(() => {
            const f = pending.get(mine);
            pending.delete(mine);
            f?.();
        });
        return mine;
    });
    vi.stubGlobal("cancelAnimationFrame", (h: number) => pending.delete(h));
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("performance", { now: () => clock });
    vi.stubGlobal("document", { hidden: false, addEventListener: vi.fn(), removeEventListener: vi.fn() });
    vi.stubGlobal("window", { devicePixelRatio: 1, matchMedia: () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }) });
});
afterEach(() => vi.unstubAllGlobals());

function frame(n = 1): void {
    for (let i = 0; i < n; i++) {
        clock += 1000 / 60;
        for (const f of frames.splice(0)) f();
    }
}

it("PROBE Reduce Motion switched on during an eased pause: the change still lands", () => {
    let left = 0;
    const canvas = {
        width: 0, height: 0, parentElement: null,
        getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
        dispatchEvent: () => true,
    } as unknown as HTMLCanvasElement;
    const life = createCanvasLifecycle({
        canvas, dprPolicy: 1, resize: () => {},
        buildContext: () => ({ frame: () => { if (left > 0) left -= 1; }, shouldContinue: () => true, settling: () => left > 0 }),
    });
    life.arm();
    frame(10);
    left = 40;
    life.wake();
    frame(3);
    life.suspend("manual"); // an eased pause: the loop keeps running while the pace eases
    frame(3);
    const owed = left;
    reduce.value = true; // the preference changes during that ease
    frame(80);
    console.log("PROBE rm-toggle", JSON.stringify({ owedAtToggle: owed, leftAfter: left }));
    expect(left).toBe(0);
    life.dispose();
});
