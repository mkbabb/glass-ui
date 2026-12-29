// A single value is thumbless by default: the fill's capped end is the grip, and no knob is
// drawn. A site asks for a knob with `knob`; a range draws one at each end unless it sets
// `knob` false; the spectrum keeps its ring and draws no knob. The knob is a child of the
// thumb that takes no pointer, so reka's grab box is the thumb node in every case.
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

const cases: [string, Record<string, unknown>, number, boolean][] = [
    ["a single value", { modelValue: [40] }, 0, true],
    ["a single value with `knob`", { modelValue: [40], knob: true }, 1, false],
    ["a range", { modelValue: [20, 70] }, 2, false],
    ["a range with `knob` false", { modelValue: [20, 70], knob: false }, 0, true],
    ["the spectrum", { modelValue: [40], variant: "spectrum" }, 0, false],
];

describe("the knob", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    for (const [name, props, knobs, thumbless] of cases) {
        it(`${name}: ${knobs} knob(s), ${thumbless ? "" : "not "}thumbless`, async () => {
            const wrapper = mount(Slider, {
                props: { "aria-label": "Level", ...props },
                attachTo: document.body,
            });
            await nextTick();
            const root = wrapper.element as HTMLElement;
            expect(root.querySelectorAll(".slider-knob")).toHaveLength(knobs);
            expect(root.hasAttribute("data-thumbless")).toBe(thumbless);
            // A knob's growth is a third motion on a press: the root says so.
            expect(root.getAttribute("data-motion-count")).toBe(knobs ? "3" : null);
            for (const knob of root.querySelectorAll(".slider-knob")) {
                expect(knob.parentElement?.classList.contains("slider-thumb")).toBe(true);
                expect(knob.getAttribute("aria-hidden")).toBe("true");
            }
            wrapper.unmount();
        });
    }
});
