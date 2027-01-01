// A parent that re-renders a Constellation with equal behaviour objects changes nothing in the
// running field: a pinned node's drift runs on with its anchor and its leg, and a pin set by
// `pinNode` stays. A new leg length taken mid-leg runs the leg on from where it stands, and so
// does a leg held by pause(), by a freeze or by a long frame. A site's stage that passes
// `pinnedDrift` and `wander` as inline objects re-renders on every live control. A seeded field
// replaced by a live change of count is the field a load with that count shows. A new pin, by
// pinNode, or a new seed under a pinned drift, running or paused, starts the drift afresh where
// the pin stands, as a load does. A count that drops below the pin and comes back pins the node
// a load pins, and the node already pinned, named again by pinNode or pinned, is not a new pin:
// its leg runs on. On the real Canvas2D substrate and lifecycle.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: Array<[number, FrameRequestCallback]> = [];
function frame(): void {
    clock += 16;
    for (const [, cb] of queue.splice(0)) cb(clock);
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
    const media = (q: string) => ({
        matches: false,
        media: q,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
    });
    vi.stubGlobal("matchMedia", media);
    window.matchMedia = media as never;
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
        () =>
            ({ x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400, toJSON() {} }) as DOMRect,
    );
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

type Drift = { legStart: number; anchorX: number; anchorY: number };
type Field = { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift };
type Vm = { field: Field; pinNode(i: number): void };
const DRIFT = { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 };
const WANDER = { minIdle: 1400, jitter: 600 };

/** A pinned field well into a drift leg; then the parent re-renders, handing it equal
 *  objects or only a new ceiling, and the pinned node is read for 20 frames. */
async function pinnedRun(equalObjects: boolean) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, wander: { ...WANDER } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    for (let guard = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && guard < 400; guard++) frame();
    for (let i = 0; i < 40; i++) frame();
    const pin = () => vm.field.nodes[0]!;
    const drift = vm.field.pinnedDrift!;
    const leg = drift.legStart;
    const anchor = { x: drift.anchorX, y: drift.anchorY };
    await w.setProps(
        equalObjects
            ? { pinnedDrift: { ...DRIFT }, wander: { ...WANDER }, opacityCeiling: 0.9 }
            : { opacityCeiling: 0.9 },
    );
    let moved = 0;
    let last = { x: pin().x, y: pin().y };
    for (let i = 0; i < 20; i++) {
        frame();
        moved += Math.hypot(pin().x - last.x, pin().y - last.y);
        last = { x: pin().x, y: pin().y };
    }
    const now = vm.field.pinnedDrift!;
    const out = {
        moved,
        sameDrift: now === drift,
        sameLeg: now.legStart === leg,
        anchorMoved: Math.hypot(now.anchorX - anchor.x, now.anchorY - anchor.y),
    };
    w.unmount();
    return out;
}

it("a pinned node's drift runs on through a re-render with equal objects, its anchor and leg kept", async () => {
    const control = await pinnedRun(false);
    queue = [];
    const rerendered = await pinnedRun(true);
    expect(control.moved).toBeGreaterThan(2);
    expect(rerendered.moved).toBeGreaterThan(control.moved * 0.9);
    expect(rerendered.sameDrift).toBe(true);
    expect(rerendered.sameLeg).toBe(true);
    expect(rerendered.anchorMoved).toBe(0);
});

it("new drift numbers ride the running drift, its anchor kept", async () => {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm & { field: Field & { pinnedDrift: Drift & { durMs: number } } };
    for (let guard = 0; !(vm.field.pinnedDrift.legStart >= 0) && guard < 400; guard++) frame();
    const drift = vm.field.pinnedDrift;
    const anchor = { x: drift.anchorX, y: drift.anchorY };
    await w.setProps({ pinnedDrift: { ...DRIFT, durMs: 3600 } });
    frame();
    expect(vm.field.pinnedDrift).toBe(drift);
    expect(drift.durMs).toBe(3600);
    expect({ x: drift.anchorX, y: drift.anchorY }).toEqual(anchor);
    w.unmount();
});

