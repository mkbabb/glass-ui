// THE CLEAR: words a page marks, which a ground's nodes, links and stronger lines stay out of.
import type { Directive } from "vue";

/** Room round a marked word, px. */
const CLEAR_ROOM = 24;

/** Each marked word, and what hears it move: nothing while no ground is on the page. */
const words = new Map<HTMLElement, IntersectionObserver | null>();
const grounds = new Set<() => void>();
let sizes: ResizeObserver | null = null;
const tell = (): void => grounds.forEach((run) => run());

/**
 * `v-ground-clear`: a bare word on a ground. A Constellation's nodes and links fade out within
 * 24 px of its box, and GridPaper's fifth lines pass behind it at the fine weight.
 * `v-ground-clear="false"` lifts the mark.
 */
export const vGroundClear: Directive<HTMLElement, boolean | undefined> = {
    mounted(el, { value }) {
        if (value !== false) add(el);
    },
    updated(el, { value }) {
        if (value === false) drop(el);
        else if (!words.has(el)) add(el);
    },
    unmounted: drop,
    getSSRProps: () => ({}),
};
function add(el: HTMLElement): void {
    words.set(el, null);
    // Told as it is first watched, before a paint, and as the word changes size or comes to have one.
    if (typeof ResizeObserver !== "undefined") (sizes ??= new ResizeObserver(read)).observe(el);
    tell();
}
function drop(el: HTMLElement): void {
    if (!words.has(el)) return;
    words.get(el)?.disconnect();
    words.delete(el);
    sizes?.unobserve(el);
    tell();
}

/** Quiet this long after a scroll or a move, the words' boxes are read. */
const STILL_MS = 150;
let waiting: ReturnType<typeof setTimeout> | undefined;
const moved = (): void => {
    clearTimeout(waiting);
    waiting = setTimeout(read, STILL_MS);
};
/** Every ground reads the words' boxes now, and each word is watched from where it stands. */
function read(): void {
    clearTimeout(waiting);
    for (const [el, was] of words) {
        was?.disconnect();
        words.set(el, grounds.size ? follow(el) : null);
    }
    tell();
}
/**
 * Hear a word leave its box, whatever moved it: what opened beside it, an entrance, a transform.
 * The box is the whole of the observer's root, so a step out of it changes the share that shows.
 */
function follow(el: HTMLElement, whole = false): IntersectionObserver | null {
    if (typeof IntersectionObserver === "undefined") return null;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    const { clientWidth, clientHeight } = document.documentElement;
    const inset = [box.top, clientWidth - box.right, clientHeight - box.bottom, box.left];
    let first = true;
    const heard = new IntersectionObserver(
        ([entry]) => {
            if (!first) return moved();
            first = false;
            // It may have gone before the observer first looked.
            const now = el.getBoundingClientRect();
            if (Math.abs(now.left - box.left) >= 1 || Math.abs(now.top - box.top) >= 1) return moved();
            // Out of sight in a box that clips it, it may come in anywhere: hear it come into view.
            if (entry!.intersectionRatio || whole || words.get(el) !== heard) return;
            heard.disconnect();
            words.set(el, follow(el, true));
        },
        {
            root: document,
            rootMargin: whole ? "0px" : inset.map((v) => `${-Math.floor(v)}px`).join(" "),
            threshold: Array.from({ length: 101 }, (_, i) => i / 100),
        },
    );
    heard.observe(el);
    return heard;
}

/** A box in a ground's own px. */
export type Box = readonly [left: number, top: number, right: number, bottom: number];
/** The marked words' boxes with `room` round them, in the px of a ground whose box is `ground`. */
export function clearBoxes(ground: DOMRect, room = CLEAR_ROOM): Box[] {
    const out: Box[] = [];
    for (const el of words.keys()) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        const box: Box = [
            b.left - ground.left - room,
            b.top - ground.top - room,
            b.right - ground.left + room,
            b.bottom - ground.top + room,
        ];
        if (box[2] > 0 && box[3] > 0 && box[0] < ground.width && box[1] < ground.height) out.push(box);
    }
    return out;
}

/**
 * The same ground as `boxes`, in boxes that do not overlap. Cut out by the even-odd rule, two that
 * overlap would let the ink back in where both lie.
 */
export function apart(boxes: readonly Box[]): Box[] {
    const out: Box[] = [];
    for (const box of boxes) {
        let left: Box[] = [box];
        for (const [x, y, z, w] of out)
            left = left.flatMap(([l, t, r, b]): Box[] => {
                if (x >= r || z <= l || y >= b || w <= t) return [[l, t, r, b]];
                const [top, foot] = [Math.max(t, y), Math.min(b, w)];
                const parts: Box[] = [[l, t, r, top], [l, foot, r, b], [l, top, x, foot], [z, top, r, foot]];
                return parts.filter((p) => p[2] > p[0] && p[3] > p[1]);
            });
        out.push(...left);
    }
    return out;
}

/** Whether the segment `a` to `b` enters the box. A point is a segment of no length. */
export function crosses(box: Box, ax: number, ay: number, bx: number, by: number): boolean {
    let [from, to] = [0, 1];
    for (const [p, d, lo, hi] of [
        [ax, bx - ax, box[0], box[2]],
        [ay, by - ay, box[1], box[3]],
    ] as const) {
        if (d === 0) {
            if (p <= lo || p >= hi) return false;
            continue;
        }
        const [s, e] = [(lo - p) / d, (hi - p) / d];
        from = Math.max(from, Math.min(s, e));
        to = Math.min(to, Math.max(s, e));
    }
    return from < to;
}

/** Hear a marked word come, go, change size or move over a ground, a scroll once it has stopped. */
export function onWords(run: () => void): () => void {
    grounds.add(run);
    if (grounds.size === 1) {
        window.addEventListener("scroll", moved, { capture: true, passive: true });
        if (words.size) moved();
    }
    return () => {
        grounds.delete(run);
        if (grounds.size) return;
        clearTimeout(waiting);
        window.removeEventListener("scroll", moved, { capture: true });
        for (const [el, was] of words) (was?.disconnect(), words.set(el, null));
    };
}
