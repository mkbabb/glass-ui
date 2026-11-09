<script setup lang="ts">
import { computed, inject, useAttrs } from "vue";
import { Search } from "@lucide/vue";
import { ComboboxInput as RekaComboboxInput } from "reka-ui";
import { cn } from "../_shared/class-names";
import { fixedHostAttrs } from "../_shared/primitive";
import type {
    ComboboxInputEmits,
    ComboboxInputProps,
} from "../_shared/selection";
import { COMMAND_INPUT_REGISTER } from "./register";

defineOptions({ name: "CommandInput", inheritAttrs: false });

const props = defineProps<ComboboxInputProps>();
const emit = defineEmits<ComboboxInputEmits>();
const attrs = useAttrs();
/* Inline unless a dialog hosts it (register.ts). The field arm composes the shared
 * control register the Select trigger wears, so one drawer has one field style. */
const register = inject(COMMAND_INPUT_REGISTER, "field");
const forwardedAttrs = computed(() => ({
    ...fixedHostAttrs(attrs),
    placeholder: props.placeholder,
}));
</script>

<template>
    <!-- The input rides the shared coarse-pointer 44px floor (`data-control-target`,
       utilities/responsive.css), as SelectTrigger does (design pass 2, P2-filters-46). -->
    <div
        data-slot="command-input-wrapper"
        :data-register="register"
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
            data-control-target
            :model-value="props.modelValue"
            :auto-focus="props.autoFocus"
            :disabled="props.disabled"
            :class="cn('command__input', props.class)"
            @update:model-value="emit('update:modelValue', $event)"
        />
    </div>
</template>
