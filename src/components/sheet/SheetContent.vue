<script setup lang="ts">
import { type HTMLAttributes, computed, type CSSProperties, ref, shallowRef, useAttrs, watch } from "vue";
import {
    DialogClose as RekaDialogClose,
    DialogContent as RekaDialogContent,
    DialogTitle as RekaDialogTitle,
    useForwardPropsEmits,
} from "reka-ui";
import { useResizeObserver } from "../../composables/dom/useResizeObserver";
import { isRtl, useDirection } from "../../composables/dom/useDirection";
import { cn } from "../_shared/class-names";
import { deepActive } from "../_shared/focus";
import { useReducedMotion } from "../../composables/motion/core/useReducedMotion";
import ModalOverlay from "../dialog/ModalOverlay.vue";
import type { DialogScrim } from "../dialog/DialogContent.vue";
import { useDialogOrigin } from "../dialog/origin";
import { useAway } from "../_shared/overlay/grow-away";
import { readOrigin } from "../_shared/overlay/origin";
import { useSecondPress } from "../_shared/overlay/turn-press";
import type { Motion, Surface } from "../_shared/axes";
import { useMotionAxis } from "../_shared/useMotionAxis";
import { surfaceClass } from "../_shared/surface/resolve";
import {
    holdsFocus,
    keepTriggerPress,
    loopTab,
    returnFocusQuietly,
    useDockParticipation,
    useOpener,
    useExitPress,
    useOverlayLayer,
    useOverlayOutside,
} from "../_shared/overlay";
import ModalPortal from "../_shared/overlay/ModalPortal.vue";
import { usePresence } from "../_shared/overlay/presence";
import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";
import { warnTitleBeside } from "../_shared/overlay/title";
import { useDialogRoot, useShadowModal, useTeleportTarget } from "../_shared/overlay/shadow-modal";
import {
    PLATE_FADE,
    edgeOf,
    scrimDetentRamp,
    scrimOpacity,
    sheetEdgeGap,
    sheetEntryShear,
    sheetSlideTransform,
    type SheetEdge,
    type SidePlacement,
} from "./motion";
import { useSheetSlide } from "./detents/use";
import type { DismissableContentEmits } from "../_shared/interaction";
import { installPress } from "../../composables/motion/engage/engageMarks";

export interface SheetContentProps {
    forceMount?: boolean;
    disableOutsidePointerEvents?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
    /**
     * The anchored edge. `start` and `end` follow the page's direction; the default is `end`,
     * the right edge of a left-to-right page. A sheet always slides; a centred surface is
     * `DialogContent`.
     */
    side?: SidePlacement;
    /**
     * The detent ladder — ascending fractions of the anchored axis the sheet may rest
     * at. Supplying it makes the sheet DETENTED: it takes its size from the live rung
     * instead of sliding whole, it grows a grip that carries the ladder, and it can be
     * dragged and flung between rungs or off the edge entirely.
     *
     * A detent is a size, so `start`/`end` ladders are as legal as `bottom`/`top` ones
     * — the geometry is axis-agnostic and there is no side to fence off.
     */
    detents?: number[];
    /** The active rung (`v-model:detent`). Defaults to the ladder's fullest. */
    detent?: number | null;
    motion?: Motion;
    scroll?: boolean;
    /** How heavily the scrim dims the page behind a modal sheet. */
    scrim?: DialogScrim;
    /**
     * A title for screen readers only: the surface's accessible name when it shows no
     * `DialogTitle` of its own. Render one or the other, never both.
     */
    ariaLabel?: string;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<SheetContentProps>(), {
    surface: "glass",
    side: "end",
    scroll: false,
    detents: undefined,
    detent: undefined,
    scrim: "default",
});
const emits = defineEmits<
    DismissableContentEmits & {
        "update:detent": [value: number | null];
        leaveFinished: [];
        /** A sheet that grows (its Dialog's `origin` or `grow`) has come to rest, or is back. */
        settle: [state: "open" | "closed"];
    }
>();

const delegatedProps = computed(() => {
    const {
        class: _,
        surface: _su,
        side: _sd,
        motion: _mo,
        scroll: _sl,
        detents: _dt,
        detent: _dv,
        scrim: _sc,
        ariaLabel: _al,
        // `forceMount` is bound explicitly onto BOTH the Portal and the Content so the
        // spring's mount-hold survives reka's logical close — never forwarded, or the
        // passthrough would clobber the hold.
        forceMount: _fm,
        ...delegated
    } = props;
    return delegated;
});

const motionAxis = useMotionAxis(() => props.motion);
// Every sheet rides the JS slide-spring — the interruptible reverse the CSS `slide-*`
// keyframe could not do (it snapped to fully-open then slid out). `off` is handled
// INSIDE the armed path (`live` false → render at rest, no translate, no mount-hold, so
// reka Presence unmounts instantly).
const live = computed(() => motionAxis.resolved.value !== "off");

