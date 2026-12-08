import { type Ref } from "vue";
/**
 * The bounded velocity lag — `clamp(v·τ, ±ceil)`. The worm's trail edge and the
 * carousel's interior content-lag are the same law over different quantities.
 */
export declare function trailOffset(velocity: number, tau: number, ceil: number): number;
export interface UseLeadTrailOptions {
    /**
     * The lag ceiling in px, re-read per frame so it can be a live geometry band
     * (`clamp(pitch, |Δ|·0.55, 3·pitch)`). A plain number is a fixed ceiling.
     */
    ceil?: number | (() => number);
    /** The elongation time constant, seconds. Default 0.08. */
    tau?: number;
    /** Honor `prefers-reduced-motion: reduce` → `drive` seats instantly. Default true. */
    respectReducedMotion?: boolean;
    /**
     * The per-frame writer. Called each rAF tick with the live numeric edges — the
     * consumer projects its silhouette off `lo`/`hi`. Also called once on `seat`
     * so a static mount paints correctly.
     */
    onFrame?: (edges: LeadTrailEdges) => void;
}
/** The two-edge state a single frame hands the consumer. */
export interface LeadTrailEdges {
    /** The lead edge (px) — springs toward the drive target. */
    lead: number;
    /** The trail edge (px) — the lead, offset by the bounded velocity lag. */
    trail: number;
    /** The lead's velocity (px/s) — the elongation's own cause. */
    velocity: number;
    /** `min(lead, trail)` — direction-agnostic. */
    lo: number;
    /** `max(lead, trail)`. */
    hi: number;
    /** True once the edges have re-formed on the target. */
    settled: boolean;
}
export interface UseLeadTrail {
    /** The live lead edge (updated per frame). */
    readonly lead: Readonly<Ref<number>>;
    /** The live trail edge (updated per frame). */
    readonly trail: Readonly<Ref<number>>;
    /** True while the morph has re-formed on the target (the rAF is parked). */
    readonly settled: Readonly<Ref<boolean>>;
    /**
     * Retarget the lead edge (px). The velocity carries — a retarget mid-flight
     * continues from the LIVE `(position, velocity)`, so interruption is free.
     * Under PRM this SEATS instantly (zero in-between frames).
     */
    drive(target: number): void;
    /** Snap BOTH edges to `value` instantly (mount / resize / PRM). Paints once. */
    seat(value: number): void;
    /** Tear down the rAF + shared-preference watch (auto-run on scope dispose). */
    dispose(): void;
}
/**
 * The two-edge morph driver — a governed spring LEAD and a velocity-derived TRAIL
 * in ONE rAF, with ZERO per-frame style reads. See the module header for the law.
 *
 * @example
 * ```ts
 * const worm = useLeadTrail({
 *   ceil: () => elongationCeil(),          // clamp(pitch, |Δ|·0.55, 3·pitch)
 *   onFrame: ({ lo, hi }) => paintBarbell(lo, hi),
 * })
 * worm.seat(centerOf(active))   // mount
 * worm.drive(centerOf(next))    // hop — the gap peaks with the velocity, then is 0
 * ```
 */
export declare function useLeadTrail(options?: UseLeadTrailOptions): UseLeadTrail;
