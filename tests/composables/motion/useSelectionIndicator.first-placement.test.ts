/* The indicator's first placement lands without a glide (it used to grow from the
 * `0px` seed, so every strip in an opening drawer grew its pill), a zero box leaves it
 * hidden and unplaced, and every later selection keeps the consumer's own glide. */
import { describe, expect, it } from "vitest";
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

// W-I.8 RU-207: the landing commits with no synchronous flush, and its transition returns
// two animation frames later, so a settle waits out two frames as well as the ticks.
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const settle = async () => {
    for (let i = 0; i < 4; i += 1) await nextTick();
    await frame();
    await frame();
    for (let i = 0; i < 2; i += 1) await nextTick();
};

function harness(widths: number[]) {
    const model = ref("one");
    const writes: string[] = [];
    // What each render put on the page: the indicator's inline width and transition.
    const rendered: Array<[string, string]> = [];
    const paint = (vnode: { el: unknown }) => {
        const el = vnode.el as HTMLElement;
        rendered.push([el.style.width, el.style.transition]);
    };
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
                            onVnodeMounted: paint,
                            onVnodeUpdated: paint,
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
    return { Harness, model, writes, rendered, getIndicator: () => indicator };
}

describe("useSelectionIndicator — the first placement lands", () => {
    it("writes the first measured placement under `transition: none`, then drops it", async () => {
        const { Harness, writes } = harness([80, 120]);
        const wrapper = mount(Harness, { attachTo: document.body });
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        await settle();
        expect(writes).toContain("none");
        expect(vm.style.transition).toBeUndefined();
        expect(vm.style.width).toBe("80px");
        expect(vm.style.opacity).toBe("1");
        wrapper.unmount();
    });

    it("puts the landing on the page when two measures share its tick", async () => {
        // The mount measures twice in one tick (the container watcher and onMounted).
        // The first measured width must reach the page under `transition: none`, or
        // the pill glides from the seed after all.
        const { Harness, rendered } = harness([80, 120]);
        const wrapper = mount(Harness, { attachTo: document.body });
        await settle();
        const first = rendered.find(([w]) => w === "80px");
        expect(first).toEqual(["80px", "none"]);
        expect(rendered[rendered.length - 1]).toEqual(["80px", ""]);
        wrapper.unmount();
    });

    it("glides every later selection: no `transition: none` after the first placement", async () => {
        const { Harness, model, writes } = harness([80, 120]);
        const wrapper = mount(Harness, { attachTo: document.body });
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        await settle();
        writes.length = 0;
        model.value = "two";
        await settle();
        expect(writes).not.toContain("none");
        expect(vm.style.width).toBe("120px");
        expect(vm.style.translate).toBe("200px 0px");
        wrapper.unmount();
    });

    it("keeps a zero-box strip hidden and unplaced, so its first real measure lands", async () => {
        const widths = [0, 0];
        const { Harness, model, writes } = harness(widths);
        const wrapper = mount(Harness, { attachTo: document.body });
        const vm = wrapper.vm as unknown as { style: Record<string, string> };
        await settle();
        expect(vm.style.opacity).toBe("0");
        // The strip lays out; the next measure (here a selection) is still the first
        // placement, so it lands instead of gliding from a zero box.
        writes.length = 0;
        widths[0] = 80;
        widths[1] = 120;
        model.value = "two";
        await settle();
        expect(writes).toContain("none");
        expect(vm.style.width).toBe("120px");
        expect(vm.style.opacity).toBe("1");
        wrapper.unmount();
    });
});
