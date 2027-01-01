<script setup lang="ts">
import {
    computed,
    type CSSProperties,
    nextTick,
    ref,
    type StyleValue,
    useAttrs,
    watchEffect,
} from "vue";
import { Toggle } from "reka-ui";
import { cn } from "../_shared/class-names";
import { useAccentTone } from "../../composables/color/useAccentTone";
import { chipVariants } from "./chipVariants";
import type { ChipProps } from "./types";
import { installPress } from "../../composables/motion/engage/engageMarks";

defineOptions({ name: "Chip", inheritAttrs: false });

/* `modelValue` ONLY, and the omission of `defaultValue` is the load-bearing half.
 * A bare `modelValue?: boolean | null` compiles to `{ type: [Boolean, null] }` and Vue
 * casts the absent prop to `false`, so reka's `Toggle` read controlled-off and
 * `:default-value` never seeded. Giving `defaultValue` the same treatment is a
 * REGRESSION, not a symmetry: with both undefined, `Toggle` resolves no pressed state
 * at all and Vue omits the attribute, stripping `aria-pressed` from a plain
 * `<Chip selectable>`. One key, measured.
 *
 * The default is written in the destructure because `withDefaults` over this union loses its
 * types: the component's props were then `Record<string, any>`, and no page's Chip was
 * checked. */
const { modelValue = undefined, ...props } = defineProps<ChipProps>();

const emit = defineEmits<{
    "update:modelValue": [value: boolean];
    remove: [event: MouseEvent];
}>();

const attrs = useAttrs();
/* reka's Toggle holds a boolean and writes `aria-pressed` from it, so some is off to it, a
   press on some emits `true`, and the two attributes are written over its own. */
const some = computed(() => modelValue === "indeterminate");
const held = computed(() => (modelValue === "indeterminate" ? false : modelValue));
const mixedAttrs = { "aria-pressed": "mixed", "data-state": "indeterminate" } as const;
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
            interactive: props.selectable || props.action,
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

/* A chip that is both selected and removed is two controls side by side, so its root is
 * no button: the root carries the state its toggle holds, for the paint. */
const pressed = ref(props.defaultValue ?? false);
const on = computed(() =>
    modelValue === undefined ? pressed.value : modelValue === true,
);
function select(value: boolean): void {
    pressed.value = value;
    emit("update:modelValue", value);
}

/* The chip owns its leave: it fades and shrinks, then says `remove`, so the list that
 * drops it on that event drops a chip already gone. A list that waits on a route or a
 * store has a moment to answer; a chip it still keeps then comes back. */
const RETURN_MS = 250;
const root = ref<HTMLElement | null>(null);
const leaving = ref(false);
async function remove(event: MouseEvent): Promise<void> {
    const el = root.value;
    if (leaving.value || !el) return;
    leaving.value = true;
    await nextTick();
    const fade = el
        .getAnimations?.()
        .filter((a) => (a as CSSTransition).transitionProperty === "opacity");
    // With no fade to wait for, it says so in this same tick.
    if (fade?.length) await Promise.allSettled(fade.map((a) => a.finished));
    if (!root.value) return;
    emit("remove", event);
    await new Promise((resolve) => setTimeout(resolve, RETURN_MS));
    leaving.value = false;
}

watchEffect(() => {
    if (props.removable && !String(props.removeLabel ?? "").trim()) {
        throw new TypeError("[Chip] removable requires a non-empty removeLabel.");
    }
});

installPress();
</script>

<template>
    <span
        v-if="removable"
        ref="root"
        v-bind="selectable ? undefined : staticAttrs"
        :class="chipClass"
        :style="mergedStyle"
        data-removable=""
        :data-selectable="selectable ? '' : undefined"
        :data-state="selectable ? (on ? 'on' : 'off') : undefined"
        :data-shape="shape"
        :data-surface="surface"
        :data-disabled="disabled || undefined"
        :data-leaving="leaving ? '' : undefined"
    >
        <Toggle
            v-if="selectable"
            v-bind="controlAttrs"
            data-engagement="chosen"
            class="glass-chip__content glass-chip__toggle"
            :model-value="on"
            :disabled="disabled"
            @update:model-value="select"
        >
            <slot />
        </Toggle>
        <span v-else class="glass-chip__content"><slot /></span>
        <button
            type="button"
            data-engagement="pressed"
            class="glass-chip__remove focus-ring"
            :aria-label="removeLabel"
            :disabled="disabled"
            @click="remove"
        >
            <span aria-hidden="true">×</span>
        </button>
    </span>
    <Toggle
        v-else-if="selectable"
        data-engagement="chosen"
        v-bind="some ? { ...controlAttrs, ...mixedAttrs } : controlAttrs"
        :model-value="held"
        :default-value="defaultValue"
        :disabled="disabled"
        :class="chipClass"
        :style="mergedStyle"
        data-selectable=""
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
        v-else-if="action"
        data-engagement="pressed"
        v-bind="controlAttrs"
        type="button"
        :disabled="disabled"
        :class="chipClass"
        :style="mergedStyle"
        data-action=""
        :data-shape="shape"
        :data-surface="surface"
    >
        <slot />
    </button>
    <span
        v-else
        v-bind="staticAttrs"
        :class="chipClass"
        :style="mergedStyle"
        :data-shape="shape"
        :data-surface="surface"
    >
        <slot />
    </span>
</template>
