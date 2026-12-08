import type { ConstellationField } from "./constellationField.js";
/**
 * Advance the gravity-well one `dt`. A transient held-pointer force
 * composed inside `stepField` (NO new rAF): ease `well.strength` toward
 * `well.target` (1 held / 0 released) at `cfg.ramp`/s; while active, add an
 * inverse-square pull toward the held point onto each node within `cfg.reach`
 * (the `max(d, soften)` no-singularity floor + the `cfg.maxSpeed` no-slingshot
 * clamp); ALWAYS ease every node's |v| back toward `speed` (the field-cools
 * invariant — so a released well re-settles). No-ops (entirely skipped) when
 * `field.well` is undefined → the default render is the plain field.
 *
 * `dt` is clamped to {@link WELL_DT_CLAMP} (the same park-resume guard the warp
 * uses) so a tab-throttle gap cannot slingshot the field in one giant step.
 */
export declare function stepWell(field: ConstellationField, k: number, speed: number, dt: number): void;
