// The critic's probes of round 1: each reads one edge the lane's own tests leave unread.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, type Ref } from "vue";
import type { ConstellationField } from "@glass/components/constellation";
import { useScrollProgress } from "@glass/composables/motion/core";

const substrate = vi.hoisted(() => ({
    render: undefined as ((ctx: CanvasRenderingContext2D, now: number) => void) | undefined,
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
        };
    }) => {
        substrate.render = options.setup({} as CanvasRenderingContext2D).render;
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
function context(): CanvasRenderingContext2D {
    const ctx = {
        clearRect: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        stroke: vi.fn(),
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
function frame(ms = 16) {
    wall += ms;
    alphas.length = 0;
    substrate.render?.(context(), wall);
}
const peak = () => Math.max(0, ...alphas);

type Exposed = {
    field: ConstellationField;
    pause(): void;
    resume(): void;
    holdWellAt(x: number, y: number): boolean;
};

describe("critic: Constellation", () => {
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

    it("a well turned off and on again while its pull eases away is still there after the ease", async () => {
        const w = mount(Constellation, { props: { seed: "well", gravityWell: true, pointerReactive: false } });
        const vm = w.vm as unknown as Exposed;
        frame();
        expect(vm.holdWellAt(50, 50)).toBe(true);
        for (let i = 0; i < 30; i++) frame();
        const pulled = vm.field.well?.strength ?? 0;
        await w.setProps({ gravityWell: false });
        frame();
        await w.setProps({ gravityWell: true });
        for (let i = 0; i < 120; i++) frame();
        // gravityWell is true; the field must still have a well
        expect({ pulled, wellPresent: vm.field.well !== undefined }).toEqual({ pulled, wellPresent: true });
        w.unmount();
    });

    it("under reduced motion a new count fades (P6), it does not cut", async () => {
        substrate.reducedMotion = true;
        const w = mount(Constellation, { props: { seed: "rm", count: 24 } });
        const vm = w.vm as unknown as Exposed;
        frame();
        const before = peak();
        await w.setProps({ count: 40 });
        await nextTick();
        frame();
        const after = peak();
        // the first frame after the change: is the old field gone and the new one whole?
        expect({ nodes: vm.field.nodes.length, before, after }).toEqual({ nodes: 24, before, after });
        w.unmount();
    });
});

describe("critic: useScrollProgress({ scroller })", () => {
    const observed: Element[] = [];
    let sizeCbs: (() => void)[] = [];
    class FakeRO {
        constructor(private cb: () => void) {
            sizeCbs.push(cb);
        }
        observe(el: Element) {
            observed.push(el);
        }
        unobserve() {}
        disconnect() {}
    }
    let frames: FrameRequestCallback[] = [];
    beforeEach(() => {
        observed.length = 0;
        sizeCbs = [];
        frames = [];
        vi.stubGlobal("ResizeObserver", FakeRO);
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    });
    afterEach(() => vi.unstubAllGlobals());

    it("a child appended after attach is observed, so growth by a new child re-reads", async () => {
        const el = document.createElement("div");
        el.appendChild(document.createElement("p"));
        let sh = 1000;
        Object.defineProperty(el, "scrollHeight", { get: () => sh, configurable: true });
        Object.defineProperty(el, "clientHeight", { get: () => 400, configurable: true });
        document.body.appendChild(el);
        let progress!: Ref<number>;
        const w = mount(
            defineComponent({
                setup() {
                    progress = useScrollProgress({ scroller: ref(el) });
                    return () => h("i");
                },
            }),
        );
        await nextTick();
        el.scrollTop = 600;
        el.dispatchEvent(new Event("scroll"));
        frames.splice(0).forEach((cb) => cb(0));
        expect(progress.value).toBe(1);
        // a new row is appended: the content grows, the scroller's own box does not
        const row = document.createElement("p");
        el.appendChild(row);
        sh = 1600;
        await nextTick();
        expect({ newChildObserved: observed.includes(row) }).toEqual({ newChildObserved: true });
        w.unmount();
    });
});
