<script lang="ts">
import type { HTMLAttributes } from "vue";
import type { PointerDownOutsideEvent } from "../_shared/interaction";
import type { FloatingPlacementProps } from "../_shared/overlay";
import { useLeavingPopper } from "../_shared/overlay/leaving-popper";

export interface SelectContentProps extends FloatingPlacementProps {
    class?: HTMLAttributes["class"];
}

export interface SelectContentEmits {
    closeAutoFocus: [event: Event];
    escapeKeyDown: [event: KeyboardEvent];
    pointerDownOutside: [event: PointerDownOutsideEvent];
    leaveFinished: [];
}
</script>

<script setup lang="ts">
import { computed, shallowRef, useAttrs, useId, watch } from "vue";
import { cn } from "../_shared/class-names";
import {
    injectSelectRootContext,
    SelectContent as RekaSelectContent,
    SelectPortal as RekaSelectPortal,
    SelectViewport as RekaSelectViewport,
} from "reka-ui";
import SelectScrollButton from "./SelectScrollButton.vue";
import {
    OVERLAY_EDGE,
    outsideAttrs,
    placementOf,
    restingAnchor,
    useDockParticipation,
    useExitPress,
    useLeaveFinished,
    useOverlayLayer,
    useOverlayOutside,
} from "../_shared/overlay";
import { useTeleportTarget } from "../_shared/overlay/shadow-modal";
import { pressedOf, useGrows } from "../_shared/overlay/grow";
import { useFramedRoom } from "./framedRoom";
import { useSelectGrow } from "./grow";
import { injectSelectOpenInput } from "./openInput";

defineOptions({
    name: "SelectContent",
    inheritAttrs: false,
});

const props = withDefaults(defineProps<SelectContentProps>(), {
    side: "bottom",
    align: "start",
    alignOffset: 0,
});
const emit = defineEmits<SelectContentEmits>();
const attrs = useAttrs();

/* The placement contract is the component's, so it is spread LAST — that is what
 * makes it a contract, and it is why there is no local three-key attribute
 * denylist here any more. A denylist that exists only to stop a consumer from
 * winning an argument the spread order already settles is a second authority on
 * the same question. (The library-wide retired-attribute list is W-OVERLAY's one
 * home; this component owes it nothing.) */
const selectRoot = injectSelectRootContext(null);

/* THE SHEET FORM (U/B7 D-6). Below 30rem (`useSheetWidth`) a listbox anchored to a
 * trigger has no width to grow into and covers what the reader was choosing for, so
 * it opens as a bottom sheet: anchored to a virtual edge at the foot of the viewport,
 * opening upward, at full width. Below 30rem every list wears the firm plate, the sheet
 * and the short list below alike; above it the anchored form keeps the floating plate.
 * On touch, at any width, its outside takes the touch and the page behind it holds still
 * (`useOverlayOutside`).
 * The reference reads the viewport on every call, so a resize or a URL-bar retraction
 * re-anchors it through floating-ui's own update. */
const { sheet: narrow, layer: outsideLayer } = useOverlayOutside(
    () => selectRoot?.open.value ?? false,
);

// The list, in the page or in the shadow root it is drawn in.
const teleportTarget = useTeleportTarget();
function list(): HTMLElement | null {
    const id = selectRoot?.contentId;
    if (!id || typeof document === "undefined") return null;
    const trees = [document, layer.to.value?.getRootNode(), teleportTarget()?.getRootNode()];
    for (const tree of trees) {
        const el = (tree as Document | ShadowRoot | undefined)?.getElementById?.(id);
        if (el) return el;
    }
    return null;
}
// Where it stands, what holds it and its Escape are the contract's
// (`_shared/overlay/contract.ts`). First of all here: the list's form and its growing ask it
// for the list.
const layer = useOverlayLayer({
    role: "menu",
    trigger: () => selectRoot?.triggerElement.value,
    open: () => selectRoot?.open.value ?? false,
    element: list,
    emit: (event) => emit("escapeKeyDown", event),
    outside: (event) => emit("pointerDownOutside", event),
    close: () => selectRoot?.onOpenChange(false),
});

/* A SHORT LIST OPENS AT ITS TRIGGER at any width: seven options or fewer sit beside the
 * field they set, and the sheet form above is for a longer list. Below 30rem the short
 * list keeps the sheet's firm plate: it stands over whatever ground the page has at its
 * field, and its rows read 4.5:1 over any of it, where the floating plate's do not. Under
 * reduced transparency, or the site's opaque switch, that plate is solid with no backdrop.
 * The count is read as the list opens and held until it opens again. The width is followed
 * while the list is open and held through its exit (`useSheetWidth`), so a list leaves in
 * the form and on the plate it wore as it closed. A list whose options are not counted yet
 * (one open from its first render) takes the sheet. The count
 * is reka-ui's `optionsSet` on the Select root context, which is internal to reka-ui (2.10):
 * a release that renames it throws here as the list opens. */
