// Critic round 3: the edges of the field clock (commit 40) and of a pinned node's drift, on the
// harness of Constellation.rerender.test.ts (happy-dom, the real Canvas2D substrate and
// lifecycle, a stubbed rAF queue and clock). Each case prints its reading as one JSON line
// ("critic3 <case> {...}") and asserts what the CHANGELOG says.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: Array<[number, FrameRequestCallback]> = [];
let frameMs = 16;
function frame(): void {
    clock += frameMs;
    for (const [, cb] of queue.splice(0)) cb(clock);
}
let hidden = false;

beforeEach(() => {
    clock = 1000;
    frameMs = 16;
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

type Drift = { legStart: number; nextAt: number; durMs: number; fromX: number; toX: number; fromY: number; toY: number };
type Vm = {
    field: { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
    pinNode(i: number): void;
    pause(): void;
    resume(): void;
};
const DRIFT = { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 };
const r2 = (n: number) => +n.toFixed(2);

/** A pinned field `into` frames into a leg, with the pin's last five steps. */
function midLeg(into: number, props: Record<string, unknown> = {}) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, ...props },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    for (let g = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && g < 600; g++) frame();
    for (let i = 0; i < into; i++) frame();
    const node = (i: number) => ({ ...vm.field.nodes[i]! });
    const pin = () => node(vm.field.pinnedIndex);
    const steps: number[] = [];
    let last = pin();
    for (let i = 0; i < 5; i++) {
        frame();
        steps.push(Math.hypot(pin().x - last.x, pin().y - last.y));
        last = pin();
    }
    return { w, vm, node, pin, steps, last };
}

it("pinNode mid-leg: the newly pinned node's step in the frames after", async () => {
    const { w, vm, node, steps } = midLeg(70);
    const other = vm.field.pinnedIndex === 7 ? 8 : 7;
    const freeSteps: number[] = [];
    let at = node(other);
    for (let i = 0; i < 3; i++) {
        frame();
        freeSteps.push(Math.hypot(node(other).x - at.x, node(other).y - at.y));
        at = node(other);
    }
    vm.pinNode(other);
    const after: number[] = [];
    for (let i = 0; i < 4; i++) {
        frame();
        after.push(Math.hypot(node(other).x - at.x, node(other).y - at.y));
        at = node(other);
    }
    console.log("critic3 pinNode", JSON.stringify({ pinSteps: steps.map(r2), freeSteps: freeSteps.map(r2), after: after.map(r2) }));
    w.unmount();
    expect(Math.max(...after)).toBeLessThanOrEqual(3 * Math.max(...steps, ...freeSteps));
});

it("a new durMs while paused, then resume(): the pin runs its leg on from where it stood", async () => {
    const { w, vm, pin, steps, last } = midLeg(100);
    vm.pause();
    for (let i = 0; i < 60; i++) frame();
    await w.setProps({ pinnedDrift: { ...DRIFT, durMs: 3600 } });
    for (let i = 0; i < 60; i++) frame();
    const held = Math.hypot(pin().x - last.x, pin().y - last.y);
    vm.resume();
    const after: number[] = [];
    let at = last;
    for (let i = 0; i < 3; i++) {
        frame();
        after.push(Math.hypot(pin().x - at.x, pin().y - at.y));
        at = pin();
    }
    console.log("critic3 durWhilePaused", JSON.stringify({ before: steps.map(r2), held: r2(held), after: after.map(r2) }));
    w.unmount();
    expect(held).toBe(0);
    expect(Math.max(...after)).toBeLessThanOrEqual(Math.max(...steps));
    expect(after.reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
});

it("a hidden tab that comes back: the pin's step on the first frames after", async () => {
    const { w, pin, steps, last } = midLeg(100);
    hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    for (let i = 0; i < 3; i++) frame();
    const held = Math.hypot(pin().x - last.x, pin().y - last.y);
    clock += 3000;
    hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    const after: number[] = [Math.hypot(pin().x - last.x, pin().y - last.y)];
    let at = pin();
    for (let i = 0; i < 3; i++) {
        frame();
        after.push(Math.hypot(pin().x - at.x, pin().y - at.y));
        at = pin();
    }
    console.log("critic3 hiddenTab", JSON.stringify({ before: steps.map(r2), held: r2(held), after: after.map(r2) }));
    w.unmount();
    expect(held).toBe(0);
    expect(Math.max(...after)).toBeLessThanOrEqual((1000 / 30 / 16) * Math.max(...steps) + 1e-9);
});

it("a freeze thawed while paused, then resume(): the pin runs on from where it stood", async () => {
    const { w, vm, pin, steps, last } = midLeg(100, { freeze: false });
    await w.setProps({ freeze: true });
    for (let i = 0; i < 30; i++) frame();
    vm.pause();
    for (let i = 0; i < 30; i++) frame();
    await w.setProps({ freeze: false });
    for (let i = 0; i < 60; i++) frame();
    const held = Math.hypot(pin().x - last.x, pin().y - last.y);
    vm.resume();
    const after: number[] = [];
    let at = last;
    for (let i = 0; i < 3; i++) {
        frame();
        after.push(Math.hypot(pin().x - at.x, pin().y - at.y));
        at = pin();
    }
    console.log("critic3 freezeThenPause", JSON.stringify({ before: steps.map(r2), held: r2(held), after: after.map(r2) }));
    w.unmount();
    expect(held).toBe(0);
    expect(Math.max(...after)).toBeLessThanOrEqual(Math.max(...steps));
});

it("a pinned drifting field replaced by a live seed change, against a load with that seed", async () => {
    type Anchored = Vm & { field: { pinnedDrift: Drift & { anchorX: number; anchorY: number } } };
    const props = { count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } };
    const live = mount(Constellation, { props: { seed: "glass-ui", ...props }, attachTo: document.body });
    const lvm = live.vm as unknown as Anchored;
    for (let g = 0; !(lvm.field.pinnedDrift.legStart >= 0) && g < 600; g++) frame();
    for (let i = 0; i < 40; i++) frame();
    const oldAnchor = { x: lvm.field.pinnedDrift.anchorX, y: lvm.field.pinnedDrift.anchorY };
    await live.setProps({ seed: "other" });
    for (let i = 0; i < 160; i++) frame();
    const liveAnchor = { x: lvm.field.pinnedDrift.anchorX, y: lvm.field.pinnedDrift.anchorY };
    const livePin = { ...lvm.field.nodes[lvm.field.pinnedIndex]! };
    const liveIndex = lvm.field.pinnedIndex;
    const liveOthers = lvm.field.nodes.filter((_, i) => i !== liveIndex).length;
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, { props: { seed: "other", ...props }, attachTo: document.body });
    const fvm = fresh.vm as unknown as Anchored;
    for (let g = 0; !(fvm.field.pinnedDrift.nextAt >= 0) && g < 600; g++) frame();
    const freshAnchor = { x: fvm.field.pinnedDrift.anchorX, y: fvm.field.pinnedDrift.anchorY };
    const freshPin = { ...fvm.field.nodes[fvm.field.pinnedIndex]! };
    const freshIndex = fvm.field.pinnedIndex;
    fresh.unmount();
    const d = (a: { x: number; y: number }, b: { x: number; y: number }) => r2(Math.hypot(a.x - b.x, a.y - b.y));
    console.log(
        "critic3 reseedPinned",
        JSON.stringify({
            index: [liveIndex, freshIndex],
            liveOthers,
            oldAnchor: [r2(oldAnchor.x), r2(oldAnchor.y)],
            liveAnchor: [r2(liveAnchor.x), r2(liveAnchor.y)],
            freshAnchor: [r2(freshAnchor.x), r2(freshAnchor.y)],
            anchorGap: d(liveAnchor, freshAnchor),
            pinGap: d(livePin, freshPin),
        }),
    );
    expect(d(liveAnchor, freshAnchor)).toBeLessThan(1);
});

