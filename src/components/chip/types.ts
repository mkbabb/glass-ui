import type { HTMLAttributes } from "vue";
import type { Surface } from "../_shared/axes";
import type { ChipVariants } from "./chipVariants";

interface ChipVisualProps {
    /** Geometry only; never changes semantics. */
    shape?: ChipVariants["shape"];
    size?: ChipVariants["size"];
    tone?: string;
    surface?: Surface;
    class?: HTMLAttributes["class"];
    name?: never;
    required?: never;
}

/** Noninteractive content, the default. */
export interface StaticChipProps extends ChipVisualProps {
    selectable?: false;
    removable?: false;
    action?: false;
    modelValue?: never;
    defaultValue?: never;
    disabled?: never;
    removeLabel?: never;
}

/** A chip that is pressed on and off. */
export interface SelectableChipProps extends ChipVisualProps {
    selectable: true;
    removable?: false;
    action?: false;
    modelValue?: boolean | null;
    defaultValue?: boolean;
    disabled?: boolean;
    removeLabel?: never;
}

/** A chip that is pressed on and off, with a remove button beside its label. */
export interface SelectableRemovableChipProps extends ChipVisualProps {
    selectable: true;
    removable: true;
    action?: false;
    modelValue?: boolean | null;
    defaultValue?: boolean;
    disabled?: boolean;
    /** Accessible name for the remove button. */
    removeLabel: string;
}

/** A chip that runs something: a button. */
export interface ActionChipProps extends ChipVisualProps {
    action: true;
    selectable?: false;
    removable?: false;
    disabled?: boolean;
    modelValue?: never;
    defaultValue?: never;
    removeLabel?: never;
}

/** Static content with a remove button. */
export interface RemovableChipProps extends ChipVisualProps {
    removable: true;
    selectable?: false;
    action?: false;
    disabled?: boolean;
    /** Accessible name for the remove button. */
    removeLabel: string;
    modelValue?: never;
    defaultValue?: never;
}

/** What a chip does, as booleans. `selectable` and `removable` go together; `action` stands alone. */
export type ChipProps =
    | StaticChipProps
    | SelectableChipProps
    | SelectableRemovableChipProps
    | ActionChipProps
    | RemovableChipProps;
