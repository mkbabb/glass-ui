import { type ComputedRef } from "vue";
type Box = Pick<DOMRect, "x" | "y" | "width" | "height" | "top" | "right" | "bottom" | "left">;
type Anchor = Element | AnchorBox | null | undefined;
/** A box on the page a popper can place against, as floating-ui reads one. */
export interface AnchorBox {
    getBoundingClientRect(): Box;
    contextElement?: Element;
}
/**
 * A leaving popper holds where it is and takes nothing, as a leaving Sheet and Dialog do.
 * `reference` is the live anchor while open (set from the mount: reka hands a prop down
 * only if it was set then), the held box (`latch`) from the close; a reopen glides it back.
 * `inert` while closed. The close hands focus in the content (or a sub-menu it opened) to
 * the trigger, or with none to where it was at the open, and lifts reka's hide of the page
 * from that node's line; a reopen hands both back. At the unmount, focus left there or on
 * `body` goes to the trigger in place of reka's return, unless a press outside moved it.
 * A press on the trigger is never outside, shadow root or not (`keepTriggerPress`).
 */
export declare function useLeavingPopper(o: {
    open: () => boolean;
    anchor: () => Anchor;
    trigger: () => HTMLElement | null | undefined;
    /** The content, or an element around it, while it is mounted. */
    content: () => unknown;
    /** True when the close came from a pointer, so the trigger takes focus without the
     * keyboard ring (a pointer pick leaves the trigger as a click leaves a button). */
    quiet?: () => boolean;
}): {
    reference: ComputedRef<Element | AnchorBox | undefined>;
    inert: ComputedRef<"" | undefined>;
    outside: (event: Event) => void;
    closeAutoFocus: (event: Event) => void;
};
export {};
