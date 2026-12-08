/** The rest weight (1/φ ≈ 0.618) — the centroid of the iOS-27 register triangle. */
export declare const MOTION_WEIGHT_REST = 0.618;
/** An element's motion weight and its live velocity term. */
export interface MotionWeightReading {
    weight: number;
    flexVel: number;
}
/**
 * Fold the live velocity term into a transient `--motion-weight` boost on the
 * driving element, and mirror the term onto `--flex-vel` (the non-inheriting live
 * channel). Call it at an EXISTING `--stretch` write-site with the morphing element
 * + the saturating velocity term `useLiquidFlex` already computed.
 *
 * @param el       the driving element (the same element the cap getter reads weight off)
 * @param flexVel  the saturating velocity term `tanh(|ṫ|·k) ∈ [0,1]` (the `--flex-vel` value)
 */
export declare function writeVelocityWeight(el: HTMLElement | null | undefined, flexVel: number): void;
/**
 * The element's `--motion-weight` and `--flex-vel`: the values this module wrote, when
 * it wrote them, else one computed-style read. Call it at an event (a press, a drag
 * start), never from a computed or a frame loop; a caller that drives the velocity term
 * itself keeps that term and reads only the weight.
 */
export declare function motionWeightOf(el: HTMLElement): MotionWeightReading;
/**
 * The effective cap at a given weight and velocity term (the formula `effectiveCap`
 * documents), with no element and no style read.
 */
export declare function capAtWeight(weight: number, flexVel: number, capToken: number): number;
/**
 * The SITE-LOCAL effective-cap derivation (the spike-corrected mechanism). Reads
 * BOTH the live `--motion-weight` AND the per-velocity boost off the consuming
 * element, scaling the EXISTING cap token toward 1.0 as weight→0 and toward its
 * shipped rest value at weight 0.618. NO `--*-stretch-k` coefficient cohort — the
 * cap token IS the single source, read directly with a `(weight/0.618)` factor:
 *
 *   `cap_eff = 1 + (cap_token − 1) · (weight + (1 − weight)·flexVel) / 0.618`
 *
 * so `cap_eff == cap_token` at rest weight 0.618 + zero velocity (the UNION fence,
 * feel byte-identical) AND `cap_eff == 1.0` at weight 0 (the PRM/observer fence).
 * The `(1 − weight)·flexVel` term lets a fast travel transiently deepen the cap
 * even before the weight write has propagated (the morph-more-on-move read).
 *
 * @param el        the consuming element (live `--motion-weight`/`--flex-vel`)
 * @param capToken  the resolved `--*-max-stretch` cap value (≥1; the shipped rest cap)
 * @returns the effective cap to hand `useLiquidFlex` (≥1)
 */
export declare function effectiveCap(el: HTMLElement | null | undefined, capToken: number): number;
