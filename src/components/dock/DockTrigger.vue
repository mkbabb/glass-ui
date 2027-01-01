<script setup lang="ts">
import { computed, h, type FunctionalComponent, type HTMLAttributes } from "vue";
import {
    injectDropdownMenuRootContext,
    injectSelectRootContext,
    SelectTrigger,
    SelectIcon,
    PopoverTrigger,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import DisclosureChevron from "../_shared/disclosure/DisclosureChevron.vue";
import DropdownMenuTrigger from "../menu/DropdownMenuTrigger.vue";
import { injectSelectOpenInput } from "../select/openInput";
import { installPress } from "../../composables/motion/engage/engageMarks";
import { DOCK_SEAT_ATTR } from "./constants";

/**
 * <DockTrigger> — the ONE dock overlay trigger (folds
 * `DockSelectTrigger` / `DockDropdownTrigger` / `DockPopoverTrigger` onto the one
 * shared `.dock-trigger` recipe). The three were already byte-identical geometry +
 * style + baseline alignment (the unified family); this collapses
 * them to ONE component with a `for` discriminant selecting the reka trigger it
 * hosts:
 *
 *   • `for="select"`   → reka `SelectTrigger` + the built-in trailing chevron;
 *   • `for="dropdown"` → reka `DropdownMenuTrigger`;
 *   • `for="popover"`  → reka `PopoverTrigger`.
 *
 * The hover-scale is OFF across the family (dock-controls/triggers.css) so
 * portaled content anchors smoothly to the trigger. Label policy is native — the
 * greenfield trigger clamps its own label (the retired `clampLabel` prop's
 * disposition, decided-terminal: label-clamp is a native trigger concern). Reka's
 * props (`disabled`/…) fall through via `$attrs`; the host is always `SeatHost`'s
 * `<button>`.
 *
 * A DECLARED SEAT. Every arm carries `data-glass-dock-seat` (`DOCK_SEAT_ATTR`), so a
 * trigger seated directly in a dock run is roved by it (atlas G-4, b-ii). A declared
 * seat stays focusable, so every arm renders its host through `SeatHost`, which maps
 * the `disabled` reka hands it (the trigger's own, or a disabled `Select` root's) to
 * `aria-disabled`, as `<DockControl>` does, never the native attribute: a native
 * `disabled` seat that held the run's stop would take every seat out of the Tab order,
 * and one mid-run would stop the arrows at it.
 */
defineOptions({ inheritAttrs: false });
installPress();

const props = withDefaults(
    defineProps<{
        /** Which overlay this trigger opens. */
        for?: "select" | "dropdown" | "popover";
        class?: HTMLAttributes["class"];
    }>(),
    { for: "select" },
);

const seat = { [DOCK_SEAT_ATTR]: "" };

/* rings 139 (11.2.1): the select arm records how its list was opened, as the Select's own
 * trigger does, so a list opened by a pointer shows its highlight without the keyboard ring. */
const openInput = injectSelectOpenInput();

/**
 * The trigger's `<button>`, under each reka trigger's `as-child`. reka's own guards keep
 * a disabled select and menu shut (they read the state, not the attribute); the click
 * block covers the popover arm, whose reka trigger has no disabled state.
 */
function blockDisabledActivation(event: MouseEvent): void {
    event.preventDefault();
    event.stopImmediatePropagation();
}

const SeatHost: FunctionalComponent = (_, { attrs, slots }) => {
    const { disabled, ...rest } = attrs;
    const off = disabled != null && disabled !== false;
    return h(
        "button",
        {
            ...rest,
            type: rest.type ?? "button",
            ...(off
                ? { "aria-disabled": "true", onClickCapture: blockDisabledActivation }
                : {}),
        },
        slots.default?.(),
    );
};
SeatHost.inheritAttrs = false;

/* A touch press on an open Select's trigger closes it. reka's trigger cancels a touch
   pointerdown, and its outside dismissal waits for the click the press ends in, which WebKit
   does not send after the cancelled press, so a second tap left the list open
   there. The close runs after reka's own pointerup, which asks to open. The select arm's
   chevron reads the same root for the list's state. */
const select = props.for === "select" ? injectSelectRootContext(null) : null;
/* A dropdown seat in a run draws its chevron after its word, as a select's does (seat.css). */
const menu = props.for === "dropdown" ? injectDropdownMenuRootContext(null) : null;
let closeOnUp = false;
function onSelectPointerdown(event: PointerEvent): void {
    openInput?.mark("pointer");
    closeOnUp = event.pointerType === "touch" && !!select?.open.value;
}
function onSelectPointerup(event: PointerEvent): void {
    if (closeOnUp && event.pointerType === "touch") queueMicrotask(() => select?.onOpenChange(false));
    closeOnUp = false;
}

const triggerClass = computed(() =>
    cn(
        "dock-trigger",
        props.for === "select" && "dock-select-trigger",
        props.for !== "select" && "dock-dropdown-trigger",
        props.class,
    ),
);
</script>

<template>
    <SelectTrigger
        v-if="props.for === 'select'"
        v-bind="{ ...$attrs, ...seat }"
        as-child
        data-engagement="disclosed"
        :class="triggerClass"
        @pointerdown="onSelectPointerdown"
        @pointerup="onSelectPointerup"
        @keydown="openInput?.mark('keyboard')"
    >
        <SeatHost>
            <slot />
            <SelectIcon as-child>
                <slot name="icon">
                    <DisclosureChevron
                        class="dock-select-trigger__chevron"
                        :open="select?.open.value ?? false"
                    />
                </slot>
            </SelectIcon>
        </SeatHost>
    </SelectTrigger>

    <DropdownMenuTrigger
        v-else-if="props.for === 'dropdown'"
        v-bind="{ ...$attrs, ...seat }"
        as-child
        data-engagement="disclosed"
        action="pointerdown"
        :class="triggerClass"
    >
        <SeatHost>
            <slot />
            <DisclosureChevron class="dock-select-trigger__chevron" :open="menu?.open.value ?? false" />
        </SeatHost>
    </DropdownMenuTrigger>

    <PopoverTrigger
        v-else
        v-bind="{ ...$attrs, ...seat }"
        as-child
        data-engagement="disclosed"
        :class="triggerClass"
    >
        <SeatHost><slot /></SeatHost>
    </PopoverTrigger>
</template>
