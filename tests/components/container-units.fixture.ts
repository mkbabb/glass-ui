// A site's card whose one column is as wide as its content, with a picture of a set shape in it:
// Chromium measures what is in it at the width of its longest word before it lays it out.
// Under the picture, each part of glass that travels by its container's width.

import "./presentations/presentations.fixture.css";
import { createApp, h, ref, type VNode } from "vue";
import "@glass/components/deck/styles/index.css";
import { Slider } from "@glass/components/slider";

const SLIDERS: Record<string, Record<string, unknown>> = {
    range: { modelValue: [20, 80] },
    vertical: { modelValue: [80], orientation: "vertical" },
    least: { modelValue: [80], orientation: "vertical", style: "height: auto; min-height: 150px" },
    stops: { modelValue: [4], max: 5, stops: "fill" },
};

const row = ref("Remind me to plug in the car");
const limit = ref([80]);

/** The value under the hand, and the words that say it. */
const follow = (to: number[] = []): void => {
    limit.value = to;
    row.value = to[0]! > 60 ? "Stops at night, with many miles" : "Stops";
};

const deck = (): VNode =>
    h("section", { class: "deck-stage", "data-register": "turn", "data-ratio": "", style: "--deck-ratio: 2.3" }, [
        h("div", { class: "deck-strip" }, [
            h("div", { class: "deck-slide", "data-state": "active" }, "One"),
            h("div", { class: "deck-slide", "data-state": "next" }, "Two"),
        ]),
    ]);

const scene = (name?: string): VNode =>
    h("div", { class: "depth", "data-depth-scene": name }, [
        h("div", { "data-depth": "figure", "data-depth-lag": "", style: "block-size: 60px" }),
        h("p", { "data-depth": "front" }, "Name"),
    ]);

const picture = (): VNode => h("div", { style: "aspect-ratio: 2.3" });

/** In a box as wide as its words, 331 px at most: nothing of glass may widen it. */
const PARTS: Record<string, () => VNode> = {
    none: () => h("div"),
    slider: () => h(Slider, { "aria-label": "slider", modelValue: [80] }),
    deck,
    caption: () => scene("caption"),
};

export function mount(): void {
    createApp(() => [
        h("div", { style: "position: absolute; inset: 20px auto auto 20px; inline-size: 512px; display: grid" }, [
            h("div", { style: "display: grid; grid-template-columns: minmax(0, 1fr)" }, [
                picture(),
                // A limit whose own words say its value, so they change under the hand.
                h("div", { id: "knob" }, [
                    h(Slider, { "aria-label": "Limit", knob: true, modelValue: limit.value, "onUpdate:modelValue": follow }),
                ]),
                ...Object.entries(SLIDERS).map(([id, props]) => h("div", { id, key: id }, [h(Slider, { "aria-label": id, ...props })])),
                deck(),
                scene("caption"),
                scene(),
                h("p", { style: "white-space: nowrap" }, row.value),
            ]),
        ]),
        h("div", { style: "position: absolute; inset: 20px 20px auto auto; inline-size: 331px" },
            Object.entries(PARTS).map(([id, part]) =>
                h("div", { key: id, style: "inline-size: fit-content" }, [
                    h("div", { style: "display: grid" }, [picture(), h("div", { class: "part", id: `fit-${id}` }, [part()]), h("p", `${row.value} ${row.value}`)]),
                ]),
            ),
        ),
        // Two text columns whose break falls where the slider stands.
        h("div", { id: "columns", style: "position: absolute; inset: 20px auto auto 600px; inline-size: 400px; columns: 2; column-gap: 10px" }, [
            picture(),
            h(Slider, { "aria-label": "columns", modelValue: [80], orientation: "vertical" }),
            h("p", "A paragraph of a few lines, which the page sets in two columns beside the slider. ".repeat(2)),
        ]),
    ]).mount(document.body.appendChild(document.createElement("main")));
}

/** The longest word beside the parts changes, so the width they are measured at does. */
export const say = (words: string): void => void (row.value = words);
/** What the parts travel by, as the page draws it. */
export const travels = (): Record<string, string> => {
    const out: Record<string, string> = {};
    const read = (name: string, el: Element, of: "translate" | "transform" | "perspective"): void => {
        out[name] = getComputedStyle(el)[of];
    };
    for (const id of ["knob", ...Object.keys(SLIDERS)])
        document.querySelectorAll(`#${id} :is(.slider-thumb, .slider-range, .slider-lane)`).forEach((el, i) => read(`${id} ${i} ${el.className}`, el, "translate"));
    read("deck's next slide", document.querySelector('[data-state="next"]')!, "transform");
    read("deck's perspective", document.querySelector(".deck-strip")!, "perspective");
    document.querySelectorAll("[data-depth-lag]").forEach((el, i) => i < 2 && read(`scene's figure ${i}`, el, "translate"));
    return out;
};
/** How far a knob's centre stands from where its value puts it on its track, in px. */
export const off = (id: string): number => {
    const root = document.querySelector<HTMLElement>(`#${id} .glass-slider`)!;
    const thumb = root.querySelector<HTMLElement>(".slider-thumb")!;
    const [box, at, p] = [root.getBoundingClientRect(), thumb.getBoundingClientRect(), Number(thumb.style.getPropertyValue("--slider-p"))];
    return Math.round(Math.abs(
        root.dataset.orientation === "vertical"
            ? box.bottom - at.bottom - p * (box.height - at.height)
            : at.left - box.left - p * (box.width - at.width),
    ));
};
export const afloat = (): boolean => !!document.querySelector("#knob .slider-body:popover-open");
export const widths = (): Record<string, number> =>
    Object.fromEntries([...document.querySelectorAll<HTMLElement>(".part")].map((el) => [el.id, Math.round(Math.max(el.offsetWidth, (el.firstElementChild as HTMLElement).offsetWidth))]));
