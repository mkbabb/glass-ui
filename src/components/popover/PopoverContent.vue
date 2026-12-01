<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import {
    HoverCardContent as RekaHoverCardContent,
    HoverCardPortal as RekaHoverCardPortal,
    PopoverContent as RekaPopoverContent,
    PopoverPortal as RekaPopoverPortal,
    injectHoverCardRootContext,
    injectPopoverRootContext,
} from "reka-ui";
import type { DismissableContentEmits } from "../_shared/interaction";
import {
    outsideAttrs,
    overlayContentAttrs,
    useDockParticipation,
    useLeaveFinished,
    useModalShortcutBarrier,
    useOverlayOutside,
    type FloatingPlacementProps,
} from "../_shared/overlay";
import { usePopoverUnion } from "./popoverContext";

/**
 * A point or box on the page that is not an element: a map coordinate, a chart datum, a
 * text range. It reports its rect in viewport pixels; `contextElement` (the map's
 * canvas, say) tells the popover which scroll containers to watch.
 */
export interface PopoverVirtualElement {
    getBoundingClientRect(): {
        x: number;
        y: number;
        width: number;
        height: number;
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    contextElement?: Element;
}

export interface PopoverContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
    /**
     * Anchor the content to this instead of the trigger: an element, or a virtual
     * element whose `getBoundingClientRect()` gives the anchor's rect. Side, align,
     * collision flipping and dismissal work exactly as they do on a trigger. To move
     * the anchor, pass a new object (a `computed` over your coordinates does this); the
     * content is re-placed once per new reference, with no layout read beyond its own
     * placement. Open it with `v-model:open` on `<Popover>`; no `PopoverTrigger` is
     * needed.
     */
    reference?: Element | PopoverVirtualElement;
    /** Teleport content to the document body. */
    portal?: boolean;
    /**
     * Accessible name. REQUIRED on the HOVER arm — that is the one arm this
     * component gives `role="group"`, and a group with no name is a landmark
     * screen readers cannot announce. The click arm is reka's `role="dialog"`
     * either way, modal or not, and may take its name from a heading inside
     * instead.
     */
    ariaLabel?: string;
}

export interface PopoverContentEmits extends DismissableContentEmits {
    leaveFinished: [];
}

defineOptions({ name: "PopoverContent", inheritAttrs: false });

const props = withDefaults(defineProps<PopoverContentProps>(), {
    side: "bottom",
    sideOffset: 4,
    align: "center",
    alignOffset: 0,
    portal: true,
});
const emit = defineEmits<PopoverContentEmits>();
defineSlots<{ default?: () => unknown }>();

/* NO ATTRIBUTE STRIP. `$attrs` used to be filtered through a `role` /
   `aria-modal` destructure, which is precisely how the popover became unable to
   be modal: the two attributes a modal panel MUST carry were the two the
   component threw away, while the (now deleted) 38-entry denylist swallowed
   `trap-focus` and `disable-outside-pointer-events` — the only other route in.
   The `modal` axis below is the honest cure, so the strip has nothing left to
   do and is gone: attributes forward whole. */
const attrs = useAttrs();

const placementProps = computed(() => ({
    side: props.side,
    sideOffset: props.sideOffset,
    align: props.align,
    alignOffset: props.alignOffset,
    reference: props.reference ?? ownTrigger.value,
    avoidCollisions: true,
    collisionPadding: 16,
}));

/* THE HOVER/CLICK FORK IS A COMPONENT SELECTION, and that is ALL it is. Three
   near-identical subtrees used to spell the same fifteen bindings three times —
   once per (hover-root × portal) combination — so the portal stamp appeared
   three times in one file and a change to any binding had three places to
   forget. Two ternaries replace them.

   `portal: false` selects NO portal component, not a DISABLED one. The two arms
   used to disagree about that (the hover arm passed `:disabled`, the click arm
   dropped the wrapper entirely), and the drop is the correct half: reka's
   Teleport gates its whole subtree on `useMounted()`, so a "disabled" portal
   still withholds the content until mount — a wrapper that is not a no-op is not
   an off switch. */
const PassThrough = (
    _props: unknown,
    { slots }: { slots: Record<string, undefined | (() => unknown)> },
) => slots.default?.();

const union = usePopoverUnion();
const usesHoverRoot = computed(() => union?.usesHoverRoot.value ?? false);
const PortalComp = computed(() =>
    !props.portal
        ? PassThrough
        : usesHoverRoot.value
          ? RekaHoverCardPortal
          : RekaPopoverPortal,
);
const ContentComp = computed(() =>
    usesHoverRoot.value ? RekaHoverCardContent : RekaPopoverContent,
);

