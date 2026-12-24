<script setup lang="ts">
import {
    type HTMLAttributes,
    computed,
    type CSSProperties,
    inject,
    ref,
    shallowRef,
    watch,
} from "vue";
import {
    DialogClose as RekaDialogClose,
    DialogContent as RekaDialogContent,
    DialogPortal as RekaDialogPortal,
    DialogTitle as RekaDialogTitle,
    useForwardPropsEmits,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
import { useReducedMotion } from "../../composables/motion/core/useReducedMotion";
import ModalOverlay from "./ModalOverlay.vue";
import { DIALOG_ORIGIN } from "./origin";
import { originFrame, readOrigin as readOriginBox, type OriginBox } from "../_shared/overlay/origin";
import { useResizeObserver } from "../../composables/dom";
import type { Motion, Surface } from "../_shared/axes";
import { useMotionAxis } from "../_shared/useMotionAxis";
import { surfaceClass } from "../_shared/surface/resolve";
import { PLATE_FADE, scrimOpacity } from "../sheet/motion";
import { coveredZ, useModalLayer } from "../_shared/overlay/modal-layers";
import { deepActive } from "../_shared/focus";
import {
    holdsFocus,
    keepTriggerPress,
    returnFocusQuietly,
    useDockParticipation,
    useExitPress,
    useModalShortcutBarrier,
    useOverlayOutside,
} from "../_shared/overlay";
import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";
import { warnTitleBeside } from "../_shared/overlay/title";
import { useDialogRoot, useShadowModal, useTeleportTarget } from "../_shared/overlay/shadow-modal";
import type { DismissableContentEmits } from "../_shared/interaction";

/**
 * The DISMISSAL GRAMMAR — one axis, three rungs, and every "confirm dialog" and "gate"
 * the library used to duplicate falls out of it:
 *
 *   free (default)  ✕ · Esc · outside   — a dialog
 *   deliberate      Esc · outside       — a confirm
 *   locked          rebuffs Esc AND outside — a gate
 *
 * The old boolean close knob folds into it, and no `Confirm*`/`Gate*` symbol is minted:
 * destructive tone stays `<Button tone="destructive">` — named presets live in consumers.
 */
export type DialogDismiss = "free" | "deliberate" | "locked";

/** How heavily a modal's scrim dims the page: 40, 50 (the default) or 80 percent. */
export type DialogScrim = "subtle" | "default" | "strong";

export interface DialogContentProps {
    forceMount?: boolean;
    disableOutsidePointerEvents?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
    motion?: Motion;
    scroll?: boolean;
    dismiss?: DialogDismiss;
    /** How heavily the scrim dims the page behind a modal Dialog. */
    scrim?: DialogScrim;
    /**
     * A title for screen readers only: the surface's accessible name when it shows no
     * `DialogTitle` of its own. Render one or the other, never both.
     */
    ariaLabel?: string;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DialogContentProps>(), {
    surface: "glass",
    scroll: false,
    dismiss: "free",
    scrim: "default",
});
const emits = defineEmits<DismissableContentEmits & { leaveFinished: [] }>();

const delegatedProps = computed(() => {
    const {
        class: _,
        surface: _su,
        motion: _mo,
        scroll: _sl,
        dismiss: _di,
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
const live = computed(() => motionAxis.resolved.value !== "off");

const dialogRoot = useDialogRoot();

// The app's accelerators go quiet while a MODAL plate is open — reka's own `modal`
// flag is the measurement, because that is the flag that traps focus and makes the
// page behind inert; a `modal={false}` dialog leaves the page operable and its
// keyboard with it. Raised here, in setup, ahead of anything the slot registers.
useModalShortcutBarrier(() => dialogRoot.open.value && dialogRoot.modal.value);
// A modal plate holds the page through its scrim. On touch a `modal={false}` one holds
// the page's scroll too, and the page beside it stays live to a tap
// (`useOverlayOutside`).
useOverlayOutside(
    () => dialogRoot.open.value,
    () => dialogRoot.modal.value,
);

// A dialog opened from a dock seat is part of that dock. While open it
// holds the dock and its content carries the dock's mark, so focus moving into it and a
// press inside it are not leaving the dock, however the dock was opened, and on close
// focus returns to a live seat. It closes with the dock's fold, by its own exit (R-9).
const dock = useDockParticipation({
    hold: () => dialogRoot.open.value,
    close: () => dialogRoot.onOpenChange(false),
});

// THE ORIGIN. With one, the plate grows out of its opener's rect: the frame lerps the
// plate's centre and size between that rect and its own resting box on the mount position.
// The opener's rect is read at the open, the plate's own once it is laid out. Without one,
// the plate blooms in place. The rule and the frame are the ones every surface with an
// origin reads (`_shared/overlay/origin.ts`). The way out does not retrace it: the plate
// fades where it stands (`frameAt` below).
//
// THE RESTING BOX is read for every plate, origin or not: the focus veil under a modal
// plate centres and sizes its frost on it, so the one blur covers the whole plate wherever
// it is seated (the command palette hangs from a fixed top).
type Box = OriginBox;
const origin = inject(DIALOG_ORIGIN, () => null);
const from = shallowRef<Box | null>(null);
const rest = shallowRef<Box | null>(null);

const readOrigin = (): Box | null => readOriginBox(origin());

/** The plate's own box, without the frame and the squish this component writes. */
function restRect(el: HTMLElement): Box | null {
    const { transform, scale } = el.style;
    el.style.transform = "none";
    el.style.scale = "1";
    const rect = el.getBoundingClientRect();
    el.style.transform = transform;
    el.style.scale = scale;
    return rect.width >= 1 && rect.height >= 1 ? rect : null;
}

const contentAnchorEl = ref<HTMLElement | null>(null);
// Render one title or the other: a site's development build names a DialogTitle drawn beside
// `ariaLabel`. The site's bundler replaces `process.env.NODE_ENV`, as it does for Vue's own
// warnings, and drops this from its production build; glass's library build leaves it in
// place. The try keeps a page built with no replacement from throwing.
try {
    if (process.env.NODE_ENV !== "production")
        warnTitleBeside("DialogContent", () => props.ariaLabel, contentAnchorEl);
} catch {
    // No replacement: no warning.
}
const resolveContentEl = (): HTMLElement | null =>
    (contentAnchorEl.value?.closest(
        '[data-slot="dialog-content"]',
    ) as HTMLElement | null) ?? null;

// The open is read in the flush it changes in, before anything renders and before the
// mount spring sees it: the opener while the page under the plate is as it was, and on a
// reopen the plate's resting box (it is still laid out). A close reads nothing: the plate
// leaves where it is.
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (!open) return;
        const el = resolveContentEl();
        from.value = readOrigin();
        rest.value = el ? restRect(el) : null;
    },
    { flush: "pre", immediate: true },
);

// ONE mount spring per entrance. MOTION-CANON gives the MODAL a single row: the plate
// presents in place. Grown from an origin it rides `bloom`, at every size: an entrance
// lands at its rest and never passes it, so the plate never grows past its own box. The
// row is read at each open, from the rect the frame grows the plate from (an opener that
// had left the page by the open gives none; one that leaves later keeps the open's rect),
// never chosen by a consumer.
// Grown from an origin, the entrance waits at the opener until the plate has a box to grow
// into, so a plate whose body lays out late still grows from its opener; the scrim comes in
// meanwhile (the mount's lead), so the page shows that the press took.
const teleportTarget = useTeleportTarget();
const springMount = useSpringMount({
    open: dialogRoot.open,
    preset: () => (from.value ? "bloom" : "present"),
    hold: () => from.value !== null && rest.value === null,
    // The plate, or before it renders the layer it is drawn in: a Dialog opened by its `open`
    // with no trigger reads the clock there from its first open.
    within: () => resolveContentEl() ?? teleportTarget(),
});
const reducedMotion = useReducedMotion();

// THE WAY OUT FADES WHERE IT STANDS. The frame (the plate's place and size) follows the
// spring's position on a fresh entrance. A close holds it where it stands, and only the
// opacity follows the exit, so the plate neither shrinks nor returns to its opener. A
// reopen during the exit turns from that held frame and brings it home as the spring brings
// the position home, in step and without the rebound, so a plate that never left its rest
// does not pulse. A fresh open (the plate gone) grows from the opener again.
const frameMode = shallowRef<"grow" | "held" | "turn">("grow");
const heldFrame = shallowRef(0);
const turnFrom = shallowRef(1);
const frameAt = (p: number): number =>
    frameMode.value === "grow"
        ? p
        : frameMode.value === "held"
          ? heldFrame.value
          : turnFrom.value > 0
            ? heldFrame.value * Math.min(1, Math.max(0, p / turnFrom.value))
            : 0;
watch(
    () => dialogRoot.open.value,
    (open) => {
        const p = springMount.position.value;
        if (open && (!springMount.present.value || p >= 1)) {
            frameMode.value = "grow";
            return;
        }
        heldFrame.value = frameAt(p);
        turnFrom.value = p;
        frameMode.value = open ? "turn" : "held";
    },
    { flush: "sync" },
);

// In place, the plate squishes into its size on `scale:`. The centring rides `translate:`
// (authored in styles.css so it survives motion="off"), each on its OWN longhand: a
// `transform: translate() scale()` holding the centring would re-derive the −50% offset
// off the scaled box and drift the plate off centre mid-bloom. From an origin, the frame
// is a `transform` laid over that centring, centre-origin like every FLIP the library
// writes: its translate moves the plate's centre and its scale sizes the box about it.
//
// The transition lists only the plate's legs of a scrim weight's change (`PLATE_FADE`), so
// the spring's values are the sole source of the motion and a weight changed while open
// still tweens the plate on the scrim's clock.
//
// No `animation: none` leg: the plate composes no `animate-in`/`animate-out` utility
// and no `.glass-reveal`, so there is no keyframe to defeat — and writing one here
// would silence the rebuff, which needs this element's animation channel.
const springStyle = computed<CSSProperties | undefined>(() => {
    if (!live.value) return undefined;
    const p = springMount.position.value; // 0 = mounted, 1 = dismissed
    const frame = frameAt(p);
    // Under reduced motion the position is a fade's clock: the plate keeps its size and
    // its place, origin or not.
    if (reducedMotion.value)
        return { transform: "none", scale: "1", opacity: String(1 - p), transition: PLATE_FADE };
    if (from.value) {
        // Until the plate is laid out its resting box is unknown, and it paints nothing.
        if (!rest.value)
            return { transform: "none", scale: "1", opacity: "0", transition: PLATE_FADE };
        return {
            transform: originFrame(from.value, rest.value, frame),
            transformOrigin: "50% 50%",
            scale: "1",
            opacity: String(1 - p),
            transition: PLATE_FADE,
        };
    }
    return {
        transform: "none",
        scale: String(1 - 0.05 * frame),
        opacity: String(1 - p),
        transition: PLATE_FADE,
    };
});

// Mount-hold — the spring, not a keyframe, owns unmount timing.
const contentForceMount = computed(() =>
    live.value ? springMount.present.value || dialogRoot.open.value : props.forceMount,
);
// A closing plate is inert (non-interactive, untabbable, out of the a11y tree) while it
// animates out, so the mounted-but-closing window is never tabbable.
const closingInert = computed(() =>
    live.value && !dialogRoot.open.value ? "" : undefined,
);
// CO-TERMINATION, not a re-timed exit. The scrim reads the mount's lead, which is the
// plate's own position except while a plate with no box yet waits at its opener: then the
// scrim comes in by itself, and the plate takes it back once it has grown past it. A close
// carries both on one exit clock, so they land together, and the plate mints no literal.
const scrimAlpha = computed(() =>
    live.value ? scrimOpacity(springMount.lead.value) : null,
);
const scrimForceMount = computed(() =>
    live.value ? springMount.present.value || dialogRoot.open.value : undefined,
);
// A modal plate takes its place in the modal order for as long as its scrim is present,
// so a dialog opened from another one stands above it wherever either was declared.
const layer = useModalLayer(
    () =>
        dialogRoot.modal.value &&
        (dialogRoot.open.value || (live.value && springMount.present.value)),
);

// Focus handoff — the closing plate keeps a mounted-but-inert Presence beyond reka's
// logical close, stranding focus on `<body>` for the exit window. Hand it to the trigger
// at the LOGICAL close. The handoff runs after the render that closes the plate: until
// then reka's focus trap still holds the plate and pulls a focus moved out of it straight
// back in. By then focus is still in the plate, or on `<body>` if the inert plate has
// already dropped it.
const shadow = useShadowModal({ modal: () => dialogRoot.modal.value, content: resolveContentEl });
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (!live.value || open !== false) return;
        const active = deepActive();
        if (!active || active === document.body || holdsFocus(resolveContentEl()))
            dialogRoot.triggerElement.value?.focus({ preventScroll: true });
    },
    { flush: "post" },
);
const onCloseAutoFocus = returnFocusQuietly(() => dialogRoot.triggerElement.value);

