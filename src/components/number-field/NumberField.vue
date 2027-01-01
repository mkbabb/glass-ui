<script setup lang="ts">
import { NumberFieldRoot, useForwardProps } from "reka-ui";
import { computed, type HTMLAttributes, onScopeDispose, provide, ref, useAttrs } from "vue";
import { heldMark, isDisabled } from "../../composables/motion/engage/engageMarks";
import { cn } from "../_shared/class-names";
import type { ControlSize } from "../_shared/control";
import { useFieldControlState } from "../_shared/field/control";
import { partElement, useFieldsetDisabled, useFieldValue, useFormParticipation } from "../_shared/field/participation";
import type { FormFieldProps, PrimitiveProps } from "../_shared/primitive";
import { numberFieldContextKey } from "./context";

export interface NumberFieldProps extends PrimitiveProps, FormFieldProps {
    modelValue?: number | null;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    formatOptions?: Intl.NumberFormatOptions;
    locale?: string;
    disabled?: boolean;
    readonly?: boolean;
    id?: string;
    /** App-driven invalid state; locale parsing and native form behavior stay Reka-owned. */
    invalid?: boolean;
    /** The one size rung. Threads to the spinbutton and to both steppers. */
    size?: ControlSize;
    class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<NumberFieldProps>(), { size: "md" });
const emits = defineEmits<{
    "update:modelValue": [value: number];
}>();
const attrs = useAttrs();

defineOptions({ inheritAttrs: false });

const delegatedProps = computed(() => {
    const {
        class: _,
        invalid: __,
        size: ___,
        modelValue: ____,
        defaultValue: _____,
        disabled: ______,
        ...delegated
    } = props;
    return delegated;
});

const rootRef = ref();
const host = () => partElement(rootRef.value);
const { value: held, set, initial } = useFieldValue<number>(props, (next) => emits("update:modelValue", next));
const fieldsetDisabled = useFieldsetDisabled(host);
const { invalid } = useFormParticipation<number | null | undefined>({
    host,
    name: () => props.name,
    value: () => held.value,
    initial,
    reset: (next) => set(next as number),
    focus: () => host()?.querySelector<HTMLElement>('[role="spinbutton"]'),
});
const { ariaInvalid, forwardedAttrs } = useFieldControlState(props, attrs, { invalid });
const required = computed(() => props.required === true);
const size = computed(() => props.size);

// `aria-invalid` and `aria-required` are NOT stamped here. This root renders a
// plain `div` with no role, and ARIA validity/requirement states belong on the
// widget that carries the role — the spinbutton. They travel down the context and
// land on NumberFieldInput, which is also the element a screen reader's forms mode
// stops on. The root keeps only the forwarded attrs a caller aimed at it.
const name = computed(() => ({
    "aria-label": attrs["aria-label"] as string | undefined,
    "aria-labelledby": attrs["aria-labelledby"] as string | undefined,
}));
// A pressed step button holds the field until the hand leaves, wherever it leaves, and a
// step that reaches its bound under the hand keeps it. A button with nothing left to step
// is disabled, by itself or by a fieldset, and holds nothing.
const holding = ref(false);
// Heard on the way down, so a page that stops the release still lets go. A `blur` is the
// window's own: on the way down every field's would come too.
const ENDS = [
    ["pointerup", true],
    ["pointercancel", true],
    ["blur", false],
] as const;
function release(): void {
    holding.value = false;
    for (const [type, down] of ENDS) window.removeEventListener(type, release, down);
}
function hold(event: PointerEvent): void {
    if (event.button !== 0 || props.readonly) return;
    if (isDisabled(event.currentTarget as Element)) return;
    holding.value = true;
    for (const [type, down] of ENDS) window.addEventListener(type, release, down);
}
onScopeDispose(() => {
    if (holding.value) release();
});

provide(numberFieldContextKey, { ariaInvalid, required, size, name, hold });

const forwarded = useForwardProps(delegatedProps);
const bindings = computed(() => ({ ...forwarded.value, ...forwardedAttrs.value }));
</script>

<template>
    <NumberFieldRoot
        data-engagement="held"
        :data-held="heldMark(holding)"
        data-slot="number-field"
        ref="rootRef"
        v-bind="bindings"
        :model-value="held"
        :disabled="props.disabled || fieldsetDisabled"
        :class="cn('number-field', props.class)"
        @update:model-value="set"
    >
        <slot />
    </NumberFieldRoot>
</template>

<style src="./styles.css"></style>
