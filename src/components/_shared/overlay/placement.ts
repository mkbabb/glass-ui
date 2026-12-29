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
}

/** What an anchored overlay hands its popper: the site's placement, the contract's gap where
 *  the site names none, and the contract's edge. */
export function placementOf(props: FloatingPlacementProps, gap: number) {
    return {
        side: props.side,
        sideOffset: props.sideOffset ?? gap,
        align: props.align,
        alignOffset: props.alignOffset,
        avoidCollisions: true,
        collisionPadding: OVERLAY_EDGE,
    };
}
