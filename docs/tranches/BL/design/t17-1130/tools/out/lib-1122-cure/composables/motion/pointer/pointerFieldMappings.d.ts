import type { PointerVec2 } from "./usePointerVelocityField.js";
export type { PointerVec2 };
/**
 * A plain-value read of the pointer field for ONE frame. The renderer snapshots the field
 * refs (`.value`) into this before calling a mapping — the mappings stay Vue-ref-free (pure).
 */
export interface PointerFieldSnapshot {
    /** The raw live pointer target (0..1), pre-smoothing. */
    position: PointerVec2;
    /** The snappy critically-damped smoothed position (0..1). */
    smoothedPosition: PointerVec2;
    /** The mass-spring-damper attractor — the ONE eased-follow (0..1). */
    attractor: PointerVec2;
    /** The smoothed velocity (normalized-host units/second). */
    velocity: PointerVec2;
    /** The smoothed acceleration (the second derivative). */
    acceleration: PointerVec2;
    /** The transient flick-burst impulse (0..1). */
    burst: number;
    /** The smoothed active-engagement envelope (0..1). */
    engagement: number;
}
/** The steady velocity-lead gain (the body anticipates the heading). */
export declare const BLOB_LEAD_K = 0.09;
/** The pseudopod stretch gain off |acceleration| (capped LOW so it swells, never taffies). */
export declare const BLOB_STRETCH_GAIN = 0.6;
/** The pseudopod stretch cap. */
export declare const BLOB_STRETCH_MAX = 0.35;
export interface BlobPullOptions {
    leadK?: number;
    stretchGain?: number;
    stretchMax?: number;
}
export interface BlobPullResult {
    /** The body-follow target in [-1,1] body space. */
    x: number;
    y: number;
    /** The transient pseudopod stretch (0..stretchMax) off deceleration. */
    stretch: number;
}
/**
 * The blob heavy-pull mapping (PURE). Maps the field attractor (0..1) → [-1,1] body space
 * with a steady velocity-lead, and derives a transient pseudopod stretch from the
 * deceleration magnitude (a fast flick that brakes grows a pseudopod, then it relaxes).
 */
export declare function blobPullMapping(snap: PointerFieldSnapshot, options?: BlobPullOptions): BlobPullResult;
/** The default aurora cursor influence radius. */
export declare const AURORA_CURSOR_RADIUS = 0.25;
export interface AuroraCursorOptions {
    /** The active strength ceiling (cfg.strength; default 0.8). */
    strength?: number;
    /** The influence radius (0.05..0.5; default {@link AURORA_CURSOR_RADIUS}). */
    radius?: number;
    /** How much the pointer-field burst lifts the projected strength (0..1). */
    amplitude?: number;
}
export interface AuroraCursorResult {
    /** The cursor position (0..1, CSS-top-origin — the bridge flips Y). */
    cx: number;
    cy: number;
    /** The engagement-driven attraction strength (0..1). */
    strength: number;
    /** The influence radius. */
    radius: number;
}
/**
 * The aurora cursor mapping (PURE). The attractor is the cursor position, the engagement
 * envelope drives the steady strength and the named amplitude folds the transient burst
 * into that same scalar. Both engines therefore receive the same cursor field.
 */
export declare function auroraCursorMapping(snap: PointerFieldSnapshot, options?: AuroraCursorOptions): AuroraCursorResult;
export interface ConstellationWellResult {
    /** The well centre (0..1). */
    x: number;
    y: number;
    /** The well strength (0..1 engagement). */
    engagement: number;
    /** The flick-burst impulse (0..1). */
    burst: number;
    /** The pointer velocity (normalized/second) — for a directional wake. */
    velX: number;
    velY: number;
}
/**
 * The constellation well mapping (PURE). Projects the field onto the pointer-well inputs the
 * kept per-node integrators read — position + engagement (well strength) + burst (impulse).
 */
export declare function constellationWellMapping(snap: PointerFieldSnapshot): ConstellationWellResult;
/**
 * Read a `usePointerVelocityField` handle into a plain-value {@link PointerFieldSnapshot} —
 * the ONE ref→plain bridge the renderers call once per frame before invoking a mapping (the
 * mappings never touch a Vue ref). Accepts any object exposing the field's `.value`-bearing
 * refs.
 */
export declare function snapshotField(field: {
    position: {
        value: PointerVec2;
    };
    smoothedPosition: {
        value: PointerVec2;
    };
    attractor: {
        value: PointerVec2;
    };
    velocity: {
        value: PointerVec2;
    };
    acceleration: {
        value: PointerVec2;
    };
    burst: {
        value: number;
    };
    engagement: {
        value: number;
    };
}): PointerFieldSnapshot;
