/**
 * Shared damping factors for live numeric motion.
 *
 * These values are the app-level tuning glass-ui owns for the generic motion
 * contract.
 */
export declare const DAMPING: {
    readonly canvasNeedle: 0.08;
    readonly domHero: 0.12;
    readonly domPill: 0.14;
    readonly domProgress: 0.18;
};
/** Shared absolute snap thresholds for live numeric motion. */
export declare const SNAP_THRESHOLD: {
    readonly canvas: 0.002;
    readonly dom: 0.05;
    readonly domProgress: 0.5;
};
/**
 * One frame at 60fps, in milliseconds. The display's own beat, which is why it is
 * shared rather than derived twice: an integrator's first-frame `dt` (before there is
 * a previous timestamp to difference) and a "this outlives that by N frames" floor are
 * the same number for the same reason. Anything that means "one frame" reads this.
 */
export declare const FRAME_MS: number;
