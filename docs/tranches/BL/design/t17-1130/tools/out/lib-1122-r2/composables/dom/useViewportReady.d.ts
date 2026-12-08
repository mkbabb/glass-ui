import { type Ref } from "vue";
/**
 * Structural Ref shape — accepts the consumer's `Ref<T>` regardless of which
 * `@vue/reactivity` package the brand symbol comes from. Glass-ui may sit at
 * a different vue minor than the consumer, and Vue 3.5's `[RefSymbol]`
 * phantom is nominal-by-package; structural-by-`.value` is the correct
 * contract for a consumer-facing API. Same shape `useResizeObserver` uses.
 */
type RefLike<T> = {
    value: T;
};
export interface UseViewportReadyOptions {
    /**
     * IntersectionObserver `rootMargin`. Default `"200px"` so the gate flips
     * before the host actually crosses the viewport edge — gives the
     * consumer a quiet window for lazy-mount (`echarts`, `<canvas>` re-init,
     * heavy widget hydration) to land off the LCP frame.
     */
    rootMargin?: string;
    /**
     * `requestIdleCallback` timeout, in ms. Default 10_000.
     *
     * Why 10s and not the conventional 1–2s: a cold-loading consumer (slow
     * throughput, weak device) may not sustainably idle inside a 1–2s
     * window — the timeout fires inside the LCP measurement window and
     * defeats the IO gate's "wait for viewport AND idle main thread"
     * semantic. The IO gate fronts the budget, so the timeout only fires
     * after intersection has already resolved; ten seconds gives the main
     * thread room to idle naturally.
     */
    idleTimeout?: number;
    /**
     * IntersectionObserver `threshold`. Default 0.01 (1 % visible). Mirrors
     * the origin-site semantic — "any pixel visible counts".
     */
    threshold?: number;
}
export interface UseViewportReadyControls {
    /** Flips `false → true` exactly once when the host is visible + idle. */
    readonly ready: Ref<boolean>;
    /** Tear down observer + idle handle. Auto-called on scope dispose. */
    stop: () => void;
}
/**
 * `useViewportReady(host)` — two-stage `IntersectionObserver` +
 * `requestIdleCallback` gate that flips a `Ref<boolean>` exactly once when
 * the host element has entered the viewport AND the main thread has idled.
 *
 * The intended use is lazy-mount of a heavy widget (echarts, leaflet,
 * three.js, codemirror, custom canvas) that would otherwise pull its chunk
 * into the first-paint critical path. The two-stage gate ensures:
 *
 *   1. Visibility-first — `IntersectionObserver` watches `host`. Until the
 *      host crosses into the viewport (+ `rootMargin`), no fetch fires.
 *   2. Idle-second — once visible, `requestIdleCallback` schedules the flip
 *      so the chunk fetch waits for an idle main thread. Safari (no rIC)
 *      falls back to `setTimeout(fire, 16)` — one frame later — so the
 *      composition still defers past the IO callback's paint frame.
 *
 * The composable is one-shot: once the gate flips to `true` it disconnects
 * its observer and clears any pending idle handle. Auto-cleans on Vue scope
 * disposal (mirrors `useResizeObserver` / `useInterval` upstream); outside
 * a scope callers receive the manual `stop()` control.
 *
 * Both
 * `AdminOverviewView` and `ChartsView` shipped a near-identical `chartReady`
 * flag flipped by `requestIdleCallback` alone. The idiom in those
 * sites — gate visibility first, then schedule rIC inside the IO callback —
 * is generic across heavy-widget hydration; the 2-consumer trigger
 * fired for a publisher-side absorption per `feedback_generic_components`.
 *
 * Usage:
 *   const host = ref<HTMLElement | null>(null);
 *   const { ready } = useViewportReady(host);
 *   // <Chart v-if="ready" /> — fetched lazily once host is visible + idle.
 *
 * @param host A `Ref<Element | null>` for the element to gate visibility on.
 *             The observer watches THIS element, not the lazy-mounted
 *             widget (which doesn't exist pre-flip).
 * @param options.rootMargin Default `"200px"`.
 * @param options.idleTimeout Default `10000` ms.
 * @param options.threshold   Default `0.01`.
 * @returns Object with `ready: Ref<boolean>` (flips false → true once) and
 *          `stop()` for manual disposal outside a Vue scope.
 */
export declare function useViewportReady(host: RefLike<Element | null>, options?: UseViewportReadyOptions): UseViewportReadyControls;
export {};
