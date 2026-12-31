// The sums of grid paper: where the sheet stands, and how its lines bow under a hand.
import { HAND_REACH, leanAt, type Hand } from "./hand";

export interface GridPaperProps {
    /** One square, any CSS length. It is laid on whole device pixels. Default `1.5rem`. */
    step?: string;
    /** Every how many squares a line is stronger. Default 5. */
    major?: number;
    /** The paper's place, in squares. A change moves the paper that many, the way it went. */
    offset?: number;
    /** The lines' strength, 0 to 1 of what the page's words leave room for. Default 1. */
    opacityCeiling?: number;
    /** The lines bow toward the page's pointer. Default true; still under Reduce Motion. */
    pointerReactive?: boolean;
    /** The whole sheet from the first frame, with no entrance and no answer. */
    freeze?: boolean;
}

/** The farthest a line bows, px. */
const BOW = 6;
/** The lens's side, px: the hand's reach and the bow, both ways. */
export const LENS = 2 * (HAND_REACH + BOW);

export const mod = (n: number, m: number): number => ((n % m) + m) % m;

/**
 * Where the sheets go, in squares, from `at`, when `offset` moves by `by`. The sheets are
 * `major` squares larger than the window on each side and repeat each `major`, so both ends are
 * taken to the same picture inside that room, and a long jump travels `major` squares at most.
 */
export function advance(at: number, offset: number, by: number, major: number): [number, number] {
    const rest = -offset;
    // The paper goes back as the reader goes on. The next place that shows `offset`, that way.
    const gap = by > 0 ? -mod(at - rest, major) || -major : mod(rest - at, major) || major;
    let from = at;
    let to = at + gap;
    while (Math.max(from, to) > major) [from, to] = [from - major, to - major];
    while (Math.min(from, to) < -major) [from, to] = [from + major, to + major];
    return [from, to];
}

/** A run of a line in the lens: a box on whole device pixels. */
export type Run = readonly [x: number, y: number, w: number, h: number];

/**
 * The lines through a lens whose corner is at `(left, top)`, bowed to the hand, as runs of whole
 * device pixels: the ones the sheet inks, so a bowed line steps from pixel to pixel and carries
 * the sheet's ink all along. Everything here is in device pixels but the hand; `at` is a line's
 * number from the sheet's origin.
 */
export function bowed(
    left: number,
    top: number,
    hand: Hand,
    step: number,
    shift: number,
    dpr: number,
    side = Math.ceil(LENS * dpr),
): { at: number; runs: Run[] }[] {
    const out: { at: number; runs: Run[] }[] = [];
    const wide = lineOf(dpr);
    const every = 6 * dpr;
    /** How far a point leans on one axis: `u` px off the hand on it, `v` on the other. */
    const bend = (u: number, v: number): number => {
        const d = Math.hypot(u, v) / dpr;
        return d ? (-u / d) * BOW * hand.s * leanAt(d) : 0;
    };
    const lines = (origin: number, start: number, handAt: number, handAlong: number, along: number, down: boolean): void => {
        for (let n = Math.floor((start - origin - BOW * dpr) / step); origin + n * step < start + side + BOW * dpr; n++) {
            const line = origin + n * step;
            const off = line + wide / 2 - handAt;
            const runs: Run[] = [];
            const put = (from: number, to: number, at: number): void => {
                if (to > from) runs.push(down ? [at - start, from, wide, to - from] : [from, at - start, to - from, wide]);
            };
            let from = 0;
            let [t, v] = [0, line + bend(off, along - handAlong)];
            let place = Math.round(v);
            while (t < side) {
                const next = Math.min(side, t + every);
                const w = line + bend(off, along + next - handAlong);
                // Each half pixel between the two samples is a step to the next device pixel.
                for (; Math.round(w) !== place; place += Math.sign(w - v)) {
                    const edge = place + Math.sign(w - v) / 2;
                    const to = Math.round(t + ((edge - v) / (w - v)) * (next - t));
                    put(from, to, place);
                    from = to;
                }
                [t, v] = [next, w];
            }
            put(from, side, place);
            out.push({ at: n, runs });
        }
    };
    lines(shift, left, hand.x * dpr, hand.y * dpr, top, true);
    lines(0, top, hand.y * dpr, hand.x * dpr, left, false);
    return out;
}

/** The device pixels a 1 px line inks: those whose middles it reaches. */
export const lineOf = (dpr: number): number => Math.max(1, Math.round(dpr));
/** Whether a square is a whole number of device pixels, so a lens can meet the sheet. */
export const isWhole = (px: number, dpr: number): boolean => Math.abs(px * dpr - Math.round(px * dpr)) < 1e-3;

/**
 * One square in px, on whole device pixels. A browser lays a tile out in 64ths of a px, so a square
 * that is not a whole number of those would creep and smear its lines: at three pixels to one 77 of
 * them, at 1.25 to one 32. The nearest that is, within a twelfth, or a whole px.
 */
export function squareOf(wide: number, dpr: number): number {
    const near = Math.max(1, Math.round(wide * dpr));
    for (let k = 0; k <= Math.max(1, near / 12); k++)
        for (const n of [near + k, near - k]) if (n > 0 && isWhole((n / dpr) * 64, 1)) return n / dpr;
    return Math.max(1, Math.round(wide));
}
