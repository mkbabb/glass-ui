/** Shared CPU-side ceilings for GPU surface work. Authored values are clamped at
 * upload so a configuration cannot exceed the frame or VRAM budget. */
/**
 * The maximum palette colors a budget-safe field mixes per frame. Aurora's
 * shader caps palette stops at {@link MAX_STOPS} (8) for authoring range; this
 * is the PERF budget — 3–4 colors is the band where the per-pixel mix stays
 * cheap. Above this the gradient cost grows without perceptible richness.
 */
export declare const AV_MAX_COLORS = 4;
/** Clamp a numeric value into an inclusive `[min, max]` band. */
export declare function clampBudget(value: number, min: number, max: number): number;
/**
 * Resolve the budget-clamped backing-store DPR for a surface. SSR-safe (returns
 * `1` when `window` is absent). The single CPU-side reader of {@link AV_DPR_MAX}.
 */
export declare function resolveBudgetDpr(): number;
/**
 * Resolve the backing-store DPR for the Aurora decorative wash at the
 * {@link AV_AURORA_DPR_MAX} ceiling. SSR-safe; returns `1` without `window`.
 * Focal Blob surfaces use {@link resolveBudgetDpr} instead.
 */
export declare function resolveAuroraWashDpr(): number;
