import type { HTMLAttributes } from "vue";
import type { Surface } from "../_shared/axes";
import type { CheckedState } from "../_shared/selection";
import type { ChipVariants } from "./chipVariants";

export type ChipMode = "static" | "selectable" | "action" | "removable";

interface ChipVisualProps {
    /** Geometry only; never changes semantics. */
    shape?: ChipVariants["shape"];
    size?: ChipVariants["size"];
    tone?: string;
    surface?: Surface;
    class?: HTMLAttributes["class"];
}

export interface StaticChipProps extends ChipVisualProps {
    /** Noninteractive content is the default. */
    mode?: "static";
    modelValue?: never;
    defaultValue?: never;
    disabled?: never;
    sign?: never;
    name?: never;
    required?: never;
    removeLabel?: never;
}

export interface SelectableChipProps extends ChipVisualProps {
    mode: "selectable";
    modelValue?: boolean | null;
    defaultValue?: boolean;
    disabled?: boolean;
    sign?: false;
    name?: never;
    required?: never;
    removeLabel?: never;
}

/** A Chip that stands for a group: none, some or all of it. */
export interface SignedChipProps extends ChipVisualProps {
    mode: "selectable";
    /**
     * A leading seat that is never empty: a plus for none, a minus for some, a tick for
     * all, so neither the word nor the Chip's width moves.
     */
    sign: true;
    /** `"indeterminate"` is some, said as pressed "mixed". Only the site sets it; a press on it emits `true`. */
    modelValue?: CheckedState | null;
    defaultValue?: boolean;
    disabled?: boolean;
    name?: never;
    required?: never;
    removeLabel?: never;
}

export interface ActionChipProps extends ChipVisualProps {
    mode: "action";
    disabled?: boolean;
    sign?: never;
    modelValue?: never;
    defaultValue?: never;
    name?: never;
    required?: never;
    removeLabel?: never;
}

export interface RemovableChipProps extends ChipVisualProps {
    mode: "removable";
    disabled?: boolean;
    /** Accessible name for the sole remove button in removable mode. */
    removeLabel: string;
    sign?: never;
    modelValue?: never;
    defaultValue?: never;
    name?: never;
    required?: never;
}

/** Mode-discriminated semantics; visual axes are shared, behavior is not. */
export type ChipProps =
    | StaticChipProps
    | SelectableChipProps
    | SignedChipProps
    | ActionChipProps
    | RemovableChipProps;
