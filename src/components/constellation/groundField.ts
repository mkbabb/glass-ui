// WHERE THE NODES LIVE: homes by a spacing, whether the field makes them or a site gives them,
// and the links between homes. Pure; the live field and the still one share it.
import { mulberry32 } from "../../composables/glass/procedural/prng";

export interface Place {
    /** The same place, whatever the size of the box. */
    key: string;
    x: number;
    y: number;
}

/** The spacing when none is given, px. */
export const SPACING = 96;
/** The most nodes a field given a spacing lays. */
const MAX_PLACES = 256;
/** Nodes the corner fill lays to one spacing squared, at the most. */
const DENSITY = 0.7;

/**
 * An even field of `w × h`, no two places nearer than `s`, grown from the top-left corner in
 * rings, so a larger box shows more of the same field and no place moves. Each cell draws from
 * a generator of its own, and a ring reads only the rings inside it.
 */
export function cornerFill(seed: number, s: number, w: number, h: number): Place[] {
    s = Math.max(s, Math.sqrt((DENSITY * w * h) / MAX_PLACES), 4);
    const cell = s / Math.SQRT2;
    // Half a spacing past each edge, so the field does not stop short of one.
    const from = -s / 2;
    const cols = Math.ceil((w + s) / cell);
    const rows = Math.ceil((h + s) / cell);
    const rings = Math.max(cols, rows);
    const grid = new Map<number, Place>();
    const lay = (i: number, j: number): void => {
        const rng = mulberry32(seed ^ Math.imul(i + 1, 73856093) ^ Math.imul(j + 1, 19349663));
        for (let t = 0; t < 3; t++) {
            const x = from + (i + rng()) * cell;
            const y = from + (j + rng()) * cell;
            let free = true;
            for (let a = -2; a <= 2 && free; a++)
                for (let b = -2; b <= 2 && free; b++) {
                    const q = grid.get((i + a) * 8192 + j + b);
                    free = !q || (q.x - x) ** 2 + (q.y - y) ** 2 >= s * s;
                }
            if (free) return void grid.set(i * 8192 + j, { key: `${s}:${i},${j}`, x, y });
        }
    };
    for (let ring = 0; ring < rings; ring++) {
        for (let j = 0; j <= ring; j++) lay(ring, j);
        for (let i = ring - 1; i >= 0; i--) lay(i, ring);
    }
    return [...grid.values()].filter((p) => p.x < w + s / 2 && p.y < h + s / 2);
}

/** How a site's places meet the field: whole, filled and cropped, or stretched to its shape. */
export type Fit = "meet" | "slice" | "fill";

/**
 * A site's own places in a box, kept in the order given: a place stays if none kept before it
 * stands within `s`. None is moved and none is added.
 */
export function keptPlaces(
    points: readonly (readonly [number, number])[],
    s: number,
    w: number,
    h: number,
    aspect = w / h,
    fit: Fit = "meet",
): Place[] {
    if (fit === "fill") aspect = w / h;
    const wide = (fit === "slice" ? Math.max : Math.min)(w, h * aspect);
    const tall = wide / aspect;
    const [left, top] = [(w - wide) / 2, (h - tall) / 2];
    const cells = new Map<string, Place[]>();
    const out: Place[] = [];
    for (const [u, v] of points) {
        if (out.length === MAX_PLACES) break;
        const place = { key: `${u},${v}`, x: left + u * wide, y: top + v * tall };
        const [i, j] = [Math.floor(place.x / s), Math.floor(place.y / s)];
        let free = true;
        for (let a = -1; a <= 1; a++)
            for (let b = -1; b <= 1; b++)
                for (const q of cells.get(`${i + a},${j + b}`) ?? [])
                    if ((q.x - place.x) ** 2 + (q.y - place.y) ** 2 < s * s) free = false;
        if (!free) continue;
        out.push(place);
        const cell = `${i},${j}`;
        const there = cells.get(cell);
        if (there) there.push(place);
        else cells.set(cell, [place]);
    }
    return out;
}

/** Whether `a b` and `c d` cross between their ends. */
function cross(a: Point, b: Point, c: Point, d: Point): boolean {
    const side = (p: Point, q: Point, r: Point) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
}
interface Point {
    x: number;
    y: number;
}

