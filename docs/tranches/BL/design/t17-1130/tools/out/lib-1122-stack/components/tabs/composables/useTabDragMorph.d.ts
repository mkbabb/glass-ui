import type { ComputedRef, Ref } from "vue";
import { type UseDragMorphReturn } from "../../../composables/motion/morph/useDragMorph.js";
import type { SegmentedTabOption } from "../types.js";
/**
 * Package-private composable for `SegmentedTabs.vue` — the LIQUID
 * TAB (the `:draggable` axis). A composable held under the
 * no-god-module bound, beside the `useTabIndicator` colocation sibling; the SFC
 * IMPORTS it and binds only its state; the shared morph owner writes geometry.
 *
 * When `:draggable`, the `pill` indicator is wired to `useDragMorph` with the snap
 * targets resolved off the CENTER-ANCHORED button geometry (the SAME measure
 * `useTabIndicator` runs — reused, never re-measured). Dragging the indicator follows
 * the finger and flings to the nearest tab center on release → `onSnap` writes the
 * `model`. The drag is the `pill` material ONLY. The indicator keeps its size while
 * it follows: no velocity squish is written.
 */
export interface UseTabDragMorphParams {
    /** The active indicator element (the drag follow target). */
    indicatorRef: Ref<HTMLElement | null>;
    /** True for the vertical (block-axis) orientation. */
    isVertical: ComputedRef<boolean>;
    /** True for the underline material (drag is a no-op there). */
    isUnderline: ComputedRef<boolean>;
    /** The `:draggable` prop (ADDITIVE, default false). */
    draggable: () => boolean;
    /** The strip's rendered options (the snap targets + the refresh trigger). */
    stripOptions: ComputedRef<SegmentedTabOption[]>;
    /** Per-option button refs, index-aligned to `stripOptions`. */
    buttonRefs: Ref<HTMLElement[]>;
    /** The single-select model — the fling-to-nearest commits the selection. */
    model: Ref<string | undefined>;
}
export interface UseTabDragMorphReturn {
    /** True when the drag is live (the `pill` material + the `:draggable` prop). */
    dragEnabled: ComputedRef<boolean>;
    /** The `useDragMorph` handle (the SFC binds its gesture state). */
    drag: UseDragMorphReturn;
}
export declare function useTabDragMorph(params: UseTabDragMorphParams): UseTabDragMorphReturn;
