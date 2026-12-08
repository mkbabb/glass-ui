import { type ComponentPublicInstance, type MaybeRefOrGetter, type Ref } from "vue";
export interface UseScrollChromeOptions {
    /** Opt-in: collapse on scroll. DEFAULT FALSE — persistent-by-default (the iOS-27 lesson). */
    collapseOnScroll?: boolean;
    /** The flip-delta debounce (px) before a direction flip commits. Default 8 (the reader's). */
    flipDeltaPx?: number;
    /**
     * Optional velocity gate (px/s): a flick over this collapses/expands IMMEDIATELY,
     * a slow drag respects the threshold. Default off (undefined).
     */
    velocityGate?: number;
    /** Snap-to-nearest commits past this fraction of the collapse range on scroll-STOP. Default 0.5. */
    snapMidpoint?: number;
    /**
     * The scroll distance over which the chrome travels 0→1 collapsed (px). Default 116
     * (the citymall headerHeight×2 reference) — the trigger-point span.
     */
    collapseRangePx?: number;
    /**
     * The chrome element (a dock, a header). When provided, the composable WRITES
     * `--chrome-collapse-t` onto it directly (the JS leg of the dual-path single-writer)
     * so the `.scroll-chrome` recipe reads it with no consumer `:style` plumbing. When
     * absent, the consumer reads the `collapseT` ref and applies it itself.
     */
    chromeRef?: MaybeRefOrGetter<HTMLElement | ComponentPublicInstance | null>;
    /** Honor `prefers-reduced-motion: reduce` (drop the ramp to a discrete snap). Default true. */
    respectReducedMotion?: boolean;
    /**
     * The scroll-STOP debounce window (ms) — the no-tick window after which the snap
     * commits (the `onMomentumScrollEnd` analogue). Default 140 (a calm post-scroll beat).
     */
    scrollStopMs?: number;
}
export interface UseScrollChromeReturn {
    /** 0..1 collapse fraction (drives the consumer's transform/opacity ramp). */
    collapseT: Ref<number>;
    /** True once collapseT past snapMidpoint (the discrete state). */
    collapsed: Ref<boolean>;
    /** Committed scroll direction (from the reader). */
    direction: Ref<"down" | "up" | null>;
    /** Force a re-read + re-evaluate (post-resize). */
    recalculate: () => void;
}
/**
 * The floating-chrome collapse-state machine. COMPOSES `useScrollTrigger` (the ONE
 * scroll reader); ramps `collapseT` on direction + `collapseRangePx`; the optional
 * `velocityGate` short-circuits on a flick; snaps to the nearest endpoint on scroll-stop.
 * Writes `--chrome-collapse-t` onto `chromeRef` (when given). PERSISTENT by default
 * (`collapseOnScroll: false`).
 *
 * @example
 * ```ts
 * const header = ref<HTMLElement | null>(null)
 * useScrollChrome(() => window, { collapseOnScroll: true, chromeRef: header })
 * // header.style sets --chrome-collapse-t; the .scroll-chrome recipe reads it.
 * ```
 */
export declare function useScrollChrome(scrollContainer: MaybeRefOrGetter<HTMLElement | Window | null>, opts?: UseScrollChromeOptions): UseScrollChromeReturn;