// THE TWO ARRIVALS, and a sheet has exactly one of them. Without a ladder it SLIDES:
// it is already its own size and the only question is where it sits. With a ladder it
// GROWS: the rung IS the size, so there is nothing left to translate and translating it
// anyway is what used to push the footer below the fold at three rungs out of four.
const ladder = computed<readonly number[]>(() =>
    props.detents ? [...props.detents].sort((a, b) => a - b) : [],
);
const detented = computed(() => ladder.value.length > 0);

// Only the inner edge borders; the per-side room corners are `styles.css`'s, off the
// ROOM rung (PROPORTION:233 binds room to "dialog, sheet, drawer" by name).
const SIDE_BORDER: Record<SheetEdge, string> = {
    top: "border-b",
    bottom: "border-t",
    left: "border-r",
    right: "border-l",
};

// POSITION IS IDENTITY, stated as a utility the way `DialogContent` states it. The
// material classes author `position: relative` for their own rims (material.css,
// ladder.css) at 0,1,0 in `@layer components`, and the sheet's `position: fixed` sat
// in a `:where()` rule at 0,0,0 in the same layer, so every sheet rendered in document
// flow, below the fold (atlas G-1). The `fixed` utility rides `@layer utilities`, which
// outranks every material rule by layer, not by a specificity race.
const contentClass = computed(() =>
    cn("fixed", SIDE_BORDER[edge.value], surfaceClass("floating"), props.class),
);

const dialogRoot = useDialogRoot();
const opener = useOpener(dialogRoot.triggerElement);

// Its place, its host, its Escape and the page's keyboard are the contract's
// (`_shared/overlay/contract.ts`), taken in setup, ahead of anything the slot registers.
const layer = useOverlayLayer({
    role: "sheet",
    modal: () => dialogRoot.modal.value,
    trigger: () => dialogRoot.triggerElement.value ?? deepActive(),
    open: () => dialogRoot.open.value,
    element: () => resolveContentEl(),
    emit: (event) => emits("escapeKeyDown", event),
    close: () => dialogRoot.onOpenChange(false),
});
// A modal sheet holds the page through its scrim. On touch a `modal={false}` sheet
// holds the page's scroll too, and the page beside it stays live to a tap
// (`useOverlayOutside`).
useOverlayOutside(
    () => dialogRoot.open.value,
    () => dialogRoot.modal.value,
);

// THE EDGE. `start` and `end` are an edge of the window by the direction of the place the sheet
// is drawn in, or by a `dir` on the sheet: read as it opens and when a `dir` changes, ahead of
// everything below that asks for it. The stylesheet reads the same one (`data-edge`).
const attrs = useAttrs();
const teleportTarget = useTeleportTarget();
const drawnBy = (): Element | null => {
    if (typeof document === "undefined") return null;
    const box = layer.to.value ?? teleportTarget();
    return (box instanceof ShadowRoot ? box.host : (box as Element | null | undefined)) ?? document.body;
};
const rtl = shallowRef(false);
watch(
    [() => dialogRoot.open.value, useDirection(drawnBy), () => attrs.dir, () => layer.to.value],
    () => (rtl.value = attrs.dir === "rtl" || (attrs.dir !== "ltr" && isRtl(drawnBy()))),
    { flush: "sync", immediate: true },
);
const edge = computed(() => edgeOf(props.side, rtl.value));

// A sheet opened from a dock seat is part of that dock. While open it
// holds the dock and its content carries the dock's mark, so focus moving into it and a
// press inside it are not leaving the dock, however the dock was opened, and on close
// focus returns to a live seat. It closes with the dock's fold, by its own exit.
const dock = useDockParticipation({
    hold: () => dialogRoot.open.value,
    close: () => dialogRoot.onOpenChange(false),
});

// THE THIRD ARRIVAL. A sheet whose Dialog has an `origin`, or `grow` and a trigger, grows out
// of what was pressed and goes back into it (`_shared/overlay/grow-away.ts`); with that gone or
// out of view, it slides to its edge. With a ladder it stands at its stop from the first frame,
// and the engine keeps the rungs and the drag. A drag past the last rung leaves by the edge, at
// the finger's speed: what was pressed may lie the other way.
const grown = shallowRef(false);
const origin = useDialogOrigin(() => dialogRoot.triggerElement.value);

// ONE spring mount PER ARM, and the sheet has exactly one arm at a time. The slide's
// spring is seated only on the SLIDING arm: a detented sheet is driven end to end
// by its own engine (`detents/use.ts`) — `springStyle`, `held` and `scrimAlpha` all read
// the rung scalar there and nothing on that path reads `presence` at all — so its
// open edge is gated off `detented` and the kernel never seats a second clock on the one
// surface whose gesture gate arms G-SPRING-HONEST.
const slideOpen = computed(() => !detented.value && !grown.value && dialogRoot.open.value);
// The slide is a full travel to an edge, so it rides the travel register the detented
// sheet's engine rides (`bloom`, `detents/use.ts`), which lands dead. `panel` rebounds
// by design, and on a surface docked to an edge the rebound carried the sheet past its
// rest (12 to 16 px on a short sheet) and a tall sheet's top edge off the screen.
// An element the content renders as its own child: the sheet's node for the clock's tree, the
// focus hand-off and the title warning below.
const contentAnchorEl = ref<HTMLElement | null>(null);
const resolveContentEl = (): HTMLElement | null =>
    (contentAnchorEl.value?.closest(
        '[data-slot="sheet-content"]',
    ) as HTMLElement | null) ?? null;