it("a pinned drifting field paused mid-leg, given a new seed, then resumed: the pin's step after", async () => {
    const { w, vm, pin, steps } = midLeg(40);
    vm.pause();
    await w.setProps({ seed: "other" });
    for (let i = 0; i < 160; i++) frame();
    const shown = pin();
    vm.resume();
    const after: number[] = [];
    let at = shown;
    for (let i = 0; i < 3; i++) {
        frame();
        after.push(Math.hypot(pin().x - at.x, pin().y - at.y));
        at = pin();
    }
    console.log("critic3 reseedPausedResume", JSON.stringify({ before: steps.map(r2), shownWhileHeld: [r2(shown.x), r2(shown.y)], after: after.map(r2) }));
    w.unmount();
    expect(Math.max(...after)).toBeLessThanOrEqual(3 * Math.max(...steps));
});

it.each([16, 50])("a leg's length in wall time at %i ms a frame", async (ms) => {
    frameMs = ms;
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    for (let g = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && g < 2000; g++) frame();
    const start = clock;
    for (let g = 0; (vm.field.pinnedDrift?.legStart ?? -1) >= 0 && g < 2000; g++) frame();
    const legMs = clock - start;
    const restStart = clock;
    for (let g = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && g < 2000; g++) frame();
    const restMs = clock - restStart;
    console.log("critic3 pace", JSON.stringify({ frameMs: ms, legMs, restMs, durMs: DRIFT.durMs }));
    w.unmount();
    expect(legMs).toBeGreaterThan(0);
});
