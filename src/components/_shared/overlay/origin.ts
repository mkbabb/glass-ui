/**
 * THE ORIGIN: the box a surface grows from and goes back into, for every surface given one
 * (`grow-away.ts`). An element is read at the open and again at the close, where it is at that
 * moment; a function is called at each, so a row drawn anew is found again; a rect is used as
 * given. Anything under a pixel is no origin.
 */

import { restingAnchor } from "./anchor";

/** Where a surface grows from: the row, the card or the control that opened it, a rect, or a
 *  function that finds either. `null` when nothing on the page opened it: a fade in place. */
export type OriginSource = Element | DOMRectReadOnly | null | (() => Element | DOMRectReadOnly | null | undefined);

/** A rect in viewport coordinates. */
export type OriginBox = Pick<DOMRectReadOnly, "x" | "y" | "width" | "height">;

/** The origin's element or rect now. */
export function resolveOrigin(source: OriginSource | undefined): Element | DOMRectReadOnly | null {
    return (typeof source === "function" ? source() : source) ?? null;
}

/** The origin's rect now, or `null` when there is none of at least a pixel each way. */
export function readOrigin(source: OriginSource | undefined): OriginBox | null {
    const at = resolveOrigin(source);
    const rect = at instanceof Element ? (at.isConnected ? restingAnchor(at)!.getBoundingClientRect() : null) : at;
    return rect && rect.width >= 1 && rect.height >= 1 ? rect : null;
}