// The sheet, or before it renders the layer it is drawn in: the tree its clock is read in. A
// sheet opened by its `open` with no trigger, or mounted open (read during this setup), reads
// it there from its first open.
const drawnIn = (): Node | null => contentAnchorEl.value ?? teleportTarget();
const away = useAway({
    plate: resolveContentEl,
    origin,
    words: () => [...(resolveContentEl()?.children ?? [])].filter((el) => !(el as HTMLElement).hidden),
    behind: () => {
        const el = resolveContentEl()?.parentElement?.previousElementSibling;
        return [el?.getAttribute("data-slot") === "modal-scrim" ? el : null];
    },
    sized: () => detented.value,
    dim: () => (detented.value ? scrimDetentRamp(sheetDetents.t.value, 0) : null),
    heads: () => edge.value === "left" || edge.value === "right",
    edge: (el) => {
        const gap = sheetEdgeGap(el, edge.value);
        const across = (edge.value === "left" ? -1 : 1) * (el.offsetWidth + gap);
        const down = (props.side === "top" ? -1 : 1) * (el.offsetHeight + gap);
        return edge.value === "left" || edge.value === "right" ? [across, 0] : [0, down];
    },
    landed: () => emits("settle", "open"),
});
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (open) {
            if (!away.present.value) grown.value = live.value && origin() !== undefined;
            else if (detented.value && sheetDetents.slides()) return away.hand(false);
            if (grown.value) away.begin();
        } else if (grown.value) {
            if (detented.value && sheetDetents.slides()) away.hand(true);
            else away.close();
        }
    },
    { flush: "sync", immediate: true },
);
// A second press where it grew from, as it opens, is the hand that opened it (`turn-press.ts`).
useSecondPress({ open: () => dialogRoot.open.value && grown.value, box: () => readOrigin(origin()) });
watch(
    away.present,
    (present) => {
        if (present) return;
        if (detented.value) sheetDetents.drop();
        emits("settle", "closed");
    },
    { flush: "sync" },
);
const presence = usePresence({ open: slideOpen, preset: "bloom", within: drawnIn });
const reducedMotion = useReducedMotion();

// The rung model. Self-controlled so an unbound sheet still has one, mirrored from the
// prop when the consumer binds `v-model:detent`, and emitted on every settled rung.
const detentModel = ref<number | null>(props.detent ?? null);
watch(
    () => props.detent,
    (value) => {
        if (value !== undefined) detentModel.value = value;
    },
);
watch(detentModel, (value) => emits("update:detent", value));

// A detented sheet's open and close slide the plate, its frost sampler and its scrim by
// the compositor (`detents/travel.ts`); with motion off nothing slides, and a sheet
// without detents slides by its own spring (`springStyle`). The sampler follows the
// plate in the sheet's root, and the scrim comes before that root. The scrim fades on the
// slide's clock: below the engine's floor it scales to 0, so it fades in from 0 as the
// sheet comes in and out to 0 as it leaves.
const sibling = (el: Element | null, slot: string): HTMLElement | null =>
    el instanceof HTMLElement && el.dataset.slot === slot ? el : null;
const sheetDetents = useSheetSlide(
    {
        open: dialogRoot.open,
        side: () => edge.value,
        // A sheet with no ladder still hands the engine a legal one; `detented` gates
        // every consumer of it, so the engine simply never runs.
        ladder: () => (ladder.value.length > 0 ? ladder.value : [1]),
        detent: detentModel,
        requestClose: () => dialogRoot.onOpenChange(false),
    },
    {
        parts: () => {
            const plate = live.value && detented.value ? resolveContentEl() : null;
            if (!plate) return null;
            return {
                plate,
                halo: sibling(plate.nextElementSibling, "glass-graded-halo"),
                scrim: sibling(
                    plate.parentElement?.previousElementSibling ?? null,
                    "modal-scrim",
                ),
            };
        },
        scrim: scrimDetentRamp,
        within: drawnIn,
        grows: () => detented.value && grown.value,
        arrived: () => away.rested(),
    },
);
// One that a hand threw out has left by its edge.
watch(
    sheetDetents.present,
    (present) => {
        if (!present && detented.value && grown.value && away.present.value) away.end();
    },
    { flush: "sync" },
);

// Under reduced motion the sheet stays where it rests and fades in and out: one opacity,
// which the plate and its frost sampler both take, so the two leave as one. A detented
// sheet's engine runs the fade; a sliding sheet's position is the fade's clock. Null when
// nothing fades.
// Each paints it times the site's own fade of the sheet, `--sheet-fade` (`styles.css`).
const fade = computed<number | null>(() => {
    if (!live.value) return null;
    if (detented.value) return sheetDetents.opacity.value;
    if (grown.value) return null;
    return reducedMotion.value ? 1 - presence.position.value : null;
});
const fadeOf = (value: number) => `calc(var(--sheet-fade) * ${value})`;

