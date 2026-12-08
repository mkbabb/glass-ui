import type { Placement } from "../_shared/axes.js";
/** The four slide placements (a `center` modal is Dialog's non-slide path). */
export type SidePlacement = Exclude<Placement, "center">;
/**
 * The side sheet's slide as a CSS `translate` LONGHAND value ("<lp> <lp>").
 * `p`: 0 = mounted at rest, 1 = wholly past the anchored edge: one own-dimension and
 * `gap`, the px between the box at rest and that edge (`sheetEdgeGap`), so a sheet set
 * in from its edge leaves wholly. This is a `translate` longhand, NOT a `transform`
 * function — `translateX()`/`translateY()` are invalid as a `translate` value and paint
 * nothing (R1). `p` is left unclamped so the spring's overshoot IS the settle.
 */
export declare function sheetSlideTransform(placement: SidePlacement, p: number, gap?: number): string;
/**
 * The px between a sheet's box at rest and the viewport edge it leaves by: 0 for a sheet
 * flush with its edge, a site's inset for one set in from it. Read off the laid-out box
 * with its slide and shear lifted for the read. The right edge is the page's, inside a
 * scrollbar that takes room, as a fixed box's `right: 0` is.
 */
export declare function sheetEdgeGap(el: HTMLElement, placement: SidePlacement): number;
/**
 * The side sheet's entry shear as a CSS `transform` value, on the SAME scalar as the
 * slide: `p` = 1 off the edge, 0 at rest. The angle is `--sheet-enter-skew` × `p`, so
 * the first entry frame carries the whole angle and the settled sheet carries none.
 * The angle is clamped at zero: the slide's own rebound (`p < 0`) never leans a reader
 * surface the other way, so the sheet straightens once and stays straight. A sheet that slides along x shears along y, and the reverse. The
 * sign mirrors on the left and top edges, so one angle reads the same from any edge.
 */
export declare function sheetEntryShear(placement: SidePlacement, p: number): string;
/**
 * Scrim opacity synced to the surface position: 1 at open (p=0), 0 at dismissed
 * (p=1). Clamped so the spring overshoot (p<0 or p>1) never pushes opacity out of
 * [0,1]. Reads the SAME live scalar as the surface → no desync through an interrupt.
 */
export declare function scrimOpacity(p: number): number;
/**
 * Scrim opacity for a DETENTED sheet, off the rung scalar rather than the slide: a
 * peek barely dims and a full commits hard, which is what makes a partly-open sheet
 * read as a sheet over a live page rather than as a modal that failed to arrive.
 *
 * The two figures are the shipped law relocated, not new ones — the drawer's
 * `0.28 + t·0.44` measured CORRECT and survived its own audit; it only ever lived in a
 * stylesheet with one consumer and an `@import` lane of its own. Here it is a pure
 * function beside the slide law it is the sibling of, and it is CONDITIONAL: a sheet
 * with no ladder keeps `scrimOpacity`, so nothing pays for a rung it does not have.
 */
export declare function scrimDetentOpacity(t: number): number;
/**
 * The detent law on the way in and the way out: below `floor` the scrim scales with `t`
 * down to 0, so it fades in as the sheet rises from its edge and out as it leaves, and
 * is never mounted or unmounted at the law's floor. At and above `floor`, and wherever
 * `floor` is 0, it is the law.
 */
export declare function scrimDetentRamp(t: number, floor: number): number;
