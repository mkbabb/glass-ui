<script setup lang="ts">
import {
    type HTMLAttributes,
    computed,
    type CSSProperties,
    ref,
    shallowRef,
    watch,
} from "vue";
import {
    DialogClose as RekaDialogClose,
    DialogContent as RekaDialogContent,
    DialogTitle as RekaDialogTitle,
    useForwardPropsEmits,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { useReducedMotion } from "../../composables/motion/core/useReducedMotion";
import ModalOverlay from "./ModalOverlay.vue";
import { useDialogOrigin } from "./origin";
import { useAway } from "../_shared/overlay/grow-away";
import { readOrigin, type OriginBox } from "../_shared/overlay/origin";
import { useSecondPress } from "../_shared/overlay/turn-press";
import { useResizeObserver } from "../../composables/dom/useResizeObserver";
import type { Motion, Surface } from "../_shared/axes";
import { useMotionAxis } from "../_shared/useMotionAxis";
import { surfaceClass } from "../_shared/surface/resolve";
import { PLATE_FADE, scrimOpacity } from "../sheet/motion";
import { deepActive } from "../_shared/focus";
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
import type { DismissableContentEmits, PointerDownOutsideEvent } from "../_shared/interaction";
import { installPress } from "../../composables/motion/engage/engageMarks";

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
    dismiss: "free",
    scrim: "default",
});
const emits = defineEmits<
    DismissableContentEmits & {
        leaveFinished: [];
        /** A plate that grows (`origin`, `grow`) has come to rest, or is back. */
        settle: [state: "open" | "closed"];
    }
>();

const delegatedProps = computed(() => {
    const {
        class: _,
        surface: _su,
        motion: _mo,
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
const opener = useOpener(dialogRoot.triggerElement);

// Its place, its host, its Escape and the page's keyboard are the contract's
// (`_shared/overlay/contract.ts`), taken in setup, ahead of anything the slot registers.
const layer = useOverlayLayer({
    role: "dialog",
    modal: () => dialogRoot.modal.value,
    trigger: () => dialogRoot.triggerElement.value ?? deepActive(),
    open: () => dialogRoot.open.value,
    element: () => resolveContentEl(),
    emit: (event) => {
        emits("escapeKeyDown", event);
        refuse(event);
    },
    close: () => dialogRoot.onOpenChange(false),
});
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
// focus returns to a live seat. It closes with the dock's fold, by its own exit.
const dock = useDockParticipation({
    hold: () => dialogRoot.open.value,
    close: () => dialogRoot.onOpenChange(false),
});

// THE ORIGIN. With one, or under `grow` with a trigger, the plate grows out of what was
// pressed and goes back into it (`_shared/overlay/grow-away.ts`); without, it presents in
// place on the mount spring below.
//
// THE RESTING BOX is read for a plate in place: the focus veil under a modal plate centres
// and sizes its frost on it, so the one blur covers the whole plate wherever it is seated
// (the command palette hangs from a fixed top).
type Box = OriginBox;
const origin = useDialogOrigin(() => dialogRoot.triggerElement.value);
const grown = shallowRef(false);
const rest = shallowRef<Box | null>(null);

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

// Whether this open grows is read in the flush it happens in, ahead of the mount spring, which
// carries a plate in place alone.
const away = useAway({
    plate: resolveContentEl,
    origin,
    words: () => [...(resolveContentEl()?.children ?? [])].filter((el) => !(el as HTMLElement).hidden),
    behind: () => [scrimEl()],
    // Its title comes first, and the plate opens under it.
    heads: () => true,
    landed: () => emits("settle", "open"),
});
/** The dim right before the plate in its portal. */
const scrimEl = () => {
    const el = resolveContentEl()?.previousElementSibling;
    return el?.getAttribute("data-slot") === "modal-scrim" ? el : null;
};
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (open) {
            if (!away.present.value) grown.value = live.value && origin() !== undefined;
            if (grown.value) away.begin();
        } else if (grown.value) away.close();
    },
    { flush: "sync", immediate: true },
);
// A second press where it grew from, as it opens, is the hand that opened it (`turn-press.ts`).
useSecondPress({ open: () => dialogRoot.open.value && grown.value, box: () => readOrigin(origin()) });
watch(away.present, (present) => present || emits("settle", "closed"), { flush: "sync" });
// In place, the plate's box is read in the flush of the open, before anything renders: on a
// reopen it is still laid out.
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (!open) return;
        const el = resolveContentEl();
        rest.value = el ? restRect(el) : null;
    },
    { flush: "pre", immediate: true },
);