// A plate mounted by the open is measured once it is laid out, before it first paints.
watch(
    [() => dialogRoot.open.value, contentAnchorEl],
    ([open]) => {
        if (!open || rest.value) return;
        const el = resolveContentEl();
        if (el) rest.value = restRect(el);
    },
    { flush: "post" },
);
// The resting box follows the plate's size, read again where the plate is seated: content
// that arrives after the open (an async body) grows the plate, and the palette's list
// shrinks under the reader's typing below its fixed top. A plate first laid out at under a
// pixel (a host's body not yet rendered) is measured here once it has a size, which lets
// its held entrance go. A box under a pixel is no box: a plate whose body goes (a loading
// state swapped in) holds again at its opener.
const contentEl = computed(() => (contentAnchorEl.value ? resolveContentEl() : null));
useResizeObserver(
    contentEl,
    (_rect, entry) => {
        const size = entry.borderBoxSize?.[0];
        if (!size) return;
        if (size.inlineSize < 1 || size.blockSize < 1) {
            rest.value = null;
            return;
        }
        const el = contentEl.value;
        if (dialogRoot.open.value && el) rest.value = restRect(el);
    },
    { box: "border-box", rafBatch: false },
);

// A plate seated from a fixed top (the palette) moves when the viewport changes height,
// and keeps its size, so the observer above does not see it: its box is read again then.
watch(
    () => dialogRoot.open.value,
    (open, _was, onCleanup) => {
        if (!open || typeof window === "undefined") return;
        const reread = () => {
            const el = contentEl.value;
            if (el) rest.value = restRect(el);
        };
        window.addEventListener("resize", reread);
        onCleanup(() => window.removeEventListener("resize", reread));
    },
    { immediate: true },
);

