// Critic round 4: the edges of the re-pin step (commit 45), on the harness of round 3's
// critic3.test.ts (happy-dom, the real Canvas2D substrate and lifecycle, a stubbed rAF queue and
// clock). Each case prints one JSON line ("critic4 <case> {...}") and asserts what the CHANGELOG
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

it.each([
    ["pinned 5, count 10 -> 3 -> 10", { pinned: 5, count: 10 }, 3],
    ["pinned true, count 24 -> 0 -> 24", { pinned: true, count: 24 }, 0],
])("a count change while pinned (%s): the pin against a load with the final props", async (_, props, low) => {
    const base = { seed: "glass-ui", pointerReactive: false, pinnedDrift: { ...DRIFT } };
    const live = mount(Constellation, { props: { ...base, ...props }, attachTo: document.body });
    const lvm = live.vm as unknown as Vm;
    for (let i = 0; i < 120; i++) frame();
    const first = lvm.field.pinnedIndex;
    await live.setProps({ count: low });
    for (let i = 0; i < 160; i++) frame();
    const dipped = lvm.field.pinnedIndex;
    await live.setProps({ count: props.count });
    for (let i = 0; i < 160; i++) frame();
    const liveIndex = lvm.field.pinnedIndex;
    const liveArmed = (lvm.field.pinnedDrift?.nextAt ?? -1) >= 0;
    const liveNodes = lvm.field.nodes.length;
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, { props: { ...base, ...props }, attachTo: document.body });
    const fvm = fresh.vm as unknown as Vm;
    for (let i = 0; i < 120; i++) frame();
    const freshIndex = fvm.field.pinnedIndex;
    const freshArmed = (fvm.field.pinnedDrift?.nextAt ?? -1) >= 0;
    fresh.unmount();
    console.log("critic4 countDip", JSON.stringify({ props, low, first, dipped, liveIndex, liveNodes, liveArmed, freshIndex, freshArmed }));
    expect(liveIndex).toBe(freshIndex);
});

it("pinNode to the node already pinned, mid-leg: the pin's steps before and after", async () => {
    const { w, vm, pin, steps, last } = midLeg(70);
    vm.pinNode(vm.field.pinnedIndex);
    const after: number[] = [];
    let at = last;
    for (let i = 0; i < 12; i++) {
        frame();
        after.push(d(pin(), at));
        at = pin();
    }
    const still = after.filter((s) => s === 0).length;
    console.log("critic4 pinNodeSame", JSON.stringify({ before: steps.map(r2), after: after.map(r2), stillFrames: still }));
    w.unmount();
    expect(still).toBeLessThanOrEqual(1);
});

it("a seed change while frozen, then thawed: the pin's steps after", async () => {
    const { w, vm, pin, steps, last } = midLeg(40, { freeze: false });
    await w.setProps({ freeze: true });
    for (let i = 0; i < 30; i++) frame();
    const heldMove = d(pin(), last);
    await w.setProps({ seed: "other" });
    for (let i = 0; i < 160; i++) frame();
    const shown = pin();
    await w.setProps({ freeze: false });
    const after: number[] = [];
    let at = shown;
    for (let i = 0; i < 20; i++) {
        frame();
        after.push(d(pin(), at));
        at = pin();
    }
    const anchor = { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY };
    console.log(
        "critic4 reseedFrozen",
        JSON.stringify({ before: steps.map(r2), heldMove: r2(heldMove), moved: r2(d(shown, last)), after: after.slice(0, 6).map(r2), largestAfter: r2(Math.max(...after)), anchorGap: r2(d(anchor, shown)) }),
    );
    w.unmount();
    expect(heldMove).toBe(0);
    expect(Math.max(...after)).toBeLessThanOrEqual(3 * Math.max(...steps));
    expect(d(anchor, shown)).toBeLessThan(0.01);
});

it("a seed change during a hidden-tab park: the new field's anchor against a load", async () => {
    const { w, vm, pin, steps } = midLeg(40);
    hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    for (let i = 0; i < 3; i++) frame();
    await w.setProps({ seed: "other" });
    for (let i = 0; i < 3; i++) frame();
    const parkedIndex = vm.field.pinnedIndex;
    clock += 3000;
    hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    const after: number[] = [];
    let at = pin();
    let replacedAt = -1;
    for (let i = 0; i < 160; i++) {
        frame();
        const s = d(pin(), at);
        if (replacedAt < 0 && s > 20) replacedAt = i;
        after.push(s);
        at = pin();
    }
    const liveAnchor = { x: vm.field.pinnedDrift!.anchorX, y: vm.field.pinnedDrift!.anchorY };
    const beforeReplace = after.slice(0, Math.max(0, replacedAt));
    const afterReplace = after.slice(replacedAt + 1);
    w.unmount();
    queue = [];
    const fresh = mount(Constellation, {
        props: { seed: "other", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const fvm = fresh.vm as unknown as Vm;
    for (let g = 0; !((fvm.field.pinnedDrift?.nextAt ?? -1) >= 0) && g < 600; g++) frame();
    const freshAnchor = { x: fvm.field.pinnedDrift!.anchorX, y: fvm.field.pinnedDrift!.anchorY };
    fresh.unmount();
    console.log(
        "critic4 reseedHidden",
        JSON.stringify({
            before: steps.map(r2),
            parkedIndex,
            firstAfterReturn: after.slice(0, 3).map(r2),
            replacedAt,
            largestBeforeReplace: r2(Math.max(0, ...beforeReplace)),
            largestAfterReplace: r2(Math.max(0, ...afterReplace)),
            anchorGap: r2(d(liveAnchor, freshAnchor)),
        }),
    );
    expect(d(liveAnchor, freshAnchor)).toBeLessThan(1);
    expect(Math.max(0, ...afterReplace)).toBeLessThanOrEqual(3 * Math.max(...steps));
});
