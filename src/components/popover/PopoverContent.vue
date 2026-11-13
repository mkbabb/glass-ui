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
import { FOCUSABLE_SELECTOR } from "../_shared/focus";
import { nextStopAfter, noteControls } from "./noteKeyboard";
import type { DismissableContentEmits } from "../_shared/interaction";
import {
    overlayContentAttrs,
    useDockParticipation,
    useModalShortcutBarrier,
    type FloatingPlacementProps,
} from "../_shared/overlay";
import { usePopoverUnion } from "./popoverContext";

export interface PopoverContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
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

export interface PopoverContentEmits extends DismissableContentEmits {}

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
const PassThrough = (_props: unknown, { slots }: { slots: Record<string, undefined | (() => unknown)> }) =>
    slots.default?.();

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
   page operable, so the page keeps its accelerators; a modal one has the page inert
   behind it and the accelerators go with it. The root context is injected with a
   `null` fallback because the hover arm is under a HoverCardRoot instead — and a
   hover preview is never modal, so the barrier is dead on that arm by construction. */
const popoverRoot = injectPopoverRootContext(null);
useModalShortcutBarrier(() => isModal.value && (popoverRoot?.open.value ?? false));

/* THE NOTE ARM (U/ST G-06). A `trigger="hover"` popover is the surface atlas uses for
   the note on a number, a legend entry or an axis title. Its content takes the note
   register (reveal.css `[data-popover-arm="note"]`: blooms from the anchor edge on
   `present`, scale 0.96 to 1 with opacity, leaves by opacity with scale 0.98 in 120 ms,
   opacity alone under reduced motion), and on the hover root it keeps a keyboard path
   (noteKeyboard.ts): focus inside holds it open, Tab past the last control goes on to
   the page after the trigger, Shift+Tab before the first returns to the trigger, and
   Escape returns focus to the trigger. */
const note = computed(() => union?.note.value ?? false);
const hoverRoot = injectHoverCardRootContext(null);
const noteAttrs = computed(() =>
    note.value ? { "data-popover-arm": "note", "data-popover-note": union?.noteId } : {},
);

function noteContent(event: Event): HTMLElement | null {
    return (event.currentTarget as HTMLElement | null) ?? null;
}

function onNoteFocusIn(): void {
    // Focus inside the note is a reader using it: cancel any close the trigger's blur
    // scheduled. (`onOpen` clears the close timer; the note is already open.)
    if (usesHoverRoot.value) hoverRoot?.onOpen();
}

function onNoteFocusOut(event: FocusEvent): void {
    if (!usesHoverRoot.value || !hoverRoot) return;
    const to = event.relatedTarget as Node | null;
    const content = noteContent(event);
    if (to && (content?.contains(to) || hoverRoot.triggerElement.value?.contains(to))) return;
    hoverRoot.onClose();
}

function onNoteKeydown(event: KeyboardEvent): void {
    if (!usesHoverRoot.value || !hoverRoot || event.key !== "Tab") return;
    const content = noteContent(event);
    const controls = noteControls(content);
    const trigger = hoverRoot.triggerElement.value as HTMLElement | undefined;
    if (!trigger || controls.length === 0) return;
    const i = controls.indexOf(document.activeElement as HTMLElement);
    if (event.shiftKey && i <= 0) {
        event.preventDefault();
        trigger.focus();
    } else if (!event.shiftKey && i === controls.length - 1) {
        event.preventDefault();
        const next = nextStopAfter(trigger, content, FOCUSABLE_SELECTOR);
        hoverRoot.onDismiss();
        (next ?? trigger).focus();
    } else if (i >= 0) {
        event.preventDefault();
        controls[i + (event.shiftKey ? -1 : 1)]?.focus();
    }
}

function onEscapeKeyDown(event: KeyboardEvent): void {
    emit("escapeKeyDown", event);
    if (!note.value || !usesHoverRoot.value || !hoverRoot) return;
    const trigger = hoverRoot.triggerElement.value as HTMLElement | undefined;
    const active = document.activeElement;
    const content = document.querySelector(`[data-popover-note="${union?.noteId}"]`);
    const inside = !!active && !!content?.contains(active);
    if (!trigger || !(inside || active === document.body)) return;
    // The trigger's own focus handler asks the note to open again; the dismiss that
    // follows at once is the Escape's answer.
    union?.suppressOpen();
    trigger.focus();
    hoverRoot.onDismiss();
}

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
        <component
            :is="ContentComp"
            v-bind="{
                ...placementProps,
                ...attrs,
                ...a11yAttrs,
                ...contentAttrs,
                ...noteAttrs,
            }"
            @focusin="onNoteFocusIn"
            @focusout="onNoteFocusOut"
            @keydown="onNoteKeydown"
            @escape-key-down="onEscapeKeyDown"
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
