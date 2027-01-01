// Constellation's props reach the running field with no remount, and pause() and resume()
// hold it and run it on from where it was held. The Canvas2D substrate is mocked, so each
// frame is one call of the render the component hands it.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import type { ConstellationField } from "@glass/components/constellation";

const substrate = vi.hoisted(() => ({
    render: undefined as ((ctx: CanvasRenderingContext2D, now: number) => void) | undefined,
    settling: undefined as (() => boolean) | undefined,
    reducedMotion: false,
    dispose: vi.fn(),
    wake: vi.fn(),
    suspend: vi.fn(),
    resume: vi.fn(),
}));

vi.mock("@glass/composables/glass/canvas2d", () => ({
    useCanvas2D: (options: {
        setup: (ctx: CanvasRenderingContext2D) => {
            render: (ctx: CanvasRenderingContext2D, now: number) => void;
            settling?: () => boolean;
        };
    }) => {
        const hooks = options.setup({} as CanvasRenderingContext2D);
        substrate.render = hooks.render;
        substrate.settling = hooks.settling;
        return {
            get reducedMotion() {
                return substrate.reducedMotion;
            },
            dispose: substrate.dispose,
            wake: substrate.wake,
            suspend: substrate.suspend,
            resume: substrate.resume,
        };
    },
}));

import Constellation from "@glass/components/constellation/Constellation.vue";

const alphas: number[] = [];
const strokes: number[] = [];
let segments = 0;
function context(): CanvasRenderingContext2D {
    const ctx = {
        clearRect: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(() => segments++),
        stroke: vi.fn(() => (strokes.push(ctx.globalAlpha * segments), (segments = 0))),
        arc: vi.fn(),
        fill: vi.fn(() => alphas.push(ctx.globalAlpha)),
        save: vi.fn(),
        restore: vi.fn(),
        globalAlpha: 1,
        lineWidth: 1,
        strokeStyle: "",
        fillStyle: "",
    };
    return ctx as unknown as CanvasRenderingContext2D;
}

let wall = 0;
type Exposed = { field: ConstellationField; pause(): void; resume(): void; isFrozen: boolean };
function frame(ms = 16) {
    wall += ms;
    alphas.length = 0;
    strokes.length = 0;
    substrate.render?.(context(), wall);
}
/** Run the field until it has arrived. */
function arrive() {
    do frame();
    while (substrate.settling?.());
}
const peak = () => Math.max(0, ...alphas);
/** The edges' ink: the sum of every stroke's alpha. */
const edgeInk = () => strokes.reduce((a, b) => a + b, 0);

beforeEach(() => {
    vi.clearAllMocks();
    substrate.reducedMotion = false;
    wall = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => wall);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => (cb(wall), 1));
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("Constellation: pause and resume", () => {
    it("pause holds every node where it is and resume runs on with no jump", async () => {
        const w = mount(Constellation, { props: { seed: "hold", pointerReactive: false } });
        const vm = w.vm as unknown as Exposed;
        arrive();
        const running = vm.field.nodes.map((n) => [n.x, n.y]);
        vm.pause();
        expect(substrate.suspend).toHaveBeenCalledWith("manual");
        // It eases to a stop over held frames, and then holds.
        frame();
        expect(vm.field.nodes.map((n) => [n.x, n.y])).not.toEqual(running);
        arrive();
        const held = vm.field.nodes.map((n) => [n.x, n.y]);
        frame(5000);
        expect(vm.field.nodes.map((n) => [n.x, n.y])).toEqual(held);
        vm.resume();
        expect(substrate.resume).toHaveBeenCalledWith("manual");
        frame(5000);
        frame();
        const step = Math.max(
            ...vm.field.nodes.map((n, i) => Math.hypot(n.x - held[i][0], n.y - held[i][1])),
        );
        expect(step).toBeLessThan(5);
        w.unmount();
    });

    it("a theme change repaints a paused field without running it", async () => {
        const w = mount(Constellation, { props: { seed: "hold" }, attachTo: document.body });
        const vm = w.vm as unknown as Exposed;
        frame();
        vm.pause();
        substrate.wake.mockClear();
        document.documentElement.classList.add("dark");
        await vi.waitFor(() => expect(substrate.wake).toHaveBeenCalled());
        expect(substrate.resume).not.toHaveBeenCalled();
        document.documentElement.classList.remove("dark");
        w.unmount();
    });

    it("resume does not thaw a freeze", () => {
        const w = mount(Constellation, { props: { seed: "hold", freeze: true } });
        const vm = w.vm as unknown as Exposed;
        frame();
        vm.pause();
        vm.resume();
        expect(substrate.resume).not.toHaveBeenCalled();
        w.unmount();
    });
});

