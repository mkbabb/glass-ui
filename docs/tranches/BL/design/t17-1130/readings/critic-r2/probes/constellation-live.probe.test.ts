// Critic probes (round 2): does a change of `link`, `opacityCeiling` or `pinned` reach
// the running field over frames, or in one? Same mocked Canvas2D substrate as the lane's
// Constellation.live.test.ts, so each frame is one call of the render.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const substrate = vi.hoisted(() => ({
    render: undefined as ((ctx: CanvasRenderingContext2D, now: number) => void) | undefined,
    reducedMotion: false,
}));
vi.mock("@glass/composables/glass/canvas2d", () => ({
    useCanvas2D: (options: { setup: (ctx: CanvasRenderingContext2D) => { render: (ctx: CanvasRenderingContext2D, now: number) => void } }) => {
        substrate.render = options.setup({} as CanvasRenderingContext2D).render;
        return {
            get reducedMotion() { return substrate.reducedMotion; },
            dispose: vi.fn(), wake: vi.fn(), suspend: vi.fn(), resume: vi.fn(),
        };
    },
}));
import Constellation from "@glass/components/constellation/Constellation.vue";

let strokes: number[] = [];
let fills: number[] = [];
function ctx(): CanvasRenderingContext2D {
    const c = {
        clearRect: vi.fn(), beginPath: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), arc: vi.fn(),
        save: vi.fn(), restore: vi.fn(), globalAlpha: 1, lineWidth: 1, strokeStyle: "", fillStyle: "",
        stroke: vi.fn(() => strokes.push(c.globalAlpha)),
        fill: vi.fn(() => fills.push(c.globalAlpha)),
    };
    return c as unknown as CanvasRenderingContext2D;
}
let wall = 1000;
function frame() {
    wall += 16;
    strokes = [];
    fills = [];
    substrate.render?.(ctx(), wall);
    return { edges: strokes.reduce((a, b) => a + b, 0), n: strokes.length, peak: Math.max(0, ...fills) };
}
beforeEach(() => {
    wall = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => wall);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => (cb(wall), 1));
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("link 132 -> 260: edge ink one frame after the change, against the frame before", async () => {
    const w = mount(Constellation, { props: { seed: "probe", count: 48, pointerReactive: false, freeze: true } });
    frame();
    const before = frame();
    await w.setProps({ link: 260 });
    const after1 = frame();
    const after2 = frame();
    const after30 = Array.from({ length: 30 }, frame).at(-1)!;
    console.log("PROBE link", JSON.stringify({ before, after1, after2, after30 }));
    // A tween would put the first frame's edge ink well short of the settled value.
    expect(after1.edges).toBeLessThan(before.edges + 0.5 * (after30.edges - before.edges));
    w.unmount();
});

it("opacityCeiling 1 -> 0.3: node ink one frame after the change", async () => {
    const w = mount(Constellation, { props: { seed: "probe", count: 48, pointerReactive: false, freeze: true } });
    frame();
    const before = frame();
    await w.setProps({ opacityCeiling: 0.3 });
    const after1 = frame();
    const after30 = Array.from({ length: 30 }, frame).at(-1)!;
    console.log("PROBE opacityCeiling", JSON.stringify({ before, after1, after30 }));
    expect(after1.peak).toBeGreaterThan(after30.peak + 0.5 * (before.peak - after30.peak));
    w.unmount();
});
