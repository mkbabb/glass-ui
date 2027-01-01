import type { Placement } from "../axes";

/**
 * The placement TYPES, and nothing else.
 *
 * This file is what is left of `_shared/floating.ts` after the 38-entry
 * retired-attribute denylist died (#19 W-SHIM-PURGE): four type
 * declarations that every portalled surface's props extend. It moves here
 * because the types belong beside the seam that consumes them
 * (`overlayContentAttrs`), not in a `_shared/` root that no longer has a
 * runtime half to justify its own file.
 */

/** Edge used to place floating content relative to its trigger. */
export type FloatingSide = Exclude<Placement, "center">;

/** Cross-axis alignment of floating content against its trigger. */
export type FloatingAlign = "start" | "center" | "end";

/** Placement controls intentionally shared by Glass floating surfaces. */
export interface FloatingPlacementProps {
    side?: FloatingSide;
    sideOffset?: number;
    align?: FloatingAlign;
    alignOffset?: number;
    /**
     * How far it keeps from the window's edges, in px: one number for every edge, or one per
     * side, where a side left out keeps none. Default 16. A popover or a menu with `grow` lies
     * over its trigger and keeps the trigger's own distance, up to 16. A Select with `grow` keeps
     * 16 and its phone sheet its own, whatever is given here.
     */
    collisionPadding?: number | Partial<Record<FloatingSide, number>>;
}
