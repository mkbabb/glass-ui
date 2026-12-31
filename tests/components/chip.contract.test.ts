import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { Chip, chipVariants } from "@glass/components/chip";

const sheet = readFileSync(join(process.cwd(), "src/components/chip/glass-chip.css"), "utf8");
const accessibility = readFileSync(join(process.cwd(), "src/styles/accessibility.css"), "utf8");

describe("Chip semantics", () => {
    it("defaults to static content with no false control affordance", async () => {
        const click = vi.fn();
        const wrapper = mount(Chip, {
            attrs: {
                "aria-pressed": "true",
                onClick: click,
                role: "button",
                tabindex: "0",
            },
            slots: { default: "Static" },
        });

        expect(wrapper.element.tagName).toBe("SPAN");
        expect(wrapper.attributes("role")).toBeUndefined();
        expect(wrapper.attributes("tabindex")).toBeUndefined();
        expect(wrapper.attributes("aria-pressed")).toBeUndefined();
        expect(wrapper.classes()).not.toContain("glass-chip--interactive");
        await wrapper.trigger("click");
        expect(click).not.toHaveBeenCalled();
    });

    it("carries a role that claims no control, as a status chip's", () => {
        const wrapper = mount(Chip, {
            attrs: { role: "status", "aria-live": "polite" },
            slots: { default: "Synced" },
        });
        expect(wrapper.element.tagName).toBe("SPAN");
        expect(wrapper.attributes("role")).toBe("status");
        expect(wrapper.attributes("aria-live")).toBe("polite");
    });

    it("uses Toggle semantics only for a selectable Chip", async () => {
        const wrapper = mount(Chip, {
            props: { selectable: true, modelValue: false },
            slots: { default: "Selectable" },
        });
        const button = wrapper.get("button");

        expect(button.element.tagName).toBe("BUTTON");
        expect(button.attributes("aria-pressed")).toBe("false");
        expect(button.attributes("data-state")).toBe("off");
        expect(button.classes()).toContain("glass-chip--interactive");
        await button.trigger("click");
        expect(wrapper.emitted("update:modelValue")).toEqual([[true]]);
    });

    // The uncontrolled selectable chip. `modelValue?: boolean | null` with no own `default`
    // key casts an ABSENT prop to `false`, which reka's `Toggle` reads as controlled-off, so
    // `default-value` never seeds. The guard below is the other half of the same edit:
    // `defaultValue: undefined` would strip `aria-pressed` off a bare selectable chip, so
    // only `modelValue` takes a default.
    it("honours default-value when the controlled prop is absent", () => {
        const wrapper = mount(Chip, {
            props: { defaultValue: true, selectable: true },
            slots: { default: "Selectable" },
        });
        const button = wrapper.get("button");

        expect(button.attributes("aria-pressed")).toBe("true");
        expect(button.attributes("data-state")).toBe("on");

        wrapper.unmount();
    });

    it("keeps aria-pressed on a bare selectable chip", () => {
        const wrapper = mount(Chip, {
            props: { selectable: true },
            slots: { default: "Selectable" },
        });
        const button = wrapper.get("button");

        expect(button.attributes("aria-pressed")).toBe("false");
        expect(button.attributes("data-state")).toBe("off");

        wrapper.unmount();
    });

    it("keeps selectable semantics authoritative over caller attributes", () => {
        const wrapper = mount(Chip, {
            attrs: {
                role: "switch",
                "aria-pressed": "true",
                "data-state": "caller-state",
                name: "filter",
                required: true,
            },
            props: { selectable: true, modelValue: false },
            slots: { default: "Selectable" },
        });
        const button = wrapper.get("button");

        expect(button.attributes("role")).toBeUndefined();
        expect(button.attributes("aria-pressed")).toBe("false");
        expect(button.attributes("data-state")).toBe("off");
        expect(button.attributes("name")).toBeUndefined();
        expect(button.attributes("required")).toBeUndefined();
        expect(wrapper.find("input").exists()).toBe(false);
    });

    it("says some of its group as pressed mixed, and a press on it asks for all", async () => {
        const wrapper = mount(Chip, {
            props: { selectable: true, sign: true, modelValue: "indeterminate" },
            slots: { default: "Schools" },
        });
        const button = wrapper.get("button");
        expect(button.attributes("aria-pressed")).toBe("mixed");
        expect(button.attributes("data-state")).toBe("indeterminate");
        expect(button.get(".glass-chip__sign").attributes("aria-hidden")).toBe("true");
        await button.trigger("click");
        expect(wrapper.emitted("update:modelValue")).toEqual([[true]]);
        // The site has not answered, so it still says some.
        expect(button.attributes("aria-pressed")).toBe("mixed");
        await wrapper.setProps({ modelValue: true });
        expect(button.attributes("aria-pressed")).toBe("true");
        await wrapper.setProps({ modelValue: false });
        expect(button.attributes("data-state")).toBe("off");
        await wrapper.setProps({ sign: false });
        expect(button.find(".glass-chip__sign").exists()).toBe(false);
    });

    it("renders an action Chip as an ordinary button without pressed state", async () => {
        const click = vi.fn();
        const wrapper = mount(Chip, {
            attrs: { "aria-pressed": "true", onClick: click, role: "switch" },
            props: { action: true },
            slots: { default: "Run" },
        });

        expect(wrapper.element.tagName).toBe("BUTTON");
        expect(wrapper.attributes("type")).toBe("button");
        expect(wrapper.attributes("aria-pressed")).toBeUndefined();
        expect(wrapper.attributes("role")).toBeUndefined();
        await wrapper.trigger("click");
        expect(click).toHaveBeenCalledOnce();
    });

    it("keeps removable content static with one named remove button", async () => {
        const wrapper = mount(Chip, {
            props: { removable: true, removeLabel: "Remove Fourier" },
            slots: { default: "Fourier" },
        });

        expect(wrapper.element.tagName).toBe("SPAN");
        const buttons = wrapper.findAll("button");
        expect(buttons).toHaveLength(1);
        expect(buttons[0]!.attributes("aria-label")).toBe("Remove Fourier");
        expect(wrapper.attributes("aria-pressed")).toBeUndefined();
        expect(wrapper.attributes("data-removable")).toBe("");
        await buttons[0]!.trigger("click");
        await flushPromises();
        expect(wrapper.emitted("remove")).toHaveLength(1);
    });

    it("refuses a removable Chip without a usable action name", () => {
        expect(() =>
            mount(Chip, {
                props: { removable: true, removeLabel: "  " },
                slots: { default: "Fourier" },
            }),
        ).toThrow(/removeLabel/);
    });

    it("disables the sole removable action", () => {
        const wrapper = mount(Chip, {
            props: {
                disabled: true,
                removable: true,
                removeLabel: "Remove Fourier",
            },
            slots: { default: "Fourier" },
        });

        expect(wrapper.attributes("data-disabled")).toBe("true");
        expect(wrapper.get("button").attributes("disabled")).toBe("");
    });

    it("keeps icon geometry independent from static semantics", () => {
        const wrapper = mount(Chip, {
            props: { shape: "icon", size: "sm" },
            slots: { default: '<svg aria-hidden="true" />' },
        });

        expect(wrapper.element.tagName).toBe("SPAN");
        expect(wrapper.attributes("data-shape")).toBe("icon");
        expect(wrapper.attributes("aria-pressed")).toBeUndefined();
        expect(chipVariants({ shape: "icon", size: "sm" })).toContain("h-8 not-data-removable:w-8");
    });

    // The glyph of a Chip with a remove button sits in the Chip's content box, so a rule
    // that names only the root's own child leaves it at the size its file has.
    it.each([
        ["static", {}],
        ["selectable", { selectable: true }],
        ["action", { action: true }],
        ["removable", { removable: true, removeLabel: "Remove" }],
        ["selectable and removable", { selectable: true, removable: true, removeLabel: "Remove" }],
    ] as const)("sizes the glyph of an icon Chip that is %s", (_kind, props) => {
        const rule = [...sheet.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]*)\{([^{}]*)\}/g)].find((m) =>
            m[2]!.includes("var(--ui-glyph)"),
        )!;
        const wrapper = mount(Chip, {
            props: { shape: "icon", ...props },
            slots: { default: "<svg />" },
        });
        expect(wrapper.get("svg").element.matches(rule[1]!.trim())).toBe(true);
        wrapper.unmount();
    });

    // The `xs` rung — the static micro-pill. `sm` is 10/4px at 12-16px fluid and
    // ~~`text-caption` is italic, so it cannot stand in for a meta pill~~ [2026-09-22 ·
    // BK register wave 10-5 — `text-caption` is upright at 10.0.0; `sm` still cannot
    // stand in, on its pad and fluid size alone]; `xs` is 4/2px at a fixed 11px, roman.
    // The icon ladder widens in the same edit because `chipVariants` indexes
    // `ICON_SIZE[size]` under `strict`. Default stays `md`.
    it("carries an xs rung on both the pad and the icon ladder", () => {
        const pill = chipVariants({ size: "xs" });

        expect(pill).toContain("text-micro");
        expect(pill).toContain("px-1");
        expect(pill).toContain("py-0.5");
        expect(pill).not.toContain("text-caption");
        expect(chipVariants({ shape: "icon", size: "xs" })).toContain("h-6 not-data-removable:w-6");
        // The union widened; it did not move. `md` is still the bare default.
        expect(chipVariants()).toContain("text-small");
    });

    it("merges consumer style with the tone-owned variables", () => {
        const wrapper = mount(Chip, {
            attrs: { style: { "--consumer-seam": "1" } },
            props: { tone: "var(--section-color-5)" },
            slots: { default: "Tonal" },
        });
        const style = wrapper.attributes("style");

        expect(style).toContain("--consumer-seam: 1");
        expect(style).toContain("--glass-fill-tint: var(--section-color-5)");
    });

    // Mounted with HOSTILE caller attrs — a caller asserting every semantic the component
    // owns — and driven across all three kinds. The component's semantics must stay
    // authoritative at each step, and the stale ones must CLEAR rather than survive the
    // transition. The prior body only checked the post-transition attributes on a bare
    // mount, so component-owns-semantics-against-consumer went untested through the change.
    it("does not retain stale pressed semantics when its booleans change", async () => {
        const hostile = vi.fn();
        const wrapper = mount(Chip, {
            attrs: {
                role: "button",
                tabindex: "0",
                "aria-pressed": "true",
                "data-state": "caller-state",
                onClick: hostile,
            },
            props: { selectable: true, modelValue: true },
            slots: { default: "Mutable" },
        });

        const kinds = (el: Element) =>
            ["data-selectable", "data-action", "data-removable"].filter((a) => el.hasAttribute(a));
        const selectable = wrapper.get(".glass-chip").element;
        expect(selectable.tagName).toBe("BUTTON");
        expect(kinds(selectable)).toEqual(["data-selectable"]);
        expect(selectable.getAttribute("aria-pressed")).toBe("true");
        expect(selectable.getAttribute("data-state")).toBe("on");

        await wrapper.setProps({ selectable: false, action: true, modelValue: undefined });
        const action = wrapper.get(".glass-chip").element;
        expect(action.tagName).toBe("BUTTON");
        expect(kinds(action)).toEqual(["data-action"]);
        expect(action.getAttribute("aria-pressed")).toBeNull();
        expect(action.getAttribute("data-state")).toBeNull();

        await wrapper.setProps({ action: false });
        const staticHost = wrapper.get(".glass-chip").element;
        expect(staticHost.tagName).toBe("SPAN");
        expect(kinds(staticHost)).toEqual([]);
        expect(staticHost.getAttribute("role")).toBeNull();
        expect(staticHost.getAttribute("tabindex")).toBeNull();
        expect(staticHost.getAttribute("aria-pressed")).toBeNull();
        expect(staticHost.getAttribute("data-state")).toBeNull();
        expect(staticHost.querySelector("button")).toBeNull();
        // the hostile onClick spy must never have been invoked by the changes alone
        expect(hostile).not.toHaveBeenCalled();
    });

    it("composes selectable and removable as two controls in one static root", async () => {
        const wrapper = mount(Chip, {
            attrs: { "aria-label": "Year 2024" },
            props: { selectable: true, removable: true, removeLabel: "Remove 2024" },
            slots: { default: "2024" },
        });
        expect(wrapper.element.tagName).toBe("SPAN");
        expect(wrapper.attributes("data-selectable")).toBe("");
        expect(wrapper.attributes("data-removable")).toBe("");
        expect(wrapper.attributes("aria-pressed")).toBeUndefined();
        expect(wrapper.attributes("aria-label")).toBeUndefined();
        const [toggle, remove] = wrapper.findAll("button");
        expect(toggle!.attributes("aria-label")).toBe("Year 2024");
        expect(toggle!.attributes("aria-pressed")).toBe("false");
        expect(toggle!.find("button").exists()).toBe(false);
        await toggle!.trigger("click");
        expect(wrapper.emitted("update:modelValue")).toEqual([[true]]);
        expect(toggle!.attributes("aria-pressed")).toBe("true");
        expect(wrapper.attributes("data-state")).toBe("on");
        await remove!.trigger("click");
        await flushPromises();
        expect(wrapper.emitted("remove")).toHaveLength(1);
        expect(wrapper.emitted("update:modelValue")).toHaveLength(1);
    });

    it("follows a controlled value on the composed root", async () => {
        const wrapper = mount(Chip, {
            props: { selectable: true, removable: true, removeLabel: "Remove 2024", modelValue: false },
        });
        await wrapper.findAll("button")[0]!.trigger("click");
        expect(wrapper.attributes("data-state")).toBe("off");
        await wrapper.setProps({ modelValue: true });
        expect(wrapper.attributes("data-state")).toBe("on");
    });

    it("says remove once, after its own fade, and comes back if its list keeps it", async () => {
        const wrapper = mount(Chip, {
            props: { removable: true, removeLabel: "Remove Fourier" },
            slots: { default: "Fourier" },
        });
        let done!: () => void;
        const fade = { transitionProperty: "opacity", finished: new Promise<void>((r) => (done = r)) };
        // An animation of the site's own never ends, and does not hold the leave.
        const pulse = { finished: new Promise(() => {}) };
        (wrapper.element as HTMLElement).getAnimations = () => [fade, pulse] as unknown as Animation[];
        const button = wrapper.get("button");
        await button.trigger("click");
        await button.trigger("click");
        await flushPromises();
        expect(wrapper.attributes("data-leaving")).toBe("");
        expect(wrapper.emitted("remove")).toBeUndefined();
        done();
        await flushPromises();
        expect(wrapper.emitted("remove")).toHaveLength(1);
        // Its list may answer a moment later, so it does not come back at once.
        expect(wrapper.attributes("data-leaving")).toBe("");
        await vi.waitFor(() => expect(wrapper.attributes("data-leaving")).toBeUndefined());
    });

    // A Chip that draws no fade (a DOM without transitions, or a site that keeps a leave of
    // its own) holds nobody up: one tick after the click its list has heard.
    it.each([
        ["removable", { removable: true }],
        ["selectable and removable", { selectable: true, removable: true }],
    ] as const)("says remove within one tick when it has no fade: %s", async (_kind, props) => {
        const wrapper = mount(Chip, { props: { ...props, removeLabel: "Remove Fourier" } });
        wrapper.get<HTMLButtonElement>(".glass-chip__remove").element.click();
        await nextTick();
        expect(wrapper.emitted("remove")).toHaveLength(1);
        wrapper.unmount();
    });

    it("says nothing when its list drops it during the fade", async () => {
        const removed = vi.fn();
        const wrapper = mount(Chip, {
            props: { removable: true, removeLabel: "Remove Fourier", onRemove: removed },
        });
        let done!: () => void;
        const fade = { transitionProperty: "opacity", finished: new Promise<void>((r) => (done = r)) };
        (wrapper.element as HTMLElement).getAnimations = () => [fade] as unknown as Animation[];
        await wrapper.get("button").trigger("click");
        await flushPromises();
        wrapper.unmount();
        done();
        await flushPromises();
        expect(removed).not.toHaveBeenCalled();
    });

    // The root carries the state for the paint and the toggle inside it carries it for the
    // reader, so a rule that marks what is on could mark both.
    it("is marked once, on its root, under more contrast and forced colours", () => {
        const wrapper = mount(Chip, {
            props: { selectable: true, removable: true, removeLabel: "Remove 2024", modelValue: true },
        });
        const toggle = wrapper.get(".glass-chip__toggle").element;
        const marks = [...accessibility.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{};]*)\{\s*(?:border-color: currentColor|outline: 2px solid Highlight)/g)];
        expect(marks).toHaveLength(2);
        for (const [, text] of marks) {
            const selector = text!.trim().replace(/\s+/g, " ").replace(/\( | (?=\))/g, (m) => m.trim());
            expect(wrapper.element.matches(selector)).toBe(true);
            expect(toggle.matches(selector)).toBe(false);
        }
        wrapper.unmount();
    });
});
