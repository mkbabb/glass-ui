// Critic round 5: the edges of the round 5 cure (commit 51), on the harness of round 3's
// critic3.test.ts (happy-dom, the real Canvas2D substrate and lifecycle, a stubbed rAF queue and
// clock). Each case prints one JSON line ("critic5 <case> {...}") and asserts what the CHANGELOG
// and the README say.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: Array<[number, FrameRequestCallback]> = [];
const frameMs = 16;
function frame(): void {
    clock += frameMs;
    for (const [, cb] of queue.splice(0)) cb(clock);
}
let hidden = false;

beforeEach(() => {
    clock = 1000;
    hidden = false;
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
    Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (hidden ? "hidden" : "visible") });
    const ctx = new Proxy({ globalAlpha: 1 } as Record<string | symbol, unknown>, {
        get(t, k) {
            if (k in t) return t[k];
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
    delete (document as unknown as Record<string, unknown>).hidden;
    delete (document as unknown as Record<string, unknown>).visibilityState;
});

type Drift = { legStart: number; nextAt: number; anchorX: number; anchorY: number };
type Vm = {
    field: { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
    pinNode(i: number): void;
    pause(): void;
    resume(): void;
};
const DRIFT = { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 };
const r2 = (n: number) => +n.toFixed(2);
const d = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

function midLeg(into: number, props: Record<string, unknown> = {}) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, ...props },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    for (let g = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && g < 600; g++) frame();
    for (let i = 0; i < into; i++) frame();
    const pin = () => ({ ...vm.field.nodes[vm.field.pinnedIndex]! });
    const steps: number[] = [];
    let last = pin();
    for (let i = 0; i < 5; i++) {
        frame();
        steps.push(d(pin(), last));
        last = pin();
    }
    return { w, vm, pin, steps, last };
}
const nodeAt = (vm: Vm, i: number) => ({ ...vm.field.nodes[i]! });
function stepsOf(get: () => { x: number; y: number }, n: number) {
    const out: number[] = [];
    let at = get();
    for (let i = 0; i < n; i++) {
        frame();
        out.push(d(get(), at));
        at = get();
    }
    return out;
}
const loadRead = (props: Record<string, unknown>) => {
    queue = [];
    const fresh = mount(Constellation, {
        props: { seed: "glass-ui", pointerReactive: false, pinnedDrift: { ...DRIFT }, ...props },
        attachTo: document.body,
    });
    const fvm = fresh.vm as unknown as Vm;
    for (let g = 0; !((fvm.field.pinnedDrift?.nextAt ?? -1) >= 0) && g < 600; g++) frame();
    const out = {
        index: fvm.field.pinnedIndex,
        nodes: fvm.field.nodes.length,
        anchor: { x: fvm.field.pinnedDrift!.anchorX, y: fvm.field.pinnedDrift!.anchorY },
    };
    fresh.unmount();
    return out;
};

it.each([
    ["pinned true, running", true, false],
    ["pinned 0, running", 0, false],
    ["pinned true, paused through the dip", true, true],
])("dip0: count 10 -> 0 -> 10 under a pin at index 0 (%s), against a load", async (_, pinned, paused) => {
    const { w, vm } = midLeg(40, { count: 10, pinned });
    if (paused) vm.pause();
    await w.setProps({ count: 0 });
    for (let i = 0; i < 160; i++) frame();
    const dipped = { index: vm.field.pinnedIndex, nodes: vm.field.nodes.length };
    await w.setProps({ count: 10 });
    for (let i = 0; i < 160; i++) frame();
    if (paused) vm.resume();
    for (let g = 0; !((vm.field.pinnedDrift?.nextAt ?? -1) >= 0) && g < 600; g++) frame();
    const live = { index: vm.field.pinnedIndex, nodes: vm.field.nodes.length, anchor: { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY } };
    const after = stepsOf(() => nodeAt(vm, 0), 40);
    w.unmount();
    const loaded = loadRead({ count: 10, pinned });
    console.log("critic5 dip0", JSON.stringify({ pinned, paused, dipped, live, loaded, largestAfter: r2(Math.max(...after)) }));
    expect(dipped).toEqual({ index: 0, nodes: 0 });
    expect(live).toEqual(loaded);
    // Running, the first leg may have begun: no step is a jump.
    expect(Math.max(...after)).toBeLessThan(5);
});

