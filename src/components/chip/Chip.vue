<script setup lang="ts">
import {
    computed,
    type CSSProperties,
    type StyleValue,
    useAttrs,
    watchEffect,
} from "vue";
import { Toggle } from "reka-ui";
import { cn } from "../_shared/class-names";
import { useAccentTone } from "../../composables/color/useAccentTone";
import { chipVariants } from "./chipVariants";
import type { ChipMode, ChipProps } from "./types";
import { installPress } from "../../composables/motion/engage/engageMarks";

defineOptions({ name: "Chip", inheritAttrs: false });

/* `modelValue` ONLY, and the omission of `defaultValue` is the load-bearing half.
 * A bare `modelValue?: boolean | null` compiles to `{ type: [Boolean, null] }` and Vue
 * casts the absent prop to `false`, so reka's `Toggle` read controlled-off and
 * `:default-value` never seeded. Giving `defaultValue` the same treatment is a
 * REGRESSION, not a symmetry: with both undefined, `Toggle` resolves no pressed state
 * at all and Vue omits the attribute, stripping `aria-pressed` from a plain
 * `<Chip mode="selectable">`. One key, measured. */
const props: Readonly<ChipProps> = withDefaults(defineProps<ChipProps>(), {
    modelValue: undefined,
});

const emit = defineEmits<{
    "update:modelValue": [value: boolean];
    remove: [event: MouseEvent];
}>();

const attrs = useAttrs();
/* reka's Toggle holds a boolean and writes `aria-pressed` from it, so some is off to it, a
   press on some emits `true`, and the two attributes are written over its own. */
const some = computed(() => props.modelValue === "indeterminate");
const pressed = computed(() => (props.modelValue === "indeterminate" ? false : props.modelValue));
const mixedAttrs = { "aria-pressed": "mixed", "data-state": "indeterminate" } as const;
const mode = computed<ChipMode>(() => props.mode ?? "static");
const shape = computed(() => props.shape ?? "rounded");
const size = computed(() => props.size ?? "md");
const controlAttrs = computed(() =>
    Object.fromEntries(
        Object.entries(attrs).filter(
            ([key]) =>
                key !== "style" &&
                !/^(role|aria-pressed|data-state|name|required)$/i.test(key),
        ),
    ),
);
/* A static chip claims no control, so a role that names one is dropped; any other role
   passes, as a status chip's `role="status"`. */
const CONTROL_ROLE = /^(button|checkbox|combobox|gridcell|link|menuitem\w*|option|radio|scrollbar|searchbox|slider|spinbutton|switch|tab|textbox|treeitem)$/i;
const staticAttrs = computed(() =>
    Object.fromEntries(
        Object.entries(attrs).filter(
            ([key, value]) =>
                key !== "style" &&
                !/^on/i.test(key) &&
                !(key === "role" && CONTROL_ROLE.test(String(value))) &&
                !/^(tabindex|aria-pressed|data-state|name|required)$/i.test(key),
        ),
    ),
);
const { toneStyle } = useAccentTone(() => props.tone ?? "var(--primary)");
const chipClass = computed(() =>
    cn(
        chipVariants({
            interactive: mode.value === "selectable" || mode.value === "action",
            shape: shape.value,
            size: size.value,
        }),
        props.class,
    ),
);
const chipStyle = computed<CSSProperties | undefined>(() =>
    props.tone === undefined
        ? undefined
        : ({
              ...toneStyle.value,
              "--glass-fill-tint": props.tone,
              "--glass-fill-strength": "var(--chip-glass-strength, 12%)",
          } as CSSProperties),
);
const mergedStyle = computed<StyleValue>(() => [
    chipStyle.value,
    attrs.style as StyleValue,
]);

watchEffect(() => {
    if (props.mode === "removable" && !props.removeLabel?.trim()) {
        throw new TypeError(
            '[Chip] mode="removable" requires a non-empty removeLabel.',
        );
    }
});

installPress();
</script>

<template>
    <Toggle
        data-engagement="chosen"
        v-if="mode === 'selectable'"
        v-bind="some ? { ...controlAttrs, ...mixedAttrs } : controlAttrs"
        :model-value="pressed"
        :default-value="defaultValue"
        :disabled="disabled"
        :class="chipClass"
        :style="mergedStyle"
        :data-mode="mode"
        :data-shape="shape"
        :data-surface="surface"
        @update:model-value="emit('update:modelValue', $event)"
    >
        <svg v-if="sign" class="glass-chip__sign" viewBox="0 0 16 16" aria-hidden="true">
            <path data-sign="none" d="M8 3v10M3 8h10" />
            <path data-sign="some" d="M3 8h10" />
            <path data-sign="all" d="M2.5 8.5 6 12l7.5-8" />
        </svg>
        <slot />
    </Toggle>
    <button
        data-engagement="pressed"
        v-else-if="mode === 'action'"
        v-bind="controlAttrs"
        type="button"
        :disabled="disabled"
        :class="chipClass"
        :style="mergedStyle"
        :data-mode="mode"
        :data-shape="shape"
        :data-surface="surface"
    >
        <slot />
    </button>
    <span
        v-else-if="mode === 'removable'"
        v-bind="staticAttrs"
        :class="chipClass"
        :style="mergedStyle"
        :data-mode="mode"
        :data-shape="shape"
        :data-surface="surface"
        :data-disabled="disabled || undefined"
    >
        <span class="glass-chip__content"><slot /></span>
        <button
            data-engagement="pressed"
            type="button"
            class="glass-chip__remove focus-ring"
            :aria-label="removeLabel"
            :disabled="disabled"
            @click="emit('remove', $event)"
        >
            <span aria-hidden="true">×</span>
        </button>
    </span>
    <span
        v-else
        v-bind="staticAttrs"
        :class="chipClass"
        :style="mergedStyle"
        :data-mode="mode"
        :data-shape="shape"
        :data-surface="surface"
    >
        <slot />
    </span>
</template>