/* ONE AXIS, DERIVED CONSEQUENCES (§3.5). A hover preview is never modal — it has
   no dismissal gesture of its own — so the hover arm resolves `false` whatever
   the root says.

   WHAT THE AXIS OWNS, and what it honestly does not. `aria-modal` is the axis's:
   it appears exactly when the root is enforcing modality and never otherwise —
   which is the repair, because the old code STRIPPED it off `$attrs` while the
   root could not be modal at all, so the two facts could never agree.
   The ROLE is reka's on the click arm (`PopoverContent` writes `role="dialog"`
   in its own template, after `$attrs`, so nothing here could override it and
   pretending otherwise would be a claim with no paint) — and that is correct
   either way: a click popover is a dialog whether or not it is modal. The hover
   arm renders no role of its own, so the annotation `group` is stated here, once,
   where it actually lands. */
const isModal = computed(() => (union?.modal.value ?? false) && !usesHoverRoot.value);
const a11yAttrs = computed(() => ({
    "aria-label": props.ariaLabel,
    ...(usesHoverRoot.value ? { role: "group" } : {}),
    ...(isModal.value ? { "aria-modal": "true" } : {}),
}));

/* The keyboard follows the SAME axis, and only it. A non-modal popover leaves the
   page's keyboard live, so the page keeps its accelerators; a modal one has the page inert
   behind it and the accelerators go with it. The root context is injected with a
   `null` fallback because the hover arm is under a HoverCardRoot instead — and a
   hover preview is never modal, so the barrier is dead on that arm by construction. */
const popoverRoot = injectPopoverRootContext(null);
useModalShortcutBarrier(() => isModal.value && (popoverRoot?.open.value ?? false));
/* On touch an open click popover takes the touch beside it and holds the page
   (`useOverlayOutside`); a modal one holds it through reka's own lock. The hover arm is
   a hint a fine pointer opened: it holds nothing, and the root it reads is a hover
   card's, never a popover's. */
const { layer: outsideLayer } = useOverlayOutside(
    () => !usesHoverRoot.value && (popoverRoot?.open.value ?? false),
    () => isModal.value,
);

/* Once the exit has finished, the panel says so (`_shared/overlay/leave-finished.ts`);
   on the hover arm it is a hover card. */
const hoverRoot = injectHoverCardRootContext(null);
const leave = useLeaveFinished({
    kind: () => (usesHoverRoot.value ? "hover-card" : "popover"),
    open: () =>
        (usesHoverRoot.value ? hoverRoot?.open.value : popoverRoot?.open.value) ??
        false,
    emit: () => emit("leaveFinished"),
});

/* THE CONTENT PLACES AGAINST ITS OWN TRIGGER. reka's trigger registers itself as the
   anchor of the nearest popper root, and a trigger wrapped in a Tooltip (a dock seat with
   a hint) finds the Tooltip's root first: the popover's own root then has no anchor and
   its content never positioned. The popover's root knows its trigger, so the content
   reads it from there, unless a `PopoverAnchor` or a `reference` names another. */
const ownTrigger = computed<Element | undefined>(() => {
    if (props.reference) return undefined;
    if (usesHoverRoot.value) return hoverRoot?.triggerElement?.value ?? undefined;
    if (!popoverRoot || popoverRoot.hasCustomAnchor.value) return undefined;
    return popoverRoot.triggerElement.value ?? undefined;
});

const dock = useDockParticipation();
const contentAttrs = computed(() =>
    overlayContentAttrs({
        role: "panel",
        slot: "popover-content",
        dock: dock.portalAttrs.value,
        class: props.class,
    }),
);
</script>

<template>
    <component :is="PortalComp">
        <div v-if="outsideLayer" v-bind="outsideAttrs('var(--z-popover)', dock.portalAttrs.value)" />
        <component
            :is="ContentComp"
            v-bind="{
                ...placementProps,
                ...attrs,
                ...a11yAttrs,
                ...contentAttrs,
                ...leave.attrs,
            }"
            @escape-key-down="emit('escapeKeyDown', $event)"
            @pointer-down-outside="emit('pointerDownOutside', $event)"
            @focus-outside="emit('focusOutside', $event)"
            @interact-outside="emit('interactOutside', $event)"
            @open-auto-focus="emit('openAutoFocus', $event)"
            @close-auto-focus="emit('closeAutoFocus', $event)"
        >
            <slot />
        </component>
    </component>
</template>
