// Critic round 1 witness: a manual suspend on a running useCanvas2D loop (public API),
// on a fake 60 Hz clock. Counts the renders after the suspend and the clock they see.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { writeFileSync } from "node:fs";
import { ref } from "vue";
import { useCanvas2D } from "../../src/composables/glass/canvas2d/useCanvas2D";

let rafQueue: Array<() => void>;
let clock = 1000;
let docListeners: Record<string, Array<() => void>> = {};
let doc: { hidden: boolean; addEventListener: unknown; removeEventListener: unknown };

function makeCanvas() {
    const ctx = { setTransform: vi.fn(), clearRect: vi.fn() };
    return {
        getContext: vi.fn(() => ctx),
        clientWidth: 100,
        clientHeight: 50,
        width: 0,
        height: 0,
        parentElement: null,
        getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
        dispatchEvent: vi.fn(() => true),
        setAttribute: vi.fn(),
        removeAttribute: vi.fn(),
        hasAttribute: () => false,
    } as unknown as HTMLCanvasElement;
}

beforeEach(() => {
    rafQueue = [];
    clock = 1000;
    let id = 0;
    const pending = new Map<number, () => void>();
    vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
        id += 1;
        pending.set(id, cb);
        const mine = id;
        rafQueue.push(() => {
            const f = pending.get(mine);
            pending.delete(mine);
            f?.();
        });
        return mine;
    });
    vi.stubGlobal("cancelAnimationFrame", (h: number) => pending.delete(h));
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} unobserve() {} });
    vi.stubGlobal("performance", { now: () => clock });
    docListeners = {};
    doc = {
        hidden: false,
        addEventListener: (t: string, cb: () => void) => void (docListeners[t] ??= []).push(cb),
        removeEventListener: vi.fn(),
    };
    vi.stubGlobal("document", doc);
    vi.stubGlobal("window", {
        devicePixelRatio: 2,
        matchMedia: () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
    });
});
afterEach(() => vi.unstubAllGlobals());

// One display frame: advance the clock 1/60 s and run every callback queued before it.
function frame() {
    clock += 1000 / 60;
    const q = rafQueue.splice(0);
    for (const f of q) f();
}

it("a manual suspend on a running Canvas2D loop", () => {
    const nows: number[] = [];
    const handle = useCanvas2D({
        canvas: ref(makeCanvas()),
        setup: () => ({ render: (_ctx, now) => void nows.push(now) }),
    });
    for (let i = 0; i < 60; i++) frame();
    const before = nows.length;
    const atSuspend = clock;
    handle.suspend();
    const runningRightAfter = handle.isRunning();
    for (let i = 0; i < 60; i++) frame();
    const after = nows.slice(before);
    const steps = after.slice(1).map((t, i) => Math.round((t - after[i]!) * 10) / 10);
    const out = {
        framesBefore: before,
        isRunningRightAfterSuspend: runningRightAfter,
        rendersAfterSuspend: after.length,
        lastRenderMsAfterSuspend: after.length ? Math.round(after.at(-1)! - atSuspend) : 0,
        nowStepsAfterSuspendMs: steps.slice(0, 30),
    };
    if (process.env.BL_OUT) writeFileSync(process.env.BL_OUT, JSON.stringify(out, null, 1));
    console.log(JSON.stringify(out));
    expect(before).toBeGreaterThan(0);
    handle.dispose();
});

it("a paused surface woken while its tab is hidden, then the tab returns", () => {
    let renders = 0;
    const handle = useCanvas2D({
        canvas: ref(makeCanvas()),
        setup: () => ({ render: () => void (renders += 1) }),
    });
    for (let i = 0; i < 30; i++) frame();
    handle.suspend(); // paused (manual)
    for (let i = 0; i < 60; i++) frame();
    const r0 = renders;
    // a change while visible: one held frame (row 209)
    handle.wake();
    for (let i = 0; i < 5; i++) frame();
    const visibleWake = renders - r0;
    // the tab hides, a change lands (a colour, a restored context), the tab returns
    doc.hidden = true;
    for (const f of docListeners.visibilitychange ?? []) f();
    handle.wake();
    for (let i = 0; i < 5; i++) frame();
    doc.hidden = false;
    for (const f of docListeners.visibilitychange ?? []) f();
    const r1 = renders;
    for (let i = 0; i < 10; i++) frame();
    const out = { pausedVisibleWakeRenders: visibleWake, rendersAfterTabReturn: renders - r1 };
    console.log(JSON.stringify(out));
    if (process.env.BL_OUT) writeFileSync(process.env.BL_OUT.replace(/\.json$/, "-hidden.json"), JSON.stringify(out, null, 1));
    handle.dispose();
});
