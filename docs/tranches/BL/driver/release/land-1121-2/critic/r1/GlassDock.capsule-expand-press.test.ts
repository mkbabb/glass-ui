// The critic's read: a press that begins mid-expand on a capsule seat, which the folded
// dock hid when the expand began. The dock's click guard defers a press begun mid-morph on
// a run seat (the swap race) and passes one inside a `.dock-persistent` region, whose
// seats never swap. The capsule keeps that class, and folded it is hidden: so does the
// guard pass a click on a seat the reader could not see when the press began?
// Copied into trees/critic/tests/components/custom/dock/ to run; not for the branch.

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";

function mountFoldedCapsuleDock() {
    const onCapsule = vi.fn();
    const onRun = vi.fn();
    const dock = ref<InstanceType<typeof GlassDock> | null>(null);
    const Host = defineComponent({
        setup() {
            return () =>
                h(
                    GlassDock,
                    { ref: dock, collapse: "closed" },
                    {
                        default: () => [h("button", { "data-testid": "run", onClick: onRun }, "Run")],
                        capsule: () => [h("button", { "data-testid": "cap", onClick: onCapsule }, "Cap")],
                        collapsed: () => h("span", { "data-testid": "face" }, "Face"),
                    },
                );
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { wrapper, onCapsule, onRun, dock };
}

describe("a press begun mid-expand on a capsule seat the folded dock hid", () => {
    let prior = "";
    beforeEach(() => {
        prior = document.documentElement.style.getPropertyValue("--motion-tempo");
        document.documentElement.style.setProperty("--motion-tempo", "0.01");
    });
    afterEach(() => {
        if (prior) document.documentElement.style.setProperty("--motion-tempo", prior);
        else document.documentElement.style.removeProperty("--motion-tempo");
        document.body.innerHTML = "";
    });

    it("reads the capsule inert while folded, live once the expand begins", async () => {
        const { wrapper, dock } = mountFoldedCapsuleDock();
        await new Promise((r) => setTimeout(r, 30));
        await nextTick();
        const region = wrapper.get<HTMLElement>(".dock-capsule").element;
        const folded = region.hasAttribute("inert");
        dock.value?.expand();
        await nextTick();
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        root.setAttribute("data-morphing", "");
        console.log(`capsule inert folded: ${folded}; inert once the expand begins: ${region.hasAttribute("inert")}`);
        wrapper.unmount();
    });

    it("a run seat pressed mid-expand: the guard defers its click", async () => {
        const { wrapper, onRun, dock } = mountFoldedCapsuleDock();
        await new Promise((r) => setTimeout(r, 30));
        // The hover's pointer stands on the dock as it opens, and presses where it stood.
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        dock.value?.expand();
        await nextTick();
        wrapper.get<HTMLElement>(".glass-dock").element.setAttribute("data-morphing", "");
        const seat = wrapper.get<HTMLElement>("[data-testid='run']");
        await seat.trigger("pointerdown", { button: 0, clientX: 40, clientY: 10 });
        await seat.trigger("click");
        console.log(`run seat clicks: ${onRun.mock.calls.length}`);
        expect(onRun).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it("a capsule seat pressed mid-expand, hidden when the expand began: the guard should defer its click as it does a run seat's", async () => {
        const { wrapper, onCapsule, dock } = mountFoldedCapsuleDock();
        await new Promise((r) => setTimeout(r, 30));
        await wrapper.get(".glass-dock").trigger("pointermove", { clientX: 40, clientY: 10 });
        dock.value?.expand();
        await nextTick();
        wrapper.get<HTMLElement>(".glass-dock").element.setAttribute("data-morphing", "");
        const seat = wrapper.get<HTMLElement>("[data-testid='cap']");
        await seat.trigger("pointerdown", { button: 0, clientX: 40, clientY: 10 });
        await seat.trigger("click");
        console.log(`capsule seat clicks: ${onCapsule.mock.calls.length}`);
        expect(onCapsule).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});
