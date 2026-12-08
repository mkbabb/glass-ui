export type * from "./constellationTypes.js";
import type { ConstellationNode, ConstellationField, ConstellationPointer } from "./constellationTypes.js";
/**
 * Seed `count` drifting nodes inside `w × h`. `rng` is a `() => number` in
 * `[0, 1)` (the glass-ui `mulberry32`/`Math.random`); a seeded `rng` lays out a
 * reproducible field. Every node drifts; a focal node is pinnable — the
 * `field.focalIndex` designation + the engine-owned `warp` spring chase a node,
 * but the underlying node still drifts (warp re-points an EXISTING node, never
 * adds one, so node count is conserved).
 */
export declare function seedField(rng: () => number, count: number, w: number, h: number, speed: number): ConstellationNode[];
/**
 * Re-fit the existing lattice to a NEW canvas size, proportionally, ON the
 * size-change frame. Without it a field seeded at a transitional
 * size (the canvas measures mid responsive-scale — the deck slide-enter case)
 * keeps its small-canvas positions and DRIFTS out to fill the larger box at
 * `speed` px/frame — the visible "takes a while to expand out" lag the slides
 * bespoke copy fixed. Scales node + warp positions by the per-axis dimension
 * ratio; velocities are UNTOUCHED (they are base-width direction vectors
 * `k`-scaled at step time — scaling them would HEAT the field, breaking the
 * cool-down invariant). No-op on first layout (`prev ≤ 0`; the seed path owns
 * it) or unchanged dims.
 */
export declare function refitField(field: ConstellationField, prevW: number, prevH: number): void;
/**
 * Advance the field one step: drift + wall-bounce every node, then (if the
 * pointer is live) lean nodes within reach toward the cursor WITHOUT changing
 * their speed (the slow geometric drift is preserved). `k` is the scale factor.
 *
 * `dt` (seconds since the previous frame) advances the focal-node warp spring
 * via `warpStep` inside this single per-frame call — no second rAF,
 * NO `useSpring`. The warp rides the substrate's ONE parked rAF; a `dt` of `0`
 * (omitted / first frame) leaves the spring untouched.
 *
 * `now` (ms; default `0` — every existing caller stays green) + `rng` (default
 * `Math.random`) drive the optional auto-drift cadence: after the
 * warp step, if `field.wander` is set and `now > 0`, the cadence re-points
 * `setWarpTarget` to a random node when it elapses AND the spring has settled
 * (a click-warp in flight pre-empts the cadence — `warpSettled` reports false).
 */
export declare function stepField(field: ConstellationField, k: number, speed: number, pointer: ConstellationPointer | null, dt?: number, now?: number, rng?: () => number, pointerVel?: ConstellationPointer | null): void;
import type { ConstellationEdge } from "./constellationTypes.js";
/**
 * The one edge falloff law: two points `d` apart (`d2 = d²`) under a reach `r`
 * (`reach2 = r²`) join with weight `1 − d²/r²`, and not at all at or past the reach. The
 * live lattice's scan and the still field (`stillField.ts`) both call it, so the two
 * registers share the falloff. They do not share the ink: the lattice paints its palette
 * on a canvas, and the still field the host's ink in SVG.
 */
export declare function edgeAlpha(d2: number, reach2: number): number;
/**
 * Scan the proximity graph and return its edge SET (the `1 − d²/reach²` distance-falloff
 * weight per pair within `reach = link·k`). `accentIndex ≥ 0` marks the edges incident on
 * that node (the flagged-node tether). Pure + node-testable; the render loop calls it each
 * frame and hands the result directly to the Canvas2D edge pass.
 *
 * `eMax` caps the result. A denser neighborhood keeps its strongest links.
 */
export declare function buildEdges(field: ConstellationField, link: number, accentIndex?: number, eMax?: number): ConstellationEdge[];
/**
 * Append the POINTER-WEB tether edges to an existing edge set (the `drawPointerWeb` math): the cursor is a "virtual node" whose incident edges (to every node within
 * `reach`) carry `focus = 1` (the render strokes them at the focus alpha). No-op when the
 * pointer is inactive (`x < 0`). The `eMax` budget is shared with the ambient set.
 */
export declare function appendPointerWeb(edges: ConstellationEdge[], field: ConstellationField, link: number, pointer: ConstellationPointer | null, eMax?: number): void;
/**
 * The parallax-offset SCREEN position for a node (§6). Offsets the node by
 * `parallax · z · (pointer − center)` — a cheap pointer-parallax giving the flat lattice
 * apparent depth (deeper nodes — higher `z` — shift more, the Awwwards "living network"
 * register). When the pointer is inactive the offset is 0 (the flat lattice). Pure; the
 * renderer maps each node's `(x,y)` through this before painting the dot.
 */
export declare function parallaxNodePos(node: ConstellationNode, pointer: ConstellationPointer | null, w: number, h: number, parallax: number): {
    x: number;
    y: number;
};
