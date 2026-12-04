// A press on a disabled slider changes nothing: no value, no grab, no hold.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

describe("a disabled slider", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it.each(["mouse", "touch"])("takes nothing from a %s press", async (pointerType) => {
        const wrapper = mount(Slider, {
            props: { modelValue: [40], disabled: true, "aria-label": "Volume" },
            attachTo: document.body,
        });
        await new Promise((r) => requestAnimationFrame(r));
        const root = wrapper.element as HTMLElement;
        root.dispatchEvent(
            new PointerEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                pointerId: 3,
                pointerType,
                button: 0,
                buttons: 1,
            }),
        );
        await nextTick();
        expect(root.hasAttribute("data-held")).toBe(false);
        expect(wrapper.emitted("grab")).toBeUndefined();
        expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        wrapper.unmount();
    });
});
