import type { ConstellationField } from "../constellationField.js";
type WanderProp = boolean | {
    minIdle?: number;
    jitter?: number;
};
type GravityWellProp = boolean | {
    holdMs?: number;
    gain?: number;
    reach?: number;
    ramp?: number;
    maxSpeed?: number;
    soften?: number;
};
type PinnedDriftProp = boolean | {
    wanderFrac?: number;
    durMs?: number;
    minIdle?: number;
    jitter?: number;
};
export interface ConstellationFieldState {
    field: ConstellationField;
    /** The wander prop override the render re-layers over the on-mount token read. */
    wanderOverride: {
        minIdle?: number;
        jitter?: number;
    };
    /** The well prop override the render re-layers over the on-mount token read. */
    wellOverride: Exclude<GravityWellProp, boolean>;
}
/**
 * Build the per-instance field state. The focal node is engine-owned:
 * `focalIndex` names the pinned node, `warp` is the per-axis critically-damped
 * spring the engine steps inside `stepField`. `wander`/`gravityWell` absent/false
 * leaves `field.wander`/`field.well` undefined (the plain field — stepField
 * skips the cadence / force pass); `true` / an object seeds the cold state with the
 * built-in defaults + any prop override layered on (the on-mount
 * `readInteractionConfig` token read re-points the un-overridden members, with the
 * returned `*Override` winning over the token in the render closure).
 */
export declare function createConstellationField(wander: WanderProp, gravityWell: GravityWellProp, pinned?: boolean | number, pinnedDrift?: PinnedDriftProp, warpAutoRelease?: boolean): ConstellationFieldState;
export {};
