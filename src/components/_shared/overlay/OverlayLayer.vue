<script setup lang="ts">
import { computed, onMounted, watch, type CSSProperties } from "vue";
import { injectConfigProviderContext } from "reka-ui";
import { OVERLAY_HOST } from "./contract";
import { LAYER_STYLE, raises, showOnTop, TOP_LAYER, useRaised } from "./layer";

/**
 * The layer a modal Dialog, a modal Sheet or the toasts are drawn in. Raised, it is a
 * `popover="manual"` box the size of the screen in the browser's top layer: over every
 * `z-index` of the page, and out of any box round it that clips, scales or stacks, in the
 * page or in a shadow root. What opens inside it portals into it. Not raised, it lays out no
 * box and its content stands on the page's own rungs.
 *
 * - `manual`: the browser closes it on nothing and makes nothing inert, and it is shown with
 *   the focus left where it was (`showOnTop`), so the focus trap and the hidden page stay
 *   reka's.
 * - It takes no press itself; what it holds does (`glass/overlay-plate.css`).
 * - `contain: layout` makes it the box its `position: fixed` children are laid out in. WebKit
 *   26 lays out the fixed children of a top-layer box in the nearest transformed box round
 *   it, so without this a scrim inside a scaled card was the card's size.
 * - Where the browser has no popover, it stands on the modal rung, one step up for each
 *   layer raised before it.
 */
const props = defineProps<{
    raised: boolean;
    /** The box its portal puts it in, where that isn't the site's own (`teleportTo`). */
    to?: HTMLElement;
    /** The toasts: on top again each time another layer is raised. Takes no place itself. */
    last?: boolean;
}>();

let el: HTMLElement | null = null;

// Called in the patch that puts the box in the page, before anything reads a size in it.
function seat(node: unknown): void {
    el = node as HTMLElement | null;
    if (TOP_LAYER && props.raised && el?.isConnected && !el.matches(":popover-open")) showOnTop(el);
}
const order = useRaised(() => props.raised && !props.last);
onMounted(() => seat(el));
// A portal that learns its box late moves what it holds, and the browser closes a popover that
// is moved: a Dialog or a Sheet open from its first render went unseen. It is shown again there.
const site = injectConfigProviderContext(null);
watch([() => props.to, () => site?.teleportTo?.value], () => seat(el), { flush: "post" });
watch(
    raises,
    () => {
        if (props.last && TOP_LAYER && el?.matches(":popover-open")) showOnTop(el);
    },
    { flush: "post" },
);

const style = computed<CSSProperties>(() =>
    props.raised
        ? {
              ...LAYER_STYLE,
              zIndex: props.last ? "var(--z-toast)" : `calc(var(--z-modal) + ${order.value})`,
          }
        : { display: "contents" },
);
</script>

<template>
    <div
        :ref="seat"
        data-slot="overlay-layer"
        :[OVERLAY_HOST]="props.raised ? (props.last ? 'last' : '') : undefined"
        :popover.attr="props.raised && TOP_LAYER ? 'manual' : undefined"
        :style="style"
    >
        <slot />
    </div>
</template>