const SHORT_LIST = 7;
const long = shallowRef(true);
const tall = shallowRef(false);
watch(
    () => selectRoot?.open.value ?? false,
    (open, was) => {
        // A list opened again on its way out keeps the form it wears.
        if (!open || (was === false && list())) return;
        tall.value = false;
        const count = selectRoot?.optionsSet.value.size ?? 0;
        long.value = count === 0 || count > SHORT_LIST;
    },
    { flush: "sync", immediate: true },
);

/* IN A FRAME THERE IS NO SHEET. The foot of an embedded figure's window is the foot of the
 * figure, and the reader's screen can end far above it. A long list opens at its trigger
 * there, as a short one does, on the same firm plate, no taller than 20rem
 * (`data-form="framed"`), and scrolls inside itself. Every list in a frame opens toward the
 * side with room on the reader's screen (`framedRoom.ts`). Where neither side has any to speak
 * of, it lies over its trigger with all the height the reader's strip of the frame has. */
const room = useFramedRoom({
    open: () => selectRoot?.open.value ?? false,
    trigger: () => selectRoot?.triggerElement.value,
    list,
});
const form = computed(() => {
    if (!narrow.value) return undefined;
    if (!long.value) return tall.value ? "sheet" : undefined;
    return room.framed.value ? "framed" : "sheet";
});

/* A SHORT LIST THAT FITS ON NEITHER SIDE TAKES THE SHEET. Seven options whose words wrap can
 * be taller than the room above the trigger and the room below it, and a list there hid its
 * last rows. The list is measured as it is put in the page, before a frame is drawn, and the
 * answer is held as the form is. In a frame there is no sheet, so it stays at its trigger and
 * scrolls. */
watch(
    () => selectRoot?.open.value ?? false,
    (open, was) => {
        if (!open || was !== false || !narrow.value) return;
        if (long.value || tall.value || room.framed.value) return;
        const anchor = (attrs.reference as Element | undefined) ?? restingTrigger();
        const at = anchor?.getBoundingClientRect();
        if (!at) return;
        const most = Math.max(at.top - edges.value.top, window.innerHeight - at.bottom - edges.value.bottom) - (props.sideOffset ?? layer.gap.value);
        tall.value = (list()?.offsetHeight ?? 0) > most;
    },
    { flush: "post" },
);
const sheet = computed(() => form.value === "sheet");
const grows = useGrows();
const pressed = () => pressedOf(selectRoot?.triggerElement.value, attrs.reference);
const grow = useSelectGrow({
    grows: () => form.value === undefined && !room.framed.value && grows(pressed()),
    field: () => pressed() ?? null,
    list,
});
/* A phone's list in a frame has the reader's room and no more, three rows of it at the foot
 * of the screen, so it opens without the scroll buttons, as the sheet does. */
const scrollButtons = computed(() => !sheet.value && !(narrow.value && room.framed.value));

/* THE SHEET OPENS CLEAR OF ITS TRIGGER. Its seat is read once as it opens and held while
 * it is open and through its exit, as the form is: a trigger in the upper half of the
 * screen keeps the sheet below it (the sheet rises from the foot and stops 8 px short of
 * the trigger), and a trigger in the lower half has the sheet stand 8 px above it as a
 * card, 16 px in from each side, a dock's trigger at the foot included. Either way a long
 * list scrolls inside the room that is left. Only the part of the trigger on screen
 * counts: a list opened while its trigger is scrolled away rises from the foot as the
 * plain sheet, and the sheet never leaves the screen. The seat is a place on the screen,
 * as the foot is for the plain sheet: a page that scrolls under an open list moves the
 * trigger, never the sheet. */
