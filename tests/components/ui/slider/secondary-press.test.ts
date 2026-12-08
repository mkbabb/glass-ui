// A press of any button but the main one takes no value: reka never sees it.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

const RECT = { left: 0, top: 0, right: 200, bottom: 20, x: 0, y: 0, width: 200, height: 20, toJSON: () => ({}) } as DOMRect;

function press(target: Element, button: number, clientX: number, ctrlKey = false): void {
    target.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true, cancelable: true, pointerId: 4, pointerType: "mouse", button, buttons: button === 2 ? 2 : 1, clientX, clientY: 10, ctrlKey }),
    );
}

function mountSlider() {
    const wrapper = mount(Slider, { props: { modelValue: [40], "aria-label": "Volume" }, attachTo: document.body });
    const root = wrapper.element as HTMLElement;
    root.getBoundingClientRect = () => RECT;
    const track = root.querySelector(".slider-track") as HTMLElement;
    track.getBoundingClientRect = () => RECT;
    return { wrapper, track };
}

describe("a slider's secondary press", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it.each([1, 2])("takes no value from button %i, and the main button still does", async (button) => {
        const { wrapper, track } = mountSlider();
        await nextTick();

        press(track, button, 170);
        await nextTick();
        expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        expect(wrapper.emitted("grab")).toBeUndefined();

        press(track, 0, 170);
        // A drag streams the model once per frame.
        await new Promise((r) => requestAnimationFrame(r));
        expect(wrapper.emitted("grab")).toHaveLength(1);
        expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toEqual([85]);
        wrapper.unmount();
    });

    it("takes no value from a Mac's Control-click", async () => {
        Object.defineProperty(navigator, "platform", { value: "MacIntel", configurable: true });
        try {
            const { wrapper, track } = mountSlider();
            await nextTick();
            press(track, 0, 170, true);
            await new Promise((r) => requestAnimationFrame(r));
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
            expect(wrapper.emitted("grab")).toBeUndefined();
            wrapper.unmount();
        } finally {
            delete (navigator as { platform?: string }).platform;
        }
    });
});
