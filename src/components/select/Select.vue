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
     * and goes back into it. A phone's sheet does not grow. A field in a dock grows with
     * nothing written, unless this is `false`.
     */
    grow?: boolean;
}

export interface SelectEmits {
    "update:modelValue": [value: SelectionValue];
    "update:open": [value: boolean];
}
</script>

<script setup lang="ts">
import { computed, watch } from "vue";
import { SelectRoot as RekaSelectRoot, useForwardProps } from "reka-ui";
import { useFieldsetDisabled, useFieldValue, useFormParticipation } from "../_shared/field/participation";
import { useDirection } from "../../composables/dom/useDirection";
import { isSelectionValue } from "../_shared/selection";
import { provideGrow } from "../_shared/overlay/grow";
import { provideSelectOpenInput } from "./openInput";
import { installPress } from "../../composables/motion/engage/engageMarks";

defineOptions({ name: "Select", inheritAttrs: false });

const props = withDefaults(defineProps<SelectProps>(), { grow: undefined });
const emit = defineEmits<SelectEmits>();
const delegatedProps = computed(() => {
    const {
        modelValue: _modelValue,
        defaultValue: _defaultValue,
        disabled: _disabled,
        grow: _grow,
        ...delegated
    } = props;
    return delegated;
});
const forwarded = useForwardProps(delegatedProps);
const field = provideSelectOpenInput();
provideGrow(() => props.grow);

const host = () => field.trigger.value;
const { value: chosen, set, initial } = useFieldValue<SelectionValue>(props, (next) => emit("update:modelValue", next));
const fieldsetDisabled = useFieldsetDisabled(host);
const { invalid } = useFormParticipation<SelectionValue | null | undefined>({
    host,
    name: () => props.name,
    value: () => chosen.value,
    initial,
    reset: (next) => set(next as SelectionValue),
});
watch(invalid, (next) => (field.invalid.value = next));
const direction = useDirection();

function updateModelValue(value: unknown): void {
    if (!isSelectionValue(value)) {
        throw new TypeError("[glass-ui] Select received a non-scalar value.");
    }
    set(value);
}

installPress();
</script>

<template>
    <RekaSelectRoot
        data-slot="select"
        v-bind="forwarded"
        :model-value="chosen"
        :disabled="props.disabled || fieldsetDisabled"
        :dir="props.dir ?? direction"
        @update:model-value="updateModelValue"
        @update:open="emit('update:open', $event)"
    >
        <slot />
    </RekaSelectRoot>
</template>