const SHEET_GAP = 8;
/** What a list at its trigger keeps clear of each edge. */
const edges = computed(() => {
    const own = props.collisionPadding ?? OVERLAY_EDGE;
    return typeof own === "number" ? { top: own, right: own, bottom: own, left: own } : { top: 0, right: 0, bottom: 0, left: 0, ...own };
});
const seat = shallowRef<{ seated: boolean; padTop: number; foot: number; name: string } | null>(
    null,
);
const restingTrigger = () => restingAnchor(selectRoot?.triggerElement.value);
watch(
    () => sheet.value && (selectRoot?.open.value ?? false),
    (opening) => {
        if (!opening) return;
        const trigger = restingTrigger()?.getBoundingClientRect();
        const height = window.innerHeight;
        const shown = !!trigger && trigger.bottom > 0 && trigger.top < height;
        // A short list is here because no place clear of the trigger holds it.
        const clear = shown && !tall.value;
        const seated = clear && Math.min(trigger.bottom, height) > height / 2;
        seat.value = {
            seated,
            padTop: clear && !seated ? Math.max(OVERLAY_EDGE, trigger.bottom + SHEET_GAP) : OVERLAY_EDGE,
            foot: seated ? Math.max(OVERLAY_EDGE, trigger.top - SHEET_GAP) : height,
            name: fieldName(selectRoot?.triggerElement.value),
        };
    },
    { flush: "sync", immediate: true },
);

/* A sheet covers the page the field sits in, its label often with it, so it says which
 * field it sets: the trigger's own name, from `aria-label`, `aria-labelledby` or a
 * `<label>` for it, set over the list and naming the listbox. A trigger with no name
 * gets no line. */
const nameId = useId();
function fieldName(trigger: HTMLElement | null | undefined): string {
    if (!trigger) return "";
    const own = trigger.getAttribute("aria-label")?.trim();
    if (own) return own;
    const named = (trigger.getAttribute("aria-labelledby") ?? "")
        .split(/\s+/)
        .map((id) => (id ? trigger.ownerDocument.getElementById(id)?.textContent?.trim() : ""))
        .filter(Boolean)
        .join(" ");
    if (named) return named;
    return (trigger as HTMLButtonElement).labels?.[0]?.textContent?.trim() ?? "";
}
const sheetName = computed(() => (sheet.value ? (seat.value?.name ?? "") : ""));
const viewportFoot = {
    getBoundingClientRect: () => {
        const width = document.documentElement.clientWidth;
        const height = window.innerHeight;
        if (!seat.value?.seated) return new DOMRect(0, height, width, 0);
        return new DOMRect(OVERLAY_EDGE, Math.min(seat.value.foot, height), width - 2 * OVERLAY_EDGE, 0);
    },
};

// One object for each strip, so the popper places the list again only when it changes.
const framedPadding = computed(() => ({
    ...edges.value,
    top: edges.value.top + room.hidden.value.top,
    bottom: edges.value.bottom + room.hidden.value.bottom,
}));
/* reka's body lock stays off. It writes `overflow: hidden` onto `body`; under a root
 * whose overflow is not `visible` that turns `body` into the scroll container and drops
 * every sticky ancestor, and the listbox with it, to its in-flow position. On touch the
 * root lock holds the page instead (`useOverlayOutside`); a list a mouse opened leaves
 * the page free. */
const rootAttrs = computed(() => ({
    ...attrs,
    position: "popper" as const,
    bodyLock: false,
    ...(sheet.value
        ? {
              side: "top" as const,
              sideOffset: 0,
              align: "start" as const,
              alignOffset: 0,
              avoidCollisions: false,
              collisionPadding: { top: seat.value?.padTop ?? OVERLAY_EDGE, right: 0, bottom: 0, left: 0 },
          }
        : grow.on.value
          ? {
                side: "bottom" as const,
                sideOffset: 0,
                align: "start" as const,
                alignOffset: 0,
                avoidCollisions: false,
                collisionPadding: OVERLAY_EDGE,
            }
          : {
                ...placementOf(props, layer.gap.value),
                prioritizePosition: room.tight.value,
                collisionPadding: room.framed.value ? framedPadding.value : edges.value,
            }),
    reference: leaving.reference.value,
    inert: leaving.inert.value,
}));
/* A listbox a dock seat opened is a dropdown, and it closes when that dock collapses,
   through the select root's own open channel (O-102 (3)), as the menu does. The
   inject is not the guard against a rootless part: reka's own content injects the
   same context strictly and throws, so a rootless SelectContent still fails loud;
   only a part rendered with reka stubbed out (the contract tests) reaches null. */
/* A pointer open shows the highlight alone; the first key pressed in the list hands the
   ring back (`openInput.ts`). */
const openInput = injectSelectOpenInput();

/* The exit takes no press: once closed, the listbox stops blocking the page and a press
   that began after the close dismisses nothing, so its trigger reopens it mid-exit
   (`_shared/overlay/exit-press.ts`). */