const springStyle = computed<CSSProperties | undefined>(() => {
    if (!live.value || (grown.value && !detented.value)) return undefined;
    const opacity = fade.value === null ? undefined : fadeOf(fade.value);
    // A detented sheet is SIZED by its rung, so it publishes the scalar and the size its
    // box takes: the stylesheet translates only the part of the box below the floor of its
    // smallest rung. Its open and close are the engine's slide, a transform over these.
    if (detented.value) {
        return {
            "--detent-t": String(sheetDetents.t.value),
            "--_detent-size": String(sheetDetents.size.value),
            opacity,
        };
    }
    // The slide rides the `translate` LONGHAND: the position drives a
    // side-keyed off-edge offset. The offset is the box and its gap to the edge it leaves
    // by (`edgeGap`), so a sheet a site sets in from its edge is wholly past it at 1.
    // `animation: none` and a transition of the plate's weight legs alone (`PLATE_FADE`)
    // make the inline values the sole source of the motion. `transform`
    // carries the entry shear on the same scalar (0 unless `--sheet-enter-skew` is
    // set); a reduced register (the OS setting or `motion="reduced"`) draws none.
    // Held at its rest: a sheet docks to an edge and never travels past it, whatever room
    // lies beyond (a sheet as tall as the screen has none).
    const p = Math.max(0, presence.position.value);
    return {
        translate: sheetSlideTransform(edge.value, fade.value === null ? p : 0, edgeGap.value),
        opacity,
        transform: motionAxis.resolved.value === "full" ? sheetEntryShear(edge.value, p) : "none",
        animation: "none",
        transition: PLATE_FADE,
    };
});

// The frost sampler takes the plate's fade, and the plate's corners where a site gives it
// its own (`readCorners`).
const plateCorners = ref<string>();
const haloStyle = computed<CSSProperties | undefined>(() =>
    fade.value === null && !plateCorners.value
        ? undefined
        : {
              ...(fade.value === null ? {} : { opacity: fadeOf(fade.value) }),
              ...(plateCorners.value ? { "--_plate-corners": plateCorners.value } : {}),
          },
);

// Mount-hold — the spring, not a keyframe, owns unmount timing.
const held = computed(() =>
    grown.value
        ? away.present.value
        : detented.value
          ? sheetDetents.present.value
          : presence.present.value,
);
const contentForceMount = computed(() =>
    live.value ? held.value || dialogRoot.open.value : props.forceMount,
);
// THE SAMPLER'S PRESENCE IS THE SURFACE'S. It is a portal sibling now, so reka's own
// `<Presence>` around the content no longer covers it: rendered unguarded it would paint
// one sampler per MOUNTED SHEET on the page, open or not, and each would anchor to
// whichever surface happened to precede it. This is the content's own present-condition,
// spelled once — `forceMount` while the spring holds the exit, `open` otherwise.
// The sheet's root lives by it too, so a site's fade there ends with the sheet.
const present = computed(() => contentForceMount.value || dialogRoot.open.value);
// A sheet that grows is one plate with its own blur, cut as one box, and has no sampler.
const haloPresent = computed(() => props.surface === "glass" && present.value && !grown.value);
// A closing sheet is inert (non-interactive, untabbable, out of the a11y tree) while it
// animates out, so the mounted-but-closing window is never tabbable.
const closingInert = computed(() =>
    live.value && !dialogRoot.open.value ? "" : undefined,
);
// The scrim reads the SAME live scalar as the surface, so the two can never desync
// through an interrupt — the rung scalar when there is a ladder, the slide otherwise. A
// detented sheet's is the slide's own while one runs, and takes the floor from it after.
const scrimAlpha = computed(() => {
    if (!live.value || (grown.value && !detented.value)) return null;
    return detented.value
        ? scrimDetentRamp(sheetDetents.t.value, sheetDetents.floor.value) *
              (sheetDetents.opacity.value ?? 1)
        : scrimOpacity(presence.position.value);
});
const scrimForceMount = computed(() =>
    live.value ? held.value || dialogRoot.open.value : undefined,
);

// ── the grip: the ladder made visible, and the only thing that carries it ──────────
// It is a slider over the rungs, so the keyboard reaches every one of them, and its
// width tracks the live scalar — the affordance IS the read-out, at rest and in flight.
const rungIndex = computed(() => {
    const rungs = ladder.value;
    // A settled slider reports its RUNG; a dragging one reports where the finger has it.
    // Reading the live scalar in both states would make the resting `aria-valuenow` a
    // transient of whichever frame the reader arrived on.
    const value = sheetDetents.dragging.value
        ? sheetDetents.t.value
        : (detentModel.value ?? sheetDetents.t.value);
    let best = 0;
    for (let i = 1; i < rungs.length; i += 1)
        if (Math.abs(rungs[i]! - value) < Math.abs(rungs[best]! - value)) best = i;
    return best;
});
const rungValueText = computed(() => {
    const rungs = ladder.value;
    return `${Math.round((rungs[rungIndex.value] ?? 1) * 100)}%, position ${
        rungIndex.value + 1
    } of ${rungs.length}`;
});

