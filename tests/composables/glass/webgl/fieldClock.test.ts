// The field's clock: its time carries on across a park, a pause eases it to a stop and
// a play eases it back, and a pause parks at once where an ease cannot reach or would
// cost a long task per frame (a Canvas2D frame, a loop slower than 20 Hz). The pace is
// the loop's, so one late or early frame does not decide it.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ref } from "vue";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";
import { useCanvas2D } from "@glass/composables/glass/canvas2d/useCanvas2D";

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
    vi.stubGlobal("document", {
        hidden: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    });
    vi.stubGlobal("window", {
        devicePixelRatio: 1,
        matchMedia: () => ({
            matches: false,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        }),
    });
});
afterEach(() => vi.unstubAllGlobals());

/** Display frames `ms` apart: every callback queued before each one runs. */
function frame(n = 1, ms = 1000 / 60): void {
    for (let i = 0; i < n; i++) {
        clock += ms;
        for (const f of frames.splice(0)) f();
    }
}

function canvas(): HTMLCanvasElement {
    return {
        width: 0,
        height: 0,
        parentElement: null,
        getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
        getContext: () => ({ setTransform: vi.fn(), clearRect: vi.fn() }),
        dispatchEvent: () => true,
    } as unknown as HTMLCanvasElement;
}

/** A field that records the time of every frame it draws. */
function field() {
    const times: number[] = [];
    const life = createCanvasLifecycle({
        canvas: canvas(),
        dprPolicy: 1,
        resize: () => {},
        buildContext: () => ({
            frame: (t) => void times.push(t),
            shouldContinue: () => true,
        }),
    });
    life.arm();
    return { life, times };
}

const steps = (t: number[]): number[] => t.slice(1).map((v, i) => v - t[i]!);

it("carries the field's time on across a park", () => {
    const { life, times } = field();
    frame(240);
    const before = times.at(-1)!;
    life.suspend("tab-hidden");
    frame(300);
    life.resume("tab-hidden");
    frame(2);
    expect(times.at(-2)!).toBeCloseTo(before + 1 / 60, 6);
    life.dispose();
});

it("eases a pause to a stop, and a play back to full speed", () => {
    const { life, times } = field();
    frame(60);
    const atPause = times.length;
    life.suspend("manual");
    frame(60);
    const out = steps(times.slice(atPause - 1));
    expect(out.length).toBeGreaterThan(15);
    expect(out[0]!).toBeGreaterThan(0.9 / 60);
    expect(out.at(-1)!).toBeLessThan(0.05 / 60);
    for (let i = 1; i < out.length; i++) expect(out[i]!).toBeLessThanOrEqual(out[i - 1]! + 1e-9);
    const parked = times.length;
    frame(30);
    expect(times.length).toBe(parked);

    const atPlay = times.length;
    life.resume("manual");
    frame(60);
    const up = steps(times.slice(atPlay));
    expect(up[0]!).toBeLessThan(0.1 / 60);
    expect(up.at(-1)!).toBeCloseTo(1 / 60, 6);
    life.dispose();
});

it("holds a field paused off screen at rest, so its play eases in", () => {
    const { life, times } = field();
    frame(60);
    life.suspend("off-screen");
    life.suspend("manual");
    life.resume("off-screen");
    frame(10);
    const atPlay = times.length;
    life.resume("manual");
    frame(30);
    const up = steps(times.slice(atPlay));
    expect(up[0]!).toBeLessThan(0.1 / 60);
    life.dispose();
});

it("parks a pause at once on a loop slower than 20 Hz", () => {
    const { life, times } = field();
    frame(12, 83);
    const atPause = times.length;
    life.suspend("manual");
    frame(12, 83);
    expect(times.length).toBe(atPause);
    life.dispose();
});

/** Frames drawn after a pause made right after one frame of `lastMs` on a loop of `ms`. */
function framesAfterPause(ms: number, lastMs: number): number {
    const { life, times } = field();
    frame(30, ms);
    frame(1, lastMs);
    const atPause = times.length;
    life.suspend("manual");
    frame(40, ms);
    life.dispose();
    return times.length - atPause;
}

it("eases a pause at 30 Hz whichever side of 33.3 ms its last frame falls", () => {
    expect(framesAfterPause(1000 / 30, 33.0)).toBeGreaterThan(5);
    expect(framesAfterPause(1000 / 30, 33.7)).toBeGreaterThan(5);
});

it("eases a pause after one late frame at 60 Hz and at 120 Hz", () => {
    expect(framesAfterPause(1000 / 60, 34)).toBeGreaterThan(5);
    expect(framesAfterPause(1000 / 120, 33.5)).toBeGreaterThan(5);
});

it("parks a pause at once on a 12 Hz loop after one quick frame", () => {
    expect(framesAfterPause(83, 16)).toBe(0);
});

it("parks a Canvas2D pause at once, since its frame draws at the wall clock", () => {
    let renders = 0;
    const handle = useCanvas2D({
        canvas: ref(canvas()),
        setup: () => ({ render: () => void (renders += 1) }),
    });
    frame(60);
    const atPause = renders;
    handle.suspend();
    frame(60);
    expect(renders).toBe(atPause);
    expect(handle.isRunning()).toBe(false);
    handle.dispose();
});
