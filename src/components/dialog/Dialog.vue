<script setup lang="ts">
import { computed, provide } from "vue";
import { DialogRoot, useForwardPropsEmits } from "reka-ui";
import { provideDialogModal, useInShadow } from "../_shared/overlay/shadow-modal";
import { DIALOG_ORIGIN, type DialogOrigin } from "./origin";

export interface DialogProps {
    open?: boolean;
    defaultOpen?: boolean;
    modal?: boolean;
    unmountOnHide?: boolean;
    /**
     * What the content grows from and goes back into: the row, the card or the control that
     * was pressed, a rect in viewport coordinates, or a function that finds either. It is read
     * at the open and again at the close, so a function finds a row the page has drawn anew.
     * It is kept away while the plate is out. One that is gone or out of view at the close
     * leaves the plate to fade where it stands. `null` says nothing on the page opened it: a
     * fade in place.
     */
    origin?: DialogOrigin;
    /** Grow from the dialog's own trigger, and go back into it. `origin` wins over it. */
    grow?: boolean;
}

const props = defineProps<DialogProps>();
const emits = defineEmits<{ "update:open": [value: boolean] }>();

// `origin` and `grow` are withheld from the forward set. reka's root does not know them, so
// forwarding them would drop them into `$attrs` on a component that renders no element of
// its own. The content reads them through the injection instead.
const rootProps = computed(() => {
    const { origin: _origin, grow: _grow, ...forwardable } = props;
    return forwardable;
});
provide(DIALOG_ORIGIN, { origin: () => props.origin, grow: () => props.grow });

const forwarded = useForwardPropsEmits(rootProps, emits);

// reka's modal content cannot hide a page from inside a shadow root (`shadow-modal.ts`): there
// reka gets a non-modal dialog and the content holds the page itself.
const modal = computed(() => (forwarded.value as { modal?: boolean }).modal ?? true);
provideDialogModal(modal);
const inShadow = useInShadow();
const rootBindings = computed(() => ({ ...forwarded.value, modal: modal.value && !inShadow.value }));
</script>

<template>
    <DialogRoot data-slot="dialog" v-bind="rootBindings">
        <slot />
    </DialogRoot>
</template>
