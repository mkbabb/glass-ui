import { type ClassValue } from "../class-names.js";
import type { DockPortalAttrs } from "./participation.js";
/**
 * ══ THE ONE OVERLAY REGISTER ══
 *
 * Three surfaces that are one register used to paint through three cascade
 * origins and six independent spellings of the literal `"floating"`. This is the
 * seam they collapse to.
 *
 * The ROLE is the register row, and it rides the EXISTING `data-reveal` axis —
 * nothing parallel is minted. A `hint` is an annotation (bezier, no mass, the
 * tight pad); a `menu` is an anchored materialization; a `panel` is a body that
 * arrives with weight. The three differ in exactly three declared values — pad,
 * corner, minimum measure — and `styles/glass/overlay-plate.css` states them
 * once, keyed off `.glass-overlay-plate` and the role attribute this writes.
 *
 * `data-material` and the content-level `data-surface` are GONE. The first keyed
 * a role-shadow grammar deleted at #86; the second was a per-component knob for
 * a decision the rung already owns.
 */
export type OverlayRole = "hint" | "menu" | "panel";
export interface OverlayAttrs extends DockPortalAttrs {
    class: string;
    "data-slot": string;
    "data-reveal": "tooltip" | "menu" | "overlay";
}
/**
 * Every attribute a portalled overlay root carries, from one place.
 *
 * Composes `surfaceClass()` — the plain resolver, never a `useSurface()`: the
 * attrs half would ship with exactly one consumer, which is this function.
 */
export declare function overlayContentAttrs(o: {
    role: OverlayRole;
    slot: string;
    /** The stamp pair from `useDockParticipation()`. Absent outside a dock. */
    dock?: DockPortalAttrs;
    /** Consumer classes, merged last so a consumer still wins. */
    class?: ClassValue;
}): OverlayAttrs;
