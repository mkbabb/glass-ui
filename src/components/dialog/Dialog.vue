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
     * Where the content grows from and returns to: the control that opened it (the
     * button the reader pressed, taken from its click), or a rect in viewport
     * coordinates. Pass `null` when no control opened it (a link loaded with the dialog
     * open, a history step), and the plate blooms in place. A control is read as the
     * dialog opens and again as it closes, so the plate lands where the control is then;
     * one that has left the page keeps the rect read at the open.
     */
    origin?: DialogOrigin;
}

const props = defineProps<DialogProps>();
const emits = defineEmits<{ "update:open": [value: boolean] }>();

// `origin` is withheld from the forward set. reka's root does not know the prop, so
// forwarding it would drop it into `$attrs` on a component that renders no element of
// its own. The content reads it through the injection instead.
const rootProps = computed(() => {
    const { origin: _origin, ...forwardable } = props;
    return forwardable;
});
provide(DIALOG_ORIGIN, () => props.origin);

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
