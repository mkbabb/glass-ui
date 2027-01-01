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

import { hashString } from "../../composables/glass/procedural/prng";
import { edgeAlpha } from "./constellationField";
import { DEPTH_SIZE, depthOf, keptPlaces, linkHomes, linkReaches, linkWeight, type Fit } from "./groundField";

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

/**
 * The places thinned to `spacing` px in a box of `w × h`, as paths in its px: links in four
 * weights, faintest first, and dots of three sizes, far to near. A place's size is its own at
 * any width.
 */
export function spacedField(
    points: readonly StillPoint[],
    o: { w: number; h: number; dot: number; spacing: number; reach: number; degree: number; aspect: number; fit: Fit },
): { links: string[]; dots: string[] } {
    const places = keptPlaces(points, o.spacing, o.w, o.h, o.aspect, o.fit).map((p) => {
        const depth = depthOf((hashString(p.key) % 997) / 997);
        return { ...p, depth, r: (o.dot * DEPTH_SIZE[depth]) / 2 };
    });
    const links = ["", "", "", ""];
    for (const [i, j, far] of linkHomes(places, linkReaches(places, o.reach), o.degree)) {
        const [a, b] = [places[i]!, places[j]!];
        const [dx, dy] = [b.x - a.x, b.y - a.y];
        const d = Math.hypot(dx, dy);
        const [s, e] = [a.r / d, 1 - b.r / d];
        const k = Math.min(3, Math.floor(linkWeight(d, o.spacing, far) * 4));
        links[k] += `M${fmt(a.x + dx * s)} ${fmt(a.y + dy * s)}L${fmt(a.x + dx * e)} ${fmt(a.y + dy * e)}`;
    }
    const dots = ["", "", ""];
    for (const { x, y, r, depth } of places)
        dots[depth] += `M${fmt(x - r)} ${fmt(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
    return { links, dots };
}