it("a new leg length mid-leg keeps the pinned node where its leg stands, at the new pace", async () => {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm & { field: Field & { pinnedDrift: Drift & { durMs: number } } };
    for (let guard = 0; !(vm.field.pinnedDrift.legStart >= 0) && guard < 400; guard++) frame();
    for (let i = 0; i < 70; i++) frame(); // about 1.1 s into a 2.4 s leg
    const pin = () => vm.field.nodes[vm.field.pinnedIndex]!;
    const drift = vm.field.pinnedDrift;
    const steps: number[] = [];
    let last = { x: pin().x, y: pin().y };
    for (let i = 0; i < 5; i++) {
        frame();
        steps.push(Math.hypot(pin().x - last.x, pin().y - last.y));
        last = { x: pin().x, y: pin().y };
    }
    const share = (clock - drift.legStart) / drift.durMs;
    await w.setProps({ pinnedDrift: { ...DRIFT, durMs: 3600 } });
    expect((clock - drift.legStart) / drift.durMs).toBeCloseTo(share, 9);
    frame();
    const after = Math.hypot(pin().x - last.x, pin().y - last.y);
    expect(after, `before ${steps.join(", ")}`).toBeLessThanOrEqual(Math.max(...steps));
    expect(after).toBeGreaterThan(0);
    w.unmount();
});

/** A pinned field 1.6 s into a 2.4 s leg, where the leg slows, with the pin's last five steps. */
async function slowingLeg(props: Record<string, unknown> = {}) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, ...props },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm & { pause(): void; resume(): void };
    for (let guard = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && guard < 400; guard++) frame();
    for (let i = 0; i < 100; i++) frame();
    const pin = () => ({ ...vm.field.nodes[vm.field.pinnedIndex]! });
    const steps: number[] = [];
    let last = pin();
    for (let i = 0; i < 5; i++) {
        frame();
        steps.push(Math.hypot(pin().x - last.x, pin().y - last.y));
        last = pin();
    }
    /** The pin's step on each of `n` frames from `from`. */
    const stepsFrom = (from: { x: number; y: number }, n: number): number[] => {
        const out: number[] = [];
        let at = from;
        for (let i = 0; i < n; i++) {
            frame();
            out.push(Math.hypot(pin().x - at.x, pin().y - at.y));
            at = pin();
        }
        return out;
    };
    return { w, vm, pin, steps, last, stepsFrom };
}

