<script setup lang="ts">
import {
    computed,
    useAttrs,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
} from "vue";
import { Primitive } from "reka-ui";
import { cn } from "../_shared/class-names";
import { installPress } from "../../composables/motion/engage/engageMarks";
import { DOCK_SEAT_ATTR } from "./constants";

/**
 * <DockControl> is the single dock control, with icon and tab geometry selected by
 * a `shape` discriminant:
 *
 *   • `shape="icon"` (default) — a round icon seat, `--dock-control-size` square
 *     (≥44px on coarse via the density clamp).
 *   • `shape="tab"` — a text seat as wide as its words.
 *
 * ONE FACE, controls/seat.css: a hover, a press and a chosen seat are three depths of one
 * fill in the seat's own capsule, and nothing moves or changes size.
 *
 * A DECLARED SEAT. The host carries `data-glass-dock-seat` (`DOCK_SEAT_ATTR`), so a
 * control seated directly in a dock run is roved by it (atlas G-4, b-ii).
 *
 * Role rides the consumer: an `active` control stamps `aria-pressed` (the
 * AT-selectable semantic) + `data-active` (the CSS hook of the
 * seat's soft fill, controls/mark.css — never a saturated brand hue). A dock built on `useSelectionGroup` threads the
 * role-per-mode (radio/tab/pressed) at the group level.
 */
const props = withDefaults(
    defineProps<{
        /**
         * The control shape — `icon` (default, fixed-square) or `tab` (auto-sized
         * text tab). The fold's ONE axis.
         */
        shape?: "icon" | "tab";
        /** Compact icon variant: auto-sized instead of fixed square (icon shape). */
        compact?: boolean;
        /**
         * Toggle state — a THREE-state discriminant. Unset ⇒ nav mode (no
         * `aria-pressed`); `false` ⇒ off-state toggle (`aria-pressed="false"`);
         * `true` ⇒ on (`aria-pressed="true"` + `data-active`, the seat's soft fill).
         */
        active?: boolean;
        /** Button type (default "button" to prevent form submission). */
        type?: ButtonHTMLAttributes["type"];
        /**
         * Disabled state (the four-state contract). A boundary nav control stays
         * PRESENT-but-disabled — FOCUSABLE via `aria-disabled` (never the native
         * `disabled` stamp that drops it from the tab order), with activation
         * suppressed — so the row geometry holds and AT can still discover it.
         */
        disabled?: boolean;
        // `as` and `asChild` are no props. The host is a button, and a host tag passed
        // through the attributes (`as="a"` with an `href`) still reaches it. `type` stays:
        // value.js passes `type="submit"` (SlugEditLayer.vue).
        class?: HTMLAttributes["class"];
    }>(),
    {
        shape: "icon",
        compact: false,
        // `default: undefined` opts the Boolean `active` OUT of Vue's absent-Boolean
        // false-cast, so an unset `active` stays `undefined` (nav mode) instead of
        // collapsing to `false` and mis-stamping every nav control as an off toggle.
        active: undefined,
        type: "button",
        disabled: false,
    },
);

const isTab = computed(() => props.shape === "tab");

const classes = computed(() =>
    isTab.value
        ? cn("dock-tab-button", props.class)
        : cn(
              "dock-icon-button",
              { "dock-icon-button--compact": props.compact },
              props.class,
          ),
);

// The selectable/disabled-state attributes, spread through `$attrs` so they land on
// the rendered host regardless of the `as`/`as-child` Primitive host.
//   • `active` is a TRI-STATE toggle discriminant: unset ⇒ nav mode (NO
//     `aria-pressed`, so a RouterLink/nav control never mis-announces as an off
//     toggle); `false`/`true` ⇒ `aria-pressed="false"/"true"`. `data-active` (the
//     `[data-active]` glass hook) stays truthy-gated.
//   • `disabled` stamps `aria-disabled` ALONE — never the native `disabled` attr,
//     which would drop a boundary nav control from the tab order. The control stays
//     FOCUSABLE (PRESENT-but-disabled, AT-discoverable); `blockDisabledActivation`
//     suppresses activation since `aria-disabled` does not block events.
const stateAttrs = computed(() => ({
    [DOCK_SEAT_ATTR]: "",
    ...(props.active !== undefined
        ? {
              "aria-pressed": String(props.active),
              ...(props.active ? { "data-active": "" } : {}),
          }
        : {}),
    ...(props.disabled ? { "aria-disabled": "true" } : {}),
}));

// `type` is a <button>-only attribute: a seat whose host tag comes through its attributes
// (`as="a"` with an `href`) keeps its anchor and takes none.
const attrs = useAttrs();
const hostAttrs = computed(() => (attrs.as === undefined || attrs.as === "button" ? { type: props.type } : {}));

installPress();

function blockDisabledActivation(event: MouseEvent): void {
    if (!props.disabled) return;
    event.preventDefault();
    event.stopImmediatePropagation();
}

// The template is SINGLE-ROOT (no leading comment node) so attr
// fall-through + VTU `.attributes()` behave exactly as the retired DockIconButton did.
</script>

<template>
    <Primitive
        as="button"
        :data-engagement="props.active === undefined ? 'pressed' : 'chosen'"
        v-bind="{ ...hostAttrs, ...stateAttrs }"
        :class="classes"
        @click.capture="blockDisabledActivation"
    >
        <slot />
    </Primitive>
</template>
