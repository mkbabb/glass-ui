import type { HTMLAttributes } from "vue";
import type { Surface } from "../_shared/axes";
import type { DialogProps } from "../dialog/Dialog.vue";
import type { DialogScrim } from "../dialog/DialogContent.vue";
import type { ComboboxValue } from "../_shared/selection";

export interface CommandProps {
    modelValue?: ComboboxValue;
    /** Controlled disclosure. Leave unset and the palette owns its own state. */
    open?: boolean;
    /** Initial disclosure for the uncontrolled arm. An inline palette shows its
     *  list, so this is `true` — but as a starting value reka can move off, never
     *  the pinned literal `open` used to be. */
    defaultOpen?: boolean;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
}

export interface CommandEmits {
    "update:modelValue": [value: ComboboxValue];
    "update:open": [value: boolean];
}

export interface CommandDialogProps extends DialogProps {
    surface?: Surface;
    /** How heavily the scrim dims the page behind the palette. */
    scrim?: DialogScrim;
    modelValue?: ComboboxValue;
}

export interface CommandDialogEmits {
    "update:open": [value: boolean];
    "update:modelValue": [value: ComboboxValue];
    /** The dialog's exit has finished, once per close (the dialog's own `leave-finished`). */
    leaveFinished: [];
}

export interface CommandListProps {
    class?: HTMLAttributes["class"];
    surface?: Surface;
}
