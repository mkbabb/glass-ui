import { flushPromises, mount } from "@vue/test-utils";
import {
    HoverCardPortal,
    HoverCardRoot,
    PopoverContent as RekaPopoverContent,
    PopoverRoot,
} from "reka-ui";
import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import { defineComponent, nextTick, toRaw } from "vue";

import * as PopoverSurface from "@glass/components/popover";
import Popover from "@glass/components/popover/Popover.vue";
import PopoverContent from "@glass/components/popover/PopoverContent.vue";
import PopoverTrigger from "@glass/components/popover/PopoverTrigger.vue";

type TriggerMode = InstanceType<typeof Popover>["$props"]["trigger"];

function setCoarsePointer(matches: boolean): void {
    vi.spyOn(window, "matchMedia").mockReturnValue({
        matches,
        media: "(pointer: coarse)",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    });
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe("Popover trigger contract", () => {
    it("publishes only the three compound owners", () => {
        expect(Object.keys(PopoverSurface).sort()).toEqual([
            "Popover",
            "PopoverContent",
            "PopoverTrigger",
        ]);
    });

    it("exposes only the truthful click/hover trigger union", () => {
        expectTypeOf<TriggerMode>().toEqualTypeOf<"click" | "hover" | undefined>();
    });

    it("uses the Popover root for the default click command", () => {
        setCoarsePointer(false);
        const wrapper = mount(Popover, { slots: { default: "content" } });

        expect(wrapper.findComponent(PopoverRoot).exists()).toBe(true);
        expect(wrapper.findComponent(HoverCardRoot).exists()).toBe(false);
    });

    it("uses the HoverCard root for fine-pointer hover previews", () => {
        setCoarsePointer(false);
        const wrapper = mount(Popover, {
            props: { trigger: "hover" },
            slots: { default: "content" },
        });

        expect(wrapper.findComponent(HoverCardRoot).exists()).toBe(true);
        expect(wrapper.findComponent(PopoverRoot).exists()).toBe(false);
    });

    it("promotes hover to a tap-toggle Popover root on coarse pointers", () => {
        setCoarsePointer(true);
        const wrapper = mount(Popover, {
            props: { trigger: "hover" },
            slots: { default: "content" },
        });

        expect(wrapper.findComponent(PopoverRoot).exists()).toBe(true);
        expect(wrapper.findComponent(HoverCardRoot).exists()).toBe(false);
    });

    it("owns a non-submit trigger and named group on the fine-hover branch", async () => {
        setCoarsePointer(false);
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            template: `
                <Popover trigger="hover" :open="true">
                    <PopoverTrigger type="submit">Preview</PopoverTrigger>
                    <PopoverContent :portal="false" aria-label="Preview details">
                        Details
                    </PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host, { global: { stubs: { teleport: false } } });
        await nextTick();

        expect(wrapper.get("button").attributes("type")).toBe("button");
        expect(wrapper.get('[role="group"]').attributes("aria-label")).toBe(
            "Preview details",
        );
        // `portal: false` renders NO portal component. The two arms used to disagree:
        // the hover arm mounted a `:disabled` HoverCardPortal, the click arm dropped
        // the wrapper. Reka's Teleport gates its whole subtree on `useMounted()`, so a
        // "disabled" portal still withholds content until mount — the drop is the arm
        // that was right, and #89 unified onto it.
        expect(wrapper.findComponent(HoverCardPortal).exists()).toBe(false);
    });

    it("preserves click placement, dismissal, focus return, and preventable autofocus", async () => {
        setCoarsePointer(false);
        const openAutoFocus = vi.fn((event: Event) => event.preventDefault());
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            data: () => ({ open: false }),
            setup: () => ({ openAutoFocus }),
            template: `
                <Popover v-model:open="open">
                    <PopoverTrigger as-child>
                        <button type="button">Open details</button>
                    </PopoverTrigger>
                    <PopoverContent
                        :portal="false"
                        side="top"
                        align="start"
                        @open-auto-focus="openAutoFocus"
                    >
                        <button type="button">Inside</button>
                    </PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        const trigger = wrapper.get("button");
        (trigger.element as HTMLElement).focus();

        await trigger.trigger("click");
        await flushPromises();

        const content = wrapper.get('[role="dialog"]');
        const rekaContent = wrapper.getComponent(RekaPopoverContent);
        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(true);
        expect(trigger.attributes("aria-expanded")).toBe("true");
        // BK #89 W-OVERLAY: `modal` is the ONE a11y axis and it defaults FALSE, so a
        // plain popover announces NO modality. It used to be impossible to say either
        // way — `aria-modal` was stripped off `$attrs` on the way past while `modal`
        // never reached the root at all, so the attribute and the behaviour could not
        // have agreed even by accident.
        expect(content.attributes("aria-modal")).toBeUndefined();
        expect(content.attributes("aria-labelledby")).toBe(trigger.attributes("id"));
        expect(rekaContent.props()).toMatchObject({ align: "start", side: "top" });
        expect(openAutoFocus).toHaveBeenCalledOnce();
        expect(document.activeElement).toBe(trigger.element);

        document.dispatchEvent(
            new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );
        await nextTick();
        await flushPromises();

        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        expect(document.activeElement).toBe(trigger.element);
        wrapper.unmount();
    });

    // BK #19 W-SHIM-PURGE, extended at BK #89 W-OVERLAY. The prior contract ran a
    // 38-entry deny-list over `$attrs` on six floating surfaces, so a consumer writing
    // `as-child`, `sticky`, or `collision-padding` got NO error, NO warning, and NO
    // effect — a silent migration shim. The deny-list is GONE: `$attrs` forwards
    // untouched, so a retired prop either lands visibly on reka or errors there.
    //
    // The LAST piece of that swallowing was a `role`/`aria-modal` destructure inside
    // PopoverContent, and #89 deleted it too: those two attributes are now DERIVED
    // from the `modal` prop rather than thrown away, so `modal` reaches reka (which
    // is what actually enforces the trap) and the content states the semantics that
    // match. Nothing filters `$attrs` on this component any more.
    it("forwards positioning props to reka instead of swallowing them, and derives its own a11y", () => {
        setCoarsePointer(false);
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            data: () => ({
                contentAttrs: {
                    "aria-modal": "true",
                    collisionPadding: 99,
                    sticky: "always",
                },
                rootAttrs: { modal: true },
                triggerAttrs: {
                    as: "a",
                    reference: document.body,
                    type: "submit",
                },
            }),
            template: `
                <Popover v-bind="rootAttrs" :open="true">
                    <PopoverTrigger v-bind="triggerAttrs">Open</PopoverTrigger>
                    <PopoverContent v-bind="contentAttrs" :portal="false">Body</PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host);
        const root = wrapper.getComponent(PopoverRoot);
        const trigger = wrapper.get('[aria-haspopup="dialog"]');
        const content = wrapper.getComponent(RekaPopoverContent);

        // reka's root is non-modal: its modal arm keeps the page's pointers off through
        // the leave. The content holds the page itself while it is open (below).
        expect(root.props("modal")).toBe(false);
        expect(wrapper.find('[data-slot="overlay-outside"]').exists()).toBe(true);
        expect(trigger.element.tagName).toBe("BUTTON");
        expect(trigger.attributes("type")).toBe("button");
        // …and the content states the modality the root now enforces. A caller's raw
        // `aria-modal` attr no longer decides it either way: the axis does, so the
        // announcement and the behaviour cannot disagree.
        const plate = wrapper.get('[role="dialog"]');
        expect(plate.attributes("aria-modal")).toBe("true");
        // …and the formerly-denied positioning props now REACH reka. The bite: under
        // the deny-list both of these read `undefined` here while the caller believed
        // they had taken effect.
        expect(content.props()).toMatchObject({
            avoidCollisions: true,
            collisionPadding: 99,
            sticky: "always",
        });
        wrapper.unmount();
    });
});

describe("Popover's edge", () => {
    it("keeps 16px from the screen's edges, or the edge a host gives it", async () => {
        setCoarsePointer(false);
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            props: { pad: { type: [Number, Object], default: undefined } },
            template: `
                <Popover :open="true">
                    <PopoverTrigger>Open</PopoverTrigger>
                    <PopoverContent :portal="false" :collision-padding="pad">Body</PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host);
        const pad = () => wrapper.getComponent(RekaPopoverContent).props("collisionPadding");
        expect(pad()).toBe(16);
        await wrapper.setProps({ pad: 8 });
        expect(pad()).toBe(8);
        await wrapper.setProps({ pad: { top: 16, bottom: 80 } });
        expect(pad()).toEqual({ top: 16, bottom: 80 });
        wrapper.unmount();
    });
});

