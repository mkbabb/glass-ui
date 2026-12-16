// A step travels. A key step marks the root for the one value change it makes, and every
// part a value moves rides `translate` on the step's clock and curve: the present spring,
// and under Reduce Motion (the system's or `motion`'s) the short clock on an ease-out, so
// nothing a step changes lands in one frame. A value written from outside after a moment's
// quiet travels the same way (pace.test.ts reads the rest of its pace).
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

const css = readFileSync("src/components/slider/styles.css", "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");
const RIDE = "translate var(--slider-step-duration) var(--slider-step-curve)";

describe("a step's travel", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("rides one clock and one curve on the lane, the fill, the thumb and the readout", () => {
        expect(css.split(RIDE).length - 1).toBeGreaterThanOrEqual(5);
        expect(css).not.toContain("var(--slider-step-duration) var(--spring-present)");
        expect(css).toContain(".glass-slider[data-travel] { --slider-step-duration: var(--spring-present-duration); }");
    });

    it("tweens on the short clock under Reduce Motion, by the system or by motion", () => {
        const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
        for (const short of [
            "--slider-step-curve: var(--ease-out);",
            "--slider-fade: var(--duration-instant);",
            ".glass-slider[data-travel] { --slider-step-duration: var(--duration-instant); }",
        ]) {
            expect(reduced).toContain(short);
        }
        expect(css).toContain(
            '.glass-slider[data-travel]:is([data-motion="reduced"], [data-motion="off"]) { --slider-step-duration: var(--duration-instant); }',
        );
        expect(reduced).not.toContain("transition-duration: 0s");
    });

    it("fades every colour it changes on one clock the reduced form shortens", () => {
        expect(css).toContain("--slider-fade: var(--duration-fast);");
        expect(css.split("var(--slider-fade) var(--ease-standard)").length - 1).toBe(4);
        expect(css).not.toMatch(/(?:color|box-shadow) var\(--duration-fast\)/);
    });

    it("marks the root for a key step, and for a value written from outside after quiet", async () => {
        const wrapper = mount(Slider, {
            props: { modelValue: [40], "aria-label": "Level" },
            attachTo: document.body,
        });
        await nextTick();
        const root = wrapper.element as HTMLElement;
        await wrapper.setProps({ modelValue: [60] });
        expect(root.hasAttribute("data-travel")).toBe(true);
        expect(root.style.getPropertyValue("--slider-step-duration")).toBe("");
        root.removeAttribute("data-travel");
        const thumb = root.querySelector<HTMLElement>(".slider-thumb")!;
        thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
        expect(root.hasAttribute("data-travel")).toBe(true);
        wrapper.unmount();
    });
});
