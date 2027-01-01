// The run's fit, read while the dock is open and at rest: whether every seat shows
// (`data-run-fits`), and, where they do not, the window of whole seats the run scrolls in
// (`data-run-whole`). It writes attributes and three lengths on the root and the run, never
// per frame.
import { isRunSeat } from "./useDockRunMark";

export interface FitReading {
    /** Seats that span no more than the run's room, a side dock's less its two end pads. */
    readonly fits: boolean;
}

/** The run's boxes, through any wrapper that has none of its own (a group of places). A seat that fades
 *  where it stood is none: counted, it made a row that fits a scroll port, and the row scrolled under
 *  its seats as they travelled. */
export function boxesOf(el: Element, out: HTMLElement[] = []): HTMLElement[] {
    for (const c of el.children) {
        if (!(c instanceof HTMLElement) || !isRunSeat(c) || c.hasAttribute("data-dock-leaving")) continue;
        if (c.getClientRects().length > 0) out.push(c);
        else if (getComputedStyle(c).display === "contents") boxesOf(c, out);
    }
    return out;
}

/** The whole-seat window's content length: the largest odd number of whole seats from three,
 *  two where three do not fit, one where two do not. A side dock's seats rest at its start, so
 *  it shows as many as there is room for. */
function windowOf(run: HTMLElement, port: number, pitch: number, gap: number, reserve: number, vertical: boolean): string | null {
    if (vertical) {
        const k = Math.floor((port - 2 * reserve + gap + 0.5) / pitch);
        if (k < 1) return null;
        run.dataset.runWindow = "even";
        return `${Math.round((k * pitch - gap) * 100) / 100}px`;
    }
    let k = Math.floor((port - 3 * reserve + gap + 0.5) / pitch);
    if (k < 1) return null;
    if (k >= 3 && k % 2 === 0) k -= 1;
    run.dataset.runWindow = k % 2 === 0 ? "even" : "odd";
    return `${Math.round((k * pitch - gap + reserve) * 100) / 100}px`;
}

function put(el: HTMLElement, name: string, value: string): void {
    if (el.style.getPropertyValue(name) === value) return;
    if (value) el.style.setProperty(name, value);
    else el.style.removeProperty(name);
}

export function readFit(root: HTMLElement, run: HTMLElement, vertical: boolean): FitReading {
    let first = Infinity;
    let last = -Infinity;
    let size = -1;
    let pitch = 0;
    let same = true;
    let n = 0;
    for (const c of boxesOf(run)) {
        const start = vertical ? c.offsetTop : c.offsetLeft;
        const length = vertical ? c.offsetHeight : c.offsetWidth;
        if (n++ === 1) pitch = Math.abs(start - first);
        first = Math.min(first, start);
        last = Math.max(last, start + length);
        if (size < 0) size = length;
        else same &&= Math.abs(length - size) <= 0.5;
    }
    const span = Math.max(0, last - first);
    put(root, "--_dock-floor", "");
    run.removeAttribute("data-run-whole");
    delete run.dataset.runWindow;
    let port = vertical ? run.clientHeight : run.clientWidth;
    // A side dock's pad yields to the room this reading leaves (run.css), so its scroll padding, which
    // does not, says what the pad is.
    const reserve = Number.parseFloat(getComputedStyle(run)[vertical ? "scrollPaddingBlockStart" : "paddingInlineStart"]) || 0;
    if (vertical && n >= 1 && size > 0 && port + 0.5 < size + 2 * reserve) {
        put(root, "--_dock-floor", `${Math.ceil(root.offsetHeight + size + 2 * reserve - port)}px`);
        port = run.clientHeight;
    }
    // A side dock's seats keep the pad at each end: one that would eat into it shows a seat fewer.
    const fits = span > 0 && span <= port - (vertical ? 2 * reserve - 1 : 0);
    const window =
        !fits && same && n >= 2 && pitch > size && root.getAttribute("data-run") !== "plain"
            ? windowOf(run, port, pitch, pitch - size, reserve, vertical)
            : null;
    const shown = window ? Number.parseFloat(window) : 0;
    run.toggleAttribute("data-run-whole", window !== null);
    put(run, "--_dock-run-window", window ?? "");
    // A side dock takes the window's length. A row's root keeps the room it had with every seat in the run; the glass sheds what is left.
    put(root, "--_dock-ghost", window && !vertical ? `${(span + reserve - shown) / 2 + 1}px` : "");
    put(root, "--_dock-shed", window && !vertical ? `${Math.max(0, (port - 2 * reserve - shown) / 2).toFixed(2)}px` : "");
    put(root, "--dock-run-room-block", vertical && fits ? `${Math.floor((port - span) * 50) / 100}px` : "");
    root.toggleAttribute("data-run-fits", fits);
    return { fits };
}

/** What a side dock stands clear of the window's edges, px. */
const CLEAR = 16;
/** Where a side dock may stand: the window, for one held to it (it, or what holds it, is `fixed`);
 *  nearer an edge a site has put it nearer. The box that would cut it, for one in the page, with the room at its foot it has at its head, 8 px at most;
 *  null where the page scrolls to all of it. */
function holdOf(root: HTMLElement): [number, number] | null {
    let cut: [number, number] | null = null;
    for (let el: HTMLElement | null = root; el; el = el.parentElement) {
        const { position, overflowY } = getComputedStyle(el);
        if (position === "fixed") {
            const r = root.getBoundingClientRect();
            const [head, foot] = [r.top, window.innerHeight - r.bottom];
            const near = Math.abs(head - foot) < 1 ? CLEAR : Math.min(CLEAR, ...[head, foot].filter((d) => d >= 0));
            return [near, window.innerHeight - near];
        }
        if (el === root || cut) continue;
        if (overflowY === "auto" || overflowY === "scroll") return null;
        if (overflowY === "visible" || el === document.body) continue;
        const box = el.getBoundingClientRect();
        const head = Math.min(CLEAR / 2, Math.max(0, root.getBoundingClientRect().top - box.top));
        cut = [box.top + head, box.bottom - head];
    }
    return cut;
}
/** A side dock is no longer than the room it stands in, and its run scrolls what is over. */
export function readRoom(root: HTMLElement, run: HTMLElement | null): void {
    put(root, "--_dock-room", "");
    // Read at its full length, not at the window of seats the last reading left it.
    run?.removeAttribute("data-run-whole");
    const hold = holdOf(root);
    if (!hold) return;
    // A dock centred on its place gives up as much at each end, so it is read until it fits.
    for (let i = 0; i < 4; i++) {
        const r = root.getBoundingClientRect();
        const over = Math.max(r.bottom - hold[1], hold[0] - r.top);
        if (over <= 0.5 || r.height <= over) return;
        put(root, "--_dock-room", `${Math.floor(root.offsetHeight - over)}px`);
    }
}
