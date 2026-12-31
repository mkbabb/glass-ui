import type { HTMLAttributes } from "vue";
import type { Motion, Orientation } from "../_shared/axes";
import type { Direction, FormFieldProps } from "../_shared/primitive";

/**
 * `scrubber` is a track with a fill whose capped end is the grip, one disc of the band's
 * height at the minimum (a knob at the end when `knob` is set, and on each end of a range).
 * `spectrum` is the gradient colour-picker recipe, whose ring marks the value on the ramp.
 */
export type SliderVariant = "scrubber" | "spectrum";
export type SliderSize = "sm" | "md" | "lg";

export interface SliderProps extends FormFieldProps {
    modelValue?: number[] | null;
    defaultValue?: number[];
    disabled?: boolean;
    orientation?: Orientation;
    dir?: Direction;
    inverted?: boolean;
    min?: number;
    max?: number;
    step?: number;
    minStepsBetweenThumbs?: number;
    class?: HTMLAttributes["class"];
    variant?: SliderVariant;
    size?: SliderSize;
    /** Decorative checkpoints in the numeric domain; they never snap the value. */
    marks?: readonly number[];
    /**
     * Draw each value the Slider can rest on as a dot, on a thicker band whose length its
     * stops set. `"auto"` does so where `step` cuts the range into 16 stops or fewer, `true`
     * whatever the count, and `"fill"` spreads the stops over the row. A spectrum draws none,
     * and `marks` draws nothing beside them. The `stop` slot puts a mark in a dot's seat,
     * and `word` a word under it (a horizontal Slider's). Off by default; `"auto"` is
     * 12.0.0's default.
     */
    stops?: boolean | "auto" | "fill";
    invalid?: boolean;
    motion?: Motion;
    /**
     * Humane readout for assistive tech — the string a screen reader hears instead of
     * the raw number. Authored per thumb onto `aria-valuetext`; reka mints none.
     */
    valueText?: (value: number, index: number) => string;
    /**
     * Draw a knob at the fill's end. A single value is thumbless by default (the fill's
     * capped end is the grip), and a range draws a knob at each end unless this is
     * `false`. The spectrum always shows its ring.
     */
    knob?: boolean;
    /**
     * While the slider is in use (a press, Tab, a resting mouse), its track floats above
     * the page and its ground grows out of the band round the fill, and the grown ground
     * takes the drag. On by default; `false` keeps the slider at its resting size.
     */
    expand?: boolean;
    /**
     * @deprecated Does nothing: the lens and the frost around a held slider are gone,
     * and the expanded view (`expand`) is the held view. The name leaves in 12.0.0.
     */
    loupe?: boolean;
}
