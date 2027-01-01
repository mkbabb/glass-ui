import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import SegmentedTabs from "@glass/components/tabs/SegmentedTabs.vue";

// The unified SegmentedTabs replaced BouncyToggle/BouncyTabs/UnderlineTabs +
// ResponsiveTabs. v-model round-trip across the variant axis (pill = radiogroup/aria-checked;
// underline with panels = tablist/aria-selected), keyed off the Vue 3.5 defineModel.
const OPTIONS = [
    { label: "One", value: "one" },
    { label: "Two", value: "two" },
    { label: "Three", value: "three" },
];
const PANES = OPTIONS.map((option) => ({ ...option, controls: "pane" }));

afterEach(() => vi.restoreAllMocks());

function rect(left: number, top: number, width: number, height: number): DOMRect {
    return {
        x: left,
        y: top,
        left,
        top,
        width,
        height,
        right: left + width,
        bottom: top + height,
        toJSON: () => ({}),
    } as DOMRect;
}

describe("SegmentedTabs v-model (segmented default)", () => {
    it("uses the measured indicator itself as the sole selected fill", () => {
        const wrapper = mount(SegmentedTabs, {
            props: { options: OPTIONS, modelValue: "one" },
        });
        const indicator = wrapper.get(".segmented-indicator");

        expect(indicator.classes()).toContain("glass-capsule");
        expect(indicator.classes()).not.toContain("glass-lens");
        expect(indicator.element.childElementCount).toBe(0);
        expect(wrapper.find(".segmented-indicator__plate").exists()).toBe(false);
    });

    it.each([
        {
            label: "horizontal LTR",
            orientation: "horizontal" as const,
            dir: "ltr",
            modelValue: "two",
            targetIndex: 1,
            container: rect(10.25, 20.5, 300.75, 40.25),
            target: rect(90.875, 23.5, 72.375, 34.25),
            translate: "80.625px 3px",
        },
        {
            label: "vertical",
            orientation: "vertical" as const,
            dir: "ltr",
            modelValue: "two",
            targetIndex: 1,
            container: rect(10, 20, 120, 180),
            target: rect(14, 70, 83.125, 32.25),
            translate: "4px 50px",
        },
        {
            label: "horizontal RTL",
            orientation: "horizontal" as const,
            dir: "rtl",
            modelValue: "three",
            targetIndex: 2,
            container: rect(100, 20, 240, 40),
            target: rect(104, 24, 72.25, 32),
            translate: "4px 4px",
        },
    ])(
        "measures the exact active button rect in $label",
        async ({
            orientation,
            dir,
            modelValue,
            targetIndex,
            container,
            target,
            translate,
        }) => {
            const wrapper = mount(SegmentedTabs, {
                attrs: { dir },
                props: { options: OPTIONS, modelValue: "one", orientation },
            });
            const group = wrapper.get<HTMLElement>('[role="radiogroup"]');
            const buttons = wrapper.findAll<HTMLElement>(".segmented-tab");

            vi.spyOn(group.element, "getBoundingClientRect").mockReturnValue(container);
            vi.spyOn(
                buttons[targetIndex]!.element,
                "getBoundingClientRect",
            ).mockReturnValue(target);

            await wrapper.setProps({ modelValue });
            await nextTick();

            const indicator = wrapper.get(".segmented-indicator");
            const state = (
                wrapper.vm as unknown as {
                    singleSliderStyle: Record<string, string>;
                }
            ).singleSliderStyle;
            expect(state).toMatchObject({
                left: "0px",
                top: "0px",
                width: `${target.width}px`,
                height: `${target.height}px`,
                translate,
                opacity: "1",
            });
            expect(indicator.attributes("style")).toContain("left: 0px");
            expect(indicator.attributes("style")).toContain("top: 0px");
        },
    );

    it("emits update:modelValue when a segment is clicked", async () => {
        const wrapper = mount(SegmentedTabs, {
            props: { options: OPTIONS, modelValue: "one" },
        });
        const btns = wrapper.findAll('[role="radiogroup"] button');
        expect(btns.length).toBe(3);
        await btns[1]!.trigger("click");
        expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toBe("two");
    });
    it("reflects an external modelValue write in aria-checked", async () => {
        const wrapper = mount(SegmentedTabs, {
            props: { options: OPTIONS, modelValue: "one", ariaLabel: "Priority" },
        });
        await wrapper.setProps({ modelValue: "three" });
        const group = wrapper.get('[role="radiogroup"]');
        expect(group.attributes("aria-label")).toBe("Priority");
        expect(group.attributes("aria-orientation")).toBeUndefined();
        const btns = group.findAll("button");
        expect(btns[2]!.attributes("aria-checked")).toBe("true");
    });
});

