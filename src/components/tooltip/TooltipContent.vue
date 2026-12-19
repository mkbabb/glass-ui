<script setup lang="ts">
import { computed, ref, useAttrs, type HTMLAttributes } from "vue";
import { unrefElement } from "@vueuse/core";
import {
    TooltipContent as RekaTooltipContent,
    TooltipPortal as RekaTooltipPortal,
    injectTooltipRootContext,
} from "reka-ui";
import {
    overlayContentAttrs,
    useDockParticipation,
    useLayerEscape,
    useLeaveFinished,
    type FloatingPlacementProps,
    type FloatingSide,
} from "../_shared/overlay";
import type { PopoverVirtualElement } from "../popover";

export interface TooltipContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
    /**
     * How far the hint keeps from the screen's edges, in px: one number for every edge, or
     * one per side. Default 16, the edge a menu, a select and a popover keep.
     */
    collisionPadding?: number | Partial<Record<FloatingSide, number>>;
    /**
     * Place the hint against this instead of its trigger: an element, or a virtual element
     * whose `getBoundingClientRect()` gives the point or box it names (a chart's datum, a
     * map's place). Side, align and the edge work as they do on a trigger. To move it, pass
     * a new object. Open it with `v-model:open` on `<Tooltip>`; no `TooltipTrigger` is needed.
     */
    reference?: Element | PopoverVirtualElement;
}

export interface TooltipContentEmits {
    escapeKeyDown: [event: KeyboardEvent];
    pointerDownOutside: [event: Event];
    leaveFinished: [];
}

defineOptions({ name: "TooltipContent", inheritAttrs: false });

const props = withDefaults(defineProps<TooltipContentProps>(), {
    side: "top",
    // The gap between the trigger and the hint, in px.
    sideOffset: 8,
    align: "center",
    alignOffset: 0,
    collisionPadding: 16,
});
const emit = defineEmits<TooltipContentEmits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => ({ ...attrs }));
const placementProps = computed(() => ({
    side: props.side,
    sideOffset: props.sideOffset,
    align: props.align,
    alignOffset: props.alignOffset,
    avoidCollisions: true,
    collisionPadding: props.collisionPadding,
    reference: props.reference,
}));

/* THE HINT PARTICIPATES IN THE DOCK. It emitted no portal stamp at all, so a
   dock-anchored icon's own tooltip read as "the pointer left the dock" and
   collapsed the thing the pointer was still pointing at. The hint takes no HOLD
   — a hint is not a hand and must not pin the dock open — only the stamp, so
   click-away and pointer-out can tell a dock's own overlay from the page, and the
   close: the posture edge that hides its trigger closes it through reka's root.
   [2026-11-23 · 11.1.2] A hint passed no close, so one opened from the
   collapsed seal stayed open through a hover open and followed the hidden seal along
   the open dock (Playwright WebKit). */
const tooltipRoot = injectTooltipRootContext();
const dock = useDockParticipation({ close: () => tooltipRoot.onClose() });

/* Once the exit has finished, the hint says so (`_shared/overlay/leave-finished.ts`). */
const leave = useLeaveFinished({
    kind: "tooltip",
    open: () => tooltipRoot.open.value,
    emit: () => emit("leaveFinished"),
});

// One Escape closes the hint and nothing under it (`_shared/overlay/escape.ts`): a hint
// over a Popover leaves the Popover and the page open.
const contentRef = ref();
const onEscapeKeyDown = useLayerEscape({
    open: () => tooltipRoot.open.value,
    element: () => unrefElement(contentRef),
    emit: (event) => emit("escapeKeyDown", event),
    close: () => tooltipRoot.onClose(),
});

/* The `z-tooltip` rung is the hint ROLE's, written by the ONE register with
   everything else the plate is. The retired
   `border text-popover-foreground rounded-tooltip overflow-hidden` utilities
   were a SECOND boundary author over `.glass-floating`'s rim (the bare `border`
   resolved to the raw shadcn `--border` ink and painted the 2px black rule the
   codex stills measured) plus a corner off the dead
   `--radius-tooltip → --radius-lg → --radius` 0.625rem chain. */
const contentAttrs = computed(() =>
    overlayContentAttrs({
        role: "hint",
        slot: "tooltip-content",
        dock: dock.portalAttrs.value,
        class: props.class,
    }),
);
</script>

<template>
    <RekaTooltipPortal>
        <!-- NO `aria-label`. The content-side override used to replace the very
           node the trigger's `aria-describedby` relation reads, so the hint
           announced text it did not paint. A hint is a DESCRIPTION of its
           trigger (WCAG 1.4.13): the rendered text is the announcement, and an
           icon-only trigger labels ITSELF. -->
        <RekaTooltipContent
            v-bind="{
                ...placementProps,
                ...forwardedAttrs,
                ...contentAttrs,
                ...leave.attrs,
            }"
            ref="contentRef"
            @escape-key-down="onEscapeKeyDown"
            @pointer-down-outside="emit('pointerDownOutside', $event)"
        >
            <slot />
        </RekaTooltipContent>
    </RekaTooltipPortal>
</template>