// THE REBUFF. `locked` refuses Esc and outside-press, and the refusal is PERCEPTIBLE:
// a monotonically-increasing count drives the rung the portaled node carries, so every
// refusal starts a fresh run. There is no completion handshake to miss and therefore no
// latch — the class of bug that made the demo's hand-rolled cue fire at most once, and in
// fact never, because a scoped rule cannot reach a portaled element.
const rebuffCount = ref(0);
// The parity rung. CSS restarts an animation only when `animation-name` changes, so the
// two rungs alternate and consecutive refusals each get a fresh run.
const rebuffRung = computed(() =>
    rebuffCount.value === 0 ? undefined : rebuffCount.value % 2 === 1 ? "a" : "b",
);
const closeVisible = computed(() => props.dismiss === "free");
function refuse(event: Event) {
    if (props.dismiss !== "locked") return;
    event.preventDefault();
    rebuffCount.value += 1;
}
// A double click opens a confirm on its first press and lands its second on the scrim a few
// ms later. WebKit has armed reka's outside press by then (Chromium has not), so the opening
// gesture dismissed its own confirm. `deliberate` refuses an outside press for one
// double-click window from the open, with no rebuff cue; Esc and every later press dismiss.
const DOUBLE_CLICK_MS = 500;
let openedAt = -Infinity;
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (open) openedAt = performance.now();
    },
    { immediate: true, flush: "sync" },
);
function refuseOutside(event: Event) {
    if (props.dismiss === "deliberate" && performance.now() - openedAt < DOUBLE_CLICK_MS)
        event.preventDefault();
    else refuse(event);
}