// THE MARK'S OWN SCALAR, and the reason it is written twice. `--detent-t` is registered
// `inherits: false` — a nested sheet must never take its parent's rung — so on any
// element that does not DECLARE it the property resolves to its registered initial `0`.
// The content root declares it for the size and the congeal (`springStyle`); the two
// read-out legs (the grip's `inline-size` and its idle α) are rules on the GRIP, so the
// grip declares it too. Publishing it on the HANDLE instead moves the read one level
// closer and leaves the grip frozen at `--space-section` forever — which is exactly what
// the first cut of this row shipped, prose and all. An inheriting mirror would work and
// is refused: it is a second name for one scalar.
const markStyle = computed<CSSProperties | undefined>(() =>
    detented.value ? { "--detent-t": String(sheetDetents.t.value) } : undefined,
);

function onGripKeydown(event: KeyboardEvent) {
    const rungs = ladder.value;
    const last = rungs.length - 1;
    let index = rungIndex.value;
    const rtl = event.currentTarget instanceof Element && isRtl(event.currentTarget);
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = last;
    else if (event.key === "ArrowUp" || event.key === (rtl ? "ArrowLeft" : "ArrowRight"))
        index = Math.min(last, index + 1);
    else if (event.key === "ArrowDown" || event.key === (rtl ? "ArrowRight" : "ArrowLeft"))
        index = Math.max(0, index - 1);
    else return;
    event.preventDefault();
    sheetDetents.snapTo(rungs[index]!);
}

// Focus handoff — a closing sheet keeps a mounted-but-inert Presence beyond reka's
// logical close, stranding focus on `<body>` for the exit window. Hand it to the trigger
// at the LOGICAL close, after the render that closes the sheet: until then reka's focus
// trap still holds it and pulls a focus moved out straight back in. By then focus is
// still in the sheet, or on `<body>` if the inert sheet has already dropped it.
// Render one title or the other: a site's development build names a DialogTitle drawn beside
// `ariaLabel`, gated as DialogContent's is.
try {
    if (process.env.NODE_ENV !== "production")
        warnTitleBeside("SheetContent", () => props.ariaLabel, contentAnchorEl);
} catch {
    // No replacement: no warning.
}
const shadow = useShadowModal({
    modal: () => dialogRoot.modal.value,
    content: resolveContentEl,
    host: () => layer.to.value,
});
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (!live.value || open !== false) return;
        const active = deepActive();
        if (!active || active === document.body || holdsFocus(resolveContentEl()))
            opener()?.focus({ preventScroll: true });
    },
    { flush: "post" },
);
const onCloseAutoFocus = returnFocusQuietly(opener);

const forwarded = useForwardPropsEmits(delegatedProps, emits);

// Once the exit has finished, the sheet says so (`_shared/overlay/held-leave.ts`).
const leave = useHeldLeaveFinished({
    kind: "sheet",
    open: () => dialogRoot.open.value,
    present: () => present.value,
    element: resolveContentEl,
    emit: () => emits("leaveFinished"),
});
// The forwarded emits carry the leave emit as a listener; on reka's content it would
// land on the element and answer the DOM event of the same name a second time. Escape is
// the layer's to ask about.
const forwardedToContent = computed(() => {
    const {
        onLeaveFinished: _leave,
        onSettle: _settle,
        onEscapeKeyDown: _escape,
        ...rest
    } = forwarded.value as Record<string, unknown>;
    return rest;
});

// The exit takes no press: once closed, the layer stops blocking the page and an outside
// press that began after the close dismisses nothing, so the trigger can reopen the
// surface mid-exit and the page behind it stays live (`_shared/overlay/exit-press.ts`).
const exitPress = useExitPress(
    () => dialogRoot.open.value,
    () =>
        (forwarded.value as { disableOutsidePointerEvents?: boolean })
            .disableOutsidePointerEvents ?? dialogRoot.modal.value,
);

function onInteractOutside(event: Event) {
    layer.keepOutside(event);
    keepTriggerPress(event, dialogRoot.triggerElement.value);
}

