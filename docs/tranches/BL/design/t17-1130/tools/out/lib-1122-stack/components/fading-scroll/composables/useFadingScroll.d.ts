import type { MaybeRef, Ref } from "vue";
type RtlScrollType = "negative" | "positive-ascending" | "positive-descending";
/** Normalize every browser RTL scrollLeft model to distance from inline-start. */
export declare function normalizeHorizontalScrollLeft(scrollLeft: number, max: number, direction: string, type?: RtlScrollType): number;
export interface UseFadingScrollOptions {
    /** Scroll axis. `"x"` reads scrollLeft/Width; `"y"` reads scrollTop/Height. Default `"x"`. */
    axis?: MaybeRef<"x" | "y">;
    /** Feather the start edge once scrolled past the start. Default `true`. */
    fadeStart?: MaybeRef<boolean>;
    /** Feather the end edge while trailing overflow remains. Default `true`. */
    fadeEnd?: MaybeRef<boolean>;
}
export interface UseFadingScrollControls {
    /** True when this composable is the ACTIVE writer (the native timeline is absent). */
    readonly active: Readonly<Ref<boolean>>;
    /** Re-measure the scroll state and rewrite the customs. Safe to call manually. */
    measure: () => void;
    /** Detach all listeners/observers. Auto-called on unmount in a component scope. */
    stop: () => void;
}
/**
 * Drive the per-edge `--fade-start` / `--fade-end` mask-width customs off an
 * element's live scroll state, the JS fallback for the native `scroll(self)`
 * timeline. On a supporting engine this attaches NOTHING (the CSS recipe is the
 * sole writer); on a non-supporting engine it measures `scrollLeft/Top`,
 * `scrollWidth/Height − clientWidth/Height`, a `ResizeObserver` (the shared
 * `useResizeObserver` substrate) + a rAF-coalesced `scroll` listener, writing
 * `--fade-start = --fade-scroll-width` only past `scroll > 0` and `--fade-end`
 * only while trailing overflow remains. The customs default to `0px` (no
 * feather) so the at-rest no-overflow edge is SHARP.
 *
 * @param target the scroll-port element (the same element the CSS customs apply to)
 */
export declare function useFadingScroll(target: MaybeRef<HTMLElement | null>, options?: UseFadingScrollOptions): UseFadingScrollControls;
export {};
