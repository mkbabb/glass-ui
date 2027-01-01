import type { Placement } from "../axes";
import { OVERLAY_EDGE } from "./contract";

/** Edge used to place floating content relative to its trigger. */
export type FloatingSide = Exclude<Placement, "center">;

/** Cross-axis alignment of floating content against its trigger. */
export type FloatingAlign = "start" | "center" | "end";

/** Placement controls intentionally shared by Glass floating surfaces. */
export interface FloatingPlacementProps {
    side?: FloatingSide;
    /** The gap to the trigger, in px. Unset, `--overlay-side-offset`
     *  (`--overlay-side-offset-hint` for a hint). */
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

/** What an anchored overlay hands its popper: the site's placement, and the contract's gap and
 *  edge where the site names none. */
export function placementOf(props: FloatingPlacementProps, gap: number) {
    return {
        side: props.side,
        sideOffset: props.sideOffset ?? gap,
        align: props.align,
        alignOffset: props.alignOffset,
        avoidCollisions: true,
        collisionPadding: props.collisionPadding ?? OVERLAY_EDGE,
    };
}