// THE SHEET KEEPS ITS WHEEL. A wheel on the sheet that nothing in it can scroll (on its
// header, its foot, its padding, a list that fits or a list at its end) went on to the
// page behind a `modal={false}` sheet a mouse opened, which holds no lock.
// `overscroll-behavior: contain` on a list holds it in WebKit only while the list
// overflows, and holds nothing outside a list. So the sheet cancels a wheel that no box
// from the one under it up to the sheet can take, walking the event's composed path, so a
// scroller inside a component's open shadow root counts. A box that can take it scrolls,
// and a pinch (a wheel with ctrl) is the browser's. A modal sheet binds none: its root lock
// holds the page already, and a listener that can cancel puts every wheel in the sheet on
// the main thread.
function scrollsBy(el: Element, dx: number, dy: number): boolean {
    const style = getComputedStyle(el);
    const scrolls = (overflow: string) => /auto|scroll|overlay/.test(overflow);
    const room = (at: number, client: number, total: number, d: number) =>
        d > 0 ? at + client < total - 1 : at > 0;
    if (dy !== 0 && scrolls(style.overflowY)) {
        if (room(el.scrollTop, el.clientHeight, el.scrollHeight, dy)) return true;
    }
    if (dx === 0 || !scrolls(style.overflowX)) return false;
    // A right-to-left box scrolls from 0 at its start to a negative left at its end.
    const start = style.direction === "rtl" ? el.scrollWidth - el.clientWidth : 0;
    return room(el.scrollLeft + start, el.clientWidth, el.scrollWidth, dx);
}
function keepWheel(event: WheelEvent) {
    if (event.ctrlKey) return;
    const sheet = event.currentTarget;
    for (const el of event.composedPath()) {
        if (!(el instanceof Element)) continue;
        if (scrollsBy(el, event.deltaX, event.deltaY)) return;
        if (el === sheet) break;
    }
    event.preventDefault();
}

// THE GAP TO THE EDGE. A site can set a sheet in from its edge (atlas's filter drawer, a
// card inset by its family space, a phone sheet lifted above a menu bar); sliding it by
// its own size would stop it that gap short, still on screen. The gap is read as the
// plate mounts and as each open or close starts, once it has rendered, before the frame
// is painted. A plate with no gap is flush (`data-flush`): the stylesheet squares its
// corners on that edge and pads a bottom one for the home bar.
const edgeGap = ref(0);
function readEdgeGap() {
    const el = resolveContentEl();
    if (el) edgeGap.value = sheetEdgeGap(el, edge.value);
}
watch(
    [() => dialogRoot.open.value, contentAnchorEl],
    ([open]) => {
        readEdgeGap();
        // Laid out, and not yet painted.
        if (open && grown.value) away.laid();
    },
    { flush: "post", immediate: true },
);
useResizeObserver(
    computed(() => (contentAnchorEl.value && grown.value ? resolveContentEl() : null)),
    () => away.laid(),
    { box: "border-box", rafBatch: false },
);
// THE SAMPLER'S CORNERS. The stylesheet gives it the corners glass gives the plate, by the
// same role and the same `data-flush`. A site can give the plate others by a class, and the
// sampler is no child that could inherit them, so where the two differ it takes the plate's
// drawn corners: read with the gap, and once a change of it, of the class or of the edge has
// rendered. A site that sets the sampler's own corners still wins.
const cornersOf = (el: Element) => {
    const s = getComputedStyle(el);
    const all = [
        s.borderTopLeftRadius,
        s.borderTopRightRadius,
        s.borderBottomRightRadius,
        s.borderBottomLeftRadius,
    ].map((corner) => corner.split(" "));
    return `${all.map((c) => c[0]).join(" ")} / ${all.map((c) => c[1] ?? c[0]).join(" ")}`;
};
function readCorners() {
    const plate = resolveContentEl();
    // None on a server, which has no element to ask about.
    if (!plate) return;
    const halo = sibling(plate.nextElementSibling, "glass-graded-halo");
    if (!halo) return;
    const copied = halo.hasAttribute("data-corners");
    halo.removeAttribute("data-corners");
    const corners = cornersOf(plate);
    const own = corners === cornersOf(halo);
    if (copied) halo.setAttribute("data-corners", "");
    plateCorners.value = own ? undefined : corners;
}
watch(
    [
        () => dialogRoot.open.value,
        contentAnchorEl,
        haloPresent,
        edgeGap,
        () => props.class,
        edge,
    ],
    readCorners,
    { flush: "post", immediate: true },
);
// An open plate can move, and the corners and the home-bar pad follow it; a closing plate
// keeps its gap for its exit. A site stands a phone sheet on the keyboard, which arrives as
// a resize or a pan of the visual viewport, and a window can be resized or turned: each of
// those reads the gap on the next frame, once the site has moved the plate, so the frame
// that shows the move shows the corners with it. Any other move (a site's own variable,
// set with no resize) is seen where the plate crosses its edge: an observer on a strip of
// the viewport under a pixel deep along that edge reads the gap when the plate enters or
// leaves it.
const EDGE_STRIP: Record<SheetEdge, string> = {
    bottom: "-99.9% 0px 0px 0px",
    top: "0px 0px -99.9% 0px",
    left: "0px -99.9% 0px 0px",
    right: "0px 0px 0px -99.9%",
};
watch([contentAnchorEl, edge], ([anchor, at], _, onCleanup) => {
    const el = resolveContentEl();
    if (!anchor || !el) return;
    const readOpen = () => {
        if (dialogRoot.open.value) readEdgeGap();
    };
    let frame = 0;
    const readNextFrame = () => {
        if (frame || !dialogRoot.open.value) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            readOpen();
            if (dialogRoot.open.value) readCorners();
        });
    };
    const view = window.visualViewport;
    window.addEventListener("resize", readNextFrame);
    view?.addEventListener("resize", readNextFrame);
    view?.addEventListener("scroll", readNextFrame);
    // jsdom, where a site's own tests open a sheet, has no IntersectionObserver.
    const crossing =
        typeof IntersectionObserver === "undefined"
            ? null
            : new IntersectionObserver(readOpen, { rootMargin: EDGE_STRIP[at] });
    crossing?.observe(el);
    onCleanup(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", readNextFrame);
        view?.removeEventListener("resize", readNextFrame);
        view?.removeEventListener("scroll", readNextFrame);
        crossing?.disconnect();
    });
});