// ONE mount spring per entrance in place. MOTION-CANON gives the MODAL a single row: the
// plate presents in place.
const teleportTarget = useTeleportTarget();
const presence = usePresence({
    open: computed(() => dialogRoot.open.value && !grown.value),
    preset: "present",
    // The plate, or before it renders the layer it is drawn in: a Dialog opened by its `open`
    // with no trigger reads the clock there from its first open.
    within: () => resolveContentEl() ?? teleportTarget(),
});
const reducedMotion = useReducedMotion();

// THE WAY OUT FADES WHERE IT STANDS. The frame (the plate's size) follows the spring's
// position on a fresh entrance. A close holds it where it stands, and only the opacity
// follows the exit, so the plate does not shrink. A reopen during the exit turns from that
// held frame and brings it home as the spring brings the position home, in step and without
// the rebound, so a plate that never left its rest does not pulse.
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
        const p = presence.position.value;
        if (open && (!presence.present.value || p >= 1)) {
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
// off the scaled box and drift the plate off centre mid-bloom. A plate that grows takes none
// of these: its trip is played by the browser (`away`).
//
// The transition lists only the plate's legs of a scrim weight's change (`PLATE_FADE`), so
// the spring's values are the sole source of the motion and a weight changed while open
// still tweens the plate on the scrim's clock.
//
// No `animation: none` leg: the plate composes no `animate-in`/`animate-out` utility
// and no `.glass-reveal`, so there is no keyframe to defeat — and writing one here
// would silence the rebuff, which needs this element's animation channel.
const springStyle = computed<CSSProperties | undefined>(() => {
    if (!live.value || grown.value) return undefined;
    const p = presence.position.value; // 0 = mounted, 1 = dismissed
    const frame = frameAt(p);
    // Under reduced motion the position is a fade's clock: the plate keeps its size.
    if (reducedMotion.value)
        return { transform: "none", scale: "1", opacity: String(1 - p), transition: PLATE_FADE };
    return {
        transform: "none",
        scale: String(1 - 0.05 * frame),
        opacity: String(1 - p),
        transition: PLATE_FADE,
    };
});

const mounted = computed(() => (grown.value ? away.present.value : presence.present.value));
// Mount-hold — the spring, not a keyframe, owns unmount timing.
const contentForceMount = computed(() =>
    live.value ? mounted.value || dialogRoot.open.value : props.forceMount,
);
// A closing plate is inert (non-interactive, untabbable, out of the a11y tree) while it
// animates out, so the mounted-but-closing window is never tabbable.
const closingInert = computed(() =>
    live.value && !dialogRoot.open.value ? "" : undefined,
);
// CO-TERMINATION, not a re-timed exit. The scrim reads the
// plate's own position (a plate that grows plays its dim beside it). A close
// carries both on one exit clock, so they land together, and the plate mints no literal.
const scrimAlpha = computed(() =>
    live.value && !grown.value ? scrimOpacity(presence.position.value) : null,
);
const scrimForceMount = computed(() =>
    live.value ? mounted.value || dialogRoot.open.value : undefined,
);
const present = computed(() => contentForceMount.value || dialogRoot.open.value);

// Focus handoff — the closing plate keeps a mounted-but-inert Presence beyond reka's
// logical close, stranding focus on `<body>` for the exit window. Hand it to the trigger
// at the LOGICAL close. The handoff runs after the render that closes the plate: until
// then reka's focus trap still holds the plate and pulls a focus moved out of it straight
// back in. By then focus is still in the plate, or on `<body>` if the inert plate has
// already dropped it.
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

// A plate mounted by the open is measured once it is laid out, before it first paints.
watch(
    [() => dialogRoot.open.value, contentAnchorEl],
    ([open]) => {
        if (!open) return;
        if (grown.value) return away.laid();
        if (rest.value) return;
        const el = resolveContentEl();
        if (el) rest.value = restRect(el);
    },
    { flush: "post" },
);
// The resting box follows the plate's size, read again where the plate is seated: content
// that arrives after the open (an async body) grows the plate, and the palette's list
// shrinks under the reader's typing below its fixed top. A plate first laid out at under a
// pixel (a host's body not yet rendered) is measured here once it has a size, and a plate
// that grows sets out then; one that is out takes its new size in one more trip.
const contentEl = computed(() => (contentAnchorEl.value ? resolveContentEl() : null));
useResizeObserver(
    contentEl,
    (_rect, entry) => {
        if (grown.value) return away.laid();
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

function onPointerDownOutside(event: PointerDownOutsideEvent) {
    layer.keepOutside(event);
    if (event.defaultPrevented) return;
    shadow.pointerDownOutside(event);
    if (!exitPress.letThrough(event)) refuseOutside(event);
}
function onInteractOutside(event: Event) {
    layer.keepOutside(event);
    keepTriggerPress(event, dialogRoot.triggerElement.value);
}

const forwarded = useForwardPropsEmits(delegatedProps, emits);

// Once the exit has finished, the plate says so (`_shared/overlay/held-leave.ts`).
const leave = useHeldLeaveFinished({
    kind: "dialog",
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
    } = forwarded.value as Record<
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
// The plate publishes its corner (dialog/styles.css draws it) and its pad, as the sheet's
// does, so a nested surface derives a corner concentric with it, down to the relay's floor.
const contentStyle = computed<CSSProperties>(() => ({
    ...layer.dock.value,
    "--glass-veil-tier": "var(--glass-veil-dialog)",
    "--radius-ctx": "calc(var(--radius-surface) + var(--radius-mark))",
    "--radius-inset": "var(--pad-room)",
    ...((motionAxis.hostStyle.value as CSSProperties | undefined) ?? {}),
    ...(springStyle.value ?? {}),
}));

// What a live open and a live leave run: the plate, and on a modal one its dim and its veil.
const motionCount = computed(() =>
    live.value && !grown.value ? (dialogRoot.modal.value ? 3 : 1) : undefined,
);

// Geometry is authored ONCE, in `dialog/styles.css`, off named space rungs — there is
// no inline structural string left to disagree with it. What stays here is identity:
// position, layer, the surface tier and the room corner.
const contentClass = computed(() =>
    cn(
        "fixed z-modal",
        surfaceClass("floating"),
        props.class,
    ),
);

installPress();
</script>

<template>
    <ModalPortal
        :to="layer.to.value"
        :force-mount="contentForceMount"
        :present="present || !dialogRoot.unmountOnHide.value"
        :raised="present && layer.raised.value"
    >
        <!-- `veil` is passed HERE and nowhere else, with the plate's resting box: the
             veil's frost is centred and sized on the plate, wherever it is seated.
             `sheet/SheetContent.vue` composes the same scrim and passes none. -->
        <ModalOverlay
            v-bind="dock.portalAttrs.value"
            :veil="!grown"
            :veil-box="rest"
            :weight="props.scrim"
            :opacity="scrimAlpha"
            :force-mount="scrimForceMount"
        />
        <RekaDialogContent
            data-engagement="presented"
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
            :data-origin="grown ? '' : undefined"
            :data-motion-count="motionCount"
            @close-auto-focus="onCloseAutoFocus"
            @keydown="loopTab"
            :data-dismiss="props.dismiss"
            :data-rebuff="rebuffRung"
            :data-motion="motionAxis.dataMotion.value"
            @escape-key-down="layer.onEscapeKeyDown"
            @pointer-down-outside="onPointerDownOutside"
            @focus-outside="shadow.focusOutside"
            @interact-outside="onInteractOutside"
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
            <RekaDialogClose v-if="closeVisible" data-engagement="pressed" data-slot="dialog-close">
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
    </ModalPortal>
</template>
