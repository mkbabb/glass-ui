// Constellation on the real Canvas2D substrate and canvas lifecycle: a change that lands
// before or after a pause, or under reduced motion, is drawn over frames until it lands.
// The 2D context is a recording stub, and requestAnimationFrame is a queue run 16 ms at a time.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Constellation from "@glass/components/constellation/Constellation.vue";

let clock = 1000;
let queue: Array<[number, FrameRequestCallback]> = [];
let reduced = false;
let fills: number[] = [];
let segments = 0;
let strokes: number[] = [];

/** One animation frame: the node peak and the edge ink it painted, if it painted. */
function frame() {
    clock += 16;
    fills = [];
    strokes = [];
    for (const [, cb] of queue.splice(0)) cb(clock);
    return {
        painted: fills.length > 0,
        peak: Math.max(0, ...fills),
        edges: strokes.reduce((a, b) => a + b, 0),
    };
}

beforeEach(() => {
    clock = 1000;
    queue = [];
    fills = [];
    strokes = [];
    reduced = false;
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    let id = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
        queue.push([++id, cb]);
        return id;
    });
    vi.stubGlobal("cancelAnimationFrame", (h: number) => {
        queue = queue.filter(([i]) => i !== h);
    });
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("ResizeObserver", undefined);
    const media = (q: string) => ({
        matches: reduced && q.includes("reduce"),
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
            if (k === "fill") return () => fills.push(t.globalAlpha as number);
            if (k === "lineTo") return () => segments++;
            if (k === "stroke")
                return () => (strokes.push((t.globalAlpha as number) * segments), (segments = 0));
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
            ({
                x: 0, y: 0, left: 0, top: 0, right: 800, bottom: 400, width: 800, height: 400,
                toJSON() {},
            }) as DOMRect,
    );
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

type Vm = { field: { nodes: unknown[] }; pause(): void; resume(): void };

it("a pause that lands while a new count fades in draws on in held frames until it lands", async () => {
    const w = mount(Constellation, {
        props: { seed: "a", count: 24, pointerReactive: false },
        attachTo: document.body,
    });
    const vm = w.vm as unknown as Vm;
    let before = 0;
    for (let i = 0; i < 90; i++) before = frame().peak || before;
    await w.setProps({ count: 40 });
    for (let i = 0; i < 4; i++) frame();
    vm.pause();
    const held = Array.from({ length: 90 }, frame);
    // Replaced and faded back in while held; then nothing more is drawn.
    expect(vm.field.nodes).toHaveLength(40);
    const lastPaint = held.findLastIndex((f) => f.painted);
    expect(held[lastPaint]!.peak).toBeCloseTo(before, 2);
    expect(held.slice(lastPaint + 1).length).toBeGreaterThan(10);
    w.unmount();
});

for (const [name, isReduced, paused] of [
    ["under reduced motion", true, false],
    ["while paused", false, true],
] as const) {
    it(`a new link eases in over painted frames (${name})`, async () => {
        reduced = isReduced;
        const w = mount(Constellation, {
            props: { seed: "a", count: 48, pointerReactive: false },
            attachTo: document.body,
        });
        const vm = w.vm as unknown as Vm;
        // Under reduced motion the one still frame paints at mount.
        let before = strokes.reduce((a, b) => a + b, 0);
        for (let i = 0; i < 140; i++) {
            if (paused && i === 90) vm.pause();
            const f = frame();
            if (f.painted) before = f.edges;
        }
        expect(before).toBeGreaterThan(0);
        // Parked: nothing paints until something changes.
        expect(frame().painted).toBe(false);
        await w.setProps({ link: 260 });
        const trace = Array.from({ length: 60 }, frame).filter((f) => f.painted);
        expect(trace.length).toBeGreaterThan(3);
        const after = trace.at(-1)!.edges;
        expect(after).toBeGreaterThan(before * 1.05);
        const steps = trace.map((f, i) => Math.abs(f.edges - (i ? trace[i - 1]!.edges : before)));
        expect(Math.max(...steps)).toBeLessThan((after - before) * (isReduced ? 0.7 : 0.4));
        // Landed, the loop parks again.
        expect(frame().painted).toBe(false);
        w.unmount();
    });
}
