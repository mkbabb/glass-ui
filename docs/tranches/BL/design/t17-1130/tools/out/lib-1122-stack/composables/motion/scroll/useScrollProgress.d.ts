import type { MaybeRef, Ref } from "vue";
interface ScrollProgressConfig {
    /** Element whose vertical position maps to 0..1. */
    target: MaybeRef<HTMLElement | null>;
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
 */
export declare function useScrollProgress(options: ScrollProgressConfig): Ref<number>;
export {};