/** How far each place may be linked: `reach`, or more where its neighbours stand farther off. */
export function linkReaches(places: readonly Point[], reach: number): number[] {
    // `reach` is one and a half spacings; a place in open country goes to twice that, or 160 px.
    const most = Math.max(2 * reach, 160);
    return places.map((p, i) => {
        // The two nearest neighbours.
        let [a, b] = [Infinity, Infinity];
        places.forEach((q, j) => {
            if (i === j) return;
            const d = Math.hypot(q.x - p.x, q.y - p.y);
            if (d < a) [a, b] = [d, a];
            else if (d < b) b = d;
        });
        return Math.max(reach, Math.min(most, 1.25 * b));
    });
}

/** A link: the two places' indices, and the farthest apart it may be. */
export type HomeLink = readonly [i: number, j: number, reach: number];
/**
 * The links between homes: `degree` a node at the most and none across another, so no pixel
 * carries two. Two homes may be linked when either reaches the other. The loneliest home takes
 * its nearest neighbour first, so a crowd does not spend the links open country needs; then the
 * rest are laid nearest first.
 */
export function linkHomes(places: readonly Point[], reaches: readonly number[], degree: number): HomeLink[] {
    const size = Math.max(1, ...reaches);
    const cells = new Map<number, number[]>();
    const cell = (x: number, y: number) => Math.floor(x / size) * 8192 + Math.floor(y / size);
    places.forEach((p, i) => {
        const k = cell(p.x, p.y);
        (cells.get(k) ?? cells.set(k, []).get(k)!).push(i);
    });
    type Pair = [d: number, i: number, j: number];
    const byLength = (p: Pair, q: Pair) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2];
    const pairs: Pair[] = [];
    // Each home's nearest neighbours in reach.
    const near: Pair[][] = places.map(() => []);
    places.forEach((p, i) => {
        for (let a = -1; a <= 1; a++)
            for (let b = -1; b <= 1; b++)
                for (const j of cells.get(cell(p.x + a * size, p.y + b * size)) ?? []) {
                    if (j <= i) continue;
                    const d = Math.hypot(places[j]!.x - p.x, places[j]!.y - p.y);
                    if (d >= Math.max(reaches[i]!, reaches[j]!)) continue;
                    pairs.push([d, i, j]);
                    near[i]!.push([d, i, j]);
                    near[j]!.push([d, i, j]);
                }
    });
    const used = new Uint16Array(places.length);
    const out: HomeLink[] = [];
    const laid = new Map<number, HomeLink[]>();
    const lay = ([, i, j]: Pair): boolean => {
        if (used[i]! >= degree || used[j]! >= degree) return false;
        const [p, q] = [places[i]!, places[j]!];
        const k = cell((p.x + q.x) / 2, (p.y + q.y) / 2);
        for (let a = -1; a <= 1; a++)
            for (let b = -1; b <= 1; b++)
                for (const [m, n] of laid.get(k + a * 8192 + b) ?? [])
                    if ((m === i && n === j) || cross(p, q, places[m]!, places[n]!)) return false;
        used[i]!++;
        used[j]!++;
        const link = [i, j, Math.max(reaches[i]!, reaches[j]!)] as const;
        out.push(link);
        (laid.get(k) ?? laid.set(k, []).get(k)!).push(link);
        return true;
    };
    near.forEach((own) => own.sort(byLength));
    near.map((_, i) => i)
        .filter((i) => near[i]!.length)
        .sort((a, b) => near[b]![0]![0] - near[a]![0]![0] || a - b)
        .forEach((i) => used[i] || near[i]!.slice(0, 4).some(lay));
    pairs.sort(byLength).forEach(lay);
    return out;
}

/** The least of its ink a link shows, at its full reach. */
const FAINTEST = 0.5;
/** A link's weight by its length: whole at one spacing and under, `FAINTEST` at its reach. */
export function linkWeight(d: number, spacing: number, reach: number): number {
    const from = Math.min(spacing, (reach * 2) / 3);
    return 1 - (1 - FAINTEST) * Math.max(0, Math.min(1, (d - from) / (reach - from)));
}

/** A node's depth by its seeded `z`: 0 far, 1 middle, 2 near. */
export const depthOf = (z: number): 0 | 1 | 2 => (z < 0.4 ? 0 : z < 0.75 ? 1 : 2);
/** Each depth's dot, of the middle one's size. */
export const DEPTH_SIZE = [0.7, 1, 1.4] as const;
