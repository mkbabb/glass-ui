// The page the mouse-target witness reads: every shape of Slider, well apart.

import "../../presentations/presentations.fixture.css";
import { createApp, h, ref } from "vue";
import { Slider } from "@glass/components/slider";

type Props = Record<string, unknown>;

export const SLIDERS: Record<string, Props> = {
    small: { size: "sm" },
    medium: { size: "md" },
    large: { size: "lg" },
    "at the start": { size: "sm", modelValue: [0] },
    "at the end": { size: "sm", modelValue: [100] },
    range: { size: "sm", modelValue: [20, 80] },
    inverted: { size: "sm", modelValue: [30], inverted: true },
    "right to left": { size: "sm", modelValue: [30], dir: "rtl" },
    vertical: { size: "sm", modelValue: [30], orientation: "vertical" },
    "vertical inverted": { size: "sm", modelValue: [30], orientation: "vertical", inverted: true },
    spectrum: { size: "sm", variant: "spectrum" },
    marked: { size: "lg", variant: "spectrum", class: "marked" },
};

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    // A mark a site draws in the thumb's pseudo-element, its sheet ahead of glass's.
    const own = document.createElement("style");
    own.textContent =
        '.marked .slider-thumb::after { content: ""; position: absolute; left: 50%; top: 50%; width: 1px; height: 42%; background: currentColor }';
    document.head.prepend(own);
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h(
            "div",
            { style: "display: grid; gap: 48px; padding: 48px; justify-items: start" },
            Object.entries(SLIDERS).map(([name, props]) => h(One, { key: name, name, options: props })),
        ),
    ).mount(host);
}

const One = {
    props: ["name", "options"],
    setup(own: { name: string; options: Props }) {
        const value = ref((own.options.modelValue as number[] | undefined) ?? [50]);
        const vertical = own.options.orientation === "vertical";
        return () =>
            h("div", { id: own.name, dir: own.options.dir, style: vertical ? "block-size: 160px" : "inline-size: 240px" }, [
                h(Slider, {
                    "aria-label": own.name,
                    ...own.options,
                    modelValue: value.value,
                    "onUpdate:modelValue": (next?: number[] | null) => void (value.value = next ?? []),
                }),
            ]);
    },
};
