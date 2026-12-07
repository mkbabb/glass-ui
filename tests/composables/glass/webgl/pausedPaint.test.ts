// A paused canvas answers a change with one held frame, reads no layout to do it, and a
// change that lands while it is also parked (a hidden tab) is painted when it returns.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";

let clock = 1000;
let frames: Array<() => void> = [];
let listeners: Record<string, Array<() => void>> = {};
let doc: { hidden: boolean };
let layoutReads = 0;

beforeEach(() => {
    clock = 1000;
    frames = [];
    listeners = {};
    layoutReads = 0;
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
    doc = {
        hidden: false,
        addEventListener: (t: string, cb: () => void) => void (listeners[t] ??= []).push(cb),
        removeEventListener: vi.fn(),
    } as unknown as { hidden: boolean };
    vi.stubGlobal("document", doc);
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

/** One display frame at 60 Hz: every callback queued before it runs. */
function frame(n = 1): void {
    for (let i = 0; i < n; i++) {
        clock += 1000 / 60;
        for (const f of frames.splice(0)) f();
    }
}

function setTabHidden(hidden: boolean): void {
    doc.hidden = hidden;
    for (const f of listeners.visibilitychange ?? []) f();
}

function surface() {
    let draws = 0;
    const canvas = {
        width: 0,
        height: 0,
        parentElement: null,
        getBoundingClientRect: () => {
            layoutReads += 1;
            return { width: 100, height: 50, left: 0, top: 0 };
        },
        dispatchEvent: () => true,
    } as unknown as HTMLCanvasElement;
    const life = createCanvasLifecycle({
        canvas,
        dprPolicy: 1,
        resize: () => {},
        buildContext: () => ({
            frame: () => void (draws += 1),
            shouldContinue: () => true,
        }),
    });
    life.arm();
    frame(10);
    return { life, draws: () => draws };
}

it("a wake on a paused surface paints one frame and schedules nothing after it", () => {
    const { life, draws } = surface();
    life.suspend("manual");
    frame(30);
    const before = draws();
    life.wake();
    frame(10);
    expect(draws() - before).toBe(1);
    expect(life.running).toBe(false);
    life.dispose();
});

it("a resume reads no layout", () => {
    const { life } = surface();
    life.suspend("manual");
    frame(30);
    const before = layoutReads;
    life.resume("manual");
    life.suspend("manual");
    expect(layoutReads - before).toBe(0);
    life.dispose();
});

it("a change while the tab is hidden is painted when the tab returns", () => {
    const { life, draws } = surface();
    life.suspend("manual");
    frame(30);
    setTabHidden(true);
    life.wake();
    frame(5);
    const hidden = draws();
    setTabHidden(false);
    frame(5);
    expect(draws()).toBe(hidden + 1);
    life.dispose();
});

it("a tab return with no change paints nothing on a paused surface", () => {
    const { life, draws } = surface();
    life.suspend("manual");
    frame(30);
    setTabHidden(true);
    frame(5);
    const before = draws();
    setTabHidden(false);
    frame(5);
    expect(draws()).toBe(before);
    life.dispose();
});
