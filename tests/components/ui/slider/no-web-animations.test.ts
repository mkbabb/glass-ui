// A site's own unit tests run a glass Slider where the DOM has no Web Animations (happy-dom
// implements `getAnimations` on no element, and jsdom not at all). Glass's setup stubs it
// for every other test here, so this file takes the stub away: a value written from
// outside and a key step each mark a travel and check it two frames later, and neither
// may throw.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

describe("a Slider where the page has no getAnimations", () => {
    const stub = HTMLElement.prototype.getAnimations;
    let frames: FrameRequestCallback[] = [];
    const run = () => {
        // Each callback may ask for the next frame; run until none is asked for.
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

    it("has none", () => {
        expect(typeof document.createElement("div").getAnimations).toBe("undefined");
    });

    it("writes a value from outside and steps a key without throwing", async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [20], "aria-label": "Level" },
            attachTo: document.body,
        });
        await nextTick();
        run();
        // The page's first write is a set, which marks a travel.
        await wrapper.setProps({ modelValue: [80] });
        await nextTick();
        expect(wrapper.element.hasAttribute("data-travel")).toBe(true);
        expect(run).not.toThrow();
        const thumb = (wrapper.element as HTMLElement).querySelector<HTMLElement>(".slider-thumb")!;
        thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
        await nextTick();
        expect(run).not.toThrow();
        wrapper.unmount();
    });

    it("is hovered by a mouse and left, and lets go of a key's focus, without throwing", async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [20], "aria-label": "Level" },
            attachTo: document.body,
        });
        await nextTick();
        run();
        const root = wrapper.element as HTMLElement;
        // In use while a mouse rests on it; once it leaves, the body lands when its fold ends.
        root.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
        await nextTick();
        expect(run).not.toThrow();
        root.dispatchEvent(new PointerEvent("pointerleave", { pointerType: "mouse" }));
        await nextTick();
        expect(run).not.toThrow();
        // In use from a key, then the focus leaves.
        const thumb = root.querySelector<HTMLElement>(".slider-thumb")!;
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
        thumb.focus();
        thumb.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        await nextTick();
        expect(run).not.toThrow();
        thumb.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
        await nextTick();
        expect(run).not.toThrow();
        wrapper.unmount();
    });
});
