import type { ConstellationField, ConstellationPinnedDrift, ConstellationWarpConfig, ConstellationWellConfig } from "./constellationField.js";
/**
 * Read the NUMERIC interaction-tuning tokens (the warp spring + the gravity-well
 * gains) off a canvas's resolved custom properties once on mount,
 * via `parseFloat`, NOT per-frame `getComputedStyle` (the hot loop stays clean).
 * Returns `{ warp, well }` configs the field carries; every member falls back to
 * the shipped default when the token is absent (an SSR / no-token mount reads the
 * byte-identical spring). The tokens are PLAIN numbers (`0.55`, `12000`), immune
 * to the `light-dark()`-into-Canvas2D leak (they never reach a `fillStyle`).
 */
export declare function readInteractionConfig(canvas: HTMLCanvasElement): {
    warp: ConstellationWarpConfig;
    well: ConstellationWellConfig;
    wander: {
        minIdle: number;
        jitter: number;
    };
};
/**
 * The nearest DRIFTING node to `(px, py)` in canvas-local px — a linear O(count)
 * min-d² scan (count 64 default — negligible; matches the O(count²) edge pass).
 * "Lattice point" = the nearest drifting NODE (the constellation has NO fixed
 * lattice). `excludeIdx` drops a node from the candidate set (the focal node
 * excludes ITSELF, so a cursor-on-focal warp no-ops). Returns `-1` if no
 * eligible node exists (empty field, or only the excluded node).
 */
export declare function nearestNode(field: ConstellationField, px: number, py: number, excludeIdx?: number): number;
/**
 * Advance the focal-node warp spring one `dt` (seconds). A per-axis 2nd-order
 * critically-damped integrator over `field.warp.{x,y}` toward the LIVE position
 * of `field.nodes[field.warp.targetIdx]` — re-read EACH frame, so the spring
 * CHASES a drifting target and arrives ON it (the identity-ride). No-ops when no
 * warp is active (`targetIdx < 0`). `dt` is clamped to {@link WARP_DT_CLAMP} so a
 * tab-throttle / offscreen-park-resume gap cannot teleport the mark.
 *
 *   x += v·dt ;  v += (−2ζω·v − ω²·(x − target))·dt
 *
 * Reads `(response, ζ)` from `field.warpCfg` (the tokenised override),
 * falling back to the shipped `WARP_RESPONSE`/`WARP_ZETA` defaults. `ω = 2π/response`
 * is the keyframes.js `(response, dampingFraction)` convention (the SHARED house
 * model — `ω₀` is the angular frequency, `response` its ANGULAR PERIOD, NOT a
 * settle-duration; at ζ=1 the 2%-settle is `t₂ ≈ 5.83/ω₀ ≈ 0.93·response`). NO
 * second ω formula is minted (the ω-reconcile). NOT its rAF — the FORBID-useSpring
 * contract (a second rAF would defeat the parked-substrate one-path freeze).
 */
export declare function warpStep(field: ConstellationField, dt: number): void;
/**
 * Point the warp at a node INDEX (the live target-source seam). The focal node
 * re-points to `idx`; the spring chases `nodes[idx]`'s LIVE position FROM the
 * focal mark's CURRENT position (`warp.{x,y}`) — a continuous spring-eased path,
 * never a snap. The component seeds `warp.{x,y}` at field-center on first layout,
 * so even the first warp springs from a real start point. `idx < 0` clears the
 * warp (the focal mark is removed). Re-pointing does NOT zero the velocity, so a
 * mid-flight re-target curves smoothly toward the new node.
 */
export declare function setWarpTarget(field: ConstellationField, idx: number): void;
/**
 * Warp the focal node to the nearest drifting node to a canvas-LOCAL px point
 * (the `warpTo(point)` primitive). The DEGENERATE case — the click's UNCONSTRAINED
 * nearest node is already the current focal (cursor on/closest to the focal mark)
 * — NO-OPS (returns the current focal; a click on yourself does not re-warp). Any
 * OTHER click re-points to the nearest node, with the focal EXCLUDED from the
 * candidate set (you never re-warp to yourself; the next-nearest wins). Returns
 * the chosen node index, or `-1` when no eligible node exists. The component's
 * `warpTo(clientX, clientY)` sugar maps client→local px via `toLocal` first.
 */
