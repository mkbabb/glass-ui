<script setup lang="ts">
import { computed, inject, onBeforeUnmount, useAttrs, useId, watch } from "vue";
import { Search } from "@lucide/vue";
import { ComboboxInput as RekaComboboxInput, injectComboboxRootContext, injectDialogRootContext } from "reka-ui";
import { cn } from "../_shared/class-names";
import { fixedHostAttrs } from "../_shared/primitive";
import type {
    ComboboxInputEmits,
    ComboboxInputProps,
} from "../_shared/selection";
import { COMMAND_INPUT_REGISTER } from "./register";
import { useCommandRanker } from "./rank";

defineOptions({ name: "CommandInput", inheritAttrs: false });

const props = defineProps<ComboboxInputProps>();
const emit = defineEmits<ComboboxInputEmits>();
const attrs = useAttrs();
/* A field unless a dialog hosts it (register.ts). The field composes the control register
 * the Select trigger wears, so a finder and a select in one drawer are one field style. */
const register = inject(COMMAND_INPUT_REGISTER, "field");
const forwardedAttrs = computed(() => ({
    ...fixedHostAttrs(attrs),
    placeholder: props.placeholder,
}));

/* The field names the list it drives (`aria-controls`) from its first render. reka makes the
   list's id as the list mounts, after the field has drawn, and tells the field nothing. */
const comboboxRoot = injectComboboxRootContext(null);
if (comboboxRoot) comboboxRoot.contentId ||= `command-list-${useId()}`;

/* A palette inside a dialog keeps its query through the dialog's exit. reka writes the
   query as the palette closes (a pick writes the picked value, and every close resets
   it), so rows that follow the query would change while the plate fades. Once the dialog
   it sits in has closed, those writes wait: the query clears when the exit has finished
   and the input leaves with the plate, and a dialog reopened before then keeps the query
   it had. */
/* While the palette ranks a query its rows are laid out by rank, out of DOM order, so the
   arrow keys walk them by rank here, before reka's own walk of the DOM. */
const ranker = useCommandRanker();
function step(event: KeyboardEvent): void {
    if (event.isComposing || !ranker?.step(event)) return;
    event.preventDefault();
    event.stopPropagation();
}

const dialogRoot = injectDialogRootContext(null);
const leaving = computed(() => (dialogRoot ? !dialogRoot.open.value : false));
let held = false;
function update(value: string): void {
    if (leaving.value) held = true;
    else emit("update:modelValue", value);
}
watch(leaving, (now) => {
    if (!now) held = false;
});
onBeforeUnmount(() => {
    if (held) emit("update:modelValue", "");
});
</script>

<template>
    <div
        data-slot="command-input-wrapper"
        :data-register="register"
        @keydown.capture="step"
        :class="
            cn(
                'command__input-wrapper',
                register === 'field' && 'control-surface glass-control-edge',
            )
        "
    >
        <Search class="command__input-icon" aria-hidden="true" />
        <RekaComboboxInput
            v-bind="forwardedAttrs"
            data-slot="command-input"
            :model-value="props.modelValue"
            :auto-focus="props.autoFocus"
            :disabled="props.disabled"
            :class="cn('command__input', props.class)"
            @update:model-value="update"
        />
    </div>
</template>