// A modal popover holds the page while it is open, and only then: the clear layer takes a
// press beside the plate, the root lock holds the scroll and the rest of the page is
// inert, but for a live region and reka's focus guards, and a focus that leaves the plate
// for a guard goes back; all of it lifts at the close, so the page and the trigger take
// presses while the popover leaves.
describe("Popover modal hold", () => {
    it("holds the page while open and lets go at the close", async () => {
        setCoarsePointer(false);
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            data: () => ({ open: true }),
            template: `
                <div>
                    <p data-page>The page</p>
                    <p data-live aria-live="polite"><span>12 results</span></p>
                    <p data-status role="status"><span>3 kinds</span></p>
                    <Popover v-model:open="open" modal>
                        <PopoverTrigger>Filters</PopoverTrigger>
                        <PopoverContent :portal="false"><button type="button">Kind</button></PopoverContent>
                    </Popover>
                </div>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await flushPromises();
        const layer = () => wrapper.find('[data-slot="overlay-outside"]');
        const inert = (sel: string) => wrapper.get(sel).attributes("inert");

        expect(layer().exists()).toBe(true);
        expect(document.documentElement.style.overflow).toBe("hidden");
        expect(document.body.style.pointerEvents).toBe("");
        expect(inert("[data-page]")).toBe("");
        expect(inert("[data-live]")).toBeUndefined();
        expect(inert("[data-live] span")).toBeUndefined();
        expect(inert("[data-status] span")).toBeUndefined();
        const guards = [...document.querySelectorAll("[data-reka-focus-guard]")];
        expect(guards.length).toBeGreaterThan(0);
        expect(guards.some((guard) => guard.hasAttribute("inert"))).toBe(false);
        const kind = wrapper.get('[data-slot="popover-content"] button').element as HTMLElement;
        kind.focus();
        (guards[0] as HTMLElement).focus();
        expect(document.activeElement).toBe(kind);

        (wrapper.vm as unknown as { open: boolean }).open = false;
        await nextTick();
        expect(inert("[data-page]")).toBeUndefined();
        expect(layer().exists()).toBe(false);
        expect(document.documentElement.style.overflow).toBe("");
        wrapper.unmount();
    });

    it("lays no layer and takes no lock for a non-modal popover", async () => {
        setCoarsePointer(false);
        const Host = defineComponent({
            components: { Popover, PopoverContent, PopoverTrigger },
            template: `
                <Popover :open="true">
                    <PopoverTrigger>Details</PopoverTrigger>
                    <PopoverContent :portal="false">Body</PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        await flushPromises();
        expect(wrapper.find('[data-slot="overlay-outside"]').exists()).toBe(false);
        expect(document.documentElement.style.overflow).toBe("");
        wrapper.unmount();
    });
});

