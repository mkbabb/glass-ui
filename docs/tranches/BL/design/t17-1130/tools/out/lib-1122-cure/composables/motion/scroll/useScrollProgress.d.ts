import type { MaybeRef, Ref } from "vue";
interface ViewportProgressConfig {
    /** Element whose vertical position maps to 0..1. */
    target: MaybeRef<HTMLElement | null>;
    scroller?: never;
    /** Pixel offset added to the mapped start. Negative values start earlier. */
    offset?: number;
    /**
     * When true, progress reaches 1 at the target's bottom rather than its
     * top. Default false — progress is 0 when target top is at viewport
     * bottom, 1 when target top reaches viewport top.
     */
    trackExit?: boolean;
    /** Attach the reader only while this source is truthy. */
    enabled?: MaybeRef<boolean>;
}
interface ScrollerProgressConfig {
    /**
     * An element with its own scroll port. Progress is its block scroll over its
     * scrollable extent: 0 at the top, 1 at the end, and 0 while it does not overflow.
     */
    scroller: MaybeRef<HTMLElement | null>;
    target?: never;
    offset?: never;
    trackExit?: never;
    /** Attach the reader only while this source is truthy. */
    enabled?: MaybeRef<boolean>;
}
type ScrollProgressConfig = ViewportProgressConfig | ScrollerProgressConfig;
/**
 * Map a target element's scroll position in the viewport to a reactive
 * `Ref<number>` in [0, 1]. Drives things like scroll-linked typography
 * axes, parallax depth, or progress indicators.
 *
 * THE READER ALWAYS ATTACHES. The prior form gated the whole machine behind a
 * module-load `supportsScrollTimeline()` probe, so on a supporting engine the
 * returned ref froze at its mount value while reading alive at every call site —
 * a silent inert arm, not a fallback (its ONE consumer opted out of it with
 * `reactive: true`, which is how the arm survived untested in both directions).
 * A CSS-authored axis belongs in the `.scroll-progress` recipe and never calls
 * this composable at all; a caller who wants the NUMBER gets the number.
 *
 * With `scroller` in place of `target`, the number is that element's own scroll: its
 * `scrollTop` over `scrollHeight − clientHeight`, read once per scroll frame and again
 * when the scroller or a child of it changes size, or a child is added or removed
 * (`ScrollProgressRim`'s input, say).
 */
export declare function useScrollProgress(options: ScrollProgressConfig): Ref<number>;
export {};
