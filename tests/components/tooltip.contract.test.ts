import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
    TooltipContent as RekaTooltipContent,
    TooltipProvider as RekaTooltipProvider,
    TooltipRoot as RekaTooltipRoot,
} from "reka-ui";
import * as TooltipSurface from "@glass/components/tooltip";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@glass/components/tooltip";

const TooltipFixture = defineComponent({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
    template: `
        <TooltipProvider :delay-duration="40">
            <Tooltip>
                <TooltipTrigger as-child>
                    <button type="button" class="owned-trigger" aria-label="Surface details">
                        Details
                    </button>
                </TooltipTrigger>
                <TooltipContent>Translucency and edge treatment.</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    `,
});

afterEach(() => {
    document.body.innerHTML = "";
    vi.useRealTimers();
});

describe("Tooltip composition contract", () => {
    it("publishes only the four context and interaction owners", () => {
        expect(Object.keys(TooltipSurface).sort()).toEqual([
            "Tooltip",
            "TooltipContent",
            "TooltipProvider",
            "TooltipTrigger",
        ]);
    });

    it("forwards onto the exact named trigger without adding a resizing wrapper", () => {
        const wrapper = mount(TooltipFixture);
        const buttons = wrapper.findAll("button");

        expect(buttons).toHaveLength(1);
        expect(buttons[0]!.classes()).toContain("owned-trigger");
        expect(buttons[0]!.attributes()).toMatchObject({
            "aria-label": "Surface details",
            type: "button",
        });
    });

    it("makes its default primitive a non-submit button", () => {
        const Host = defineComponent({
            components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
            template: `
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger type="submit">Details</TooltipTrigger>
                        <TooltipContent>Description</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            `,
        });
        const wrapper = mount(Host);

        expect(wrapper.get("button").attributes("type")).toBe("button");
    });

    it("opens from keyboard focus and preserves the trigger's description contract", async () => {
        vi.useFakeTimers();
        const wrapper = mount(TooltipFixture, { attachTo: document.body });
        const trigger = wrapper.get("button");

        (trigger.element as HTMLElement).focus();
        await vi.runAllTimersAsync();
        await nextTick();

        expect(trigger.attributes("data-state")).toBe("instant-open");
        expect(trigger.attributes("aria-describedby")).toBeTruthy();
    });

    it("opens on no focus that is not keyboard focus", async () => {
        vi.useFakeTimers();
        const wrapper = mount(TooltipFixture, { attachTo: document.body });
        const trigger = wrapper.get("button");

        // A focus event on a trigger that does not hold focus, as a script's focus after
        // a pointer close reaches it: the trigger does not match `:focus-visible`.
        await trigger.trigger("focus");
        await vi.runAllTimersAsync();
        await nextTick();

        expect(trigger.attributes("data-state")).toBe("closed");
        expect(trigger.attributes("aria-describedby")).toBeUndefined();
        wrapper.unmount();
    });

    it("does not synthesize hover for a touch pointer", async () => {
        vi.useFakeTimers();
        const wrapper = mount(TooltipFixture);
        const trigger = wrapper.get("button");

        await trigger.trigger("pointermove", { pointerType: "touch" });
        await vi.runAllTimersAsync();
        await nextTick();

        expect(trigger.attributes("data-state")).toBe("closed");
        expect(trigger.attributes("aria-label")).toBe("Surface details");
    });

    it("dismisses on Escape and removes the description relation", async () => {
        vi.useFakeTimers();
        const wrapper = mount(TooltipFixture, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        const trigger = wrapper.get("button");

        (trigger.element as HTMLElement).focus();
        await vi.runAllTimersAsync();
        await nextTick();
        expect(trigger.attributes("aria-describedby")).toBeTruthy();

        document.body
            .querySelector<HTMLElement>('[data-glass-reveal="tooltip"]')!
            .dispatchEvent(
                new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
            );
        await vi.runAllTimersAsync();
        await nextTick();

        expect(trigger.attributes("data-state")).toBe("closed");
        expect(trigger.attributes("aria-describedby")).toBeUndefined();
        wrapper.unmount();
    });

    it("filters retired provider, root, trigger, and positioning props", async () => {
        vi.useFakeTimers();
        const Host = defineComponent({
            components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
            data: () => ({
                contentAttrs: {
                    as: "section",
                    collisionPadding: 99,
                    forceMount: true,
                    sticky: "always",
                },
                providerAttrs: { content: { side: "left" }, disabled: true },
                rootAttrs: {
                    disableClosingTrigger: true,
                    disableHoverableContent: true,
                    ignoreNonKeyboardFocus: true,
                },
                triggerAttrs: { as: "a", reference: document.body },
            }),
            template: `
                <TooltipProvider v-bind="providerAttrs" :delay-duration="0">
                    <Tooltip v-bind="rootAttrs">
                        <TooltipTrigger v-bind="triggerAttrs">Details</TooltipTrigger>
                        <TooltipContent v-bind="contentAttrs" side="right" :side-offset="9">
                            Description
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            `,
        });
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        const trigger = wrapper.get("button");
        (trigger.element as HTMLElement).focus();
        await vi.runAllTimersAsync();
        await nextTick();

        expect(
            wrapper.getComponent(RekaTooltipProvider).props("content"),
        ).toBeUndefined();
        // The keyboard-focus rule is the root's own, whatever a consumer passes.
        expect(wrapper.getComponent(RekaTooltipRoot).props()).toMatchObject({
            disableClosingTrigger: undefined,
            disableHoverableContent: undefined,
            ignoreNonKeyboardFocus: true,
        });
        expect(trigger.element.tagName).toBe("BUTTON");
        expect(wrapper.getComponent(RekaTooltipContent).props()).toMatchObject({
            side: "right",
            sideOffset: 9,
        });
        wrapper.unmount();
    });
    it("keeps 16px from the screen's edges, or the edge a host gives it", async () => {
        vi.useFakeTimers();
        const Host = defineComponent({
            components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger },
            props: { pad: { type: [Number, Object], default: undefined } },
            template: `
                <TooltipProvider :delay-duration="0">
                    <Tooltip :default-open="true">
                        <TooltipTrigger>Details</TooltipTrigger>
                        <TooltipContent :collision-padding="pad">Description</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        await vi.runAllTimersAsync();
        await nextTick();
        expect(wrapper.getComponent(RekaTooltipContent).props("collisionPadding")).toBe(16);
        await wrapper.setProps({ pad: 8 });
        expect(wrapper.getComponent(RekaTooltipContent).props("collisionPadding")).toBe(8);
        await wrapper.setProps({ pad: { top: 24, bottom: 4 } });
        expect(wrapper.getComponent(RekaTooltipContent).props("collisionPadding")).toEqual({ top: 24, bottom: 4 });
        wrapper.unmount();
    });
    it("places against a declared reference with no trigger", async () => {
        vi.useFakeTimers();
        const point = {
            getBoundingClientRect: () => ({ x: 300, y: 400, width: 0, height: 0, top: 400, right: 300, bottom: 400, left: 300 }),
        };
        const Host = defineComponent({
            components: { Tooltip, TooltipContent, TooltipProvider },
            setup: () => ({ point }),
            template: `
                <TooltipProvider :delay-duration="0">
                    <Tooltip :open="true">
                        <TooltipContent :reference="point">Wake County</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        await vi.runAllTimersAsync();
        await nextTick();
        expect(wrapper.getComponent(TooltipContent).props("reference")).toBe(point);
        expect(wrapper.getComponent({ name: "PopperContent" }).props("reference")).toBe(point);
        wrapper.unmount();
    });
});
