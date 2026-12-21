// Critic probe: a site's unit test with no Web Animations hovers a Slider and leaves it.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

describe("a Slider hovered and left where the page has no getAnimations", () => {
    const stub = HTMLElement.prototype.getAnimations;
    let frames: FrameRequestCallback[] = [];
    const run = () => {
        for (let i = 0; i < 10 && frames.length; i++) {
            const now = frames;
            frames = [];
            for (const cb of now) cb(performance.now());
        }
    };
    beforeEach(() => {
        delete (HTMLElement.prototype as Partial<HTMLElement>).getAnimations;
        frames = [];
        vi.spyOn(globalThis, "requestAnimationFrame").mockImplementation((cb) => frames.push(cb));
    });
    afterEach(() => {
        HTMLElement.prototype.getAnimations = stub;
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });
    it("hovers and leaves without throwing", async () => {
        const wrapper = mount(Slider, { props: { modelValue: [20], "aria-label": "Level" }, attachTo: document.body });
        await nextTick();
        run();
        const root = wrapper.element as HTMLElement;
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await nextTick(); await nextTick();
        expect(run).not.toThrow();
        root.dispatchEvent(new PointerEvent("pointerleave", { pointerType: "mouse" }));
        await nextTick(); await nextTick();
        expect(run).not.toThrow();
        wrapper.unmount();
    });
});
