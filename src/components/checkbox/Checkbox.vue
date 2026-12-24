<script setup lang="ts">
import { Check, Minus } from "@lucide/vue";
import { computed, ref, type HTMLAttributes } from "vue";
import { CheckboxIndicator, CheckboxRoot, useForwardProps } from "reka-ui";
import { type ControlProps, controlStateAttrs } from "../_shared/control";
import { partElement, useFieldsetDisabled, useFieldValue, useFormParticipation } from "../_shared/field/participation";
import type { FormFieldProps, PrimitiveProps } from "../_shared/primitive";
import type { CheckedState, SelectionValue } from "../_shared/selection";
import { installPress } from "../../composables/motion/engage/engageMarks";

installPress();

export interface CheckboxProps extends PrimitiveProps, FormFieldProps, ControlProps {
    modelValue?: CheckedState;
    defaultValue?: CheckedState;
    value?: SelectionValue;
    id?: string;
    class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<CheckboxProps>(), {
    modelValue: undefined,
    defaultValue: undefined,
});
const emit = defineEmits<{
    "update:modelValue": [value: CheckedState];
}>();
const delegatedProps = computed(() => {
    const {
        class: _class,
        invalid: _invalid,
        modelValue: _modelValue,
        defaultValue: _defaultValue,
        disabled: _disabled,
        ...delegated
    } = props;
    return delegated;
});
const forwarded = useForwardProps(delegatedProps);

const rootRef = ref();
const host = () => partElement(rootRef.value);
const { value, set, initial } = useFieldValue<CheckedState>(props, (next) => emit("update:modelValue", next));
const fieldsetDisabled = useFieldsetDisabled(host);
const { invalid } = useFormParticipation<CheckedState>({
    host,
    name: () => props.name,
    value: () => value.value ?? false,
    initial: () => initial() ?? false,
    reset: set,
});
</script>

<template>
    <!-- The host is the SEAT and it is IN FLOW: `.control-bit` sizes it to the 44px
         target with margin box == border box, so `getBoundingClientRect` reads what
         the pointer actually hits. The absolutely-positioned `.checkbox__seat` span
         it replaces bled 14px past a 16px box in every direction and made the rect
         lie. `invalid` is stamped by the ONE shared grammar; `state` is Reka's. -->
    <CheckboxRoot
        data-engagement="chosen"
        v-slot="{ state }"
        ref="rootRef"
        v-bind="{ ...forwarded, ...controlStateAttrs(props.invalid || invalid) }"
        :model-value="value"
        :disabled="props.disabled || fieldsetDisabled"
        data-slot="checkbox"
        class="checkbox control-bit tap-squish"
        :class="props.class"
        @update:model-value="set($event as CheckedState)"
    >
        <span class="control-bit__face" aria-hidden="true">
            <!-- FORCE-MOUNTED (D4): the indicator used to mount ON state, so the
                 only checked-state motion in the whole triad was a fill cross-fade.
                 A node that does not exist cannot be transitioned. The Check/Minus
                 `v-if` INSIDE it is content, not entrance, and stays (ADJ-6). -->
            <CheckboxIndicator force-mount class="control-bit__mark" aria-hidden="true">
                <slot :state="state">
                    <Minus v-if="state === 'indeterminate'" :size="12" :stroke-width="3" />
                    <Check v-else :size="12" :stroke-width="3" />
                </slot>
            </CheckboxIndicator>
        </span>
    </CheckboxRoot>
</template>

<style src="./styles.css"></style>
