<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
    HoverCardRoot as RekaHoverCardRoot,
    PopoverRoot as RekaPopoverRoot,
} from "reka-ui";
import { useHydrating } from "../../composables/dom/useHydrating";
import type { Trigger } from "../_shared/axes";
import { useDockParticipation } from "../_shared/overlay";
import { provideGrow } from "../_shared/overlay/grow";
import type { OriginSource } from "../_shared/overlay/origin";
import { providePopoverUnion } from "./popoverContext";
import { installPress } from "../../composables/motion/engage/engageMarks";

export type PopoverTriggerMode = Extract<Trigger, "click" | "hover">;

export interface PopoverProps {
    /** Controlled visibility. */
    open?: boolean;
    /** Initial visibility for an uncontrolled popover. */
    defaultOpen?: boolean;
    /** Click command or pointer-adaptive hover preview. */
    trigger?: PopoverTriggerMode;
    /** Delay before a fine-pointer hover preview opens, in milliseconds. */
    openDelay?: number;
    /** Delay before a fine-pointer hover preview closes, in milliseconds. */
    closeDelay?: number;
    /** Hold an ancestor GlassDock open while this surface is visible. */
    keepDockOpen?: boolean;
    /**
     * THE A11Y AXIS — one fact, and the consequences that actually derive from
     * it.
     *
     * `false` (default): non-modal. Focus is never trapped and, with a mouse, the
     * page behind stays operable. On touch an open click popover holds the page still
     * (`useOverlayOutside`). `true`: modal while open — focus held in the plate, outside
     * pointers taken, the page behind inert — and the content stamps `aria-modal`
     * exactly then, because that is the one attribute this axis can enforce. The hold
     * lifts at the close, so the page is live while it leaves. Either way, on touch a
     * tap beside the popover closes it without pressing the page, as beside an iPhone's
     * popover.
     *
     * THE ROLE IS NOT ON THIS AXIS. The click arm keeps reka's `role="dialog"`
     * whether or not it is modal (`PopoverContent` writes it in its own
     * template, after `$attrs`, so nothing here could override it), and
     * `role="group"` belongs to the hover arm alone. A hover preview is never
     * modal by construction and ignores this prop.
     *
     * There used to be NO way to reach the modal state at all: `modal` never
     * reached `PopoverRoot`, and the content stripped `role`/`aria-modal` off
     * `$attrs` on the way past.
     */
    modal?: boolean;
    /**
     * Grow from what was pressed: the plate lies over the glass that holds its trigger, corner
     * on corner, and that glass is the plate; closed, it goes back into it. `side` on the
     * content is the way it grows and `align` the corner it shares; the two offsets are not
     * read, and a dock around the trigger is held open. A hover preview does not grow.
     */
    grow?: boolean;
    /**
     * What the popover grows from and goes back into, in place of its trigger and with `grow` or
     * without: an element, a rect in viewport coordinates, or a function that finds either. It
     * still opens where its trigger or its anchor places it. It is read at the open and again at
     * the close. The element is kept away while the plate covers the whole of it, and stays where
     * it is when the plate rests beside it. One that is out of view leaves the popover to fade where it
     * stands. `null` says nothing on the page opened it: a fade in place. A hover preview does not grow.
     */
    origin?: OriginSource;
}

export interface PopoverEmits {
    "update:open": [value: boolean];
}

defineOptions({ name: "Popover", inheritAttrs: false });

const props = withDefaults(defineProps<PopoverProps>(), {
    open: undefined,
    defaultOpen: false,
    trigger: "click",
    openDelay: 250,
    closeDelay: 150,
    keepDockOpen: false,
    modal: false,
    grow: false,
});
const emit = defineEmits<PopoverEmits>();
defineSlots<{ default?: () => unknown }>();

const localOpen = ref(props.open ?? props.defaultOpen);
watch(
    () => props.open,
    (next) => {
        if (next !== undefined) localOpen.value = next;
    },
);
const resolvedOpen = computed(() => props.open ?? localOpen.value);

function updateOpen(next: boolean): void {
    if (props.open === undefined) localOpen.value = next;
    emit("update:open", next);
}

const isCoarsePointer =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
const hydrating = useHydrating();
const usesHoverRoot = computed(
    () => props.trigger === "hover" && (hydrating.value || !isCoarsePointer),
);

provideGrow(
    () => props.grow && !usesHoverRoot.value,
    () => (usesHoverRoot.value ? undefined : props.origin),
);
providePopoverUnion({ usesHoverRoot, modal: computed(() => props.modal) });

/* THE KEEP-OPEN TOKEN IS THE CONTRACT'S, not this component's. What stood here
   was the fourth hand-rolled copy of the same six lines — a local `isHeld`, a
   guarded acquire, a guarded release, and a `onScopeDispose` that had to
   remember. `useDockParticipation` owns the discipline once, for all four
   holders, and takes the condition declaratively so the watch disappears too. */
/* A popover a dock seat opened closes when that dock collapses (O-102 (3)). The
   collapse owns the WHEN; the root owns the HOW, because the root is the one place
   that holds the open state for both arms, controlled and uncontrolled alike. */
useDockParticipation({
    hold: () => resolvedOpen.value && (props.keepDockOpen || props.grow || props.origin != null),
    close: () => {
        if (resolvedOpen.value) updateOpen(false);
    },
});

installPress();
</script>

<template>
    <RekaHoverCardRoot
        v-if="usesHoverRoot"
        data-slot="popover"
        :open="resolvedOpen"
        :open-delay="openDelay"
        :close-delay="closeDelay"
        @update:open="updateOpen"
    >
        <slot />
    </RekaHoverCardRoot>

    <!-- reka's root is non-modal for both: its modal arm holds the page until the
       content unmounts, its leave included. The content holds it while a modal
       popover is open and lets go at the close (`PopoverContent.vue`). Announcing
       a modal the layer does not enforce is worse than not offering one. -->
    <RekaPopoverRoot
        v-else
        data-slot="popover"
        :open="resolvedOpen"
        @update:open="updateOpen"
    >
        <slot />
    </RekaPopoverRoot>
</template>
