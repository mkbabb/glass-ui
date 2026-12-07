// A restored context is blank, so the surface draws again, paused or not.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
    createCanvasLifecycle,
    RESTORE_DEBOUNCE_MS,
} from "@glass/composables/glass/webgl/createCanvasLifecycle";

let clock = 1000;
let frames: Array<() => void> = [];

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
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
afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

function frame(n = 1): void {
    for (let i = 0; i < n; i++) {
        clock += 1000 / 60;
        for (const f of frames.splice(0)) f();
    }
}

it("draws a paused surface again after its context is restored", () => {
    let draws = 0;
    let rebuild = () => {};
    let lose = () => {};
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
        buildContext: () => ({
            frame: () => void (draws += 1),
            shouldContinue: () => true,
        }),
        bindContextEvents: (r, l) => {
            rebuild = r;
            lose = l;
        },
    });
    life.arm();
    frame(10);
    life.suspend("manual");
    frame(30);
    lose();
    rebuild();
    vi.advanceTimersByTime(RESTORE_DEBOUNCE_MS);
    const before = draws;
    frame(5);
    expect(draws - before).toBe(1);
    life.dispose();
});