// THE HEADER THAT SHOWS. A bottom sheet's leading header shares the ✕'s row only while it shows
// (`styles.css`). While a sheet with a grip is drawn, its exit included, a header hidden by an
// inline `display: none` (`v-show`) carries `data-unshown`: read once as the sheet renders,
// then as that header's style changes or the region gets another first child, each before the
// frame is painted. Server markup has the mark from `DialogHeader`.
const regionEl = ref<HTMLElement | null>(null);
watch(
    () =>
        detented.value && props.side === "bottom" && (dialogRoot.open.value || held.value)
            ? regionEl.value
            : null,
    (region, _, onCleanup) => {
        if (!region) return;
        const read = () => {
            const lead = region.firstElementChild;
            if (!(lead instanceof HTMLElement) || lead.dataset.slot !== "dialog-header") return;
            seen.observe(lead, { attributeFilter: ["style"] });
            lead.toggleAttribute("data-unshown", lead.style.display === "none");
        };
        const seen = new MutationObserver(read);
        seen.observe(region, { childList: true });
        read();
        onCleanup(() => seen.disconnect());
    },
    { flush: "post", immediate: true },
);

// The sheet relays its concentric-radius context (for the gear-sheet Configurator's
// nested cards): it PUBLISHES its resolved corner as `--radius-ctx` + its content pad as
// `--radius-inset`, so a nested card-class surface DERIVES its own corner concentric
// with the outer.
//
// THE CONGEAL rides that same ONE seam. A detented sheet re-points `--glass-veil-tier`
// at a live lerp between two rungs of the published ladder — CROWN at the peek, SHEET at
// full — so the plate thickens monotonically as the sheet commits, the page bleeds
// through at the peek where it should, and there is no terminal opaque arm to slam into
// at the top: the fullest rung is still glass. One step of the ladder end to end, so no
// pair of adjacent rungs can move the plate further than the register itself moves.
const CONGEAL_TIER =
    "calc(var(--glass-veil-crown) + (var(--glass-veil-sheet) - var(--glass-veil-crown)) * clamp(0, var(--detent-t), 1))";

const contentStyle = computed<CSSProperties>(() => ({
    ...layer.dock.value,
    "--glass-veil-tier": detented.value ? CONGEAL_TIER : "var(--glass-veil-dialog)",
    "--radius-ctx": "calc(var(--radius-surface) + var(--radius-mark))",
    "--radius-inset": "var(--pad-room)",
    ...((motionAxis.hostStyle.value as CSSProperties | undefined) ?? {}),
    ...(springStyle.value ?? {}),
}));

installPress();
</script>