describe("SegmentedTabs variant=underline (panel nav)", () => {
    it("renders a tablist and round-trips aria-selected", async () => {
        const wrapper = mount(SegmentedTabs, {
            props: {
                options: PANES,
                modelValue: "one",
                variant: "underline",
                ariaLabel: "View",
            },
        });
        expect(wrapper.find('[role="tablist"]').exists()).toBe(true);
        const tabs = wrapper.findAll('[role="tab"]');
        expect(tabs.length).toBe(3);
        expect(wrapper.get('[role="tablist"]').attributes("aria-orientation")).toBe(
            "horizontal",
        );
        expect(wrapper.get('[role="tablist"]').attributes("aria-label")).toBe("View");
        await tabs[1]!.trigger("click");
        expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toBe("two");
        await wrapper.setProps({ modelValue: "three" });
        expect(tabs[2]!.attributes("aria-selected")).toBe("true");
    });
});

describe("SegmentedTabs semantics=tabs with pill material", () => {
    it("keeps the pill look while exposing tab semantics and roving keyboard behavior", async () => {
        const Harness = defineComponent({
            components: { SegmentedTabs },
            setup() {
                return { options: PANES, value: ref("two") };
            },
            template: `<SegmentedTabs v-model="value" :options="options" variant="pill" semantics="tabs" />`,
        });
        const wrapper = mount(Harness, { attachTo: document.body });
        const tablist = wrapper.get('[role="tablist"]');
        expect(tablist.classes()).toContain("segmented-tabs--pill");
        expect(tablist.attributes("aria-orientation")).toBe("horizontal");

        const tabs = () => wrapper.findAll('[role="tab"]');
        const expectRoving = (active: number) => {
            expect(tabs().map((tab) => tab.attributes("tabindex"))).toEqual(
                OPTIONS.map((_, index) => (index === active ? "0" : "-1")),
            );
            expect(tabs().map((tab) => tab.attributes("aria-selected"))).toEqual(
                OPTIONS.map((_, index) => (index === active ? "true" : "false")),
            );
        };

        expectRoving(1);
        await tablist.trigger("keydown", { key: "ArrowRight" });
        expectRoving(2);
        expect(document.activeElement).toBe(tabs()[2]!.element);

        await tablist.trigger("keydown", { key: "ArrowLeft" });
        expectRoving(1);
        await tablist.trigger("keydown", { key: "Home" });
        expectRoving(0);
        await tablist.trigger("keydown", { key: "End" });
        expectRoving(2);

        wrapper.unmount();
    });

    it("keeps focus separate from selection in manual activation", async () => {
        const options = [PANES[0]!, { ...PANES[1]!, disabled: true }, PANES[2]!];
        const Harness = defineComponent({
            components: { SegmentedTabs },
            setup() {
                return { options, value: ref("one") };
            },
            template: `
                <div dir="rtl">
                    <SegmentedTabs
                        v-model="value"
                        :options="options"
                        semantics="tabs"
                        activation="manual"
                    />
                </div>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body });
        const tablist = wrapper.get<HTMLElement>('[role="tablist"]');
        const tabs = () => wrapper.findAll<HTMLElement>('[role="tab"]');
        const indicatorState = () =>
            (
                wrapper.findComponent({ name: "SegmentedTabs" }).vm as unknown as {
                    singleSliderStyle: Record<string, string>;
                }
            ).singleSliderStyle;

        vi.spyOn(tablist.element, "getBoundingClientRect").mockReturnValue(
            rect(0, 0, 300, 40),
        );
        tabs().forEach((tab, index) =>
            vi
                .spyOn(tab.element, "getBoundingClientRect")
                .mockReturnValue(rect(index * 100, 0, 100, 40)),
        );
        (wrapper.vm as unknown as { value: string }).value = "three";
        await nextTick();
        await nextTick();
        (wrapper.vm as unknown as { value: string }).value = "one";
        await nextTick();
        await nextTick();

        const selectedFill = { ...indicatorState() };
        expect(selectedFill.translate).toBe("0px 0px");
        expect(wrapper.get('[dir="rtl"]').attributes("dir")).toBe("rtl");

        await tablist.trigger("keydown", { key: "ArrowRight" });
        expect(document.activeElement).toBe(tabs()[2]!.element);
        expect(tabs().map((tab) => tab.attributes("tabindex"))).toEqual([
            "-1",
            "-1",
            "0",
        ]);
        expect(tabs().map((tab) => tab.attributes("aria-selected"))).toEqual([
            "true",
            "false",
            "false",
        ]);
        expect(indicatorState()).toEqual(selectedFill);

        await tablist.trigger("keydown", { key: "Enter" });
        await nextTick();
        expect(tabs()[2]!.attributes("aria-selected")).toBe("true");
        expect(indicatorState().translate).toBe("200px 0px");

        await tablist.trigger("keydown", { key: "ArrowLeft" });
        expect(document.activeElement).toBe(tabs()[0]!.element);
        expect(tabs()[2]!.attributes("aria-selected")).toBe("true");
        await tablist.trigger("keydown", { key: " " });
        await nextTick();
        expect(tabs()[0]!.attributes("aria-selected")).toBe("true");

        wrapper.unmount();
    });

    it("preserves manual activation on the vertical axis", async () => {
        const Harness = defineComponent({
            components: { SegmentedTabs },
            setup() {
                return { options: PANES, value: ref("one") };
            },
            template: `
                <SegmentedTabs
                    v-model="value"
                    :options="options"
                    semantics="tabs"
                    orientation="vertical"
                    activation="manual"
                />
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body });
        const tablist = wrapper.get('[role="tablist"]');
        const tabs = () => wrapper.findAll('[role="tab"]');

        expect(tablist.attributes("aria-orientation")).toBe("vertical");
        await tablist.trigger("keydown", { key: "ArrowDown" });
        expect(document.activeElement).toBe(tabs()[1]!.element);
        expect(tabs()[0]!.attributes("aria-selected")).toBe("true");
        expect(tabs()[1]!.attributes("aria-selected")).toBe("false");

        wrapper.unmount();
    });

    it("prevents native Enter/Space clicks and follows visual direction in RTL", async () => {
        const Harness = defineComponent({
            components: { SegmentedTabs },
            setup: () => ({ options: PANES, value: ref("two") }),
            template: `<div dir="rtl"><SegmentedTabs v-model="value" :options="options" semantics="tabs" activation="manual" /></div>`,
        });
        const wrapper = mount(Harness, { attachTo: document.body });
        const tablist = wrapper.get('[role="tablist"]');
        const tabs = () => wrapper.findAll('[role="tab"]');

        await tablist.trigger("keydown", { key: "ArrowRight" });
        expect(document.activeElement).toBe(tabs()[0]!.element);

        const enter = new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
        });
        tabs()[0]!.element.dispatchEvent(enter);
        await nextTick();
        expect(enter.defaultPrevented).toBe(true);
        expect(tabs()[0]!.attributes("aria-selected")).toBe("true");

        const space = new KeyboardEvent("keydown", {
            key: " ",
            bubbles: true,
            cancelable: true,
        });
        tabs()[0]!.element.dispatchEvent(space);
        expect(space.defaultPrevented).toBe(true);
        wrapper.unmount();
    });

    it("keeps one enabled tab stop across controlled and option-list changes", async () => {
        const wrapper = mount(SegmentedTabs, {
            props: {
                options: [{ ...PANES[0]!, disabled: true }, PANES[1]!, PANES[2]!],
                modelValue: "one",
                semantics: "tabs",
                activation: "manual",
            },
        });
        const tabIndexes = () =>
            wrapper.findAll('[role="tab"]').map((tab) => tab.attributes("tabindex"));
        expect(tabIndexes()).toEqual(["-1", "0", "-1"]);

        await wrapper.setProps({ modelValue: "three" });
        expect(tabIndexes()).toEqual(["-1", "-1", "0"]);

        await wrapper.setProps({ options: [PANES[0]!, PANES[1]!] });
        expect(tabIndexes()).toEqual(["0", "-1"]);
    });

    it("projects a responsive desktop fallback through ARIA and roving focus", () => {
        vi.spyOn(window, "matchMedia").mockReturnValue({
            matches: true,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        } as unknown as MediaQueryList);
        const wrapper = mount(SegmentedTabs, {
            props: {
                options: PANES,
                modelValue: "three",
                semantics: "tabs",
                responsive: {
                    desktopOptions: [{ ...PANES[0]!, disabled: true }, PANES[1]!],
                },
            },
        });
        const tabs = wrapper.findAll('[role="tab"]');
        expect(tabs.map((tab) => tab.attributes("aria-selected"))).toEqual([
            "false",
            "true",
        ]);
        expect(tabs.map((tab) => tab.attributes("tabindex"))).toEqual(["-1", "0"]);
    });
});

