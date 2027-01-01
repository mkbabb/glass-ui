<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useAttrs, watch, type HTMLAttributes } from "vue";
import { unrefElement } from "@vueuse/core";
import {
    HoverCardContent as RekaHoverCardContent,
    HoverCardPortal as RekaHoverCardPortal,
    PopoverContent as RekaPopoverContent,
    PopoverPortal as RekaPopoverPortal,
    injectHoverCardRootContext,
    injectPopoverRootContext,
} from "reka-ui";
import type {
    DismissableContentEmits,
    PointerDownOutsideEvent,
} from "../_shared/interaction";
import {
    loopTab,
    outsideAttrs,
    overlayContentAttrs,
    restingAnchor,
    useDockParticipation,
    useExitPress,
    useLayerEscape,
    useLeaveFinished,
    useModalShortcutBarrier,
    useOverlayOutside,
    useRung,
    useRootScrollLock,
    type FloatingPlacementProps,
} from "../_shared/overlay";
import GrowPlate from "../_shared/overlay/GrowPlate.vue";
import { useGrowHost } from "../_shared/overlay/grow-host";
import { useLeavingPopper } from "../_shared/overlay/leaving-popper";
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
    collisionPadding: 16,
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
    collisionPadding: props.collisionPadding,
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
   (`useOverlayOutside`); a modal one holds it itself (below). The hover arm is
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
    emit: () => {
        grow.left();
        emit("leaveFinished");
    },
});

/* THE CONTENT PLACES AGAINST ITS OWN TRIGGER. reka's trigger registers itself as the
   anchor of the nearest popper root, and a trigger wrapped in a Tooltip (a dock seat with
   a hint) finds the Tooltip's root first: the popover's own root then has no anchor and
   its content never positioned. The popover's root knows its trigger, so the content
   reads it from there, at rest (`restingAnchor`: a press does not move it), unless a
   `PopoverAnchor` or a `reference` names another. */
const ownTrigger = computed<Element | undefined>(() => {
    if (props.reference) return undefined;
    if (usesHoverRoot.value) return hoverRoot?.triggerElement?.value ?? undefined;
    if (!popoverRoot || popoverRoot.hasCustomAnchor.value) return undefined;
    return popoverRoot.triggerElement.value ?? undefined;
});

const dock = useDockParticipation();
const contentRef = ref();
const rung = useRung(
    () => (usesHoverRoot.value ? hoverRoot?.open.value : popoverRoot?.open.value),
    () => unrefElement(contentRef),
);
/* The plate seats the controls it hosts (`data-seats`, glass/glass-capsule.css): a
   track, a field or a toggle item inside draws no plate of its own. */
const contentAttrs = computed(() => ({
    ...overlayContentAttrs({
        role: "panel",
        slot: "popover-content",
        rung: rung.value.class,
        dock: dock.portalAttrs.value,
        class: props.class,
    }),
    "data-seats": "",
}));

/* A MODAL POPOVER HOLDS THE PAGE WHILE IT IS OPEN, AND ONLY THEN (reka's modal arm held
   it until the unmount). The root renders reka's non-modal arm (`Popover.vue`); here the
   clear layer under the plate (`outsideAttrs`) takes a press beside it, with a mouse as on
   touch, the root lock holds the scroll and the rest of the page is inert (below). The
   hold lifts at the close through `useExitPress`, as the Select's, Sheet's and Dialog's
   outside block does. */
const exitPress = useExitPress(
    () => !usesHoverRoot.value && (popoverRoot?.open.value ?? false),
    () => isModal.value,
);
useRootScrollLock(() => exitPress.blockOutside.value);
function onPointerDownOutside(event: PointerDownOutsideEvent): void {
    if (!usesHoverRoot.value) exitPress.letThrough(event);
    emit("pointerDownOutside", event);
}
/* Every node beside the plate's line to `body` goes inert, but a clear layer, a live
   region and reka's focus guards. WebKit's Tab skips buttons, so a Tab in the plate that
   reaches a guard goes back before reka sees a focus outside. */
const LIVE =
    '[data-slot="overlay-outside"], [aria-live], [role="status"], [role="alert"], ' +
    '[role="log"], [data-reka-focus-guard]';
