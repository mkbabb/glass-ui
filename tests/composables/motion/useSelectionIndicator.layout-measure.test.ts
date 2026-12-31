/* The indicator measures in LAYOUT pixels,
 * so an ancestor transform running at measure time cannot mis-size the pill, and a strip
 * that is out of view places without a glide, so a reader never scrolls onto a pill in
 * flight. */
import { describe, expect, it } from "vitest";
import { computed, defineComponent, h, nextTick, ref, watch } from "vue";
import { mount } from "@vue/test-utils";
import { useSelectionIndicator } from "@glass/composables/motion/morph/useSelectionIndicator";

const OPTIONS = [{ value: "one" }, { value: "two" }];

const rect = (left: number, width: number, height = 30): DOMRect =>
    ({
        x: left,
        y: 0,
        left,
        right: left + width,
        top: 0,
        bottom: height,
        width,
        height,
        toJSON: () => ({}),
    }) as DOMRect;

const settle = async () => {
    for (let i = 0; i < 4; i += 1) await nextTick();
};

interface IOShim {
    instances: { trigger(target: Element, isIntersecting?: boolean): void }[];
}

/** A strip whose layout box is 400×30 and whose painted box is `k` times that, at `strip` px,
 *  its tabs `off` px further in and `wide` px wider. */
function harness(k: number, strip = 0, off = 0, wide = 0) {
    const model = ref("one");
    const writes: string[] = [];
    let container: HTMLElement | null = null;
    const Harness = defineComponent({
        setup(_, { expose }) {
            const containerRef = ref<HTMLElement | null>(null);
            const indicatorRef = ref<HTMLElement | null>(null);
            const buttonRefs = ref<HTMLElement[]>([]);
            const api = useSelectionIndicator({
                containerRef,
                indicatorRef,
                buttonRefs,
                options: computed(() => OPTIONS),
                model,
                vertical: computed(() => false),
            });
            expose({ style: api.singleSliderStyle });
            watch(api.singleSliderStyle, (v) => writes.push(v.transition ?? "glide"), {
                flush: "sync",
            });
            return () =>
                h(
                    "div",
                    {
                        ref: (el) => {
                            const node = el as HTMLElement | null;
                            containerRef.value = node;
                            container = node;
                            if (!node) return;
                            node.getBoundingClientRect = () => rect(strip, 400 * k, 30 * k);
                            Object.defineProperty(node, "offsetWidth", { configurable: true, value: 400 });
                            Object.defineProperty(node, "offsetHeight", { configurable: true, value: 30 });
                        },
                    },
                    [
                        h("div", {
                            style: api.singleSliderStyle.value,
                            ref: (el) => (indicatorRef.value = el as HTMLElement | null),
                        }),
                        ...OPTIONS.map((o, i) =>
                            h("button", {
                                key: o.value,
                                ref: (el) => {
                                    const node = el as HTMLElement | null;
                                    if (!node) return;
                                    buttonRefs.value[i] = node;
                                    // Layout: tab i at x = 200·i, 100 wide, 30 tall.
                                    node.getBoundingClientRect = () =>
                                        rect(strip + 200 * i * k + off, 100 * k + wide, 30 * k);
                                },
                            }),
                        ),
                    ],
                );
        },
    });
    return { Harness, model, writes, getContainer: () => container };
}

describe("useSelectionIndicator — layout-space measure", () => {
    it("writes layout pixels while an ancestor transform scales the strip", async () => {
        // A reveal's entrance scale (0.5 here) is mid-flight at measure time.
        const { Harness, model } = harness(0.5);
        const wrapper = mount(Harness, { attachTo: document.body });
        await settle();
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        expect(vm.style.width).toBe("100px");
        expect(vm.style.height).toBe("30px");
        model.value = "two";
        await settle();
        expect(vm.style.width).toBe("100px");
        expect(vm.style.translate).toBe("200px 0px");
        wrapper.unmount();
    });

    it("reads the rects unchanged when nothing is transformed", async () => {
        const { Harness } = harness(1);
        const wrapper = mount(Harness, { attachTo: document.body });
        await settle();
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        expect(vm.style.width).toBe("100px");
        expect(vm.style.translate).toBe("0px 0px");
        wrapper.unmount();
    });
});

// A 1px edge on a fraction of a device pixel is painted over two at half its ink: at a device
// scale of 1 the dock's dials read 2.45:1 there. The plant is the place kept with its fraction.
describe("useSelectionIndicator — the mark's sides land on device pixels", () => {
    it.each([
        [1, 0.25],
        [1, 0.5],
        [1, 0.75],
        [2, 0.3],
        [3, 0.4],
    ])("at a device scale of %s with the strip and its tabs %s px off", async (dpr, off) => {
        const was = window.devicePixelRatio;
        Object.defineProperty(window, "devicePixelRatio", { configurable: true, value: dpr });
        const strip = 10 + off;
        const { Harness, model } = harness(1, strip, off / 3, off / 2);
        const wrapper = mount(Harness, { attachTo: document.body });
        model.value = "two";
        await settle();
        const { left, width, translate } = (wrapper.vm as unknown as { style: Record<string, string> }).style;
        const start = strip + Number.parseFloat(left!) + Number.parseFloat(translate!);
        const end = start + Number.parseFloat(width!);
        const box = wrapper.findAll("button")[1]!.element.getBoundingClientRect();
        for (const [side, tabSide] of [
            [start, box.left],
            [end, box.right],
        ] as const) {
            expect(Math.abs(side * dpr - Math.round(side * dpr)), "on a device pixel").toBeLessThan(1e-6);
            expect(Math.abs(side - tabSide), "beside its tab").toBeLessThanOrEqual(0.5 / dpr + 1e-6);
        }
        Object.defineProperty(window, "devicePixelRatio", { configurable: true, value: was });
        wrapper.unmount();
    });
});

describe("useSelectionIndicator — an off-screen strip lands", () => {
    it("places without a glide while out of view, and on arrival", async () => {
        const { Harness, model, writes, getContainer } = harness(1);
        const wrapper = mount(Harness, { attachTo: document.body });
        await settle();
        const io = (globalThis.IntersectionObserver as unknown as IOShim).instances.at(-1)!;
        const container = getContainer()!;

        // In view: a selection glides (no `transition: none` write).
        writes.length = 0;
        model.value = "two";
        await settle();
        expect(writes).not.toContain("none");

        // Out of view: the same change lands.
        io.trigger(container, false);
        writes.length = 0;
        model.value = "one";
        await settle();
        expect(writes[0]).toBe("none");

        // Scrolled back in: the arrival measure lands too, then the glide returns.
        writes.length = 0;
        io.trigger(container, true);
        await settle();
        expect(writes[0]).toBe("none");
        writes.length = 0;
        model.value = "two";
        await settle();
        expect(writes).not.toContain("none");
        wrapper.unmount();
    });
});
