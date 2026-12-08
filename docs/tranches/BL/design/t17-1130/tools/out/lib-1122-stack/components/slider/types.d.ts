import type { HTMLAttributes } from "vue";
import type { Motion, Orientation } from "../_shared/axes.js";
import type { Direction, FormFieldProps } from "../_shared/primitive.js";
/**
 * `scrubber` is the continuous-cylinder recipe — one glass segment with a disc thumb
 * inscribed in its leading end, never narrower than that disc. `spectrum` is the gradient colour-picker
 * recipe with a visible slim squircle handle.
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
     * Raise the magnifying lens over a horizontal scrubber while it is held, and frost
     * the page around the held control. Off by default: without it a grasp changes
     * nothing outside the control.
     */
    loupe?: boolean;
}