// A virtual anchor (parkway's map hover cards): `reference` reaches reka's own content
// prop, on both arms, and the content needs no trigger at all.
describe("Popover virtual reference", () => {
    const rectAt = (x: number, y: number) => ({
        getBoundingClientRect: () => ({ x, y, width: 0, height: 0, top: y, left: x, right: x, bottom: y }),
    });

    it("passes the reference to reka's content on the click arm, with no trigger", async () => {
        setCoarsePointer(false);
        const reference = rectAt(120, 80);
        const Host = defineComponent({
            components: { Popover, PopoverContent },
            data: () => ({ reference }),
            template: `
                <Popover :open="true">
                    <PopoverContent :reference="reference" :portal="false">Card</PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host);
        await flushPromises();
        expect(toRaw(wrapper.getComponent(RekaPopoverContent).props("reference"))).toBe(reference);
        expect(wrapper.get('[role="dialog"]').text()).toBe("Card");
    });

    it("passes it on the hover arm too", async () => {
        setCoarsePointer(false);
        const reference = rectAt(40, 40);
        const Host = defineComponent({
            components: { Popover, PopoverContent },
            data: () => ({ reference }),
            template: `
                <Popover trigger="hover" :open="true">
                    <PopoverContent :reference="reference" :portal="false" aria-label="Station">Card</PopoverContent>
                </Popover>
            `,
        });
        const wrapper = mount(Host);
        await flushPromises();
        const content = wrapper.findAllComponents({ name: "HoverCardContent" });
        expect(content.length).toBe(1);
        expect(toRaw(content[0]!.props("reference"))).toBe(reference);
    });
});
