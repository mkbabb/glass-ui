import { type Ref } from "vue";
/** A 2-vector in normalized-host space (0..1 across the host box). */
export interface PointerVec2 {
    x: number;
    y: number;
}
export interface UsePointerVelocityFieldOptions {
    /**
     * The smoothing rate for the eased POSITION (0..1 per second-equivalent; higher
     * = snappier approach). Default 0.22 (the cursorModel `CURSOR_POS_LERP` snappy
     * register). The viz reads `position`/`smoothedPosition`; the velocity is its
     * derivative.
     */
    positionLerp?: number;
    /**
     * The smoothing rate for the derived VELOCITY (0..1; higher = velocity tracks the
     * live delta faster, lower = a longer momentum tail). Default 0.3 (the cursorModel
     * `CURSOR_VELOCITY_LERP`).
     */
    velocityLerp?: number;
    /**
     * The smoothing rate for the derived ACCELERATION (0..1). Default 0.3 — the accel
     * term tracks the velocity-delta on the same register as the velocity itself.
     */
    accelerationLerp?: number;
    /**
     * The per-tick burst decay multiplier (the transient swirl-impulse a fast flick
     * injects, decaying over ~1s). Default 0.96 (the cursorModel
     * `CURSOR_BURST_DECAY_PER_FRAME`, ≈0.96^60≈0.09 after 1s at 60fps).
     */
    burstDecay?: number;
    /**
     * Honor `prefers-reduced-motion: reduce` → `tick(0)` freeze (no live velocity).
     * Default true. (A deterministic viz capture that ACCEPTS live dynamics opts out.)
     */
    respectReducedMotion?: boolean;
    /**
     * The attractor MASS (dimensionless; default 1). Heavier = a slower, weightier
     * follow (the effective response scales with `√mass`). The `blobPullMapping`
     * passes ≈1.6 (the visible weight); a light chrome follow keeps 1.
     */
    mass?: number;
    /**
     * The attractor DAMPING ratio ζ (default 0.85). ζ < 1 lets the follow overshoot
     * slightly then settle — the overshoot IS the perceived weight (ζ=1 critical reads
     * weightless). The `blobPullMapping` passes 0.78–0.85.
     */
    damping?: number;
    /**
     * The base attractor RESPONSE (seconds; default 0.32 — the DOCK_SPRING register).
     * The effective response is `attractorResponse · √mass`; ω = 2π / effectiveResponse
     * (the SAME `ω = 2π/response` convention the existing hand-rolled integrators use,
     * with `mass` as the physical scaler — no second ω-formula).
     */
    attractorResponse?: number;
    /**
     * The burst-LEAD gain (default 0.12). A fast flick leads the attractor target
     * toward the heading by `burst · normalize(velocity) · leadGain` — the follow
     * anticipates the pointer's direction on a quick move.
     */
    leadGain?: number;
    /**
     * The rest anchor the attractor relaxes to when the pointer lifts (engagement → 0).
     * Default centre `{0.5, 0.5}`.
     */
    restAnchor?: PointerVec2;
    /**
     * The engagement-envelope HALF-LIFE (ms; default 120). `engagement` eases toward
     * `active ? 1 : 0`; after `halfLifeMs` the remaining gap halves (k derived
     * internally — feel as half-life, never a raw per-tick lerp). Lower = snappier
     * engage/disengage; a subtle-interactive background passes a longer half-life.
     */
    halfLifeMs?: number;
}
export interface UsePointerVelocityField {
    /** True while the pointer is over the host (down between enter and leave). */
    readonly active: Readonly<Ref<boolean>>;
    /** The RAW live pointer target in normalized-host space (0..1), pre-smoothing. */
    readonly position: Readonly<Ref<PointerVec2>>;
    /** The eased/smoothed pointer position the velocity derives from (0..1). */
    readonly smoothedPosition: Readonly<Ref<PointerVec2>>;
    /** The smoothed pointer VELOCITY (normalized-host units per second). */
    readonly velocity: Readonly<Ref<PointerVec2>>;
    /** The scalar velocity magnitude (`hypot(velocity)`), the common viz read. */
    readonly speed: Readonly<Ref<number>>;
    /** The smoothed pointer ACCELERATION (the second derivative — the accel term). */
    readonly acceleration: Readonly<Ref<PointerVec2>>;
    /** The transient flick-burst impulse (0..1, decays over ~1s). */
    readonly burst: Readonly<Ref<number>>;
    /**
     * The smoothed active-ENGAGEMENT envelope (0..1) — a half-life ease of `active`.
     * The mappings scale their influence by it (strength = engagement·cfg.strength);
     * the attractor target lerps `restAnchor → position` by it. ε-gated: a fully
     * decayed envelope reads exactly 0 (the park contract).
     */
    readonly engagement: Readonly<Ref<number>>;
    /**
     * The mass-spring-damper ATTRACTOR position (0..1) — the ONE eased-follow the
     * per-viz mappings read (the heavy weighty follow whose slight overshoot is the
     * perceived mass). Relaxes to `restAnchor` when the pointer lifts.
     */
    readonly attractor: Readonly<Ref<PointerVec2>>;
    /** The attractor's own VELOCITY (normalized-host units per second). */
    readonly attractorVelocity: Readonly<Ref<PointerVec2>>;
    /**
     * The `@pointermove` handler — schedules NO frame; it only stashes the raw target
     * (PRM-gated). The renderer's `tick` does the smoothing/derivation on its OWN
     * frame. Bind on the host (or call `setPointer` directly from a custom listener).
     */
    onPointerMove: (event: PointerEvent) => void;
    /** Bind on the host `@pointerenter` (sets `active`). */
    onPointerEnter: () => void;
    /** Bind on the host `@pointerleave` (clears `active`; the field decays to rest). */
    onPointerLeave: () => void;
    /**
     * Set the raw pointer target directly in normalized-host space (0..1) — for a
     * viz that already owns its pointer→uv mapping (a WebGPU surface reading
     * clip-space coords). PRM-gated like `onPointerMove`.
     */
    setPointer: (xNorm: number, yNorm: number) => void;
    /**
     * Set the engagement `active` flag directly — for a push-API consumer that owns its
     * own hit-test / active gate (the blob SDF hit-test, the aurora stage) rather than
     * the bound `onPointerEnter`/`onPointerLeave`. Drives the smoothed `engagement`
     * envelope. Idempotent.
     */
    setActive: (active: boolean) => void;
    /**
     * Advance the physics ONE renderer frame. The viz calls this from INSIDE its
     * existing frame callback with the frame `delta` (ms). NO own rAF — the renderer
     * owns the loop. Under PRM (or an explicit `tick(0)`) the field freezes to rest
     * (no live velocity). Returns the live field (so a renderer can read inline).
     */
    tick: (deltaMs: number) => void;
    /** Snap the whole field to rest (position held, velocity/accel/burst zeroed). */
    reset: () => void;
    /** Tear down the shared-preference watch (auto-run on scope dispose). */
    dispose: () => void;
}
/**
 * The shared viz-pointer-physics field — pointer POSITION + derived VELOCITY +
 * derived ACCELERATION (the accel term), advanced by the renderer's frame `tick`
 * (NO own rAF), frozen under PRM (`tick(0)`). The procedural-viz family reads the
 * field for pointer dynamics; the position is event-driven, the derivatives are
 * computed in `tick`.
 *
 * @example
 * ```ts
 * const field = usePointerVelocityField()
 * // in the renderer's frame callback (the ONE loop the canvas lifecycle owns):
 * function onFrame({ delta }) {
 *   field.tick(delta)                       // advance the physics, no second rAF
 *   uploadUniforms({ vel: field.velocity.value, accel: field.acceleration.value })
 * }
 * ```
 */
export declare function usePointerVelocityField(options?: UsePointerVelocityFieldOptions): UsePointerVelocityField;
