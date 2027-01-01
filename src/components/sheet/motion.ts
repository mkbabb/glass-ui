// Pure sheet-motion helpers — the side sheet's spring translate + the scrim's
// position-synced opacity. One source for the surface (SheetContent) and the scrim
// (ModalOverlay); both pure fns are unit-pinnable.

import type { Placement } from "../_shared/axes";

/** Where a sheet comes from. `start` and `end` follow the page's direction. */
export type SidePlacement = "top" | "bottom" | "start" | "end";

/** The edge of the window a side is, in the direction the sheet is drawn in. */
export type SheetEdge = Exclude<Placement, "center">;

export function edgeOf(side: SidePlacement, rtl: boolean): SheetEdge {
    if (side === "start") return rtl ? "right" : "left";
    if (side === "end") return rtl ? "left" : "right";
    return side;
}

/**
 * The side sheet's slide as a CSS `translate` LONGHAND value ("<lp> <lp>").
 * `p`: 0 = mounted at rest, 1 = wholly past the anchored edge: one own-dimension and
 * `gap`, the px between the box at rest and that edge (`sheetEdgeGap`), so a sheet set
 * in from its edge leaves wholly. This is a `translate` longhand, NOT a `transform`
 * function — `translateX()`/`translateY()` are invalid as a `translate` value and paint
 * nothing (R1). `p` is left unclamped so the spring's overshoot IS the settle.
 */
export function sheetSlideTransform(placement: SheetEdge, p: number, gap = 0): string {
    const off = gap > 0 ? `calc(${p} * (100% + ${gap}px))` : `${p * 100}%`;
    const back = gap > 0 ? `calc(${-p} * (100% + ${gap}px))` : `${-p * 100}%`;
    switch (placement) {
        case "right":
            return `${off} 0`; // p=1 → "100% 0"   off the right edge
        case "left":
            return `${back} 0`; // p=1 → "-100% 0"  off the left edge
        case "bottom":
            return `0 ${off}`; // p=1 → "0 100%"   off the bottom edge
        case "top":
            return `0 ${back}`; // p=1 → "0 -100%"  off the top edge
    }
}

/**
 * The px between a sheet's box at rest and the viewport edge it leaves by: 0 for a sheet
 * flush with its edge, a site's inset for one set in from it. Read off the laid-out box
 * with its slide and shear lifted for the read, and the slide an animation holds it at
 * (`detents/travel.ts`), which no inline style lifts, taken off. The right edge is the page's, inside a
 * scrollbar that takes room, as a fixed box's `right: 0` is.
 */
export function sheetEdgeGap(el: HTMLElement, placement: SheetEdge): number {
    const { translate, transform } = el.style;
    el.style.translate = "none";
    el.style.transform = "none";
    const r = el.getBoundingClientRect();
    const slid = getComputedStyle(el).transform.match(/^matrix\((.+)\)$/)?.[1]?.split(",");
    el.style.translate = translate;
    el.style.transform = transform;
    const x = Number(slid?.[4] ?? 0);
    const y = Number(slid?.[5] ?? 0);
    const px =
        placement === "right"
            ? document.documentElement.clientWidth - (r.right - x)
            : placement === "left"
              ? r.left - x
              : placement === "bottom"
                ? window.innerHeight - (r.bottom - y)
                : r.top - y;
    return Math.max(0, Math.round(px * 100) / 100);
}

/**
 * The side sheet's entry shear as a CSS `transform` value, on the SAME scalar as the
 * slide: `p` = 1 off the edge, 0 at rest. The angle is `--sheet-enter-skew` × `p`, so
 * the first entry frame carries the whole angle and the settled sheet carries none.
 * The angle is clamped at zero: the slide's own rebound (`p < 0`) never leans a reader
 * surface the other way, so the sheet straightens once and stays straight. A sheet that slides along x shears along y, and the reverse. The
 * sign mirrors on the left and top edges, so one angle reads the same from any edge.
 */
export function sheetEntryShear(placement: SheetEdge, p: number): string {
    const sign = placement === "left" || placement === "top" ? -1 : 1;
    const axis = placement === "left" || placement === "right" ? "skewY" : "skewX";
    return `${axis}(calc(var(--sheet-enter-skew) * ${sign * Math.max(0, p)}))`;
}

/**
 * The plate's transition while its spring drives it: the legs a change of the scrim's
 * weight moves on the plate, on the scrim's clock (`--_plate-fade`, dialog/styles.css), and
 * nothing else, so the spring's inline values stay the sole source of the motion.
 */
export const PLATE_FADE = "var(--_plate-fade)";

/**
 * Scrim opacity synced to the surface position: 1 at open (p=0), 0 at dismissed
 * (p=1). Clamped so the spring overshoot (p<0 or p>1) never pushes opacity out of
 * [0,1]. Reads the SAME live scalar as the surface → no desync through an interrupt.
 */
export function scrimOpacity(p: number): number {
    return Math.min(1, Math.max(0, 1 - p));
}

/** The dismissed floor and the committed span of the detent scrim law. */
const SCRIM_DETENT_FLOOR = 0.28;
const SCRIM_DETENT_SPAN = 0.44;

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
export function scrimDetentOpacity(t: number): number {
    return SCRIM_DETENT_FLOOR + SCRIM_DETENT_SPAN * Math.min(1, Math.max(0, t));
}

/**
 * The detent law on the way in and the way out: below `floor` the scrim scales with `t`
 * down to 0, so it fades in as the sheet rises from its edge and out as it leaves, and
 * is never mounted or unmounted at the law's floor. At and above `floor`, and wherever
 * `floor` is 0, it is the law.
 */
export function scrimDetentRamp(t: number, floor: number): number {
    const law = scrimDetentOpacity(t);
    if (floor <= 0) return law;
    return law * Math.min(1, Math.max(0, t) / floor);
}
