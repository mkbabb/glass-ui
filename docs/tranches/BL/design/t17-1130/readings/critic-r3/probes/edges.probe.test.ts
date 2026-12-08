// Round-3 critic probes on the real Canvas2D substrate and lifecycle (the lane's own
// Constellation.lifecycle.test.ts harness): a seeded field's layout after a live count
// change against a fresh mount, and a paused field's pointer layer on a held frame.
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
    return { painted: fills.length + strokes.length > 0, fills: fills.length, ink: fills.reduce((a, b) => a + b, 0) + strokes.reduce((a, b) => a + b, 0), strokes: strokes.length };
}
beforeEach(() => {
    clock = 1000;
    queue = [];
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    let id = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => (queue.push([++id, cb]), id));
    vi.stubGlobal("cancelAnimationFrame", (h: number) => { queue = queue.filter(([i]) => i !== h); });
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
        set(t, k, v) { t[k] = v; return true; },
    });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ctx) as never);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
        () => ({ x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400, toJSON() {} }) as DOMRect,
    );
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

type Vm = { field: { nodes: { x: number; y: number }[] }; pause(): void; resume(): void };
const at = (vm: Vm) => vm.field.nodes.map((n) => [+n.x.toFixed(3), +n.y.toFixed(3)]);

it("PROBE seed determinism: a live count change lands the seed's own layout (as a fresh mount)", async () => {
    const live = mount(Constellation, { props: { seed: "s", count: 24, pointerReactive: false, freeze: true }, attachTo: document.body });
    for (let i = 0; i < 5; i++) frame();
    await live.setProps({ count: 40 });
    for (let i = 0; i < 200; i++) frame();
    const a = at(live.vm as unknown as Vm);
    live.unmount();
    queue = [];
    const fresh = mount(Constellation, { props: { seed: "s", count: 40, pointerReactive: false, freeze: true }, attachTo: document.body });
    for (let i = 0; i < 5; i++) frame();
    const b = at(fresh.vm as unknown as Vm);
    fresh.unmount();
    console.log("PROBE determinism", JSON.stringify({ liveFirst: a[0], freshFirst: b[0], n: [a.length, b.length], equal: JSON.stringify(a) === JSON.stringify(b) }));
    expect(a).toEqual(b);
});

it("PROBE paused pointer layer: a held frame keeps what the pointer drew", async () => {
    const w = mount(Constellation, { props: { seed: "p", count: 48 }, attachTo: document.body });
    for (let i = 0; i < 5; i++) frame();
    const host = w.element as HTMLElement;
    const target = host.querySelector("canvas")?.parentElement ?? host;
    target.dispatchEvent(new PointerEvent("pointerenter", { clientX: 400, clientY: 200, bubbles: true }));
    target.dispatchEvent(new PointerEvent("pointermove", { clientX: 400, clientY: 200, bubbles: true }));
    let running = frame();
    for (let i = 0; i < 5; i++) running = frame();
    (w.vm as unknown as Vm).pause();
    frame();
    // A change too small to see: the ceiling 1 -> 0.99.
    await w.setProps({ opacityCeiling: 0.99 });
    const held = frame();
    const held2 = frame();
    console.log("PROBE pointer", JSON.stringify({ running, held, held2 }));
    expect(held.fills).toBe(running.fills);
    expect(held.strokes).toBe(running.strokes);
    w.unmount();
});

import { createConfigEase } from "@glass/composables/glass/configEase";
import { resolveFourierRamp } from "@glass/components/fourier-field/renderer/uniforms";
import type { OklchStop } from "@glass/composables/color";

it("PROBE FourierField ramp: a third stop arrives over frames (no frame takes most of the change)", () => {
    const A: OklchStop = { L: 0.45, C: 0.15, h: 250 };
    const B: OklchStop = { L: 0.85, C: 0.1, h: 60 };
    const C: OklchStop = { L: 0.6, C: 0.2, h: 150 };
    const ease = createConfigEase<OklchStop[]>();
    ease.snap([A, B]);
    const lut = (p: OklchStop[]) => resolveFourierRamp(p).lut;
    const d = (x: Float32Array, y: Float32Array) => { let s = 0; for (let i = 0; i < x.length; i++) s += Math.abs(x[i]! - y[i]!); return s; };
    const start = lut([A, B]);
    const end = lut([A, B, C]);
    const total = d(start, end);
    let prev = start;
    const steps: number[] = [];
    let t = 0;
    for (let i = 0; i < 90; i++) {
        const drawn = ease.step([A, B, C], (t += 1000 / 60), 160);
        const now = lut(structuredClone(drawn));
        steps.push(+(d(prev, now) / total).toFixed(3));
        prev = now;
    }
    console.log("PROBE ramp", JSON.stringify({ first: steps[0], second: steps[1], max: Math.max(...steps), landed: d(prev, end) / total }));
    expect(Math.max(...steps)).toBeLessThan(0.3);
});
