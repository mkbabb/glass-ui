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
/**
 * The still field's paths. `link` is a share of the field's WIDTH, measured in the
 * field's own aspect, so a link is the same length across and down.
 */
export declare function stillEdges(points: readonly StillPoint[], aspect: number, link: number, degree?: number): StillField;
