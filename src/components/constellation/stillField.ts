// THE STILL FIELD: a constellation of real positions, computed once.
//
// The live lattice seeds its own nodes and scans its edges every frame. The still field
// takes points that mean something (a consumer's own places, in the unit square) and
// joins every pair within `link` by the one falloff law, `edgeAlpha`, once. The edges
// fall into three opacity buckets, so the paint is three paths however many edges there
// are, and nothing is derived again until the props change.
//
// THE DEGREE CAP. Real places cluster: a city holds dozens of points inside one link,
// and joining every pair there draws a star-shaped knot (n² hairlines on one spot) that
// reads as a blot at any opacity. So each point keeps at most `degree` hairlines,
// nearest first, and a pair is drawn only while both ends have room. A cluster then
// reads as a mesh of near neighbours, at the density of the open country, and the
// sparse places keep every link they had.

import { edgeAlpha } from "./constellationField";

/** A point in the unit square: `[x, y]`, both in [0, 1]. */
export type StillPoint = readonly [number, number];

/** The still field's paint, in viewBox units: one node path and three edge paths. */
export interface StillField {
    /** The viewBox width (fixed) and height (`width / aspect`). */
    width: number;
    height: number;
    /** Every node as a zero-length segment; a round cap paints the dot. */
    nodes: string;
    /** The edge paths, faintest bucket first. */
    edges: [string, string, string];
    /** The opacity each bucket paints at, as a share of the edge ink. */
    weights: [number, number, number];
}

/** The fixed viewBox width; the height follows the aspect. */
const VIEW_W = 1000;
const BUCKETS = 3;

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

/**
 * The still field's paths. `link` is a share of the field's WIDTH, measured in the
 * field's own aspect, so a link is the same length across and down.
 */
export function stillEdges(
    points: readonly StillPoint[],
    aspect: number,
    link: number,
    degree = 3,
): StillField {
    const width = VIEW_W;
    const height = VIEW_W / (aspect > 0 ? aspect : 1);
    const reach = link * width;
    const reach2 = reach * reach;
    const xy = points.map(([x, y]) => [x * width, y * height] as const);

    const nodes = xy.map(([x, y]) => `M${fmt(x)} ${fmt(y)}h0`).join("");
    const pairs: [number, number, number][] = [];
    for (let i = 0; i < xy.length; i++) {
        const [ax, ay] = xy[i]!;
        for (let j = i + 1; j < xy.length; j++) {
            const [bx, by] = xy[j]!;
            const d2 = (ax - bx) ** 2 + (ay - by) ** 2;
            if (d2 < reach2) pairs.push([d2, i, j]);
        }
    }
    // Nearest first; ties break on the indices, so the field is the same every build.
    pairs.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]);
    const used = new Uint32Array(xy.length);
    const edges: [string[], string[], string[]] = [[], [], []];
    for (const [d2, i, j] of pairs) {
        if (used[i]! >= degree || used[j]! >= degree) continue;
        const alpha = edgeAlpha(d2, reach2);
        if (alpha <= 0) continue;
        used[i]! += 1;
        used[j]! += 1;
        const k = Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS));
        const [ax, ay] = xy[i]!;
        const [bx, by] = xy[j]!;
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