function holdPage(plate: Element): () => void {
    const skip = new Set([plate, ...document.querySelectorAll(LIVE)]);
    const line = new Set<Element>();
    for (const el of skip)
        for (let node = el.parentElement; node && !line.has(node); node = node.parentElement)
            line.add(node);
    const held: Element[] = [];
    const walk = (parent: Element): void => {
        for (const child of parent.children) {
            if (skip.has(child)) continue;
            if (line.has(child)) walk(child);
            else if (!child.hasAttribute("inert")) {
                child.setAttribute("inert", "");
                held.push(child);
            }
        }
    };
    walk(document.body);
    const back = (event: FocusEvent): void => {
        const from = event.relatedTarget;
        const guard = (event.target as Element).closest("[data-reka-focus-guard]");
        if (guard && from instanceof HTMLElement && plate.contains(from))
            from.focus({ preventScroll: true });
    };
    document.addEventListener("focusin", back, true);
    return () => {
        held.forEach((node) => node.removeAttribute("inert"));
        document.removeEventListener("focusin", back, true);
    };
}
/* A plate that grows lies over the glass that holds its trigger, and is that glass; one with an
   `origin` rests where it is placed and grows from that. */
const grow = useGrowHost({
    open: () => popoverRoot?.open.value ?? false,
    trigger: () => (props.reference ? undefined : popoverRoot?.triggerElement.value),
    side: () => props.side,
    rung: () => rung.value.class,
    content: () => unrefElement(contentRef),
    close: () => popoverRoot?.onOpenChange(false),
});
let releasePage: (() => void) | undefined;
const release = () => {
    releasePage?.();
    releasePage = undefined;
};
// The page goes live in the close itself, before the leaving popper hands focus back.
watch(() => exitPress.blockOutside.value, (on) => on || release(), { flush: "sync" });
watch(
    () => exitPress.blockOutside.value && unrefElement(contentRef),
    (plate) => {
        release();
        if (plate instanceof Element) releasePage = holdPage(plate);
    },
    { flush: "post" },
);
onBeforeUnmount(release);

/* A leaving panel holds where it is and takes no press or key, and glass returns its
   focus (`_shared/overlay/leaving-popper.ts`); one placed against a `PopoverAnchor`
   follows it. A hover card keeps its pointer, to turn back. */
const leaving = useLeavingPopper({
    open: () =>
        (usesHoverRoot.value ? hoverRoot?.open.value : popoverRoot?.open.value) ??
        false,
    anchor: () => props.reference ?? grow.anchor.value ?? restingAnchor(ownTrigger.value),
    trigger: () => (usesHoverRoot.value ? undefined : popoverRoot?.triggerElement.value),
    content: () => unrefElement(contentRef),
});
// One Escape closes the panel and nothing under it (`_shared/overlay/escape.ts`).
const onEscapeKeyDown = useLayerEscape({
    open: () =>
        (usesHoverRoot.value ? hoverRoot?.open.value : popoverRoot?.open.value) ??
        false,
    element: () => unrefElement(contentRef),
    emit: (event) => emit("escapeKeyDown", event),
    close: () =>
        usesHoverRoot.value ? hoverRoot?.onDismiss() : popoverRoot?.onOpenChange(false),
});
</script>

<template>
    <component :is="PortalComp">
        <div
            v-if="outsideLayer || exitPress.blockOutside.value"
            v-bind="outsideAttrs(rung.z, dock.portalAttrs.value)"
        />
        <component
            data-engagement="presented"
            :is="ContentComp"
            ref="contentRef"
            v-bind="{
                ...placementProps,
                reference: leaving.reference.value,
                ...attrs,
                ...a11yAttrs,
                ...grow.host(contentAttrs),
                ...grow.placement.value,
                ...leave.attrs,
                inert: usesHoverRoot ? undefined : leaving.inert.value,
            }"
            @escape-key-down="onEscapeKeyDown"
            @keydown="usesHoverRoot || loopTab($event)"
            @pointer-down-outside="onPointerDownOutside"
            @focus-outside="emit('focusOutside', $event)"
            @interact-outside="
                emit('interactOutside', $event), isModal || leaving.outside($event)
            "
            @open-auto-focus="emit('openAutoFocus', $event)"
            @close-auto-focus="emit('closeAutoFocus', $event), leaving.closeAutoFocus($event)"
        >
            <GrowPlate
                v-if="grow.on.value"
                :open="popoverRoot?.open.value ?? false"
                :trigger="popoverRoot?.triggerElement.value"
                :lender="grow.lender.value"
                :body="grow.body(contentAttrs, attrs.style)"
                @shut="popoverRoot?.onOpenChange(false)"
            >
                <slot />
            </GrowPlate>
            <slot v-else />
        </component>
    </component>
</template>