describe("Constellation: live props", () => {
    it("link, warpOnClick, gravityWell, pinned and freeze change the running field with no remount", async () => {
        const w = mount(Constellation, { props: { seed: "live", pointerReactive: false } });
        const vm = w.vm as unknown as Exposed;
        frame();
        const field = vm.field;
        const host = w.get(".constellation");
        expect(host.attributes("role")).toBeUndefined();

        await w.setProps({ warpOnClick: true });
        expect(host.attributes("role")).toBe("button");
        host.element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(field.warp.targetIdx).toBeGreaterThanOrEqual(0);

        await w.setProps({ gravityWell: true });
        expect(field.well).toBeDefined();
        await w.setProps({ gravityWell: false });
        expect(field.well?.target).toBe(0);

        await w.setProps({ pinned: 3 });
        expect(field.pinnedIndex).toBe(3);

        expect(vm.isFrozen).toBe(false);
        await w.setProps({ freeze: true });
        expect(vm.isFrozen).toBe(true);
        substrate.wake.mockClear();
        await w.setProps({ freeze: false });
        expect(substrate.resume).toHaveBeenCalledWith("manual");
        expect(vm.field).toBe(field);
        w.unmount();
    });

    it("a new count fades the field out, replaces it and fades it in, with no frame at a cut", async () => {
        const w = mount(Constellation, { props: { seed: "fade", count: 24, pointerReactive: false } });
        const vm = w.vm as unknown as Exposed;
        arrive();
        const before = peak();
        expect(vm.field.nodes).toHaveLength(24);
        await w.setProps({ count: 40 });
        await nextTick();
        const trace: number[] = [];
        let replacedAt = -1;
        for (let i = 0; i < 120; i++) {
            frame();
            trace.push(peak());
            if (replacedAt < 0 && vm.field.nodes.length === 40) replacedAt = i;
        }
        expect(replacedAt).toBeGreaterThan(2);
        // Out, then in: every frame's step is a fraction of the whole ink.
        const steps = trace.map((a, i) => Math.abs(a - (i ? trace[i - 1] : before)));
        expect(Math.max(...steps)).toBeLessThan(before * 0.35);
        expect(trace[replacedAt]).toBeLessThan(before * 0.1);
        expect(trace.at(-1)).toBeCloseTo(before, 2);
        w.unmount();
    });

    it("a new seed is replaced the same way; under reduced motion the fade is kept, shorter", async () => {
        substrate.reducedMotion = true;
        const w = mount(Constellation, { props: { seed: "a", count: 24 } });
        const vm = w.vm as unknown as Exposed;
        arrive();
        const before = peak();
        const first = vm.field.nodes.map((n) => n.x);
        await w.setProps({ seed: "b" });
        await nextTick();
        // The first frame after the change still shows the old field, at full ink: no cut.
        frame();
        expect(vm.field.nodes.map((n) => n.x)).toEqual(first);
        expect(peak()).toBeCloseTo(before, 2);
        const trace: number[] = [];
        let replacedAt = -1;
        for (let i = 0; i < 40; i++) {
            frame();
            trace.push(peak());
            if (replacedAt < 0 && vm.field.nodes[0]!.x !== first[0]) replacedAt = i;
        }
        // Replaced while out of sight, then in again; each way under 150 ms of 16 ms frames.
        expect(replacedAt).toBeGreaterThan(0);
        expect(replacedAt).toBeLessThanOrEqual(10);
        expect(trace[replacedAt]).toBeLessThan(before * 0.1);
        const inAt = trace.findIndex((a, i) => i > replacedAt && Math.abs(a - before) < 0.01);
        expect(inAt - replacedAt).toBeLessThanOrEqual(10);
        const steps = trace.map((a, i) => Math.abs(a - (i ? trace[i - 1] : before)));
        expect(Math.max(...steps)).toBeLessThan(before * 0.6);
        w.unmount();
    });

    it("a well turned off and on again while its pull eases away is still there", async () => {
        const w = mount(Constellation, { props: { seed: "well", gravityWell: true, pointerReactive: false } });
        const vm = w.vm as unknown as Exposed & { holdWellAt(x: number, y: number): boolean };
        frame();
        expect(vm.holdWellAt(50, 50)).toBe(true);
        for (let i = 0; i < 30; i++) frame();
        expect(vm.field.well?.strength ?? 0).toBeGreaterThan(0.5);
        await w.setProps({ gravityWell: false });
        frame();
        await w.setProps({ gravityWell: true });
        for (let i = 0; i < 120; i++) frame();
        expect(vm.field.well).toBeDefined();
        // and a later hold still pulls
        expect(vm.holdWellAt(80, 80)).toBe(true);
        for (let i = 0; i < 30; i++) frame();
        expect(vm.field.well?.strength ?? 0).toBeGreaterThan(0.5);
        w.unmount();
    });

    // A link or an opacity ceiling eases to its value over frames, on the wall clock, with
    // motion, under reduced motion and while held; the field reports it settling until it lands.
    for (const [name, isReduced, held, landBy] of [
        ["with motion", false, false, 60],
        ["under reduced motion", true, false, 12],
        ["while paused", false, true, 60],
    ] as const) {
        it(`a new link and a new opacity ceiling ease in over frames (${name})`, async () => {
            substrate.reducedMotion = isReduced;
            const w = mount(Constellation, {
                props: { seed: "ease", count: 48, pointerReactive: false },
            });
            const vm = w.vm as unknown as Exposed;
            arrive();
            if (held) vm.pause();
            arrive();
            const before = edgeInk();
            expect(substrate.settling?.()).toBe(false);
            substrate.wake.mockClear();
            await w.setProps({ link: 260 });
            // The change wakes a parked or held loop, and keeps it drawing until it lands.
            expect(substrate.wake).toHaveBeenCalled();
            expect(substrate.settling?.()).toBe(true);
            const trace: number[] = [];
            for (let i = 0; i < landBy; i++) {
                frame();
                trace.push(edgeInk());
            }
            const after = trace.at(-1)!;
            expect(after).toBeGreaterThan(before * 1.05);
            expect(substrate.settling?.()).toBe(false);
            // No frame takes more than a share of the change.
            const steps = trace.map((a, i) => Math.abs(a - (i ? trace[i - 1] : before)));
            expect(Math.max(...steps)).toBeLessThan((after - before) * (isReduced ? 0.7 : 0.4));

            const ink = peak();
            await w.setProps({ opacityCeiling: 0.4 });
            expect(substrate.settling?.()).toBe(true);
            const peaks: number[] = [];
            for (let i = 0; i < landBy; i++) {
                frame();
                peaks.push(peak());
            }
            expect(peaks.at(-1)).toBeLessThan(ink * 0.8);
            expect(substrate.settling?.()).toBe(false);
            const drops = peaks.map((a, i) => Math.abs(a - (i ? peaks[i - 1] : ink)));
            expect(Math.max(...drops)).toBeLessThan(ink * 0.6 * (isReduced ? 0.6 : 0.3));
            w.unmount();
        });
    }

    it("a pause that lands while a new seed fades in leaves the field settling, so its held frames finish it", async () => {
        const w = mount(Constellation, { props: { seed: "a", count: 24, pointerReactive: false } });
        const vm = w.vm as unknown as Exposed;
        arrive();
        const before = peak();
        await w.setProps({ seed: "b" });
        for (let i = 0; i < 5; i++) frame();
        vm.pause();
        expect(substrate.suspend).toHaveBeenCalledWith("manual");
        expect(substrate.settling?.()).toBe(true);
        // The substrate draws held frames while the field settles.
        let held = 0;
        while (substrate.settling?.() && held < 200) {
            frame();
            held += 1;
        }
        expect(held).toBeLessThan(200);
        expect(peak()).toBeCloseTo(before, 2);
        w.unmount();
    });
});
