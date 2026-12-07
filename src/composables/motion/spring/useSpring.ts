// Live-target spring composable wrapping keyframes.js SpringProgress.
//
// Sibling of `useAnimatedNumber` (first-order exponential smoothing via
// SmoothProgress). Where `useAnimatedNumber` damps toward a target with no
// overshoot, `useSpring` integrates a second-order damped harmonic
// oscillator — overshoot, oscillation, parametric `(response, ζ)`.
//
// The engine solves the spring analytically; this composable steps it once per
// animation frame, and wires Vue reactivity, target-source tracking, the
// prefers-reduced-motion fast-path, and lifecycle cleanup on scope dispose.
//
// THE FRAME CLOCK. Each frame advances the spring by the time since the last one, held to
// one 30 Hz frame (`frameStep`, the step the exit clock and the dock's springs take), and
// the first frame by the time since the spring set out. A page painting at 30 Hz or faster
// runs the spring on the wall clock; a long frame (a body that mounts, a table that
// renders) covers at most 33 ms of it and delays the rest by what it overran, rather than
// covering that stretch in one step.

import { RAFPlayback, SpringProgress } from "@mkbabb/keyframes.js";
import {
    getCurrentScope,
    onScopeDispose,
    readonly,
    ref,
    shallowRef,
    toValue,
    watch,
    type MaybeRefOrGetter,
    type Ref,
} from "vue";
import { motionTempo } from "../core/motionTempo";
import { frameStep } from "./exitClock";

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
export function useSpring(
    target: MaybeRefOrGetter<number | null | undefined>,
    options: UseSpringOptions = {},
): SpringRef {
    const initial = options.initial ?? 0;
    const initialVelocity = options.initialVelocity ?? 0;

    const value = ref(initial);
    const velocity = ref(initialVelocity);
    const isSettled = ref(initialVelocity === 0);

    // Co-scale `response` by the global `--motion-tempo` axis so the JS
    // spring shares ONE clock with its CSS twin (`--spring-<name>-duration` reads
    // `settle * --motion-tempo`). `duration ∝ response`, so scaling response by tempo
    // keeps CSS_t90 == JS_t90 at any tempo (P7, G2). Read once at construction off
    // `:root` (this base primitive is element-agnostic; the element-bearing engines —
    // the sheet's detent engine — read off their own scope). At the 1.0 identity this is
    // `response * 1`, byte-identical. `useSpringPress` composes this, so it inherits
    // the tempo through the ONE construction site (no double-application).
    const spring = shallowRef(
        new SpringProgress({
            response: (options.response ?? 0.5) * motionTempo(),
            dampingFraction: options.dampingFraction ?? 0.86,
            initial,
            initialVelocity,
            settleThreshold: options.settleThreshold ?? 1e-3,
            velocitySettleThreshold: options.velocitySettleThreshold ?? 1e-3,
            respectReducedMotion: options.respectReducedMotion !== false,
        }),
    );

    // `subscribe` is the unified mirror — fires on every state change
    // including the frame tick, the prefers-reduced-motion fast-path snap
    // inside `target` setter, and `snap`/`reset`. Using it as the single sync
    // point means the Vue refs stay accurate across all engine paths, not
    // just the frame loop.
    const unsubscribe = spring.value.subscribe((v, vel) => {
        value.value = v;
        velocity.value = vel;
        isSettled.value = spring.value.settled;
        options.onValue?.(v, vel);
    });

    // The frame loop: it starts when a target re-seat leaves the spring moving and stops
    // when it settles. The engine's own `play` loop is never armed, so this is the one
    // clock the spring advances on.
    const frames = new RAFPlayback();
    let last = 0;
    function drive(): void {
        if (frames.running || spring.value.settled) return;
        last = performance.now();
        frames.loop((now) => {
            spring.value.tickDt(frameStep(now, last));
            last = Math.max(now, last);
            return !spring.value.settled;
        });
    }

    const stopTargetWatch = watch(
        () => toValue(target),
        (nextTarget) => {
            if (nextTarget != null) spring.value.target = nextTarget;
            drive();
        },
        { immediate: true },
    );

    function syncRefs(): void {
        value.value = spring.value.value;
        velocity.value = spring.value.velocity;
        isSettled.value = spring.value.settled;
    }

    function dispose(): void {
        stopTargetWatch();
        unsubscribe();
        frames.stop();
        spring.value.dispose();
    }

    if (getCurrentScope()) {
        onScopeDispose(dispose);
    }

    return {
        value: readonly(value),
        velocity: readonly(velocity),
        isSettled: readonly(isSettled),
        snap: () => {
            frames.stop();
            spring.value.snap();
            syncRefs();
        },
        reset: (resetValue, resetVelocity) => {
            frames.stop();
            spring.value.reset(resetValue ?? 0, resetVelocity ?? 0);
            syncRefs();
        },
        dispose,
    };
}
