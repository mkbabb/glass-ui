import { type MaybeRefOrGetter, type Ref } from "vue";
export interface UseSpringOptions {
    /**
     * Angular period of oscillation in seconds. Roughly: how long the spring
     * takes to swing through one cycle if undamped. Default 0.5 — this
     * primitive's own bare default, NOT a named preset (pass
     * `springPreset("<row>")` to ride the table).
     */
    response?: number;
    /**
     * Damping ratio ζ. `1` is critically damped (fastest settle, no
     * overshoot); `< 1` rings (overshoots target); `> 1` is overdamped
     * (sluggish, monotone). Default 0.86 — this primitive's own bare default,
     * NOT a named preset (pass `springPreset("<row>")` to ride the table).
     */
    dampingFraction?: number;
    /** Starting position. Default 0. */
    initial?: number;
    /** Starting velocity (units/s). Default 0. */
    initialVelocity?: number;
    /**
     * Position settle threshold. When |value - target| AND |velocity| both
     * drop below their respective thresholds, the spring snaps to target
     * and stops integrating. Default 1e-3.
     */
    settleThreshold?: number;
    /** Velocity settle threshold (units/s). Default 1e-3. */
    velocitySettleThreshold?: number;
    /**
     * Honor `prefers-reduced-motion: reduce` by snapping to target
     * immediately rather than springing. Default true.
     */
    respectReducedMotion?: boolean;
    /** Per-frame side-effect hook. Receives the current spring value. */
    onValue?: (value: number, velocity: number) => void;
}
export interface SpringRef {
    /** Reactive spring position. Bind in templates. */
    value: Readonly<Ref<number>>;
    /** Reactive spring velocity (units/s). */
    velocity: Readonly<Ref<number>>;
    /** True when the spring has settled at target. */
    isSettled: Readonly<Ref<boolean>>;
    /** Force value to target immediately and stop the loop. */
    snap: () => void;
    /** Reset value + velocity (default 0/0), then stop the loop. */
    reset: (value?: number, velocity?: number) => void;
    /** Stop the spring and detach the target watcher. */
    dispose: () => void;
}
/**
 * Track a live numeric target with iOS-style spring physics.
 *
 * Steps a `SpringProgress` from `@mkbabb/keyframes.js` once per animation
 * frame, by at most one 30 Hz frame. The engine owns the analytic ODE
 * solution; this composable owns the frame clock and wires the reactive
 * surface, target-source tracking, and PRM fast-path.
 *
 * @example
 * ```ts
 * const target = ref(0)
 * const { value, isSettled } = useSpring(target, {
 *   response: 0.4,
 *   dampingFraction: 0.7,
 * })
 * // ...
 * target.value = 100  // value damps toward 100 with overshoot per ζ
 * ```
 */
export declare function useSpring(target: MaybeRefOrGetter<number | null | undefined>, options?: UseSpringOptions): SpringRef;
