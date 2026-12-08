<script setup lang="ts">
import { computed, toRef } from "vue";
import DotRing from "../_shared/feedback/DotRing.vue";
import { useInfiniteScroll } from "./composables";

const props = withDefaults(
    defineProps<{
        /** Whether more data is available */
        hasMore: boolean;
        /** Whether data is currently loading */
        isLoading: boolean;
        /** Distance from bottom to trigger (px) */
        threshold?: number;
    }>(),
    {
        threshold: 200,
    },
);

const emit = defineEmits<{
    "load-more": [];
}>();

// The observer root is the viewport: root null clips the sentinel by every ancestor
// scroll port, this component's own root included when a consumer makes it the port.
// This root <div> is never passed as the observer root: under an ancestor port its own
// box would be the root rectangle, the sentinel would always intersect, and every
// reconnect would load again.
const { sentinelRef } = useInfiniteScroll({
    threshold: props.threshold,
    hasMore: toRef(() => props.hasMore),
    isLoading: toRef(() => props.isLoading),
    onLoadMore: () => emit("load-more"),
});

// Re-expose for the template — the destructured binding above isn't picked
// up by Vue's template-ref auto-binding when the source is a composable.
defineExpose({ sentinelRef });

// The loading/exhausted state flips silently to AT (the sentinel is aria-hidden).
// A polite live region announces the transitions — the SortableList sr-only model.
const announcement = computed(() =>
    props.isLoading
        ? "Loading more items"
        : !props.hasMore
          ? "All items loaded"
          : "",
);
</script>

<template>
    <div>
        <slot />

        <!-- Sentinel observed by IntersectionObserver -->
        <div ref="sentinelRef" class="h-px w-full" aria-hidden="true" />

        <!-- Loading indicator. The house work-in-flight mark (BK #28): seven beads
             whose unequal sizes rotate at conserved area. The <Transition> is what
             lets the ring RE-FUSE when the page lands — a bare `v-if` unmounts on the
             frame the load finishes and the hand-off never paints. The classes land on
             THIS row, which is why the register carries a root-level leave arm: Vue
             measures the leave clock on the transitioned element itself, so the row
             holds the fade and the descendant arm draws the ring's mass home inside
             it. A slotted loading block (a site's skeleton rows) takes the row's
             width and place, where the page it stands for lands; only the default
             ring is centred and spaced. -->
        <Transition name="glass-dot-ring">
            <div v-if="isLoading">
                <slot name="loading">
                    <DotRing class="mx-auto my-4 block text-muted-foreground" />
                </slot>
            </div>
        </Transition>

        <!-- End of list. No longer a `v-else-if` off the loading row: that row is now
             wrapped in a <Transition> and an else-branch cannot chain across it. The
             predicate carries the same condition it always did, spelled out. It fades in. -->
        <Transition name="fade">
            <div
                v-if="!isLoading && !hasMore"
                class="py-4 text-center text-small text-muted-foreground"
            >
                <slot name="end" />
            </div>
        </Transition>

        <!-- Polite announce of the loading→exhausted transitions (the sentinel is
             aria-hidden; the state flips were otherwise silent to AT). -->
        <span class="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {{ announcement }}
        </span>
    </div>
</template>
