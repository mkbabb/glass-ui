// The page the mouse-target witness reads: every shape of Slider, well apart,
// or the ranges whose ends are close.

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

/** Ranges whose ends are close, each end's reach over the other's disc: a small slider's
 *  14 px apart, a medium's 22 px. */
const near = (box: number, apart: number, length = 240): Props => ({ step: 0.01, modelValue: [50, 50 + (100 * apart) / (length - box)] });
export const CLOSE: Record<string, Props> = {
    small: { size: "sm", ...near(12, 14) },
    "small, flat": { size: "sm", expand: false, ...near(12, 14) },
    "medium, flat": { size: "md", expand: false, ...near(20, 22) },
    "inverted, flat": { size: "sm", expand: false, inverted: true, ...near(12, 14) },
    "right to left, flat": { size: "sm", expand: false, dir: "rtl", ...near(12, 14) },
    "vertical, flat": { size: "sm", expand: false, orientation: "vertical", ...near(12, 14, 160) },
};

export function mount(dark: boolean, sliders: Record<string, Props> = SLIDERS): void {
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
            Object.entries(sliders).map(([name, props]) => h(One, { key: name, name, options: props })),
        ),
    ).mount(host);
}

/** A range for a mouse at rest and a finger at once. What it emits is kept on the page. */
const said: string[] = [];
Object.assign(window, { said });
export const HANDS: Record<string, Props> = {
    one: { modelValue: [20] },
    range: { modelValue: [20, 80] },
};
for (const props of Object.values(HANDS))
    Object.assign(props, { onGrab: () => said.push("grab"), onRelease: () => said.push("release"), onValueCommit: () => said.push("commit") });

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
