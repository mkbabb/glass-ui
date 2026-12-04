// Critic round 2: the field clock's pause at its 30 Hz edge, and the WebGPU validation
// probe's park meeting an owner's pause made before the canvas exists.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";

let clock = 1000;
let frames: Array<() => void> = [];

beforeEach(() => {
    clock = 1000;
    frames = [];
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

function frame(ms: number): void {
    clock += ms;
    for (const f of frames.splice(0)) f();
}

function field() {
    const times: number[] = [];
    const life = createCanvasLifecycle({
        canvas: {
            width: 0,
            height: 0,
            parentElement: null,
            getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
            dispatchEvent: () => true,
        } as unknown as HTMLCanvasElement,
        dprPolicy: 1,
        resize: () => {},
        buildContext: () => ({ frame: (t) => void times.push(t), shouldContinue: () => true }),
    });
    return { life, times };
}

/** Frames drawn after a pause made right after a frame of `lastMs`, on a loop of `ms`. */
function framesAfterPause(ms: number, lastMs: number): number {
    const { life, times } = field();
    life.arm();
    for (let i = 0; i < 30; i++) frame(ms);
    frame(lastMs);
    const at = times.length;
    life.suspend("manual");
    for (let i = 0; i < 40; i++) frame(ms);
    life.dispose();
    return times.length - at;
}

it("reads the pause at 30 Hz with a frame's jitter either side of 33.3 ms", () => {
    const r = {
        "30 Hz, last 33.0 ms": framesAfterPause(33.3, 33.0),
        "30 Hz, last 33.7 ms": framesAfterPause(33.3, 33.7),
        "60 Hz, last frame 34 ms (one dropped)": framesAfterPause(16.7, 34),
        "120 Hz, last frame 33.5 ms": framesAfterPause(8.33, 33.5),
    };
    console.log("CRIT2 pause-edge", JSON.stringify(r));
    expect(r["30 Hz, last 33.0 ms"]).toBeGreaterThan(5);
});

it("an owner's pause made before arm, then a park and play across a probe (as the WebGPU validation probe does)", () => {
    const { life, times } = field();
    life.suspend("manual"); // the owner's pause, before the canvas arms (row 209)
    life.arm();
    frame(16.7);
    // useWebGPUCanvas: lifecycle.suspend("manual") ... await probe ... lifecycle.resume("manual")
    life.suspend("manual");
    life.resume("manual");
    frame(16.7);
    const r = { runningAfterProbe: life.running, drawnSoFar: times.length };
    for (let i = 0; i < 20; i++) frame(16.7);
    console.log("CRIT2 probe-pause", JSON.stringify({ ...r, drawnAfter20Frames: times.length }));
    life.dispose();
});
