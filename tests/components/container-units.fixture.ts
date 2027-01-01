// A site's card whose one column is as wide as its content, with a picture of a set shape in it:
// Chromium measures what is in it at the width of its longest word before it lays it out.
// Under the picture, each part of glass that travels by its container's width.

import "./presentations/presentations.fixture.css";
import { createApp, h, ref, type VNode } from "vue";
import "@glass/components/deck/styles/index.css";
import { Slider } from "@glass/components/slider";

const SLIDERS: Record<string, Record<string, unknown>> = {
    knob: { modelValue: [80], knob: true },
    range: { modelValue: [20, 80] },
    vertical: { modelValue: [80], orientation: "vertical" },
    stops: { modelValue: [4], max: 5, stops: "fill" },
};

const row = ref("Remind me to plug in the car");

const deck = (): VNode =>
    h("section", { class: "deck-stage", "data-register": "turn", "data-ratio": "", style: "--deck-ratio: 2.3" }, [
        h("div", { class: "deck-strip" }, [
            h("div", { class: "deck-slide", "data-state": "active" }, "One"),
            h("div", { class: "deck-slide", "data-state": "next" }, "Two"),
        ]),
    ]);

const scene = (): VNode =>
    h("div", { class: "depth", "data-depth-scene": "caption" }, [
        h("div", { "data-depth": "figure", "data-depth-lag": "" }),
        h("p", { "data-depth": "front" }, "Name"),
    ]);

export function mount(): void {
    createApp(() =>
        h("div", { style: "position: absolute; inset: 20px auto auto 20px; inline-size: 512px; display: grid" }, [
            h("div", { style: "display: grid; grid-template-columns: minmax(0, 1fr)" }, [
                h("div", { style: "aspect-ratio: 2.3" }),
                ...Object.entries(SLIDERS).map(([id, props]) => h("div", { id, key: id }, [h(Slider, { "aria-label": id, ...props })])),
                deck(),
                scene(),
                h("p", { style: "white-space: nowrap" }, row.value),
            ]),
        ]),
    ).mount(document.body.appendChild(document.createElement("main")));
}

/** The longest word beside the parts changes, so the width they are measured at does. */
export const say = (words: string): void => void (row.value = words);
/** What the parts travel by, as the page draws it. */
export const travels = (): Record<string, string> => {
    const out: Record<string, string> = {};
    const read = (name: string, el: Element | null, of: "translate" | "transform" | "perspective"): void => {
        out[name] = getComputedStyle(el!)[of];
    };
    for (const id of Object.keys(SLIDERS))
        document.querySelectorAll(`#${id} :is(.slider-thumb, .slider-range, .slider-lane)`).forEach((el, i) => read(`${id} ${i} ${el.className}`, el, "translate"));
    read("deck's next slide", document.querySelector('[data-state="next"]'), "transform");
    read("deck's perspective", document.querySelector(".deck-strip"), "perspective");
    read("scene's figure", document.querySelector("[data-depth-lag]"), "translate");
    return out;
};
