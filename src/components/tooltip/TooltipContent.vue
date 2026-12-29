<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, useAttrs, watch, type HTMLAttributes } from "vue";
import { unrefElement } from "@vueuse/core";
import {
    TooltipContent as RekaTooltipContent,
    TooltipPortal as RekaTooltipPortal,
    injectTooltipRootContext,
} from "reka-ui";
import {
    OVERLAY_EDGE,
    overlayContentAttrs,
    placementOf,
    useDockParticipation,
    useLeaveFinished,
    useOverlayLayer,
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
    align: "center",
    alignOffset: 0,
    collisionPadding: OVERLAY_EDGE,
});
const emit = defineEmits<TooltipContentEmits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => ({ ...attrs }));
const placementProps = computed(() => ({
    ...placementOf(props, layer.gap.value),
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

// Where it stands, what holds it and its Escape are the contract's
// (`_shared/overlay/contract.ts`): one Escape closes a hint and leaves the Popover under it.
const contentRef = ref();
const layer = useOverlayLayer({
    role: "hint",
    trigger: () => {
        const at = props.reference ?? tooltipRoot.trigger.value;
        return at && "contextElement" in at ? at.contextElement : at;
    },
    open: () => tooltipRoot.open.value,
    element: () => unrefElement(contentRef),
    emit: (event) => emit("escapeKeyDown", event),
    outside: (event) => emit("pointerDownOutside", event),
    close: () => tooltipRoot.onClose(),
});

/* A HINT GIVES WAY. It takes no pointer, so a hover or a press under it lands on what is
   there, and reka's grace area (the hull of the pointer's exit point and the hint's box)
   keeps it open while the pointer is over its box and closes it once the pointer is on
   neither. Two hints take the pointer (`data-hoverable`), with the gap to their trigger:
   - one whose text reaches its height cap, so its tail can be scrolled to;
   - one whose box covers another hint's trigger. reka ends the grace area on a move onto
     any `[data-grace-area-trigger]`, so letting the pointer through there would close the
     hint under the pointer and open the covered one (WCAG 1.4.13, hoverable content).
   The reading runs once the popper has placed the hint, at each placement it writes
   after that (a trigger that moves, a resize, every frame under
   `updatePositionStrategy: "always"`) and at each size change of the plate; the
   attribute is written only when the answer changes. */
const hoverable = shallowRef(false);
let placed = false;
let placement: MutationObserver | null = null;
let size: ResizeObserver | null = null;

const plateOf = (): HTMLElement | null => {
    const el = unrefElement(contentRef) as HTMLElement | null | undefined;
    if (!(el instanceof HTMLElement)) return null;
    return el.matches('[data-slot="tooltip-content"]')
        ? el
        : el.querySelector<HTMLElement>('[data-slot="tooltip-content"]');
};

function coversTrigger(plate: HTMLElement): boolean {
    const box = plate.getBoundingClientRect();
    const own = tooltipRoot.trigger.value;
    // A hint portaled into a shadow root can lie over triggers in that root and in the page.
    const scopes = new Set<Document | ShadowRoot>([plate.ownerDocument]);
    const root = plate.getRootNode();
    if (root instanceof ShadowRoot) scopes.add(root);
    for (const scope of scopes) {
        for (const el of scope.querySelectorAll("[data-grace-area-trigger]")) {
            if (el === own || own?.contains(el) || plate.contains(el)) continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top)
                return true;
        }
    }
    return false;
}

function readCover(): void {
    const plate = plateOf();
    if (!placed || !plate?.isConnected) return;
    // A pixel of slack: the cap and the content can differ by a rounding.
    const capped = plate.scrollHeight - plate.clientHeight > 1;
    const next = capped || coversTrigger(plate);
    if (next !== hoverable.value) hoverable.value = next;
}

function stopReading(): void {
    placement?.disconnect();
    size?.disconnect();
    placement = null;
    size = null;
}

function onPlaced(): void {
    const plate = plateOf();
    if (!plate) return;
    stopReading();
    placed = true;
    const wrapper = plate.parentElement;
    // The gap a hint that takes the pointer bridges to its trigger (overlay-plate.css).
    wrapper?.style.setProperty("--_hint-gap", `${placementProps.value.sideOffset}px`);
    if (wrapper && typeof MutationObserver !== "undefined") {
        placement = new MutationObserver(readCover);
        placement.observe(wrapper, { attributes: true, attributeFilter: ["style"] });
    }
    if (typeof ResizeObserver !== "undefined") {
        size = new ResizeObserver(readCover);
        size.observe(plate);
    }
    readCover();
}

watch(
    () => tooltipRoot.open.value,
    (open) => {
        // A hint reopened while it fades out keeps its node, and its popper does not
        // place it anew, so the reading restarts here.
        if (open) {
            if (plateOf()) onPlaced();
            return;
        }
        placed = false;
        hoverable.value = false;
        stopReading();
    },
);
onBeforeUnmount(stopReading);

/* The retired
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
    <RekaTooltipPortal :to="layer.to.value">
        <!-- NO `aria-label`. The content-side override used to replace the very
           node the trigger's `aria-describedby` relation reads, so the hint
           announced text it did not paint. A hint is a DESCRIPTION of its
           trigger (WCAG 1.4.13): the rendered text is the announcement, and an
           icon-only trigger labels ITSELF. -->
        <RekaTooltipContent
            data-engagement="presented"
            v-bind="{
                ...placementProps,
                ...forwardedAttrs,
                ...contentAttrs,
                ...leave.attrs,
                'data-hoverable': hoverable ? '' : undefined,
            }"
            ref="contentRef"
            :style="{ '--overlay-z': layer.z.value }"
            @placed="onPlaced"
            @escape-key-down="layer.onEscapeKeyDown"
            @pointer-down-outside="emit('pointerDownOutside', $event)"
        >
            <slot />
        </RekaTooltipContent>
    </RekaTooltipPortal>
</template>
