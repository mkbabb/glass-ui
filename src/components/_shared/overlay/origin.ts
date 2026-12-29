/**
 * THE ORIGIN: where a surface grows from, by one rule and one frame, so every surface
 * given an origin opens from its opener the same way. A surface that travels by it fades
 * in as `1 − p` on the same `p` as its frame. A Dialog leaves by its fade where it stands;
 * an ExpandableContainer, whose content goes back to its place in the page, returns to its
 * origin by the same frame.
 *
 * An element is read at each edge the surface uses, so the surface meets its opener where
 * it is at that moment; a rect is used as given. Either under a pixel is no origin, so a
 * caller keeps the rect it read at the open when its opener has left the page. The frame
 * lays the surface's resting box over the origin's rect: its centre moves by the gap
 * between the two centres and its size scales about that centre, both linear in `p`, so a
 * step in `p` moves every edge by a fixed share of its travel.
 */

/** Where a surface grows from: the control that opened it, or a rect in viewport
 *  coordinates. `null` when nothing on the page opened it. */
export type OriginSource = Element | DOMRectReadOnly | null;

/** A rect in viewport coordinates. */
export type OriginBox = Pick<DOMRectReadOnly, "x" | "y" | "width" | "height">;

/** The origin's rect now, or `null` when there is none of at least a pixel each way. */
export function readOrigin(source: OriginSource | undefined): OriginBox | null {
    if (!source) return null;
    const rect =
        source instanceof Element
            ? source.isConnected
                ? source.getBoundingClientRect()
                : null
            : source;
    return rect && rect.width >= 1 && rect.height >= 1 ? rect : null;
}

/** The transform that lays a surface resting at `rest` over `from`, `position` of the way (0 at
 *  rest, 1 on the origin), about the surface's centre (`transform-origin: 50% 50%`). */
export function originFrame(from: OriginBox, rest: OriginBox, position: number): string {
    // The frame lerps between the two boxes and never past either: a spring that peaks
    // beyond its rest (bloom's 0.15 %) would draw the surface larger than its own box. Held
    // at the box, it meets it at the speed the spring crosses its rest at.
    const p = Math.min(1, Math.max(0, position));
    const x = (from.x + from.width / 2 - (rest.x + rest.width / 2)) * p;
    const y = (from.y + from.height / 2 - (rest.y + rest.height / 2)) * p;
    const sx = 1 - p + (from.width / rest.width) * p;
    const sy = 1 - p + (from.height / rest.height) * p;
    return `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
}
