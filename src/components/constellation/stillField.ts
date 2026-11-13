// THE STILL FIELD — a constellation of real positions, computed once.
//
// The live lattice seeds random nodes and re-scans its edges every frame. The still
// field takes points that MEAN something (a consumer's own places, in the unit square)
// and joins every pair within `link` by the one falloff law, `edgeAlpha`, once. The
// edges then fall into three opacity buckets, so the paint is three paths however
// many edges there are, and nothing is ever re-derived.
//
// THE DEGREE CAP. Real places cluster: a city holds dozens of points inside one link,
// and joining every pair there draws a star-shaped knot (n² hairlines stacked on one
// spot) that reads as a blot at any opacity. So each point keeps at most `degree`
// hairlines, nearest first, and a pair is drawn only while both ends have room. A
// cluster then reads as a mesh of near neighbours, the same density as the open
// country, and the sparse places keep every link they had.

import { edgeAlpha } from "./constellationField";

/** A point in the unit square: `[x, y]`, both in [0, 1]. */
export type StillPoint = readonly [number, number];

/** The still field's paint, in viewBox units: one node path and three edge paths. */
export interface StillEdgeBuckets {
    /** The viewBox width (fixed) and height (`width / aspect`). */
    width: number;
    height: number;
    /** Every node as a zero-length segment (a round cap paints the dot). */
    nodes: string;
    /** Edge paths, faintest bucket first. */
    edges: [string, string, string];
    /** The opacity each bucket paints at, as a fraction of the edge ink. */
    weights: [number, number, number];
}

/** The fixed viewBox width; the height follows the aspect. */
const VIEW_W = 1000;
const BUCKETS = 3;

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

/**
 * Build the still field's paths. `link` is a fraction of the WIDTH, measured in the
 * field's own aspect, so a link is the same length across and down.
 */
export function stillEdges(
    points: readonly StillPoint[],
    aspect: number,
    link: number,
    degree = 3,
): StillEdgeBuckets {
    const width = VIEW_W;
    const height = VIEW_W / (aspect > 0 ? aspect : 1);
    const reach = link * width;
    const xy = points.map(([x, y]) => [x * width, y * height] as const);

    const nodes = xy.map(([x, y]) => `M${fmt(x)} ${fmt(y)}h0`).join("");
    const pairs: [number, number, number][] = [];
    for (let i = 0; i < xy.length; i++) {
        const [ax, ay] = xy[i];
        for (let j = i + 1; j < xy.length; j++) {
            const [bx, by] = xy[j];
            const d = Math.hypot(ax - bx, ay - by);
            if (d < reach) pairs.push([d, i, j]);
        }
    }
    // Nearest first; ties break on the indices, so the field is the same every build.
    pairs.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]);
    const used = new Uint16Array(xy.length);
    const edges: [string[], string[], string[]] = [[], [], []];
    for (const [d, i, j] of pairs) {
        if (used[i] >= degree || used[j] >= degree) continue;
        const alpha = edgeAlpha(d, reach);
        if (alpha <= 0) continue;
        used[i] += 1;
        used[j] += 1;
        const k = Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS));
        const [ax, ay] = xy[i];
        const [bx, by] = xy[j];
        edges[k].push(`M${fmt(ax)} ${fmt(ay)}L${fmt(bx)} ${fmt(by)}`);
    }
    return {
        width,
        height,
        nodes,
        edges: [edges[0].join(""), edges[1].join(""), edges[2].join("")],
        weights: [1 / 6, 1 / 2, 5 / 6],
    };
}

/**
 * At most `max` of `points`, sampled evenly across the list (the first and last kept),
 * so a node cap thins a dense field without favouring one end of it (U/ST G-07). The
 * list is returned as it is when it already fits or no cap is given.
 */
export function sampleEvenly<T>(points: readonly T[], max?: number): readonly T[] {
    const n = points.length;
    if (max === undefined || !Number.isFinite(max) || max >= n) return points;
    const m = Math.max(0, Math.floor(max));
    if (m === 0) return [];
    if (m === 1) return [points[0]!];
    const out: T[] = [];
    for (let i = 0; i < m; i++) out.push(points[Math.round((i * (n - 1)) / (m - 1))]!);
    return out;
}
