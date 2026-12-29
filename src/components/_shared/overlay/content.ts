import { cn, type ClassValue } from "../class-names";
import { surfaceClass } from "../surface/resolve";
import type { OverlayRole } from "./contract";
import type { DockPortalAttrs } from "./participation";

/** The roles that are placed against a trigger and draw the overlay plate. */
export type PlateRole = Extract<OverlayRole, "hint" | "menu" | "panel">;

/**
 * Role → the motion register it binds, written on `data-glass-reveal`. A `hint` is an
 * annotation (bezier, no mass, the tight pad); a `menu` is an anchored list; a `panel` is
 * a body that arrives with weight. `styles/glass/overlay-plate.css` states what differs
 * between them, keyed off `.glass-overlay-plate` and this attribute. `panel` reads
 * `overlay`, the register a presented body enters on (`--enter-overlay-*`).
 */
const ROLE_REVEAL: Record<PlateRole, "tooltip" | "menu" | "overlay"> = {
    hint: "tooltip",
    menu: "menu",
    panel: "overlay",
};

export interface OverlayAttrs extends DockPortalAttrs {
    class: string;
    "data-slot": string;
    "data-glass-reveal": "tooltip" | "menu" | "overlay";
}

/**
 * Every attribute a portalled overlay root carries, from one place.
 *
 * Composes `surfaceClass()` — the plain resolver, never a `useSurface()`: the
 * attrs half would ship with exactly one consumer, which is this function.
 */
export function overlayContentAttrs(o: {
    role: PlateRole;
    slot: string;
    /** The stamp pair from `useDockParticipation()`. Absent outside a dock. */
    dock?: DockPortalAttrs;
    /** Consumer classes, merged last so a consumer still wins. */
    class?: ClassValue;
}): OverlayAttrs {
    return {
        class: cn(surfaceClass("floating"), "glass-overlay-plate glass-reveal", o.class),
        "data-slot": o.slot,
        "data-glass-reveal": ROLE_REVEAL[o.role],
        ...o.dock,
    };
}
