// Reduce Motion turned on while a pause is still easing the field to a stop, with a change
// still landing: the loop parks, and held frames draw the change until it lands.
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
    vi.stubGlobal("window", {
        devicePixelRatio: 1,
        matchMedia: () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
    });
});
afterEach(() => vi.unstubAllGlobals());

function frame(n = 1): void {
    for (let i = 0; i < n; i++) {
        clock += 1000 / 60;
        for (const f of frames.splice(0)) f();
    }
}

it("a change still landing when Reduce Motion turns on during an eased pause lands, then the loop parks", () => {
    let left = 0;
    let draws = 0;
    const canvas = {
        width: 0,
        height: 0,
        parentElement: null,
        getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
        dispatchEvent: () => true,
    } as unknown as HTMLCanvasElement;
    const life = createCanvasLifecycle({
        canvas,
        dprPolicy: 1,
        resize: () => {},
        buildContext: () => ({
            frame: () => {
                draws += 1;
                if (left > 0) left -= 1;
            },
            shouldContinue: () => true,
            settling: () => left > 0,
        }),
    });
    life.arm();
    frame(10);
    left = 40;
    life.wake();
    frame(3);
    life.suspend("manual");
    frame(3);
    expect(left).toBeGreaterThan(0);
    reduce.value = true;
    frame(80);
    expect(left).toBe(0);
    const landed = draws;
    frame(10);
    expect(draws).toBe(landed);
    life.dispose();
});
