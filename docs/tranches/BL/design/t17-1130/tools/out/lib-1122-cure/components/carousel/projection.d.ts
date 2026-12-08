/** The scale a member loses at one member's distance from centre. */
export declare const MEMBER_SCALE_DROP = 0.035;
/** The interior content lag's time constant, in seconds. */
export declare const MEMBER_LAG_TAU_S = 0.06;
/** The interior content lag's ceiling, as a fraction of the member's extent. */
export declare const MEMBER_LAG_CEIL = 0.08;
/**
 * A member's distance from the viewport centre, in [0, 1] — 0 at centre, 1 at one
 * member away or further.
 *
 * @param index    the member's index
 * @param position the continuous position, in members (2.4 = 40% past member 2)
 */
export declare function memberDistance(index: number, position: number): number;
/** The travel-clock channel: scale from distance. */
export declare function memberScale(distance: number): number;
/**
 * The interior content lag, as a fraction of the member's extent. The content
 * trails the housing by the distance the housing covers in `tau` seconds, bounded
 * — the same `lag = clamp(v·τ, ±ceil)` law the worm's trail edge runs, which is
 * why that law lives in one place and this calls it.
 */
export declare function memberLag(velocity: number, tau?: number, ceil?: number): number;