const exitPress = useExitPress(
    () => selectRoot?.open.value ?? false,
    () => true,
);
/* Once the exit has finished, the listbox says so (`_shared/overlay/leave-finished.ts`). */
const leave = useLeaveFinished({
    kind: "select",
    open: () => selectRoot?.open.value ?? false,
    emit: () => {
        grow.left();
        emit("leaveFinished");
    },
});
function onPointerDownOutside(event: PointerDownOutsideEvent): void {
    exitPress.letThrough(event);
    emit("pointerDownOutside", event);
}
// A leaving list holds where it is and takes nothing (`_shared/overlay/leaving-popper.ts`).
const leaving = useLeavingPopper({
    open: () => selectRoot?.open.value ?? false,
    anchor: () =>
        sheet.value
            ? viewportFoot
            : grow.on.value
              ? grow.reference.value
              : ((attrs.reference as Element | undefined) ??
              // Against the trigger at rest, so a press does not move the list.
              restingAnchor(selectRoot?.triggerElement.value)),
    trigger: () => selectRoot?.triggerElement.value,
    content: list,
    // A list opened and picked by a pointer hands the trigger back without the ring.
    quiet: () => openInput?.input.value === "pointer",
});

const dock = useDockParticipation({
    // An open list holds the dock it was opened from.
    hold: () => selectRoot?.open.value ?? false,
    close: () => {
        if (selectRoot?.open.value) selectRoot.onOpenChange(false);
    },
});
</script>

<template>
    <RekaSelectPortal :to="layer.to.value">
        <div v-if="outsideLayer" v-bind="outsideAttrs(layer.z.value, dock.portalAttrs.value)" />
        <!--
      THE PLATE IS PRECOMPILED, and it has to be. Every rule that decides how this
      listbox looks and how tall it may grow — the collision bound, the overlay
      veil, the 1px perimeter ink, the warm portal field, the scale origin — lives
      in `styles/glass/overlay-plate.css` as plain attribute-selector CSS keyed on
      `[data-slot="select-content"]`. A Tailwind utility here would compile only
      into a `dist/*.js` render chunk that no consumer content-scan reaches; a
      precompiled rule ships in the `/styles` cascade whatever the consumer's JIT
      does. SelectContent clips at the bound and SelectViewport is the only
      vertical scroll owner, which is what keeps reka's active-option scrolling
      correct (one scroll port, never nested).
    -->
        <RekaSelectContent
            v-bind="{
                ...rootAttrs,
                ...dock.portalAttrs.value,
                disableOutsidePointerEvents: exitPress.blockOutside.value,
                ...leave.attrs,
            }"
            data-slot="select-content"
            data-glass-reveal="menu"
            :class="
                cn(
                    'relative overflow-hidden text-popover-foreground',
                    grow.on.value ? 'grow-surface' : 'glass-reveal',
                    sheet && !seat?.seated ? 'rounded-t-card' : 'rounded-card',
                    'glass-floating glass-field-portal',
                    props.class,
                )
            "
            :data-form="form"
            :data-seating="room.waiting.value ? '' : undefined"
            :data-waits="grow.on.value && grow.waits.value ? '' : undefined"
            :data-seated="sheet && seat?.seated ? '' : undefined"
            :data-plate="narrow ? 'firm' : undefined"
            :data-open-input="openInput?.input.value"
            :aria-labelledby="sheetName ? nameId : undefined"
            :style="{ '--overlay-z': layer.z.value }"
            @close-auto-focus="emit('closeAutoFocus', $event), leaving.closeAutoFocus($event)"
            @escape-key-down="layer.onEscapeKeyDown"
            @pointer-down-outside="onPointerDownOutside"
            @keydown="openInput?.mark('keyboard')"
            @pointerup.capture="grow.drop"
            @click.capture="grow.drop"
        >
            <div
                v-if="sheetName"
                :id="nameId"
                aria-hidden="true"
                data-slot="select-name"
                class="menu__label"
            >
                {{ sheetName }}
            </div>
            <!-- The scroll buttons serve a mouse resting over the anchored list. The phone
                 sheet scrolls by touch and wheel, and a row its edge cuts shows there is more, so it
                 opens without them: on an overflowing sheet they were a mount in its first
                 frame and a row of its room. -->
            <SelectScrollButton v-if="scrollButtons" direction="up" />
            <!-- The viewport is the scroll port and the fade port, one element: the
                 feather lies over its own inset. That inset, the feather's width and
                 the option corner derived from it are precompiled together in
                 glass/overlay-plate.css — the law lives beside the plate it measures
                 against, not in a utility here. -->
            <RekaSelectViewport
                data-slot="select-viewport"
                :class="
                    cn(
                        'fading-scroll fading-scroll--y w-full',
                    )
                "
            >
                <slot />
            </RekaSelectViewport>
            <SelectScrollButton v-if="scrollButtons" direction="down" />
        </RekaSelectContent>
    </RekaSelectPortal>
</template>