export declare function warpTo(field: ConstellationField, px: number, py: number): number;
/**
 * Is the warp spring arrived on its target? True when there is no
 * active target (`targetIdx < 0`) OR the focal's gap to its LIVE target node is
 * within {@link WARP_SETTLE_BAND}. A click-warp in flight (hundreds of px out)
 * reports NOT arrived, so a user click always PRE-EMPTS the auto-drift cadence
 * (the wander only re-targets a spring that has reached its current node). The
 * gate is POSITION-only by design — a critically-damped spring tracking a drifting
 * node carries a non-zero steady-state velocity forever, so a velocity term would
 * never clear on a live field.
 */
export declare function warpSettled(field: ConstellationField): boolean;
/**
 * Pick a random eligible node index for the auto-drift retarget —
 * any node EXCEPT the current `focalIndex` (so the focal actually MOVES). `rng`
 * is the seeded `() => number` in `[0, 1)`. A degenerate field (≤1 node, or only
 * the current focal) returns the current focal, which `setWarpTarget` no-ops
 * cleanly (no crash, no jump).
 */
export declare function pickWanderTarget(field: ConstellationField, rng: () => number): number;
/**
 * Build the cold `ConstellationPinnedDrift` state the field carries
 * when `pinnedDrift` is on. The anchor is seeded LATER (on the first sized frame, off
 * the pinned node's layout position) — here it is `(0,0)` until `stepPinnedDrift`
 * stamps it on the first armed leg. The token-read re-points the un-overridden
 * cadence members on mount (the same prop-over-token layering as the well/wander).
 */
export declare function makePinnedDrift(override?: {
    wanderFrac?: number;
    durMs?: number;
    minIdle?: number;
    jitter?: number;
}): ConstellationPinnedDrift;
/**
 * Advance the autonomous pinned-anchor drift one frame. Distinct
 * from `wander` (warp re-target): this gently eases the PINNED node around its seeded
 * ANCHOR within `wanderFrac` of the canvas, on a jittered cadence, via a closed-form
 * easeInOutQuad over `now` (no integrator, no second rAF — it rides `stepField`'s ONE
 * per-frame call). No-ops (skipped) when there is no `field.pinnedDrift`, no pinned
 * node, or `now <= 0` (the default unit callers stay green) — so an absent
 * `pinnedDrift` leaves the plain field untouched.
 *
 * The anchor is captured ON the first armed frame off the pinned node's CURRENT
 * position (its seeded rest), so a consumer that re-anchors the pin (a resize re-fit)
 * gets a fresh anchor on the next leg. Each leg eases from the node's current point to
 * a fresh point within `wanderFrac` of the anchor over `durMs`; between legs the node
 * rests at the leg's end, the next leg arming after `minIdle + rng()*jitter`.
 */
export declare function stepPinnedDrift(field: ConstellationField, now: number, rng: () => number): void;
/** The flick-burst threshold (the shared usePointerVelocityField `burst` 0..1) above which
 *  a fast flick fires the focal warp + a transient ripple (a slow drag never fires). */
export declare const BURST_FIRE_THRESHOLD = 0.45;
/**
 * Fire a focal BURST off a flick (the §E "reads velocity AND acceleration" mandate). A high
 * `burst` (from the shared `usePointerVelocityField`, the eased flick impulse) warps the
 * focal node toward the cursor (the warp spring snaps it) AND drops an expanding ripple at
 * the focal — the lattice "snaps the focal toward the cursor and drops an expanding ring"
 * (the Canvas2D ripple / consumer accent-ring overlay). A slow drag (`burst` below the
 * threshold) never fires (a steady hover is the gentle gather, not a snap). Returns true
 * when a burst fired. Composes the EXISTING `warpTo` + the ripple list — no new mechanic,
 * no second rAF (the warp rides the substrate's ONE clock); PRM is enforced by the CALLER
 * (the shared field's `tick(0)` zeroes `burst` under reduce, so this never fires).
 */
export declare function fireBurst(field: ConstellationField, pointer: {
    x: number;
    y: number;
}, burst: number, ripples: {
    x: number;
    y: number;
    start: number;
}[]): boolean;