it("a pinned node held by pause() stays still and resume() runs its leg on from there", async () => {
    const { w, vm, pin, steps, last, stepsFrom } = await slowingLeg();
    vm.pause();
    for (let i = 0; i < 60; i++) frame(); // the pause eases to a stop
    const rest = { ...pin() };
    expect(Math.hypot(rest.x - last.x, rest.y - last.y)).toBeLessThan(5);
    for (let i = 0; i < 190; i++) frame();
    expect(Math.hypot(pin().x - rest.x, pin().y - rest.y)).toBe(0);
    vm.resume();
    const after = stepsFrom(rest, 12);
    expect(Math.max(...after), `before ${steps.join(", ")}; after ${after.join(", ")}`).toBeLessThanOrEqual(
        Math.max(...steps),
    );
    expect(after.reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
    w.unmount();
});

it("a pinned node held by a freeze runs its leg on from there when the freeze thaws", async () => {
    const { w, pin, steps, last, stepsFrom } = await slowingLeg({ freeze: false });
    await w.setProps({ freeze: true });
    for (let i = 0; i < 190; i++) frame();
    expect(Math.hypot(pin().x - last.x, pin().y - last.y)).toBe(0);
    await w.setProps({ freeze: false });
    const after = stepsFrom(last, 3);
    expect(Math.max(...after), `before ${steps.join(", ")}; after ${after.join(", ")}`).toBeLessThanOrEqual(
        Math.max(...steps),
    );
    expect(after.reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
    w.unmount();
});

it("a long frame moves a pinned node's leg on by one 30 Hz frame at most", async () => {
    const { w, steps, last, stepsFrom } = await slowingLeg();
    clock += 3000;
    const [after] = stepsFrom(last, 1);
    expect(after, `before ${steps.join(", ")}`).toBeLessThanOrEqual(((1000 / 30) / 16) * Math.max(...steps));
    expect(after).toBeGreaterThan(0);
    w.unmount();
});

it("a pin set by pinNode stays through a re-render with equal objects, and a new pinned moves it", async () => {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    for (let i = 0; i < 10; i++) frame();
    vm.pinNode(7);
    for (let i = 0; i < 5; i++) frame();
    await w.setProps({ pinnedDrift: { ...DRIFT }, opacityCeiling: 0.9 });
    frame();
    expect(vm.field.pinnedIndex).toBe(7);
    await w.setProps({ pinned: 3 });
    frame();
    expect(vm.field.pinnedIndex).toBe(3);
    w.unmount();
});

it("a seeded field replaced by a live change of count is the field a load with that count shows", async () => {
    const at = (vm: Vm) => vm.field.nodes.map((n) => [+n.x.toFixed(3), +n.y.toFixed(3)]);
    const live = mount(Constellation, {
        props: { seed: "s", count: 24, pointerReactive: false, freeze: true },
        attachTo: document.body,
    });
    for (let i = 0; i < 5; i++) frame();
    await live.setProps({ count: 40 });
    for (let i = 0; i < 200; i++) frame();
    const replaced = at(live.vm as unknown as Vm);
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, {
        props: { seed: "s", count: 40, pointerReactive: false, freeze: true },
        attachTo: document.body,
    });
    for (let i = 0; i < 5; i++) frame();
    const loaded = at(fresh.vm as unknown as Vm);
    fresh.unmount();
    expect(replaced).toHaveLength(40);
    expect(replaced).toEqual(loaded);
});

type Anchored = Vm & {
    field: Field & { pinnedDrift: Drift & { nextAt: number; wanderFrac: number } };
    pause(): void;
    resume(): void;
};

it("pinNode mid-leg starts the new pin's drift where it stands, off the old pin's leg", async () => {
    const { w, vm, steps } = await slowingLeg();
    const avm = vm as unknown as Anchored;
    const other = vm.field.pinnedIndex === 7 ? 8 : 7;
    const node = () => ({ ...vm.field.nodes[other]! });
    const pinnedAt = node();
    vm.pinNode(other);
    const after: number[] = [];
    let at = pinnedAt;
    for (let i = 0; i < 20; i++) {
        frame();
        after.push(Math.hypot(node().x - at.x, node().y - at.y));
        at = node();
    }
    expect(Math.max(...after), `before ${steps.join(", ")}; after ${after.join(", ")}`).toBeLessThanOrEqual(
        Math.max(...steps),
    );
    const drift = avm.field.pinnedDrift;
    expect({ x: drift.anchorX, y: drift.anchorY }).toEqual({ x: pinnedAt.x, y: pinnedAt.y });
    // Its own legs then run round where it was pinned.
    for (let g = 0; !(drift.legStart >= 0) && g < 400; g++) frame();
    for (let i = 0; i < 40; i++) frame();
    const reach = Math.hypot(node().x - pinnedAt.x, node().y - pinnedAt.y);
    expect(reach).toBeGreaterThan(0);
    const { w: fw, h: fh } = vm.field as unknown as { w: number; h: number };
    expect(reach).toBeLessThanOrEqual(Math.hypot(drift.wanderFrac * fw, drift.wanderFrac * fh));
    w.unmount();
});

it("a pinned field paused mid-leg and given a new seed runs on from the new pin with no jump", async () => {
    const { w, vm, pin, steps, last, stepsFrom } = await slowingLeg();
    const avm = vm as unknown as Anchored;
    vm.pause();
    await w.setProps({ seed: "other" });
    for (let i = 0; i < 160; i++) frame(); // out, replaced and in, all drawn while held
    const shown = pin();
    expect(Math.hypot(shown.x - last.x, shown.y - last.y), "the new field is drawn while held").toBeGreaterThan(1);
    vm.resume();
    const after = stepsFrom(shown, 20);
    expect(Math.max(...after), `before ${steps.join(", ")}; after ${after.join(", ")}`).toBeLessThanOrEqual(
        Math.max(...steps),
    );
    const drift = avm.field.pinnedDrift;
    expect({ x: drift.anchorX, y: drift.anchorY }).toEqual({ x: shown.x, y: shown.y });
    w.unmount();
});

it("a running pinned field given a new seed anchors its drift where a load with that seed does", async () => {
    const props = { count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT } };
    const live = mount(Constellation, { props: { seed: "glass-ui", ...props }, attachTo: document.body });
    const lvm = live.vm as unknown as Anchored;
    for (let g = 0; !(lvm.field.pinnedDrift.legStart >= 0) && g < 400; g++) frame();
    for (let i = 0; i < 40; i++) frame();
    await live.setProps({ seed: "other" });
    for (let i = 0; i < 160; i++) frame();
    const replaced = { x: lvm.field.pinnedDrift.anchorX, y: lvm.field.pinnedDrift.anchorY };
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, { props: { seed: "other", ...props }, attachTo: document.body });
    const fvm = fresh.vm as unknown as Anchored;
    for (let g = 0; !(fvm.field.pinnedDrift.nextAt >= 0) && g < 400; g++) frame();
    const loaded = { x: fvm.field.pinnedDrift.anchorX, y: fvm.field.pinnedDrift.anchorY };
    fresh.unmount();
    expect(replaced).toEqual(loaded);
});

