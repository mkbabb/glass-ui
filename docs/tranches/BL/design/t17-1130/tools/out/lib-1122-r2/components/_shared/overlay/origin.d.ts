/**
 * THE ORIGIN: where a surface grows from and returns to, by one rule and one frame, so
 * every surface given an origin opens from its opener the same way. A surface that
 * travels by it fades in as `1 − p` on the same `p` as its frame.
 *
 * An element is read at each edge, the open and the close, so the surface returns to
 * where its opener is at that moment; a rect is used as given. Either under a pixel is no
 * origin, so a caller keeps the rect it read at the open when its opener has left the
 * page. The frame lays the surface's resting box over the origin's rect: its centre moves
 * by the gap between the two centres and its size scales about that centre, both linear in
 * `p`, so a step in `p` moves every edge by a fixed share of its travel.
 */
/** Where a surface grows from and returns to: the control that opened it, or a rect in
 *  viewport coordinates. `null` when nothing on the page opened it. */
export type OriginSource = Element | DOMRectReadOnly | null;
/** A rect in viewport coordinates. */
export type OriginBox = Pick<DOMRectReadOnly, "x" | "y" | "width" | "height">;
/** The origin's rect now, or `null` when there is none of at least a pixel each way. */
export declare function readOrigin(source: OriginSource | undefined): OriginBox | null;
/** The transform that lays a surface resting at `rest` over `from`, `p` of the way (0 at
 *  rest, 1 on the origin), about the surface's centre (`transform-origin: 50% 50%`). */
export declare function originFrame(from: OriginBox, rest: OriginBox, p: number): string;
