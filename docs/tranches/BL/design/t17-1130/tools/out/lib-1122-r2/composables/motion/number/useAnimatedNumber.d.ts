import { type MaybeRefOrGetter, type Ref } from "vue";
export type AnimatedNumberMode = "absolute" | "progress";
export interface UseAnimatedNumberOptions {
    /** Numeric contract. Progress mode accepts and clamps 0..100. Default absolute. */
    mode?: AnimatedNumberMode;
    /** SmoothProgress damping. Lower = smoother, higher = snappier. */
    damping?: number;
    /** Absolute-delta threshold below which current snaps to target. */
    snapThreshold?: number;
    /** Minimum target change accepted as noise filter. Default 0. */
    targetEpsilon?: number;
    /** Starting current value. Default 0. */
    initial?: number;
    /** Absolute-mode clamp to [0, 1]. Progress mode always clamps to [0, 100]. */
    clamp?: boolean;
    /** Respect prefers-reduced-motion with synchronous target snaps. Default true. */
    respectReducedMotion?: boolean;
    /** Per-frame side-effect hook. Receives the smoothed current value. */
    onValue?: (value: number) => void;
}
/** The `useAnimatedNumber` return shape. */
export interface UseAnimatedNumberReturn {
    /** Reactive smoothed value. Bind in templates. */
    current: Readonly<Ref<number>>;
    /** True while the rAF loop is running and not settled. */
    isAnimating: Readonly<Ref<boolean>>;
    /** Force current to the target immediately and stop the loop. */
    snap: () => void;
    /** Reset current and target to `value` (default 0), then stop the loop. */
    reset: (value?: number) => void;
    /** Stop the smoother and target watcher. */
    dispose: () => void;
}
/**
 * Track a live numeric target with exponentially damped hysteresis.
 *
 * Wraps keyframes.js `SmoothProgress.play(onFrame)`. The engine owns rAF; this
 * composable wires Vue reactivity, reduced-motion handling, and lifecycle
 * cleanup.
 */
export declare function useAnimatedNumber(target: MaybeRefOrGetter<number | null | undefined>, options?: UseAnimatedNumberOptions): UseAnimatedNumberReturn;