it.each([
    ["pinned 5, count 10 -> 3 -> 10", { pinned: 5, count: 10 }, 3],
    ["pinned true, count 24 -> 0 -> 24", { pinned: true, count: 24 }, 0],
])("a count that drops below the pin and comes back pins the node a load pins (%s)", async (_, props, low) => {
    const base = { seed: "glass-ui", pointerReactive: false, pinnedDrift: { ...DRIFT } };
    const read = (vm: Anchored) => ({
        index: vm.field.pinnedIndex,
        nodes: vm.field.nodes.length,
        armed: vm.field.pinnedDrift.nextAt >= 0,
        anchor: { x: vm.field.pinnedDrift.anchorX, y: vm.field.pinnedDrift.anchorY },
    });
    const live = mount(Constellation, { props: { ...base, ...props }, attachTo: document.body });
    const lvm = live.vm as unknown as Anchored;
    for (let i = 0; i < 120; i++) frame();
    await live.setProps({ count: low });
    for (let i = 0; i < 160; i++) frame();
    expect(lvm.field.nodes).toHaveLength(low);
    await live.setProps({ count: props.count });
    for (let i = 0; i < 160; i++) frame();
    const replaced = read(lvm);
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, { props: { ...base, ...props }, attachTo: document.body });
    const fvm = fresh.vm as unknown as Anchored;
    for (let g = 0; !(fvm.field.pinnedDrift.nextAt >= 0) && g < 400; g++) frame();
    const loaded = read(fvm);
    fresh.unmount();
    expect(loaded.armed).toBe(true);
    expect(replaced).toEqual(loaded);
});

it.each([
    ["pinNode, mid-leg, with the node already pinned", "pinNode", false],
    ["pinned, mid-leg, naming the same node (true, then 0)", "pinned", false],
    ["pinNode, paused mid-leg, with the node already pinned", "pinNode", true],
    ["pinned, paused mid-leg, naming the same node", "pinned", true],
] as const)("%s is not a new pin: its leg runs on", async (_, how, held) => {
    const { w, vm, steps, last, stepsFrom } = await slowingLeg();
    const avm = vm as unknown as Anchored;
    const drift = avm.field.pinnedDrift;
    const leg = drift.legStart;
    const anchor = { x: drift.anchorX, y: drift.anchorY };
    if (held) avm.pause();
    if (how === "pinNode") vm.pinNode(vm.field.pinnedIndex);
    else await w.setProps({ pinned: 0 });
    let from = last;
    if (held) {
        for (let i = 0; i < 60; i++) frame();
        const { x, y } = vm.field.nodes[vm.field.pinnedIndex]!;
        from = { ...last, x, y };
        avm.resume();
    }
    const after = stepsFrom(from, 12);
    const note = `before ${steps.join(", ")}; after ${after.join(", ")}`;
    expect(vm.field.pinnedIndex).toBe(0);
    // A resume's first frame steps nothing; every frame after it moves the pin on its leg.
    expect(after.slice(held ? 1 : 0).filter((s) => s === 0), note).toHaveLength(0);
    expect(Math.max(...after), note).toBeLessThanOrEqual(Math.max(...steps));
    expect(drift.legStart).toBe(leg);
    expect({ x: drift.anchorX, y: drift.anchorY }).toEqual(anchor);
    w.unmount();
});
