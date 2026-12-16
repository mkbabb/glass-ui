<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue";
import { Presence } from "reka-ui";
import { cn } from "../_shared/class-names";
import { scrimZ } from "../_shared/overlay/modal-layers";
import ModalScrim from "./ModalScrim.vue";
import { useDialogRoot } from "../_shared/overlay/shadow-modal";
import type { DialogScrim } from "./DialogContent.vue";

/**
 * The modal scrim — DIM ONLY.
 *
 * The `backdrop-filter` leg is gone. It measurably BRIGHTENED the page it was meant to
 * recede: +5.1% at the core and +31.3% below the plate in light, +76.0% in dark, because
 * a wash blur pulls bright neighbours into every sampled pixel. A scrim that raises the
 * luminance of what it occludes is not a scrim, and no amount of re-inking fixes a
 * mechanism whose sign is wrong. Dimming is the whole job.
 *
 * The α token is NOT this component's to mint — it belongs to the scrim register, and
 * this seat supplies measurement only.
 *
 * THE FOCUS VEIL IS GEOMETRY, so it is a decision the CALLER makes, not a constant.
 * `.glass-focus-veil` (styles/glass/focus-veil.css, MOTION-CANON §5) is a centre-weighted
 * frost mask: a fixed `--glass-focus-veil-core-x/-y` 13rem core plus a 7rem bloom, sited
 * at `--veil-x`/`--veil-y`'s 50% rest. A CENTRED plate sits inside that core and IS the
 * definitional focus event. A SIDE SHEET does not: the engaged surface is anchored at an
 * edge, so an unconditional veil paints a ~640×640 frost pool in the middle of the
 * viewport with nothing engaged inside it — the pool measured against a 384-wide sheet at
 * the far right of a 1440 viewport. Slide-gating cannot save it either, because the sheet
 * drives `slideT` and the centre-path plate leaves it null.
 *
 * So the veil takes an explicit boolean and `DialogContent` is its ONE passer. This is not
 * the retired graded-overlay opt-in coming back — that one gated a private brightening
 * recipe and is gone with its tokens. This selects between two geometries that both
 * already exist and cannot both be right for one component.
 */
interface ModalOverlayProps {
    class?: HTMLAttributes["class"];
    /**
     * The scrim's live opacity, driven off the SAME scalar its surface reads so the two
     * can never desync through an interrupt. Null where the surface does not move (its
     * motion off): the scrim stands and goes with it, with no fade of its own.
     *
     * The scrim holds NO law of its own: a slide-dismissed surface hands it
     * `scrimOpacity(position)` and a detented one hands it `scrimDetentOpacity(rung)`
     * (both `sheet/motion.ts`). One knob, and the law lives with the geometry it
     * describes rather than in the component that merely paints it.
     */
    opacity?: number | null;
    /** Hold the scrim mounted through the spring exit (mirrors the content forceMount). */
    forceMount?: boolean;
    /**
     * Paint the centre-weighted focus veil. TRUE only where the engaged surface sits at
     * the veil's own centre — i.e. the centred modal. An edge-anchored surface passes
     * nothing and gets the dim alone.
     */
    veil?: boolean;
    /**
     * The surface's place in the modal order (`useModalLayer`). Above the first open
     * layer the scrim rises with it, so it dims every plate that opened before it.
     */
    layer?: number;
    /** The dim's weight, one of the three scrim tokens (`--overlay-scrim-subtle`,
     *  `--overlay-scrim`, `--overlay-scrim-strong`). */
    weight?: DialogScrim;
}

// W-I.8 RU-62: a surface's dock stamp (participation.ts) lands on the scrim element itself.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ModalOverlayProps>(), {
    opacity: null,
    veil: false,
    layer: 0,
    weight: "default",
});

const SCRIM_FILL: Record<DialogScrim, string> = {
    subtle: "bg-overlay-scrim-subtle",
    default: "bg-overlay-scrim",
    strong: "bg-overlay-scrim-strong",
};

const scrimStyle = computed(() =>
    props.opacity == null && props.layer === 0
        ? undefined
        : {
              ...(props.opacity == null ? {} : { opacity: props.opacity }),
              ...(props.layer === 0 ? {} : { zIndex: scrimZ(props.layer) }),
          },
);

/* reka's `DialogOverlay` mounting, kept: a modal root only, present while open (or
   force-mounted through the spring exit), shown while present. The element is
   `ModalScrim`, which holds the page through the root lock rather than `body`. */
const root = useDialogRoot();
</script>

<template>
    <Presence
        v-if="root.modal.value"
        v-slot="{ present }"
        :present="props.forceMount || root.open.value"
        :force-mount="props.forceMount || !root.unmountOnHide.value"
    >
        <ModalScrim
            v-bind="$attrs"
            v-show="root.unmountOnHide.value || present"
            :present="root.unmountOnHide.value || present"
            :class="
                cn(
                    'fixed inset-0 z-overlay',
                    SCRIM_FILL[props.weight],
                    props.class,
                )
            "
            :style="scrimStyle"
        >
            <span v-if="props.veil" class="glass-focus-veil" data-engaged aria-hidden="true" />
            <slot />
        </ModalScrim>
    </Presence>
</template>
