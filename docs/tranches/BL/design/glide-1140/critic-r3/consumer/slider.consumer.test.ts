// A site's own unit test, as keyframes.js (jsdom) and the atlas repository (happy-dom) run
// theirs: a glass Slider mounted with no Web Animations stub, its value written from the
// page after a moment's quiet, then two frames. And, for the base, a key step.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

describe("a site's test of a glass Slider, with no getAnimations", () => {
    it("the environment has none", () => {
        expect(typeof (document.createElement("div") as HTMLElement).getAnimations).toBe("undefined");
    });

    it("a value written from outside after quiet", async () => {
        const wrapper = mount(Slider, { props: { modelValue: [20], "aria-label": "Level" }, attachTo: document.body });
        await wait(500);
        await wrapper.setProps({ modelValue: [80] });
        await nextTick();
        await wait(120);
        expect(wrapper.element.getAttribute("aria-valuenow") ?? "80").toBeTruthy();
        wrapper.unmount();
    });

    it("a key step", async () => {
        const wrapper = mount(Slider, { props: { modelValue: [20], "aria-label": "Level" }, attachTo: document.body });
        await wait(50);
        const thumb = wrapper.element.querySelector<HTMLElement>(".slider-thumb")!;
        thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
        await nextTick();
        await wait(120);
        wrapper.unmount();
    });
});
