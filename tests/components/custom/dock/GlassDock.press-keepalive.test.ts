import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

function mountPressCollapseDock() {
    const activate = vi.fn();
    const dock = ref<InstanceType<typeof GlassDock> | null>(null);
    const Host = defineComponent({
        setup() {
            return () =>
                h(
                    GlassDock,
                    {
                        ref: dock,
                        collapse: "open",
                    },
                    {
                        default: () => [
                            h("button", { "data-testid": "other" }, "Other"),
                            h(
                                "button",
                                {
                                    "data-testid": "origin",
                                    onPointerdown: () => dock.value?.collapse(),
                                    onClick: activate,
                                },
                                "Origin",
                            ),
                        ],
                        collapsed: () => h("button", { "data-testid": "summary" }, "Summary"),
                    },
                );
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { wrapper, activate, dock };
}

/** A dock with a capsule whose `origin` seat folds the dock on its own press, as a host's
 *  `collapse()` or the dock's wait folds it under a press on a capsule seat. */
function mountCapsulePressCollapseDock() {
    const activate = vi.fn();
    const dock = ref<InstanceType<typeof GlassDock> | null>(null);
    const Host = defineComponent({
        setup() {
            return () =>
                h(
                    GlassDock,
                    { ref: dock, collapse: "open" },
                    {
                        default: () => [h("button", { "data-testid": "seat" }, "Seat")],
                        capsule: () => [
                            h("button", { "data-testid": "other" }, "Other"),
                            h(
                                "button",
                                {
                                    "data-testid": "origin",
                                    onPointerdown: () => dock.value?.collapse(),
                                    onClick: activate,
                                },
                                "Origin",
                            ),
                        ],
                        collapsed: () => h("button", { "data-testid": "summary" }, "Summary"),
                    },
                );
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { wrapper, activate, dock };
}

describe("GlassDock press-origin keepalive", () => {
    let priorMotionTempo = "";

    beforeEach(() => {
        priorMotionTempo = document.documentElement.style.getPropertyValue("--motion-tempo");
        document.documentElement.style.setProperty("--motion-tempo", "0.01");
    });

    afterEach(() => {
        if (priorMotionTempo) {
            document.documentElement.style.setProperty("--motion-tempo", priorMotionTempo);
        } else {
            document.documentElement.style.removeProperty("--motion-tempo");
        }
    });

    it("does not mutate an ordinary expanded-dock press", async () => {
        const { wrapper } = mountPressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const other = wrapper.get<HTMLElement>("[data-testid='other']");
        const origin = wrapper.get<HTMLElement>("[data-testid='origin']");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");

        await other.trigger("pointerdown", { button: 0 });
        await wrapper.vm.$nextTick();

        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBeUndefined();
        expect(other.attributes("data-dock-press-origin")).toBeUndefined();
        expect(origin.attributes("inert")).toBeUndefined();

        await other.trigger("pointercancel");
        wrapper.unmount();
    });

    it("keeps only the collapse-origin control live through its click, then retires it", async () => {
        const { wrapper, activate } = mountPressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const origin = wrapper.get<HTMLElement>("[data-testid='origin']");
        const other = wrapper.get<HTMLElement>("[data-testid='other']");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");
        expect(wrapper.get(".glass-dock").attributes("data-morphing")).toBeUndefined();

        await origin.trigger("pointerdown", { button: 0 });
        await wrapper.vm.$nextTick();

        expect(full.classes()).toContain("is-leaving");
        expect(full.classes()).toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBeUndefined();
        expect(origin.attributes("data-dock-press-origin")).toBe("");
        expect(other.attributes("inert")).toBe("");

        await origin.trigger("pointerup", { button: 0 });
        expect(full.classes()).toContain("is-press-keepalive");
        await origin.trigger("click");
        await wrapper.vm.$nextTick();

        expect(activate).toHaveBeenCalledOnce();
        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBe("");
        expect(origin.attributes("data-dock-press-origin")).toBeUndefined();
        expect(other.attributes("inert")).toBeUndefined();

        wrapper.unmount();
    });

    it("keeps a capsule seat a fold lands under live through its click, then the capsule goes inert", async () => {
        const { wrapper, activate } = mountCapsulePressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const origin = wrapper.get<HTMLElement>("[data-testid='origin']");
        const other = wrapper.get<HTMLElement>("[data-testid='other']");
        const capsule = wrapper.get<HTMLElement>(".dock-capsule");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");
        expect(capsule.attributes("inert")).toBeUndefined();

        await origin.trigger("pointerdown", { button: 0 });
        await wrapper.vm.$nextTick();

        expect(wrapper.get(".glass-dock").classes()).toContain("collapsed");
        expect(capsule.attributes("inert")).toBeUndefined();
        expect(origin.attributes("data-dock-press-origin")).toBe("");
        expect(other.attributes("inert")).toBe("");
        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBe("");

        await origin.trigger("pointerup", { button: 0 });
        await origin.trigger("click");
        await wrapper.vm.$nextTick();

        expect(activate).toHaveBeenCalledOnce();
        expect(capsule.attributes("inert")).toBe("");
        expect(origin.attributes("data-dock-press-origin")).toBeUndefined();
        expect(other.attributes("inert")).toBeUndefined();

        wrapper.unmount();
    });

    it("retires the origin without activation on pointercancel", async () => {
        const { wrapper, activate } = mountPressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const origin = wrapper.get<HTMLElement>("[data-testid='origin']");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");

        await origin.trigger("pointerdown", { button: 0 });
        await wrapper.vm.$nextTick();
        await origin.trigger("pointercancel");
        await wrapper.vm.$nextTick();

        expect(activate).not.toHaveBeenCalled();
        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBe("");
        expect(origin.attributes("data-dock-press-origin")).toBeUndefined();

        wrapper.unmount();
    });

    it("retires the origin without activation when its press lifts off the dock", async () => {
        const { wrapper, activate } = mountPressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const origin = wrapper.get<HTMLElement>("[data-testid='origin']");
        const other = wrapper.get<HTMLElement>("[data-testid='other']");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");
        const page = document.body.appendChild(document.createElement("div"));

        await origin.trigger("pointerdown", { button: 0 });
        await wrapper.vm.$nextTick();
        expect(full.classes()).toContain("is-press-keepalive");
        page.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, composed: true, button: 0 }));
        page.click();
        await wrapper.vm.$nextTick();

        expect(activate).not.toHaveBeenCalled();
        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBe("");
        expect(origin.attributes("data-dock-press-origin")).toBeUndefined();
        expect(other.attributes("inert")).toBeUndefined();

        page.remove();
        wrapper.unmount();
    });

    // A touch that opens a menu on its press sends its click to the layer the menu lays
    // over the page (Chromium) or sends none (Playwright's WebKit); a mouse released past
    // the dock clicks the page. A fold after that press has lifted is not a fold mid-press.
    it.each([
        ["its click lands outside the dock", true],
        ["no click follows", false],
    ])("keeps nothing live through a fold after the press has lifted and %s", async (_, clicked) => {
        const { wrapper, dock } = mountPressCollapseDock();
        await new Promise((resolve) => setTimeout(resolve, 50));
        await wrapper.vm.$nextTick();

        const other = wrapper.get<HTMLElement>("[data-testid='other']");
        const full = wrapper.get<HTMLElement>(".dock-layer--full");
        const layer = document.body.appendChild(document.createElement("div"));

        await other.trigger("pointerdown", { button: 0 });
        await other.trigger("pointerup", { button: 0 });
        if (clicked) layer.click();
        dock.value?.collapse();
        await wrapper.vm.$nextTick();

        expect(full.classes()).not.toContain("is-press-keepalive");
        expect(full.attributes("inert")).toBe("");
        expect(other.attributes("data-dock-press-origin")).toBeUndefined();

        layer.remove();
        wrapper.unmount();
    });
});
