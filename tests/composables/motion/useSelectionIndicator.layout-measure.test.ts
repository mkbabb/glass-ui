/* Design pass 3 (P3-filters-21, P3-motion-25) — the indicator measures in LAYOUT pixels,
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

/** A strip whose layout box is 400×30 and whose painted box is `k` times that. */
function harness(k: number) {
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
                            node.getBoundingClientRect = () => rect(0, 400 * k, 30 * k);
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
                                        rect(200 * i * k, 100 * k, 30 * k);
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
