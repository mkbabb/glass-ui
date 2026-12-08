/**
 * The hand voice — one pen, five laws, no framework.
 *
 * Every function here is pure and framework-free: a caller with a rect and a font
 * size gets the same geometry the component draws, in 1:1 CSS pixels. `strokeRibbon`
 * takes ANY polyline, so a consumer that owns its own path (a chart leader, a route)
 * inks it with this pen rather than re-deriving one.
 */
/** The four gestures, enumerated at runtime so a member change breaks compile-visibly. */
export declare const SHAPES: readonly ["underline", "strike", "circle", "highlight"];
export type HandShape = (typeof SHAPES)[number];
export interface Point {
    x: number;
    y: number;
}
/** A measured text rect, in CSS px, already expressed in the frame that draws it. */
export interface Frame {
    x: number;
    y: number;
    width: number;
    height: number;
}
export declare const CAP_HEIGHT = 0.7515;
/** L4 — x-height plus a 0.04em bleed at each end. */
export declare const BAND_HEIGHT: number;
/**
 * The hand's outer envelope for the ring, in em: the declared vertical run 2b carried
 * out by the largest radial creep and the largest wobble crest it admits.
 */
export declare const RING_ENVELOPE: number;
/** L1 — the clampless allometric nib. `weight` is a dimensionless multiple. */
export declare function nib(weight: number, fs: number): number;
/** L3 — floorless, ceilingless pace over the path length of ONE line rect. */
export declare function markDuration(length: number): number;
/**
 * The minimum-jerk draw profile as a CSS `linear()` easing.
 *
 * Every stop is emitted the same way — the PROFILE'S OWN VALUE at its own input — so
 * `easing(0) = 0` and `easing(1) = 1` hold by construction: `10t³ − 15t⁴ + 6t⁵` is
 * exactly 0 and exactly 1 at those ends. There is no endpoint special case, because an
 * endpoint special case is a second expression for a quantity the loop already has,
 * and the two can disagree. (They did: the branch it replaces emitted the loop INDEX,
 * so `easing(1)` was `samples` and a draw animating `stroke-dashoffset` to 0 with
 * `fill: both` came to rest at −23 dash periods — a mark inside its own gap.)
 */
export declare function minJerk(samples?: number): string;
export interface LineOpts {
    fs: number;
    seed: number;
    kind: "underline" | "strike";
}
/**
 * L2 — the centreline. `d(u) = S·[4u(1−u) + B·4u(1−u)(1−2u)]` with |B| ≤ 0.4: both
 * modes vanish at the endpoints and `d′` is a quadratic, so the commit carries at most
 * two extrema in closed form for every seed. The lift-off hook is monotone in t over
 * the last 6% and belongs to the release, never to the calm reading. Tilt is a shear,
 * not a rotation, so the per-end reach stays exactly what the run-out declares.
 */
export declare function handLine(rect: Frame, o: LineOpts): Point[];
/** The ring's semi-axes: the exact curve through the padded box corner on BOTH axes. */
export declare function ringAxes(rect: Frame, fs: number): {
    a: number;
    b: number;
};
/** The horizontal overshoot a ring reserves with `padding-inline` on its wrapper. */
export declare function ringReserve(rect: Frame, fs: number): number;
/** L2-RING — an n=3 superellipse, overswept so the tail closes outside the head. */
export declare function handRing(rect: Frame, o: {
    fs: number;
    seed: number;
}): Point[];
/**
 * L4 — the band: one chisel per line rect, raked at both ends, sagging like a swipe,
 * overrunning its word by 1–2% a side. Opaque, and it carries no ink colour: the page's
 * own foreground reads on it in both themes.
 */
export declare function handBand(rect: Frame, o: {
    fs: number;
    seed: number;
}): Point[];
/** `M x y L x y …` over an open polyline. */
export declare function serialize(points: Point[]): string;
/**
 * The pen, over an arbitrary polyline: the ribbon is the outline of a stroke of
 * maximum width `w`, emitted left side forward then right side back, so the minor axis
 * at any sample is the nib the eye reads there.
 */
export declare function strokeRibbon(points: Point[], w: number): string;
/** A closed polygon — the band's own emission, which is a fill and not a stroke. */
export declare function fillPolygon(points: Point[]): string;
/** The default seed: the marked text, salted by the mark's position among its siblings. */
export declare function markSeed(text: string, instanceIndex: number): number;
