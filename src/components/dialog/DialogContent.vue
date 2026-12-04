<script setup lang="ts">
import { type HTMLAttributes, computed, type CSSProperties, ref, watch } from "vue";
import {
    DialogClose as RekaDialogClose,
    DialogContent as RekaDialogContent,
    DialogPortal as RekaDialogPortal,
    useForwardPropsEmits,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
import { useReducedMotion } from "../../composables/motion/core/useReducedMotion";
import ModalOverlay from "./ModalOverlay.vue";
import type { Motion, Surface } from "../_shared/axes";
import { useMotionAxis } from "../_shared/useMotionAxis";
import { surfaceClass } from "../_shared/surface/resolve";
import { scrimOpacity } from "../sheet/motion";
import { coveredZ, useModalLayer } from "../_shared/overlay/modal-layers";
import {
    holdsFocus,
    returnFocusQuietly,
    useExitPress,
    useModalShortcutBarrier,
    useOverlayOutside,
} from "../_shared/overlay";
import { useHeldLeaveFinished } from "../_shared/overlay/held-leave";
import { useDialogRoot, useShadowModal } from "../_shared/overlay/shadow-modal";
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

export interface DialogContentProps {
    forceMount?: boolean;
    disableOutsidePointerEvents?: boolean;
    class?: HTMLAttributes["class"];
    surface?: Surface;
    motion?: Motion;
    scroll?: boolean;
    dismiss?: DialogDismiss;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DialogContentProps>(), {
    surface: "glass",
    scroll: false,
    dismiss: "free",
});
const emits = defineEmits<DismissableContentEmits & { leaveFinished: [] }>();

const delegatedProps = computed(() => {
    const {
        class: _,
        surface: _su,
        motion: _mo,
        scroll: _sl,
        dismiss: _di,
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

// ONE mount spring, ONE curve. MOTION-CANON gives the MODAL a single row, so the curve
// is named here once and the consumer chooses nothing — and the knob that used to offer
// the choice took its bug with it: it was captured non-reactively at setup, so a live
// `prefers-reduced-motion` flip lost both the bloom AND the spring.
const springMount = useSpringMount({ open: dialogRoot.open, preset: "present" });
const reducedMotion = useReducedMotion();

// The entrance is UNTOUCHED — anisotropic squish into a small overshoot, then settle.
// The centring rides `translate:` (authored in styles.css so it survives motion="off")
// and the squish rides `scale:`, each its OWN longhand: a `transform: translate()
// scale()` composes ONE matrix, so the squish would re-derive the −50% offset off the
// scaled box and drift the plate off centre mid-bloom.
//
// No `animation: none` leg: the plate composes no `animate-in`/`animate-out` utility
// and no `.glass-reveal`, so there is no keyframe to defeat — and writing one here
// would silence the rebuff, which needs this element's animation channel.
const springStyle = computed<CSSProperties | undefined>(() => {
    if (!live.value) return undefined;
    const p = springMount.position.value; // 0 = mounted, 1 = dismissed
    // Under reduced motion the position is a fade's clock: the plate keeps its size.
    return {
        transform: "none",
        scale: reducedMotion.value ? "1" : String(1 - 0.05 * p),
        opacity: String(1 - p),
        transition: "none",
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
// CO-TERMINATION, not a re-timed exit. Scrim and plate read the SAME live scalar, so
// they cannot desync through an interrupt and they land together; the exit stays
// fade-led at 150ms, which is already correct, and the plate mints no literal.
const scrimAlpha = computed(() =>
    live.value ? scrimOpacity(springMount.position.value) : null,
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
const contentAnchorEl = ref<HTMLElement | null>(null);
const resolveContentEl = (): HTMLElement | null =>
    (contentAnchorEl.value?.closest(
        '[data-slot="dialog-content"]',
    ) as HTMLElement | null) ?? null;
const shadow = useShadowModal({ modal: () => dialogRoot.modal.value, content: resolveContentEl });
watch(
    () => dialogRoot.open.value,
    (open) => {
        if (!live.value || open !== false) return;
        const active = document.activeElement;
        if (!active || active === document.body || holdsFocus(resolveContentEl()))
            dialogRoot.triggerElement.value?.focus({ preventScroll: true });
    },
    { flush: "post" },
);
const onCloseAutoFocus = returnFocusQuietly(() => dialogRoot.triggerElement.value);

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
// The room corner rides the relay, as the sheet's does: the floating rung paints
// `var(--radius-ctx)`, which outranks the 24 px the stylesheet states at `:where()`
// weight, so the plate published nothing and painted the card's 16. Publishing the
// corner and the pad also lets a nested surface derive a corner concentric with it.
const contentStyle = computed<CSSProperties>(() => ({
    "--glass-veil-tier": "var(--glass-veil-dialog)",
    "--radius-ctx": "var(--radius-3xl)",
    "--radius-inset": "var(--space-family)",
    ...((motionAxis.hostStyle.value as CSSProperties | undefined) ?? {}),
    ...(springStyle.value ?? {}),
    ...(layer.covered.value ? { zIndex: coveredZ(layer.index.value) } : {}),
}));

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
        <!-- `veil` is passed HERE and nowhere else: the centred plate sits inside the
             focus veil's own fixed core, which is the only geometry that mask is true
             for. `sheet/SheetContent.vue` composes the same scrim and passes none. -->
        <ModalOverlay
            veil
            :opacity="scrimAlpha"
            :force-mount="scrimForceMount"
            :layer="layer.index.value"
        />
        <RekaDialogContent
            v-bind="{
                ...forwardedToContent,
                ...$attrs,
                inert: closingInert,
                disableOutsidePointerEvents: exitPress.blockOutside.value,
                ...leave.attrs,
            }"
            :aria-modal="dialogRoot.modal.value ? 'true' : undefined"
            :force-mount="contentForceMount"
            :class="contentClass"
            :style="contentStyle"
            :data-surface="props.surface"
            data-slot="dialog-content"
            @close-auto-focus="onCloseAutoFocus"
            :data-dismiss="props.dismiss"
            :data-rebuff="rebuffRung"
            :data-scroll="props.scroll ? '' : undefined"
            :data-motion="motionAxis.dataMotion.value"
            @escape-key-down="refuse"
            @pointer-down-outside="shadow.pointerDownOutside($event); exitPress.letThrough($event) || refuse($event)"
            @focus-outside="shadow.focusOutside"
        >
            <!-- Hidden anchor — the focus-handoff watch resolves the live content root
                 via `closest`, never a Presence-transient `$el`. -->
            <span ref="contentAnchorEl" hidden />
            <!-- DOM-FIRST. The ✕ was reachable last by Tab while reading first visually;
                 it is authored first so tab order, DOM order and visual order agree. -->
            <!-- The glyph is inline, not an icon-package import. It is two strokes, it
                 is this surface's only icon, and a static import put the whole icon module
                 in the boot graph of every consumer that mounts a Dialog — including the
                 command palette, which sets `deliberate` and never renders a ✕ at all. -->
            <RekaDialogClose v-if="closeVisible" data-slot="dialog-close">
                <svg
                    class="w-4 h-4"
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
