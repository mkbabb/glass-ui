// Critic round 2 witness: a pinned node's drift paused mid-leg by the exposed pause() (and by a
// live freeze), held 3 s, then resumed: its step in the first frame after the resume against its
// steps before the pause. The CHANGELOG says resume() "runs it on from there". Printed, and
// asserted as round 1's durMs case was (the step after no more than three times the largest
// before).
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
    const media = (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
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
        () => ({ x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400, toJSON() {} }) as DOMRect,
    );
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

type Drift = { legStart: number; durMs: number; fromX: number; toX: number; fromY: number; toY: number };
type Vm = { field: { nodes: { x: number; y: number }[]; pinnedIndex: number; pinnedDrift?: Drift } };
const DRIFT = { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 };


type Exposed = Vm & { pause(): void; resume(): void };

async function midLeg(props: Record<string, unknown> = {}) {
    const w = mount(Constellation, {
        props: { seed: "glass-ui", count: 24, pointerReactive: false, pinned: true, pinnedDrift: { ...DRIFT }, ...props },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Exposed;
    for (let g = 0; !((vm.field.pinnedDrift?.legStart ?? -1) >= 0) && g < 600; g++) frame();
    for (let i = 0; i < 40; i++) frame(); // about 0.64 s into a 2.4 s leg
    const pin = () => vm.field.nodes[vm.field.pinnedIndex]!;
    const steps: number[] = [];
    let last = { ...pin() };
    for (let i = 0; i < 5; i++) {
        frame();
        steps.push(Math.hypot(pin().x - last.x, pin().y - last.y));
        last = { ...pin() };
    }
    const d = vm.field.pinnedDrift!;
    const legLen = Math.hypot(d.toX - d.fromX, d.toY - d.fromY);
    return { w, vm, pin, steps, last, legLen };
}

it("resume() runs a pinned node on from where the pause held it", async () => {
    const { w, vm, pin, steps, last, legLen } = await midLeg();
    vm.pause();
    const held = { ...pin() };
    for (let i = 0; i < 190; i++) frame(); // about 3 s paused
    const drift = Math.hypot(pin().x - held.x, pin().y - held.y);
    vm.resume();
    frame();
    const after = Math.hypot(pin().x - last.x, pin().y - last.y);
    console.log("pause", JSON.stringify({ legLen: +legLen.toFixed(1), before: steps.map((s) => +s.toFixed(2)), whilePaused: +drift.toFixed(2), after: +after.toFixed(2) }));
    w.unmount();
    expect(after).toBeLessThanOrEqual(3 * Math.max(...steps));
});

it("a freeze thawed live runs a pinned node on from where it stood", async () => {
    const { w, pin, steps, last, legLen } = await midLeg({ freeze: false });
    await w.setProps({ freeze: true });
    for (let i = 0; i < 190; i++) frame();
    await w.setProps({ freeze: false });
    frame();
    frame();
    const after = Math.hypot(pin().x - last.x, pin().y - last.y);
    console.log("freeze", JSON.stringify({ legLen: +legLen.toFixed(1), before: steps.map((s) => +s.toFixed(2)), after: +after.toFixed(2) }));
    w.unmount();
    expect(after).toBeLessThanOrEqual(3 * 2 * Math.max(...steps));
});