const forwarded = useForwardPropsEmits(delegatedProps, emits);

// Once the exit has finished, the plate says so (`_shared/overlay/held-leave.ts`).
const leave = useHeldLeaveFinished({
    kind: "dialog",
    open: () => dialogRoot.open.value,
    present: () => contentForceMount.value || dialogRoot.open.value,
    element: resolveContentEl,
    emit: () => emits("leaveFinished"),
});
// The forwarded emits carry the leave emit as a listener; on reka's content it would
// land on the element and answer the DOM event of the same name a second time.
const forwardedToContent = computed(() => {
    const { onLeaveFinished: _leave, ...rest } = forwarded.value as Record<
        string,
        unknown
    >;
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

// The plate rides the floating tier's LIFT (edge, rim, under-shadow) at its OWN ink:
// one step above resting, one below floating — the control-centre modal, see-through
// enough that the page reads behind it, occluding enough to be a modal. The rung is
// re-pointed through the ONE seam the ladder itself uses (`--glass-veil-tier`, read by
// `@utility glass-plate`), so there is no second plate recipe and no double-named token.
// `surface="opaque"` still reaches `--glass-level: 0` — the same machinery, zeroed.
//
// The surface corner rides the relay, as the sheet's does: the floating rung paints
// `var(--radius-ctx)`, which outranks the corner the stylesheet states at `:where()`
// weight. Publishing the corner and the pad also lets a nested surface derive a corner
// concentric with it, down to the relay's floor.
const contentStyle = computed<CSSProperties>(() => ({
    "--glass-veil-tier": "var(--glass-veil-dialog)",
    "--radius-ctx": "var(--radius-surface)",
    "--radius-inset": "var(--space-family)",
    ...((motionAxis.hostStyle.value as CSSProperties | undefined) ?? {}),
    ...(springStyle.value ?? {}),
    ...(layer.covered.value ? { zIndex: coveredZ(layer.index.value) } : {}),
}));

// What a live open and a live leave run: the plate, and on a modal one its dim and its veil.
const motionCount = computed(() =>
    live.value ? (dialogRoot.modal.value ? 3 : 1) : undefined,
);

// Geometry is authored ONCE, in `dialog/styles.css`, off named space rungs — there is
// no inline structural string left to disagree with it. What stays here is identity:
// position, layer, the surface tier and the room corner.
const contentClass = computed(() =>
    cn(
        "fixed z-modal",
        surfaceClass("floating"),
        props.scroll ? "max-h-[calc(100dvh-2rem)] overflow-y-auto" : "",
        props.class,
    ),
);
</script>

<template>
    <RekaDialogPortal :force-mount="contentForceMount">
        <!-- `veil` is passed HERE and nowhere else, with the plate's resting box: the
             veil's frost is centred and sized on the plate, wherever it is seated.
             `sheet/SheetContent.vue` composes the same scrim and passes none. -->
        <ModalOverlay
            v-bind="dock.portalAttrs.value"
            veil
            :veil-box="rest"
            :weight="props.scrim"
            :opacity="scrimAlpha"
            :force-mount="scrimForceMount"
            :layer="layer.index.value"
        />
        <RekaDialogContent
            v-bind="{
                ...forwardedToContent,
                ...$attrs,
                ...dock.portalAttrs.value,
                inert: closingInert,
                disableOutsidePointerEvents: exitPress.blockOutside.value,
                ...leave.attrs,
            }"
            :aria-modal="dialogRoot.modal.value ? 'true' : undefined"
            :force-mount="contentForceMount"
            :class="contentClass"
            :style="contentStyle"
            :data-surface="props.surface"
            :data-scrim="dialogRoot.modal.value ? props.scrim : undefined"
            data-slot="dialog-content"
            :data-origin="from ? '' : undefined"
            :data-motion-count="motionCount"
            @close-auto-focus="onCloseAutoFocus"
            :data-dismiss="props.dismiss"
            :data-rebuff="rebuffRung"
            :data-scroll="props.scroll ? '' : undefined"
            :data-motion="motionAxis.dataMotion.value"
            @escape-key-down="refuse"
            @pointer-down-outside="shadow.pointerDownOutside($event); exitPress.letThrough($event) || refuseOutside($event)"
            @focus-outside="shadow.focusOutside"
            @interact-outside="keepTriggerPress($event, dialogRoot.triggerElement.value)"
        >
            <!-- Hidden anchor — the focus-handoff watch resolves the live content root
                 via `closest`, never a Presence-transient `$el`. -->
            <span ref="contentAnchorEl" hidden />
            <RekaDialogTitle v-if="props.ariaLabel" class="sr-only">{{
                props.ariaLabel
            }}</RekaDialogTitle>
            <!-- DOM-FIRST. The ✕ was reachable last by Tab while reading first visually;
                 it is authored first so tab order, DOM order and visual order agree. -->
            <!-- The glyph is inline, not an icon-package import. It is two strokes, it
                 is this surface's only icon, and a static import put the whole icon module
                 in the boot graph of every consumer that mounts a Dialog — including the
                 command palette, which sets `deliberate` and never renders a ✕ at all. -->
            <RekaDialogClose v-if="closeVisible" data-slot="dialog-close">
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
            <slot />
        </RekaDialogContent>
    </RekaDialogPortal>
</template>
