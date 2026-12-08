import type { ComputedRef, Ref } from "vue";
import type { SelectionValue } from "../../_shared/selection.js";
/**
 * Scroll `item` into view in its nearest scroll container, and nothing past it. That is
 * the nearest ancestor that scrolls on either axis (its overflow there is `auto`,
 * `scroll` or `overlay`, and its content is larger than its box), or the page's scroller
 * when none does. A strip with a run of its own scrolls that run; a strip that wraps, or
 * runs on in a pane or the page, scrolls the pane or the page. The walk crosses shadow
 * roots, and it ends at a fixed surface, since no scroller past one moves it. Each axis
 * the container scrolls on moves by the least distance that shows the whole item inside
 * the container's `scroll-padding`, and only if part of the item is hidden, so an item
 * already in view moves nothing. `scrollIntoView` would scroll every scroller around the
 * item, the page included.
 */
export declare function revealInScroller(item: HTMLElement): void;
/**
 * The minimal roving option shape reads only `value` + `disabled`, decoupling it
 * from `SegmentedTabOption` so the shared
 * headless `useSelectionGroup` can compose it VERBATIM over its generic option
 * type). Any richer option (the tabs' `SegmentedTabOption`) is structurally
 * assignable.
 *
 * Generic in the value scalar, defaulting to `string` (BK #84 C-1). The machine
 * only compares values with `===` and interpolates them into a reset key, so it is
 * indifferent to which scalar it carries — but a callback parameter is
 * contravariant, so `select` could not simply be widened in place without breaking
 * every narrower caller. The type variable is what lets `<ToggleGroup>` pass
 * `SelectionValue` and `<SegmentedTabs>` keep `string`, from one machine.
 */
export interface RovingSelectionOption<V extends SelectionValue = string> {
    value: V;
    disabled?: boolean;
}
export type TabActivation = "automatic" | "manual";
/**
 * Package-private composable for `SegmentedTabs.vue` (the
 * roving-focus/responsive carve). The WAI-ARIA tablist/toolbar
 * roving-tabindex keyboard machine lives here, held under the
 * no-god-module bound. It is composed VERBATIM inside the shared
 * headless `useSelectionGroup` (the dock IS SegmentedTabs/ToggleGroup wearing
 * chrome — ONE roving machine, never re-forked). The SFC IMPORTS it and binds
 * `:tabindex="rovingTabindex(idx)"` + `@keydown="onStripKeydown"` in its template.
 *
 * EXACTLY ONE tab remains in the focus order. Automatic activation keeps that tabstop
 * on the selection; manual activation moves it independently and commits only on
 * Enter/Space. The arrow axis derives from `isVertical`, Home/End jump, navigation
 * wraps, and disabled options are skipped. This keyboard contract is never gated by
 * pointer motion.
 */
export interface UseTabRovingFocusParams<V extends SelectionValue = string> {
    /** The options the strip renders (index-aligned to `buttonRefs`). */
    stripOptions: ComputedRef<readonly RovingSelectionOption<V>[]>;
    /** The value the strip renders (the ONE tabstop anchor). */
    stripValue: ComputedRef<V | undefined>;
    /** True for the vertical (block-axis) orientation — flips the arrow axis. */
    isVertical: ComputedRef<boolean>;
    /** Automatic selection-follows-focus or manual Enter/Space activation. */
    activation: ComputedRef<TabActivation>;
    /** Per-option button refs, index-aligned to `stripOptions`. */
    buttonRefs: Ref<HTMLElement[]>;
    /** The SFC's selection handler (focus-follows activation → model write + squish). */
    select: (value: V, idx: number) => void;
}
export interface UseTabRovingFocusReturn {
    /** The selected index in the rendered strip. */
    activeIndex: ComputedRef<number>;
    /** The roving tabindex for option `idx`: exactly one `0`, all others `-1`. */
    rovingTabindex: (idx: number) => number;
    /** The strip-root keydown handler (axis-derived arrows + Home/End). */
    onStripKeydown: (e: KeyboardEvent) => void;
}
export declare function useTabRovingFocus<V extends SelectionValue = string>(params: UseTabRovingFocusParams<V>): UseTabRovingFocusReturn;
