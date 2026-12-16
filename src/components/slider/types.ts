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
     * takes the drag. On by default; `false` keeps the slider at its resting size. Off
     * when `loupe` is set.
     */
    expand?: boolean;
    /**
     * Raise the magnifying lens over a horizontal scrubber while it is held, and frost
     * the page around the held control. Off by default: without it a grasp changes
     * nothing outside the control.
     */
    loupe?: boolean;
}
