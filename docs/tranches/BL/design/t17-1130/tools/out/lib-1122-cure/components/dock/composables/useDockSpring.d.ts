export interface DockSpringConfig {
    /**
     * iOS `response` — pass `DOCK_SPRING.response` (the byte-fenced dock clock,
     * `springPreset("dock")`). Never a fresh literal — the spring register is
     * single-sourced.
     */
    response: number;
    /** iOS `dampingFraction` — pass `DOCK_SPRING.dampingFraction`. */
    dampingFraction: number;
}
export interface DockSpringPlayOptions {
    /**
     * The per-frame writer. `value` is the spring position; `velocity` is its
     * live analytic velocity (the F-ARM-1 weight channel — a squish reads
     * `|velocity|`). Called once per frame while the glide runs.
     */
    onFrame: (value: number, velocity: number) => void;
    /** Coordinate transform applied when carrying a live episode's velocity. */
    inheritVelocityScale?: number;
    /** Fired ONCE on settle, immediately BEFORE the self-dispose. */
    onSettle?: () => void;
}
/**
 * A single-spring handle. Every dock surface that morphs on the DOCK register
 * drives one of these — the factory that mints it is the band's sole
 * `new SpringProgress` site.
 */
export interface DockSpring {
    /**
     * Play a fresh episode `from`→`to`. A still-live prior episode is RE-BASED:
     * the new spring starts at `from` CARRYING the prior spring's velocity (the
     * iOS interruptible-physics continuity), targets `to`, and glides on the
     * DOCK clock writing `onFrame(value, velocity)` per frame. Self-disposes on
     * settle (after `onSettle`), so an at-rest dock parks ZERO springs.
     */
    playTo(from: number, to: number, options: DockSpringPlayOptions): void;
    /**
     * Re-target the LIVE spring to `to` from its CURRENT `(value, velocity)`
     * without recreating the loop (a mid-flight toggle — the interruptible
     * re-seat `SpringProgress.set target` performs continuously). A no-op when
     * no spring is live; call `playTo` to (re)start a parked handle.
     */
    retarget(to: number): void;
    /** True while a spring is running and not yet settled. */
    readonly live: boolean;
    /** The live analytic velocity (0 when no spring is live). */
    readonly velocity: number;
    /** Tear down any running spring (idempotent). */
    dispose(): void;
}
export declare function useDockSpring(config: DockSpringConfig): DockSpring;
