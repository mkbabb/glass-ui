import type { ConstellationPalette, ConstellationWellConfig } from "./constellationField.js";
/**
 * The reference layout width (px) the field's node geometry is authored against. A
 * live canvas's `k = width / BASE_WIDTH` scales every base-width length (the well
 * reach/speed, the node spacing) so a 600px and a 1280px canvas read the same shape.
 */
export declare const BASE_WIDTH = 1280;
/**
 * The neutral palette FALLBACK the draw passes read when the `--constellation-*`
 * color/alpha tokens are absent (SSR / no-token mount). The fallbacks mirror the §5c
 * light-arm token defaults so a no-token mount still reads recessive-but-legible.
 *
 * `accent`/`edgeFloor`/`edgeAccentAlpha` are the accent-edge skin
 * weights the optional `drawEdges(…, accentIndex)` pass reads — the flagged-node EDGE
 * tint. `accent` mirrors the `--constellation-accent` neutral library default;
 * `edgeFloor: 0` is the byte-identity (no floor by default — a consumer lifts it so a
 * distance-faded hairline clears the perceptual floor on a bright ground);
 * `edgeAccentAlpha: 0.30` is the accent-incident edge multiplier.
 */
export declare const DEFAULT_PALETTE: ConstellationPalette;
/**
 * Warp spring DEFAULTS — `--constellation-warp-*` tokens override these on mount.
 * `WARP_RESPONSE` is the keyframes.js angular PERIOD (s, NOT a settle-duration);
 * `WARP_ZETA = 1.0` is critically damped so a focal mark never rings/overshoots.
 */
export declare const WARP_RESPONSE = 0.55;
export declare const WARP_ZETA = 1;
/**
 * Gravity-well tuning defaults. The `--constellation-well-*` tokens
 * override these on mount via `field.well.cfg`; these stay the fallback. SET by the
 * §6 egg-live π readback (the field-perturbs-then-cools capture is the binding
 * truth) — a moderate gain over a generous reach, a brisk ramp, a tight no-slingshot
 * speed cap, and the singularity-soften floor.
 */
export declare const DEFAULT_WELL_CONFIG: ConstellationWellConfig;
/**
 * Auto-drift cadence defaults. The
 * `--constellation-wander-idle`/`-wander-jitter` tokens override these on mount; a
 * prop `{ minIdle, jitter }` still wins over the token. The 8s/8s default rhythm
 * re-targets the focal mark every 8–16s (the slides cadence).
 */
export declare const DEFAULT_WANDER_IDLE = 8000;
export declare const DEFAULT_WANDER_JITTER = 8000;
/**
 * Autonomous pinned-anchor drift cadence defaults. Distinct from
 * `wander` (which re-targets the WARP spring among random nodes): this gently eases
 * the PINNED node (`field.pinnedIndex`) around its seeded ANCHOR on a jittered
 * cadence — the flagged point breathes its neighborhood without leaving it. The
 * `--constellation-pinned-drift-*` tokens override these on mount; a prop still wins.
 * `wanderFrac` (±0.14 of the canvas) keeps the pinned node clear of the hero type
 * even as it drifts; `durMs` is the per-leg easeInOutQuad duration; the idle/jitter
 * is the rest between legs (a long, calm rhythm, NOT a metronome).
 */
export declare const DEFAULT_PINNED_DRIFT_FRAC = 0.14;
export declare const DEFAULT_PINNED_DRIFT_DUR = 2600;
export declare const DEFAULT_PINNED_DRIFT_IDLE = 6000;
export declare const DEFAULT_PINNED_DRIFT_JITTER = 8000;
/** The visual-size floor: `kVisOf` === `k` for every canvas
 *  ≥ ~0.72·BASE_WIDTH ≈ 922px (incl. the 1280 export frame — byte-identical
 *  there by construction); below it the marks stop crushing sub-pixel. */
export declare const DEFAULT_K_FLOOR = 0.72;
/** Maximum public node count; keeps the quadratic proximity scan bounded. */
export declare const MAX_NODES = 256;
/**
 * Per-node paint-density budget. A denser neighborhood drops its weakest edges so a
 * pathological link radius cannot turn the quiet lattice into an opaque mesh.
 */
export declare const MAX_DEGREE = 12;
/** Maximum painted edges (`MAX_NODES · MAX_DEGREE`). */
export declare const E_MAX: number;
/**
 * The pointer-parallax depth default (§6). Each node carries a seeded depth `z ∈ [0,1]`;
 * the pointer offsets node screen positions by `parallax · z · (pointer − center)` — a
 * cheap pointer-parallax giving the flat lattice apparent depth (the Awwwards "living
 * network" register). DEFAULT-OFF (`0` — the flat lattice). A default-on `0.08`
 * slides the WHOLE lattice ~58px on a center→corner pointer sweep (every node tracks the
 * cursor, reads as a bug, not depth). Depth is
 * OPT-IN: a consumer that wants the living-network parallax passes `parallax` (e.g. a
 * sub-perceptual `0.02`); the bare lattice never tracks the cursor.
 */
export declare const DEFAULT_PARALLAX = 0;
/**
 * Base Canvas2D node-radius band in CSS px. `seedField` rolls each node's radius in
 * `[NODE_R_MIN, NODE_R_MIN + NODE_R_SPREAD)`.
 */
export declare const NODE_R_MIN = 1.6;
export declare const NODE_R_SPREAD = 1.6;
