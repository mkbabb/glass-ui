/* Design pass 2, P2-motion-13 — the indicator's first placement lands without a glide,
 * and a later size change is a compositor `scale` (motion canon P5), never a
 * width/height transition. */
import { describe, expect, it, vi } from "vitest";
import { computed, defineComponent, h, nextTick, ref, watch } from "vue";
import { mount } from "@vue/test-utils";
import { useSelectionIndicator } from "@glass/composables/motion/morph/useSelectionIndicator";

const OPTIONS = [{ value: "one" }, { value: "two" }];

const rect = (left: number, width: number): DOMRect =>
    ({
        x: left,
        y: 0,
        left,
        right: left + width,
        top: 0,
        bottom: 30,
        width,
        height: 30,
        toJSON: () => ({}),
    }) as DOMRect;

const settle = async () => {
    for (let i = 0; i < 4; i += 1) await nextTick();
};

function harness(widths: number[]) {
    const model = ref("one");
    const writes: string[] = [];
    let indicator: HTMLElement | null = null;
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
            // Record EVERY write the writer makes, synchronously.
            watch(api.singleSliderStyle, (v) => writes.push(v.transition ?? ""), {
                flush: "sync",
            });
            return () =>
                h(
                    "div",
                    {
                        ref: (el) => {
                            const node = el as HTMLElement | null;
                            containerRef.value = node;
                            if (node) node.getBoundingClientRect = () => rect(0, 400);
                        },
                    },
                    [
                        h("div", {
                            style: api.singleSliderStyle.value,
                            ref: (el) => {
                                indicator = el as HTMLElement | null;
                                indicatorRef.value = indicator;
                            },
                        }),
                        ...OPTIONS.map((o, i) =>
                            h("button", {
                                key: o.value,
                                ref: (el) => {
                                    const node = el as HTMLElement | null;
                                    if (!node) return;
                                    buttonRefs.value[i] = node;
                                    node.getBoundingClientRect = () =>
                                        rect(i * 200, widths[i]);
                                },
                            }),
                        ),
                    ],
                );
        },
    });
    return { Harness, model, writes, getIndicator: () => indicator };
}

describe("useSelectionIndicator — size is a scale, the first placement lands", () => {
    it("writes the first measured placement under `transition: none`, then drops it", async () => {
        const { Harness, writes } = harness([80, 120]);
        const wrapper = mount(Harness, { attachTo: document.body });
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        await settle();
        const seen = writes;
        expect(seen).toContain("none");
        expect(vm.style.transition).toBeUndefined();
        expect(vm.style.width).toBe("80px");
        expect(vm.style.opacity).toBe("1");
        wrapper.unmount();
    });

    it("animates `scale` from the old footprint when the selected size changes", async () => {
        const { Harness, model, getIndicator } = harness([80, 120]);
        const wrapper = mount(Harness, { attachTo: document.body });
        await settle();
        const el = getIndicator()!;
        const animate = vi.fn();
        (el as unknown as { animate: typeof animate }).animate = animate;
        const real = window.getComputedStyle;
        const spy = vi.spyOn(window, "getComputedStyle").mockImplementation((node, pseudo) => {
            const cs = real.call(window, node, pseudo);
            if (node !== el) return cs;
            return {
                ...cs,
                transitionProperty: "translate, opacity",
                transitionDuration: "0.3s, 0.15s",
                transitionTimingFunction: "linear(0, 0.5 40%, 1), ease",
            } as CSSStyleDeclaration;
        });
        model.value = "two";
        await settle();
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        expect(vm.style.width).toBe("120px");
        expect(vm.style.transition).toBeUndefined();
        expect(animate).toHaveBeenCalledTimes(1);
        const [frames, opts] = animate.mock.calls[0];
        expect(frames).toEqual([{ scale: `${80 / 120} 1` }, { scale: "1 1" }]);
        expect(opts).toEqual({ duration: 300, easing: "linear(0, 0.5 40%, 1)" });
        spy.mockRestore();
        wrapper.unmount();
    });

    it("never transitions width or height in the SegmentedTabs or dock switcher CSS", async () => {
        const { readFileSync } = await import("node:fs");
        for (const file of [
            "src/components/tabs/styles/segmented.css",
            "src/components/dock/styles/layer-group.css",
        ]) {
            const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
            for (const m of css.matchAll(/transition:([^;]+);/g)) {
                expect(m[1], file).not.toMatch(/\b(?:width|height)\b/);
            }
        }
    });
});
