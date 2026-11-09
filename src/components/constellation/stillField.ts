// THE STILL FIELD — a constellation of real positions, computed once.
//
// The live lattice seeds random nodes and re-scans its edges every frame. The still
// field takes points that MEAN something (a consumer's own places, in the unit square)
// and joins every pair within `link` by the one falloff law, `edgeAlpha`, once. The
// edges then fall into three opacity buckets, so the paint is three paths however
// many edges there are, and nothing is ever re-derived.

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
): StillEdgeBuckets {
    const width = VIEW_W;
    const height = VIEW_W / (aspect > 0 ? aspect : 1);
    const reach = link * width;
    const xy = points.map(([x, y]) => [x * width, y * height] as const);

    const nodes = xy.map(([x, y]) => `M${fmt(x)} ${fmt(y)}h0`).join("");
    const edges: [string[], string[], string[]] = [[], [], []];
    for (let i = 0; i < xy.length; i++) {
        const [ax, ay] = xy[i];
        for (let j = i + 1; j < xy.length; j++) {
            const [bx, by] = xy[j];
            const alpha = edgeAlpha(Math.hypot(ax - bx, ay - by), reach);
            if (alpha <= 0) continue;
            const k = Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS));
            edges[k].push(`M${fmt(ax)} ${fmt(ay)}L${fmt(bx)} ${fmt(by)}`);
        }
    }
    return {
        width,
        height,
        nodes,
        edges: [edges[0].join(""), edges[1].join(""), edges[2].join("")],
        weights: [1 / 6, 1 / 2, 5 / 6],
    };
}
