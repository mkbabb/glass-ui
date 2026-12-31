<script lang="ts">
import type { Direction, FormFieldProps } from "../_shared/primitive";
import type { SelectionValue } from "../_shared/selection";

export interface SelectProps extends FormFieldProps {
    modelValue?: SelectionValue;
    defaultValue?: SelectionValue;
    open?: boolean;
    defaultOpen?: boolean;
    nullableValue?: string;
    dir?: Direction;
    autocomplete?: string;
    disabled?: boolean;
    /**
     * Grow from the field: the list lies over it with the chosen option where the value stood,
     * and goes back into it. A phone's sheet does not grow.
     */
    grow?: boolean;
}

export interface SelectEmits {
    "update:modelValue": [value: SelectionValue];
    "update:open": [value: boolean];
}
</script>

<script setup lang="ts">
import { computed } from "vue";
import { SelectRoot as RekaSelectRoot, useForwardProps } from "reka-ui";
import { isSelectionValue } from "../_shared/selection";
import { provideGrow } from "../_shared/overlay/grow";
import { provideSelectOpenInput } from "./openInput";

defineOptions({ name: "Select", inheritAttrs: false });

const props = defineProps<SelectProps>();
const emit = defineEmits<SelectEmits>();
const forwarded = useForwardProps(
    computed(() => {
        const { grow: _grow, ...delegated } = props;
        return delegated;
    }),
);
provideSelectOpenInput();
provideGrow(() => props.grow ?? false);

function updateModelValue(value: unknown): void {
    if (!isSelectionValue(value)) {
        throw new TypeError("[glass-ui] Select received a non-scalar value.");
    }
    emit("update:modelValue", value);
}
</script>

<template>
    <RekaSelectRoot
        data-slot="select"
        v-bind="forwarded"
        @update:model-value="updateModelValue"
        @update:open="emit('update:open', $event)"
    >
        <slot />
    </RekaSelectRoot>
</template>
