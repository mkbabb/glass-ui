/**
 * Structural Ref shape — accepts the consumer's `Ref<T>` regardless of
 * which `@vue/reactivity` package the brand symbol comes from. Glass-ui
 * may sit at a different vue minor than the consumer, and Vue 3.5's
 * `[RefSymbol]` phantom is nominal-by-package; structural-by-`.value`
 * is the gestalt-correct contract for a consumer-facing API.
 */
type RefLike<T> = {
    value: T;
};
export interface UseResizeObserverOptions {
    /**
     * Skip dispatch if every observed dimension delta is below this
     * threshold (in CSS pixels). Helps dodge sub-pixel resize-drag storms.
     * Default: 0.5.
     */
    threshold?: number;
    /**
     * Coalesce dispatch into the next animation frame. The most recent
     * entry wins; older entries within the same frame are dropped.
     * Default: true.
     */
    rafBatch?: boolean;
    /** Forwarded to `ResizeObserver.observe`. Default: `"content-box"`. */
    box?: ResizeObserverBoxOptions;
}
export interface UseResizeObserverControls {
    /** Stop observing and disconnect the underlying observer. */
    stop: () => void;
}
/**
 * Vue-scope-aware ResizeObserver wrapper.
 *
 * Watches one element ref and fires a callback when its bounding box
 * changes by more than `threshold` CSS pixels in either dimension. The
 * platform's first observation of each element always dispatches, so a
 * caller learns the element's size on mount without a resize.
 * Dispatch coalesces through `requestAnimationFrame` by default so a
 * caller wiring an expensive re-init (canvas DPR-resync, layout
 * remeasure) doesn't pay for every drag-resize step.
 *
 * Safe to call outside setup/effect scopes. In a scope it auto-cleans
 * on disposal; outside a scope callers use the returned `stop()`
 * explicitly. Mirrors the auto-disposal pattern of `useTimer` and
 * `useInterval` upstream.
 *
 * Usage:
 *   const el = ref<HTMLElement | null>(null);
 *   useResizeObserver(el, (rect) => recompute(rect));
 */
export declare function useResizeObserver<T extends Element>(target: RefLike<T | null>, callback: (rect: DOMRectReadOnly, entry: ResizeObserverEntry) => void, options?: UseResizeObserverOptions): UseResizeObserverControls;
export {};
