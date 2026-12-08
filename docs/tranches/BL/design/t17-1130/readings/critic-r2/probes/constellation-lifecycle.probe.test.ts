// Critic probes (round 2): Constellation's count fade on the REAL Canvas2D substrate and
// lifecycle (the lane's unit witness mocks the substrate and calls render by hand). The
// 2D context is a recording stub; requestAnimationFrame is a queue run 16 ms at a time.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: FrameRequestCallback[] = [];
let reduced = false;
let fills: number[] = [];
let painted = 0;

function frame() {
    clock += 16;
    fills = [];
    const q = queue.splice(0);
    q.forEach((cb) => cb(clock));
    return { peak: Math.max(0, ...fills), painted: fills.length > 0 };
}

beforeEach(() => {
    clock = 1000;
    queue = [];
    reduced = false;
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    let id = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => (queue.push(cb), ++id));
    vi.stubGlobal("cancelAnimationFrame", () => {});
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("ResizeObserver", undefined);
    const mm = (q: string) => ({ matches: reduced && q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
    vi.stubGlobal("matchMedia", mm);
    window.matchMedia = mm as never;
    const ctx = new Proxy(
        { globalAlpha: 1 } as Record<string | symbol, unknown>,
        {
            get(t, k) {
                if (k in t) return t[k];
                if (k === "fill") return () => (fills.push(t.globalAlpha as number), painted++);
                if (k === "canvas") return undefined;
                return () => ({ addColorStop() {} });
            },
            set(t, k, v) { t[k] = v; return true; },
        },
    );
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ctx) as never);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
        () => ({ x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400, toJSON() {} }) as DOMRect,
    );
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

type Vm = { field: { nodes: unknown[] }; pause(): void; resume(): void };

it("reduced motion, real substrate: a new count fades out and in over frames", async () => {
    reduced = true;
    const w = mount(Constellation, { props: { seed: "a", count: 24, pointerReactive: false }, attachTo: document.body });
    const vm = w.vm as unknown as Vm;
    for (let i = 0; i < 5; i++) frame();
    painted = 0;
    await w.setProps({ count: 40 });
    const trace: { peak: number; painted: boolean; n: number }[] = [];
    for (let i = 0; i < 40; i++) trace.push({ ...frame(), n: vm.field.nodes.length });
    console.log("PROBE reduced-real", JSON.stringify(trace.map((t) => [+t.peak.toFixed(3), t.n, t.painted ? 1 : 0])));
    expect(vm.field.nodes.length).toBe(40);
    w.unmount();
});

it("full motion, real substrate: pause() in the middle of a count fade", async () => {
    const w = mount(Constellation, { props: { seed: "a", count: 24, pointerReactive: false }, attachTo: document.body });
    const vm = w.vm as unknown as Vm;
    for (let i = 0; i < 5; i++) frame();
    await w.setProps({ count: 40 });
    const before: number[] = [];
    for (let i = 0; i < 4; i++) before.push(frame().peak);
    vm.pause();
    const held: { peak: number; painted: boolean; n: number }[] = [];
    for (let i = 0; i < 60; i++) held.push({ ...frame(), n: vm.field.nodes.length });
    console.log("PROBE pause-mid-fade", JSON.stringify({ before: before.map((p) => +p.toFixed(3)), heldPainted: held.filter((h) => h.painted).length, heldN: held.at(-1)!.n }));
    vm.resume();
    const after: number[] = [];
    for (let i = 0; i < 80; i++) after.push(frame().peak);
    console.log("PROBE pause-mid-fade resumed", JSON.stringify({ n: vm.field.nodes.length, last: +after.at(-1)!.toFixed(3) }));
    w.unmount();
});

it("full motion, real substrate: a count change while paused", async () => {
    const w = mount(Constellation, { props: { seed: "a", count: 24, pointerReactive: false }, attachTo: document.body });
    const vm = w.vm as unknown as Vm;
    for (let i = 0; i < 5; i++) frame();
    vm.pause();
    for (let i = 0; i < 5; i++) frame();
    await w.setProps({ count: 40 });
    const trace: { peak: number; painted: boolean; n: number }[] = [];
    for (let i = 0; i < 60; i++) trace.push({ ...frame(), n: vm.field.nodes.length });
    console.log("PROBE paused-change", JSON.stringify({ painted: trace.filter((t) => t.painted).length, n: trace.at(-1)!.n, peaks: trace.filter((t) => t.painted).map((t) => +t.peak.toFixed(3)).slice(0, 30) }));
    w.unmount();
});