<template>
    <ModalPortal
        :to="layer.to.value"
        :force-mount="contentForceMount"
        :present="present || !dialogRoot.unmountOnHide.value"
        :raised="present && layer.raised.value"
    >
        <!-- The scrim is DIM ONLY here — no `veil`. The focus veil's core is fixed at
             the viewport centre, and a sheet is anchored at an edge: the pool would
             frost the middle of the page with nothing engaged inside it. -->
        <ModalOverlay
            v-bind="dock.portalAttrs.value"
            :weight="props.scrim"
            :opacity="scrimAlpha"
            :force-mount="scrimForceMount"
        />
        <!-- THE SHEET'S ROOT holds the plate and its frost sampler and lays out no box; a
             site's fade of `--sheet-fade` here takes the frost with the plate. -->
        <div v-if="present" data-slot="sheet" style="display: contents">
            <RekaDialogContent
                data-engagement="presented"
                v-bind="{
                    ...forwardedToContent,
                    ...$attrs,
                    ...dock.portalAttrs.value,
                    inert: closingInert,
                    disableOutsidePointerEvents: exitPress.blockOutside.value,
                    ...leave.attrs,
                    ...(dialogRoot.modal.value ? {} : { onWheel: keepWheel }),
                }"
                :aria-modal="dialogRoot.modal.value ? 'true' : undefined"
                :force-mount="contentForceMount"
                :class="contentClass"
                :style="contentStyle"
                :data-surface="props.surface"
                :data-scrim="dialogRoot.modal.value ? props.scrim : undefined"
                data-slot="sheet-content"
                @escape-key-down="layer.onEscapeKeyDown"
                @close-auto-focus="onCloseAutoFocus"
                @keydown="loopTab"
                @pointer-down-outside="shadow.pointerDownOutside($event); exitPress.letThrough($event)"
                @focus-outside="shadow.focusOutside"
                @interact-outside="onInteractOutside"
                :data-side="props.side"
                :data-edge="edge"
                :data-modal="dialogRoot.modal.value ? undefined : 'false'"
                :data-detents="detented ? '' : undefined"
                :data-origin="grown ? '' : undefined"
                :data-flush="edgeGap < 0.5 ? '' : undefined"
                :data-dragging="sheetDetents.dragging.value ? '' : undefined"
                :data-scroll="props.scroll ? '' : undefined"
                :data-motion="motionAxis.dataMotion.value"
                @pointerdown="detented ? sheetDetents.onPointerdown($event) : undefined"
            >
                <!-- Hidden anchor — the focus-handoff watch resolves the live content root
                     via `closest`, never a Presence-transient `$el`. -->
                <span ref="contentAnchorEl" hidden />
                <RekaDialogTitle v-if="props.ariaLabel" class="sr-only">{{
                    props.ariaLabel
                }}</RekaDialogTitle>
                <!-- THE ✕ — the fifth of the merge's five affordances, and it is the
                     SIBLING'S control, not a second one: the 44px target, the inset
                     capsule, the hover/press split and the focus ring are authored once in
                     `dialog/styles.css` on an UNSCOPED `[data-slot="dialog-close"]`, so the
                     sheet composes that rule and adds only its own gutter reservation.

                     UNCONDITIONAL, on the same ground the plate's is conditional. The plate
                     carries a `dismiss` axis and drops the ✕ on two of its three rungs; the
                     sheet carries no such axis — its dismissal is always free (Esc, outside
                     press, and a flick that resolves onto `0`) — so a knob here could only
                     hide the control on a surface that stays dismissable regardless.

                     DOM-FIRST, as on the plate: authored ahead of the content so tab order,
                     DOM order and the family's one contract agree. -->
                <RekaDialogClose data-engagement="pressed" data-slot="dialog-close">
                    <svg
                        class="size-(--ui-glyph)"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                    <span class="sr-only">Close</span>
                </RekaDialogClose>
                <!-- THE GRIP. It is the ladder, not a decoration of it: a slider over the
                     rungs for the keyboard, and a width that tracks the live scalar for the
                     eye. Its hover affordance is scoped to ITS OWN region — the shipped
                     drawer moved this mark from 456px away because the rule was written
                     plate-wide, which is a plate reacting to nothing. -->
                <div
                    v-if="detented"
                    data-engagement="dragged"
                    data-slot="sheet-detent-handle"
                    role="slider"
                    tabindex="0"
                    aria-label="Sheet position"
                    :aria-orientation="
                        edge === 'left' || edge === 'right'
                            ? 'horizontal'
                            : 'vertical'
                    "
                    :aria-valuemin="ladder[0]"
                    :aria-valuemax="ladder[ladder.length - 1]"
                    :aria-valuenow="ladder[rungIndex]"
                    :aria-valuetext="rungValueText"
                    @keydown="onGripKeydown"
                >
                    <!-- The mark carries the scalar ITSELF: `--detent-t` does not inherit,
                         and both of its read-out legs are rules on this element. -->
                    <span
                        data-slot="sheet-detent-grip"
                        :style="markStyle"
                        aria-hidden="true"
                    />
                </div>
                <!-- One stable inner region: it packs content at intrinsic height, and
                     `scroll` only changes that region's overflow. The plate and sampler
                     remain stationary siblings. -->
                <div ref="regionEl" data-slot="sheet-content-region">
                    <slot />
                </div>
            </RekaDialogContent>
            <!-- ONE NONINTERACTIVE, MASK-GRADED BACKDROP SAMPLE — and it is the surface's
                 SIBLING, not its child, because a child of this plate CANNOT SAMPLE THE PAGE.
                 The glass recipe carries a `plus-lighter` specular pseudo and a `soft-light`
                 grain pseudo, and a descendant with a blend mode makes its parent an isolated
                 group: every child's backdrop sample stops at the plate it sits on, so the
                 filter landed nothing and a masked gradient tint painted in its place while
                 computed style read `blur(34px) saturate(1.5)` the whole time. The figures and
                 the isolation ladder are at `styles.css`; the cure is measured, not inferred.

                 It is authored AFTER the surface so the surface is an acceptable anchor for it
                 (anchor positioning only looks BACKWARD in tree order) — the box is the
                 surface's own, at every rung and through the slide, with no second size law.
                 Paint order is z-index's, one rung under the surface, so DOM order costs
                 nothing. The host's flat blur stays off: this is the sole sampler. -->
            <span
                v-if="haloPresent"
                :style="haloStyle"
                data-slot="glass-graded-halo"
                :data-side="props.side"
                :data-edge="edge"
                :data-flush="edgeGap < 0.5 ? '' : undefined"
                :data-corners="plateCorners ? '' : undefined"
                :data-detents="detented ? '' : undefined"
                :data-modal="dialogRoot.modal.value ? undefined : 'false'"
                aria-hidden="true"
            />
        </div>
    </ModalPortal>
</template>
