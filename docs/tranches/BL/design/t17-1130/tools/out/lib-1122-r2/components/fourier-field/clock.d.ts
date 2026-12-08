/**
 * The substrate-travel spring, bound by JOB rather than by a remembered pair. This module
 * owns exactly one invariant about it — the damping fraction it CONSUMES — because that is
 * what decides whether a flick can rewind the drawing.
 */
export declare const FOURIER_TRAVEL_SPRING: import("../../composables/motion/index.js").SpringPresetRow;
/** The consumed damping fraction. At or above this, a flick has no backward frames. */
export declare const FOURIER_SETTLE_ZETA_FLOOR = 0.82;
export interface FourierClockInput {
    /** Seconds elapsed since the last step. */
    dt: number;
    /** The config's speed multiplier. */
    speed: number;
    /** The pointer's horizontal velocity, or 0 when the pointer is not driving. */
    scrubVelocity: number;
    /** The pointer field's transient flick burst (0..1), or 0. */
    burst: number;
    /** Whether the pointer is engaged at all this step. */
    engaged: boolean;
    /** Hold the parameter and clear the momentum. */
    frozen: boolean;
}
export interface FourierClock {
    /** The loop parameter `head_t ∈ [0,1)`. */
    readonly headT: number;
    /** The current rate offset (turns/s) the flick spring is carrying. */
    readonly momentum: number;
    /** Advance one step; returns the rate the step actually used (never negative). */
    step: (input: FourierClockInput) => number;
    /** Seat the parameter directly. Takes no spring — a hand's position is not physics. */
    set: (t: number) => void;
    /** Inject one impulse in turns per second, capped by the advance budget. */
    flick: (turnsPerSec: number) => void;
}
export declare function createFourierClock(): FourierClock;
