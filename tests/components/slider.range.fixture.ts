// The page the range witnesses read: each Slider in a box with its name as its id.

import "./presentations/presentations.fixture.css";
import { createApp, h, ref, type VNode } from "vue";
import { Slider } from "@glass/components/slider";

type Props = Record<string, unknown>;

const SLIDERS: Record<string, Props> = {
    range: { modelValue: [20, 80] },
    "range at rest": { modelValue: [20, 80], expand: false },
    "no knobs": { modelValue: [20, 80], knob: false },
    "one value": { modelValue: [40] },
};

/** A plot of three bars without width, at 0, 50 and 100 % of it, over a range at those. */
const PLOTS: Record<string, Props> = {
    plot: {},
    "plot inverted": { inverted: true },
    "plot right to left": { dir: "rtl" },
    "plot small": { size: "sm", expand: false },
};
const bars = (): VNode[] =>
    [0, 50, 100].map((at) =>
        h("i", { "data-at": at, style: `position: absolute; left: ${at}%; block-size: 100%; inline-size: 0` }),
    );

const One = {
    props: ["name", "options"],
    setup(props: { name: string; options: Props }) {
        const value = ref(props.options.modelValue as number[]);
        return () =>
            h("div", { id: props.name, style: "inline-size: 240px" }, [
                h(Slider, {
                    "aria-label": props.name,
                    ...props.options,
                    modelValue: value.value,
                    "onUpdate:modelValue": (next?: number[]) => (value.value = next ?? []),
                }, props.name.startsWith("plot")
                    ? { plot: (given: { values: readonly number[] }) => [h("b", { hidden: true }, given.values.join()), ...bars()] }
                    : undefined),
            ]);
    },
};

export function mount(plots = false): void {
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h(
            "div",
            { style: "display: grid; gap: 48px; padding: 48px" },
            (plots
                ? Object.entries(PLOTS).map(([name, props]): [string, Props] => [name, { modelValue: [0, 50, 100], ...props }])
                : Object.entries(SLIDERS)
            ).map(([name, options]) => h(One, { key: name, name, options })),
        ),
    ).mount(host);
}
