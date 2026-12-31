// The room a lens has on a strip that pans. A scroller cuts what stands past it on every side, so
// a lens inside one could not stand out of its bar. While the lens is up, such a strip lends its
// scroll to the port inside it (`data-lent`, segmented.css) and the lens stands beside the port:
// the port still cuts the tabs at the strip's edge, and nothing cuts the lens. At rest the strip
// is its own scroller, as a site finds it.
import { revealInScroller } from "./useTabRovingFocus";

export interface StripStage {
    /** What scrolls the tabs now. */
    scroller: () => HTMLElement | null;
    /** Lend the scroll for a lens that lifts, or take it back; the selected tab comes into view. */
    set: (up: boolean) => void;
}

export function createStripStage(
    strip: () => HTMLElement | null,
    port: () => HTMLElement | null,
    lens: () => HTMLElement | null,
    tab: () => HTMLElement | undefined,
): StripStage {
    let lent: { bar: HTMLElement; row: HTMLElement } | null = null;
    const scroller = (): HTMLElement | null => lent?.row ?? strip();
    return {
        scroller,
        set(up) {
            // What was lent goes back to the strip it came from, whatever the row is now.
            const [bar, row] = lent ? [lent.bar, lent.row] : [strip(), port()];
            if (!bar || !row || up === !!lent || (up && !bar.hasAttribute("data-overflow"))) return;
            const left = (lent ? row : bar).scrollLeft;
            lent = up ? { bar, row } : null;
            bar.toggleAttribute("data-lent", up);
            const node = lens();
            if (node) (up ? bar : row).append(node);
            (up ? row : bar).scrollTo({ left, behavior: "instant" });
            const at = tab();
            if (at) revealInScroller(at);
        },
    };
}