describe("SegmentedTabs without panels is a radio group", () => {
    const roles = (props: Record<string, unknown>) => {
        const wrapper = mount(SegmentedTabs, {
            props: { options: OPTIONS, modelValue: "two", ariaLabel: "View", ...props } as never,
        });
        const strip = wrapper.get(".segmented-tabs");
        const options = wrapper.findAll(".segmented-tab");
        const read = (name: string) => [...new Set(options.map((o) => o.attributes(name)))];
        const out = {
            strip: strip.attributes("role"),
            option: read("role"),
            chosen: options.map((o) => o.attributes("aria-checked") ?? o.attributes("aria-selected")),
            controls: read("aria-controls"),
            pressed: read("aria-pressed"),
            orientation: strip.attributes("aria-orientation"),
        };
        wrapper.unmount();
        return out;
    };
    const radios = {
        strip: "radiogroup",
        option: ["radio"],
        chosen: ["false", "true", "false"],
        controls: [undefined],
        pressed: [undefined],
        orientation: undefined,
    };
    const tabs = { ...radios, strip: "tablist", option: ["tab"], controls: ["pane"], orientation: "horizontal" };

    it.each([
        ["a pill", {}, radios],
        ["a pill that asks for toggle", { semantics: "toggle" }, radios],
        ["toggle, its options naming panels", { semantics: "toggle", options: PANES }, radios],
        ["tabs with no panel", { semantics: "tabs" }, radios],
        ["an underline with no panel", { variant: "underline" }, radios],
        ["tabs, one option without a panel", { semantics: "tabs", options: [...PANES.slice(0, 2), OPTIONS[2]] }, radios],
        ["tabs with panels", { semantics: "tabs", options: PANES }, tabs],
        ["an underline with panels", { variant: "underline", options: PANES }, tabs],
    ])("%s", (_, props, expected) => {
        expect(roles(props)).toEqual(expected);
    });

    it("every arrow moves and chooses, on either axis", async () => {
        for (const orientation of ["horizontal", "vertical"] as const) {
            const wrapper = mount(
                defineComponent({
                    components: { SegmentedTabs },
                    setup: () => ({ options: OPTIONS, value: ref("one"), orientation }),
                    template: `<SegmentedTabs v-model="value" :options="options" :orientation="orientation" />`,
                }),
                { attachTo: document.body },
            );
            const chosen = () =>
                wrapper.findAll('[role="radio"]').findIndex((o) => o.attributes("aria-checked") === "true");
            const walk: number[] = [];
            for (const key of ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "ArrowUp"]) {
                const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
                document.activeElement === document.body
                    ? wrapper.get('[role="radio"]').element.dispatchEvent(event)
                    : document.activeElement!.dispatchEvent(event);
                await nextTick();
                expect(event.defaultPrevented).toBe(true);
                walk.push(chosen());
            }
            expect(walk).toEqual([1, 2, 1, 0, 2]);
            wrapper.unmount();
        }
    });
});
