// A side dock folds round its chosen place, where that place stands.
//
// The dock keeps its open length while it is folded (`data-stands`, layers.css), so no seat is
// laid anywhere else: the glass closes round one of them and opens from it. Where the folded face
// is that seat's own icon, the seat's is the one drawn, folded and open, and the face's copy is
// not (`data-keeps`, `data-dock-kept`). Any other face stands at the seat's place and fades there.
import { DOCK_SEAT_ATTR } from "../constants";

const PLACES = `[${DOCK_SEAT_ATTR}], a[href], button`;
const CHOSEN = ['[aria-current]:not([aria-current="false"])', '[aria-pressed="true"]'];

/** What an element's one icon draws, whatever its size and weight; null where it says more. */
function drawingOf(el: Element): string | null {
    const icons = el.querySelectorAll("svg, img");
    if (icons.length !== 1 || el.textContent?.trim()) return null;
    const [icon] = icons;
    return icon instanceof HTMLImageElement ? icon.currentSrc || icon.src : icon!.innerHTML;
}

/** The part of a port a seat is out of: before it (-1), after it (1), or in it (0). */
function outOf(run: HTMLElement, seat: HTMLElement): -1 | 0 | 1 {
    if (getComputedStyle(run).overflowY === "visible") return 0;
    const [port, box] = [run.getBoundingClientRect(), seat.getBoundingClientRect()];
    return box.top < port.top - 0.5 ? -1 : box.bottom > port.bottom + 0.5 ? 1 : 0;
}

export interface DockStill {
    /** Whether the dock stands: read from the root, which a face too wide for it leaves. */
    on(): boolean;
    /** Whether `choose` would choose another. */
    stale(): boolean;
    /** Choose the seat the folded dock stands at. True where it is another than before. */
    choose(): boolean;
    /** The seat the folded face stands at: the chosen one, or, where the run has scrolled it
     *  away, the one at that end of the port. */
    place(): HTMLElement | null;
    /** The seat whose icon the folded dock shows; null where the face is its own. */
    kept(): HTMLElement | null;
    /** Folded and out of sight: scroll the chosen seat to the place the face stands at. */
    bringIn(): void;
}

export function createDockStill(root: () => HTMLElement | null, run: () => HTMLElement | null, summary: () => HTMLElement | null): DockStill {
    let seat: HTMLElement | null = null;
    let kept: HTMLElement | null = null;
    const places = (): HTMLElement[] => [...(run()?.querySelectorAll<HTMLElement>(PLACES) ?? [])].filter((el) => el.getClientRects().length > 0);

    function place(): HTMLElement | null {
        const port = run();
        if (!port || !seat?.isConnected) return null;
        const side = outOf(port, seat);
        if (side === 0) return seat;
        const shown = places().filter((el) => outOf(port, el) === 0);
        return (side < 0 ? shown[0] : shown.at(-1)) ?? seat;
    }
    /** The seat to stand at, and the same seat where the face is its icon and it can be seen. */
    function next(): [HTMLElement | null, HTMLElement | null] {
        const [port, face] = [run(), summary()];
        if (!port || !face) return [null, null];
        const all = places();
        const drawn = drawingOf(face);
        const chosen = CHOSEN.map((is) => all.find((el) => el.matches(is))).find(Boolean);
        const to = chosen ?? (drawn ? all.find((el) => drawingOf(el) === drawn) : undefined) ?? all[0] ?? null;
        return [to, to && drawn && drawingOf(to) === drawn && outOf(port, to) === 0 ? to : null];
    }
    function mark(): void {
        const port = run();
        port?.querySelector("[data-dock-kept]")?.removeAttribute("data-dock-kept");
        kept?.setAttribute("data-dock-kept", "");
        port?.toggleAttribute("data-keeps", !!kept);
    }
    return {
        on: () => !!root()?.hasAttribute("data-stands"),
        stale: () => next().some((el, i) => el !== [seat, kept][i]),
        choose() {
            const [to, keeps] = next();
            if (to === seat && keeps === kept) return false;
            [seat, kept] = [to, keeps];
            mark();
            return true;
        },
        place,
        kept: () => kept,
        bringIn() {
            const [port, at] = [run(), place()];
            if (!port || !seat || !at || at === seat) return;
            port.scrollTop += (seat.getBoundingClientRect().top - at.getBoundingClientRect().top) / ((port as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1);
        },
    };
}
