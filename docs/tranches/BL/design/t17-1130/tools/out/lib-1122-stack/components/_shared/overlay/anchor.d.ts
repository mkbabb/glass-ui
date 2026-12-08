/**
 * A trigger's box at rest, for the overlay it opens to be placed against.
 *
 * A press shrinks a dock trigger about its centre (`scale`, controls/triggers.css), and a
 * Select, a menu or a popover opens on that press. Placed against the trigger's painted
 * box, the overlay moved with the press and again when it let go. The box at rest is the
 * painted box with the trigger's own `scale` undone about its `transform-origin`, so the
 * overlay holds still through the press and the trigger keeps its squish. A trigger with
 * no scale is read as it paints. One object per trigger, so the overlay is not re-placed
 * for a new reference on every render.
 */
export interface RestingAnchor {
    readonly contextElement: Element;
    getBoundingClientRect(): DOMRect;
}
export declare function restingAnchor(trigger: Element | null | undefined): RestingAnchor | undefined;
