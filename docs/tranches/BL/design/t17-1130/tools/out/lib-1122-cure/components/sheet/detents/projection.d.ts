/** `ω₀ = 2π / response` — the register's angular frequency, in rad/s. */
export declare function springOmega(response: number): number;
/** The three numbers a projection needs — the shape a `SpringPresetRow` already has. */
export interface ProjectionRow {
    readonly response: number;
    readonly dampingFraction: number;
    readonly settleBand: number;
}
/**
 * The row's own settle horizon in seconds: how long its envelope takes to fall inside
 * its published band. This is the clock a released sheet coasts on.
 */
export declare function settleHorizon(row: ProjectionRow): number;
/**
 * How far a release at fraction-per-second `v` carries, in fractions. Signed: the sign
 * of the velocity is the direction of the throw, and nothing here clamps it.
 */
export declare function throwDistance(v: number, row: ProjectionRow): number;
/**
 * Where a sheet released at fraction `x` with fraction-per-second velocity `v` comes to
 * rest if nothing catches it. Unclamped on purpose — the caller owns the ladder, and a
 * projection that ran past the ends is exactly the signal that the end is the answer.
 */
export declare function projectRest(x: number, v: number, row: ProjectionRow): number;
/**
 * The rung nearest `value` in `ladder` (ascending, non-empty). Ties go to the first —
 * the ladder is sorted, so a tie resolves toward the closed end.
 */
export declare function nearestRung(value: number, ladder: readonly number[]): number;
/**
 * The release decision, end to end: project, then resolve against the ladder EXTENDED
 * with the dismissed rung `0`.
 *
 * `0` is a legal rung here, and that is the whole of the drag-to-dismiss fix. The
 * shipped engine floored its drag clamp at `ladder[0]` and then asked whether the target
 * was `<= 0` — a branch that could never be true for either shipped ladder, so a
 * −7826 px/s downward fling left the sheet open and the comment beside it claimed the
 * opposite. Nothing tests a threshold now: a projected rest below the first rung's
 * half-way point is nearer to `0` than to `ladder[0]` by ordinary arithmetic, and the
 * sheet closes because that is where the energy pointed.
 */
export declare function resolveRelease(x: number, v: number, ladder: readonly number[], row: ProjectionRow): number;
