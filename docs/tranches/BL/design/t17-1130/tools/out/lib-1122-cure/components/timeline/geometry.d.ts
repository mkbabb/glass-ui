/**
 * Timeline geometry — the partition, the ordinal hue law and the aggregate.
 *
 * Pure functions only: no Vue runtime, no element, no side effect beyond the
 * DEV monotone warning. The file exists so the suite can assert the rules
 * without a mount (happy-dom is not needed to check arithmetic).
 */
import type { TimelineSegment } from "./types.js";
/**
 * THE ORDINAL HUE LAW — span `i` without an `accent` takes
 * `--section-color-((HUE_OFFSET + HUE_STRIDE·i) mod HUE_STOPS)` over the
 * 13-stop jewel ramp (`tokens/color-radius.css` §sections).
 *
 * `gcd(HUE_STRIDE, HUE_STOPS) = gcd(4, 13) = 1`, so all thirteen stops are
 * visited before the sequence repeats — adjacent spans land far apart on the
 * ramp by construction. The two integers live HERE, as constants, and never as
 * tokens: BK #68's L-4 refused both the low-chroma retune and the ordinal
 * rename, and ruled these `geometry.ts` constants their home.
 */
export declare const HUE_OFFSET = 2;
export declare const HUE_STRIDE = 4;
export declare const HUE_STOPS = 13;
/** One resolved span on the unit axis. `at` is the span's END boundary. */
export interface TimelineSpan {
    left: number;
    width: number;
    at: number;
}
/**
 * THE PARTITION.
 *
 * 1. Authored `at` values are clamped monotone non-decreasing in [0, 1]:
 *    `at_i = max(at_{i−1}, clamp01(at_i))`. They are NEVER sorted — keys,
 *    labels and states travel with `at`, so a sort turns one typo into a
 *    silently reordered narrative. The clamp preserves author order and
 *    renders the violation VISIBLE (a zero-width span with its mark stacked on
 *    its neighbour's).
 * 2. Omitted `at` runs take equal shares of the axis remaining between their
 *    pinned neighbours; a trailing run runs to 1. All-omitted is therefore the
 *    plain equal split.
 * 3. A trailing remainder (`Σwidth < 1`, e.g. a dataset ending at 0.94) is an
 *    OPEN AXIS: the groove paints it, no span owns it, no mark sits on it.
 * 4. Zero-width and coincident spans are legal — no fill, mark at the shared
 *    point, the later `key` stacking above.
 */
export declare function layout(segments: readonly TimelineSegment[]): TimelineSpan[];
/**
 * The span's EFFECTIVE fill fraction, or `null` for INDETERMINATE.
 *
 * Explicit `progress` wins (clamped). Otherwise `completed` is 1 and `pending`
 * is 0. `active` with `progress` omitted returns `null`: it is a phase underway
 * with unknown progress, and fabricating either 0.5 or 0 for it paints a
 * running phase as something it is not.
 */
export declare function fillFor(seg: TimelineSegment): number | null;
/**
 * The span-weighted aggregate over the OWNED axis: `Σ(width·eff) / Σwidth`.
 *
 * The denominator is `Σwidth`, not 1 — a process scoped to 94% of the axis
 * reports 1.0 when all of ITS phases complete, rather than stalling at 0.94
 * forever. Indeterminate spans contribute 0 (they report nothing measurable);
 * they surface in `aria-valuetext` instead.
 */
export declare function aggregate(segments: readonly TimelineSegment[]): number;
/** The ordinal hue for span `i` — see {@link HUE_OFFSET}. */
export declare function accentFor(i: number): string;