it.each([
    ["running", false],
    ["paused", true],
])("toggle: pinned true -> false -> true -> false -> true mid-leg (%s)", async (_, paused) => {
    const { w, vm, steps } = midLeg(40);
    if (paused) vm.pause();
    const n0 = () => nodeAt(vm, 0);
    const all: number[] = [];
    let armedAt: { x: number; y: number } | null = null;
    for (const pinned of [false, true, false, true]) {
        await w.setProps({ pinned });
        all.push(...stepsOf(n0, 12));
    }
    if (paused) vm.resume();
    const tail: number[] = [];
    let at = n0();
    for (let i = 0; i < 40; i++) {
        frame();
        tail.push(d(n0(), at));
        at = n0();
        if (!armedAt && (vm.field.pinnedDrift?.nextAt ?? -1) >= 0) armedAt = n0();
    }
    const drift = vm.field.pinnedDrift!;
    const out = {
        paused,
        before: steps.map(r2),
        largestThrough: r2(Math.max(...all)),
        tail: tail.slice(0, 4).map(r2),
        index: vm.field.pinnedIndex,
        leg: drift.legStart,
        anchorGap: armedAt ? r2(d({ x: drift.anchorX, y: drift.anchorY }, armedAt)) : null,
    };
    console.log("critic5 toggle", JSON.stringify(out));
    w.unmount();
    expect(Math.max(...all, ...tail)).toBeLessThan(5);
    expect(vm.field.pinnedIndex).toBe(0);
    expect(drift.legStart).toBe(-1);
    expect(armedAt).not.toBeNull();
    expect(d({ x: drift.anchorX, y: drift.anchorY }, armedAt!)).toBe(0);
    expect(tail.reduce((a, b) => a + b, 0)).toBe(0);
});

it.each([
    ["running", false],
    ["paused", true],
])("pinNodeNew: pinNode(7) mid-leg (%s)", async (_, paused) => {
    const { w, vm } = midLeg(40);
    if (paused) vm.pause();
    const n7 = () => nodeAt(vm, 7);
    const free = stepsOf(n7, paused ? 0 : 4);
    vm.pinNode(7);
    if (paused) {
        for (let i = 0; i < 30; i++) frame();
        vm.resume();
    }
    const after = stepsOf(n7, 40);
    const drift = vm.field.pinnedDrift!;
    const out = { paused, free: free.map(r2), after: after.slice(0, 6).map(r2), largestAfter: r2(Math.max(...after)), index: vm.field.pinnedIndex, leg: drift.legStart, anchorGap: r2(d({ x: drift.anchorX, y: drift.anchorY }, n7())) };
    console.log("critic5 pinNodeNew", JSON.stringify(out));
    w.unmount();
    expect(Math.max(...after)).toBeLessThan(5);
    expect(vm.field.pinnedIndex).toBe(7);
    expect(drift.legStart).toBe(-1);
    expect(d({ x: drift.anchorX, y: drift.anchorY }, n7())).toBe(0);
});

it.each([
    ["running", false],
    ["paused", true],
])("pinNodeSameRest: pinNode to the pin while it rests between legs (%s)", async (_, paused) => {
    const { w, vm } = midLeg(0);
    for (let g = 0; vm.field.pinnedDrift!.legStart >= 0 && g < 600; g++) frame();
    for (let i = 0; i < 10; i++) frame();
    if (paused) vm.pause();
    const drift = vm.field.pinnedDrift!;
    const before = { nextAt: drift.nextAt, anchorX: drift.anchorX, anchorY: drift.anchorY };
    vm.pinNode(vm.field.pinnedIndex);
    for (let i = 0; i < 3; i++) frame();
    const after = { nextAt: drift.nextAt, anchorX: drift.anchorX, anchorY: drift.anchorY };
    if (paused) vm.resume();
    const steps = stepsOf(() => nodeAt(vm, 0), 200);
    const legStarted = drift.legStart >= 0 || steps.some((s) => s > 0);
    const out = { paused, before, after, largestStep: r2(Math.max(...steps)), legStarted };
    console.log("critic5 pinNodeSameRest", JSON.stringify(out));
    w.unmount();
    expect(Math.max(...steps)).toBeLessThan(5);
    expect(legStarted).toBe(true);
    expect(after).toEqual(before);
});

it.each([
    ["pinNode", "pinNode"],
    ["pinned", "pinned"],
])("dipNamed: during a dip below the pin, the pin named again by %s, then the count back, against a load", async (_, how) => {
    const { w, vm } = midLeg(40, { count: 10, pinned: 5 });
    await w.setProps({ count: 3 });
    for (let i = 0; i < 160; i++) frame();
    if (how === "pinNode") vm.pinNode(5);
    else await w.setProps({ pinned: 5.2 });
    for (let i = 0; i < 10; i++) frame();
    const dipped = { index: vm.field.pinnedIndex, nodes: vm.field.nodes.length };
    await w.setProps({ count: 10 });
    for (let i = 0; i < 160; i++) frame();
    for (let g = 0; !((vm.field.pinnedDrift?.nextAt ?? -1) >= 0) && g < 600; g++) frame();
    const live = { index: vm.field.pinnedIndex, nodes: vm.field.nodes.length, anchor: { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY } };
    w.unmount();
    const loaded = loadRead({ count: 10, pinned: 5 });
    console.log("critic5 dipNamed", JSON.stringify({ how, dipped, live, loaded }));
    expect(dipped).toEqual({ index: 5, nodes: 3 });
    expect(live).toEqual(loaded);
});
