// Round-3 critic probes (second seat), on the real Canvas2D substrate and lifecycle.
// 1. A pinned field's drift through a parent re-render that hands it an equal behaviour
//    object (the demo's stage passes `pinnedDrift` and `wander` as inline literals).
// 2. A paused field with the pointer off: a held frame with no change draws what the
//    parked frame showed.
// 3. The loop: Reduce Motion switched on while an eased pause is still easing, with a
//    change still landing.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: Array<[number, FrameRequestCallback]> = [];
let fills: number[] = [];
let strokes: number[] = [];
function frame() {
    clock += 16;
    fills = [];
    strokes = [];
    for (const [, cb] of queue.splice(0)) cb(clock);
    return {
        painted: fills.length + strokes.length > 0,
        fills: fills.length,
        strokes: strokes.length,
        ink: fills.reduce((a, b) => a + b, 0) + strokes.reduce((a, b) => a + b, 0),
    };
}
beforeEach(() => {
    clock = 1000;
    queue = [];
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    let id = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => (queue.push([++id, cb]), id));
    vi.stubGlobal("cancelAnimationFrame", (h: number) => {
        queue = queue.filter(([i]) => i !== h);
    });
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("ResizeObserver", undefined);
    const media = (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
    vi.stubGlobal("matchMedia", media);
    window.matchMedia = media as never;
    const ctx = new Proxy({ globalAlpha: 1 } as Record<string | symbol, unknown>, {
        get(t, k) {
            if (k in t) return t[k];
            if (k === "fill") return () => fills.push(t.globalAlpha as number);
            if (k === "stroke") return () => strokes.push(t.globalAlpha as number);
            if (k === "canvas") return undefined;
            return () => ({ addColorStop() {} });
        },
        set(t, k, v) {
            t[k] = v;
            return true;
        },
    });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ctx) as never);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
        () => ({ x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400, toJSON() {} }) as DOMRect,
    );
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

type Field = { nodes: { x: number; y: number }[]; pinnedDrift?: { legStart: number; anchorX: number; anchorY: number } };
type Vm = { field: Field; pause(): void; resume(): void; pinNode(i: number): void };
const DRIFT = { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 };

async function pinnedRun(rerender: boolean) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, wander: { minIdle: 1400, jitter: 600 } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    let guard = 0;
    while (!(vm.field.pinnedDrift && vm.field.pinnedDrift.legStart >= 0) && guard++ < 400) frame();
    for (let i = 0; i < 40; i++) frame(); // well into the leg
    const p = () => ({ x: vm.field.nodes[0]!.x, y: vm.field.nodes[0]!.y });
    const before = p();
    frame();
    const speedBefore = Math.hypot(p().x - before.x, p().y - before.y);
    const anchorBefore = { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY };
    // The parent re-renders (say, the opacity slider moved): equal objects, new identities.
    if (rerender) await w.setProps({ pinnedDrift: { ...DRIFT }, wander: { minIdle: 1400, jitter: 600 }, opacityCeiling: 0.9 });
    else await w.setProps({ opacityCeiling: 0.9 });
    const steps: number[] = [];
    let last = p();
    for (let i = 0; i < 20; i++) {
        frame();
        const now = p();
        steps.push(+Math.hypot(now.x - last.x, now.y - last.y).toFixed(3));
        last = now;
    }
    const anchorAfter = { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY };
    const out = {
        rerender,
        guard,
        speedBefore: +speedBefore.toFixed(3),
        stepsAfter: steps.slice(0, 8),
        movedAfter: +steps.reduce((a, b) => a + b, 0).toFixed(2),
        legStartAfter: vm.field.pinnedDrift!.legStart,
        anchorMoved: +Math.hypot(anchorAfter.x - anchorBefore.x, anchorAfter.y - anchorBefore.y).toFixed(2),
    };
    w.unmount();
    return out;
}

it("PROBE pinned drift through an equal re-render keeps its leg", async () => {
    const control = await pinnedRun(false);
    queue = [];
    const probe = await pinnedRun(true);
    console.log("PROBE drift", JSON.stringify({ control, probe }));
    expect(probe.movedAfter).toBeGreaterThan(control.movedAfter * 0.5);
});

it("PROBE a held frame with no change draws what the parked frame showed (pointer off)", async () => {
    const w = mount(Constellation, { props: { seed: "p", count: 48, pointerReactive: false }, attachTo: document.body });
    for (let i = 0; i < 30; i++) frame();
    let running = frame();
    for (let i = 0; i < 5; i++) running = frame();
    (w.vm as unknown as Vm).pause();
    const parked = frame();
    // pinNode(-1) on an unpinned field changes nothing and wakes: one held frame.
    (w.vm as unknown as Vm).pinNode(-1);
    const held = frame();
    console.log("PROBE held", JSON.stringify({ running, parked, held }));
    expect(held.painted).toBe(true);
    expect(held.fills).toBe(running.fills);
    expect(held.strokes).toBe(running.strokes);
    expect(Math.abs(held.ink - running.ink)).toBeLessThan(1e-6);
    w.unmount();
});

it("PROBE an imperative pin survives an equal re-render", async () => {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm & { field: Field & { pinnedIndex: number } };
    for (let i = 0; i < 10; i++) frame();
    vm.pinNode(7);
    for (let i = 0; i < 5; i++) frame();
    const before = vm.field.pinnedIndex;
    await w.setProps({ pinnedDrift: { ...DRIFT }, opacityCeiling: 0.9 });
    frame();
    const after = vm.field.pinnedIndex;
    console.log("PROBE pinNode", JSON.stringify({ before, after }));
    expect(after).toBe(7);
    w.unmount();
});
