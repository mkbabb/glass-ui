export type CanvasSuspendReason = "tab-hidden" | "off-screen" | "off-screen-io" | "manual" | "validating";
import { type BackingSize, type DprPolicy } from "./backingSize.js";
export type { BackingSize, DprPolicy };
/** The per-frame hooks a backend's `buildContext` returns to the lifecycle core. */
export interface CanvasFrameHooks {
    /** Draw one frame at `timeSec`. */
    frame: (timeSec: number) => void;
    /** Demand-gate: is there live motion to render next frame? `false` → park. */
    shouldContinue: () => boolean;
    /**
     * A change the surface is still easing in, such as a new config. While it is, the loop
     * keeps drawing, under reduced motion and over a pause as well, and parks when it lands.
     */
    settling?: () => boolean;
    /** Frame time from elapsed seconds — the consumer owns frozen/reduced-motion. */
    time?: (elapsedSec: number) => number;
    /**
     * The frame draws at the wall clock, not at the field's elapsed time, so the
     * field's eased pause cannot slow it: a pause parks it at once.
     */
    wallClock?: boolean;
    /** Release backend resources (program/buffers/pipelines). */
    teardown?: () => void;
}
export interface CanvasLifecycleOptions {
    canvas: HTMLCanvasElement;
    mode?: "live" | "capture";
    respectReducedMotion?: boolean;
    /**
     * Acquire the backend context + build the per-frame hooks. Called on `arm()` AND
     * on a backend context-restore. Throws on backend-unavailable, setup failure.
     */
    buildContext: () => CanvasFrameHooks;
    /**
     * Upload the backing geometry to the viewport/uniforms.
     *
     * The leaf measures and sizes the backing store via `sizeBacking` (the ONE sizer)
     * and passes the freshly-computed `BackingSize` here, so the consumer can never
     * re-derive a wrong one. The buffer is ALWAYS correct on entry — the consumer body
     * is UPLOAD-ONLY, shrinking to `gl.viewport(0,0,s.w,s.h)`/`uploadResolution` (a WGPU
     * swap-chain leg is a no-op — it auto-resizes to the backing the leaf set).
     */
    resize: (s: BackingSize) => void;
    /**
     * The consumer's DPR policy, handed to the leaf's `sizeBacking`. REQUIRED: the leaf
     * owns backing-store measurement and sizing, and the live `BackingSize` rides every
     * `resize` call. There is no self-measuring arm — a caller that cannot state a DPR
     * policy cannot state a backing size either.
     */
    dprPolicy: DprPolicy;
    /**
     * Bind/unbind backend-specific context-loss/restore listeners. `rebuild` re-runs
     * `buildContext` on a fresh context + resumes the loop (the self-heal); the backend
     * calls `markContextLost` on loss so the lifecycle NULLS its hooks + cancels the
     * rAF (the loop parks while the surface is blank — no frame attaches to a dead gl).
     */
    bindContextEvents?: (rebuild: () => void, markContextLost: () => void) => void;
    unbindContextEvents?: () => void;
    /** Project the lifecycle's existing loss/rebuild state without creating a second clock. */
    onContextStateChange?: (state: "lost" | "restored") => void;
    /** Surface a failed restore or a bounded context-loss storm to the owner. */
    onContextError?: (error: Error) => void;
    /**
     * Compose the IntersectionObserver park detector
     * at the leaf (DRY) so a consumer inherits the off-screen IO-park ORed with the
     * content-visibility park, with NO per-viz `useIntersectionPause` wiring. The leaf
     * wires a plain (scope-free, reactivity-free) IO observing the canvas, writing the
     * DISTINCT `"off-screen-io"` reason. On `isIntersecting → true` it ALSO re-measures
     * via `sizeBacking` (the reveal belt-and-braces, the load-bearing path on WebKit
     * where `contentvisibilityautostatechange` support is weaker).
     *
     * Default `false` — OPT-IN. Today several consumers (goo-blob, aurora)
     * already write `"off-screen-io"` from their OWN `useIntersectionPause`; a leaf IO
     * defaulting on would DOUBLE-WRITE that reason and breach the one-writer invariant.
     * The atomic retirement of those per-consumer calls (so the leaf IO becomes the sole
     * writer, default-on) lands in the viz lanes. Until then a viz with NO IO wiring
     * (concentric, fourier, dot-flow — the live PARK gap) opts IN to inherit the park.
     */
    composeIntersectionPark?: boolean;
    /** `rootMargin` for the leaf-composed IO park. Default `"256px"` for pre-warm. */
    intersectionRootMargin?: string;
    /**
     * the one-shot cold-first-VISIBLE entrance bloom. When set,
     * the leaf sets a one-shot `data-substrate-reveal` ATTRIBUTE on the canvas at the
     * moment it FIRST becomes visible (a dedicated one-shot IntersectionObserver — NOT
     * at `arm()`, which a content-skipped, below-fold viz would burn on an invisible
     * paint). The CANVAS-targeted CSS `@keyframes substrate-reveal-bloom` (`viz-reveal.css`)
     * then lifts `filter: brightness()/saturate()` to the keyframe's lit peak (its 55%
     * stop, on a monotone `--ease-out` — opacity clamps at 1.0, only `filter:
     * brightness` can exceed the settle), and settles to the canvas's own no-resting-filter rest — a FIELD bloom
     * (the canvas rect stays `scale(1)`, no box-zoom gutter). The `revealFired` guard
     * keeps it ONE-SHOT: an IO/CV re-reveal of an already-seen viz is a silent re-attach
     * → ZERO second bloom on scroll-off-and-back. PRM → the leaf skips the attr AND the
     * CSS animation sits inside `@media (prefers-reduced-motion: no-preference)`, so the
     * field paints settled from frame 0 (zero ramp). Default `false` (opt-in per viz).
     */
    revealBloom?: boolean;
}
export interface CanvasLifecycleHandle {
    arm: () => void;
    /**
     * Size the backing store and start the leaf RO
     * SYNCHRONOUSLY, decoupled from the (async) context acquire. The WebGPU backend
     * calls this BEFORE `armAsync`'s device request so the canvas is sharp from frame 0
     * while the device resolves behind it (the ≤6s blurry-flash close). Idempotent: a
     * no-op once `arm()` has run it.
     */
    presize: () => void;
    suspend: (reason?: CanvasSuspendReason) => void;
    resume: (reason?: CanvasSuspendReason) => void;
    wake: () => void;
    renderAt: (timeSec: number) => void;
    dispose: () => void;
    readonly armed: boolean;
    readonly disposed: boolean;
    readonly running: boolean;
    readonly reducedMotion: boolean;
    /**
     * the circuit-breaker has tripped: the surface lost-and-restored
     * its context more than N times within T ms (a real eviction storm), so the lifecycle
     * is HOLDING the parked state without re-arming (no throw). Resets once the loss window
     * passes quiet; a healthy single loss never trips it.
     */
    readonly contextHeld: boolean;
}
export declare const N_RESTORE_STORM = 3;
export declare const T_RESTORE_STORM_MS = 2000;
export declare const RESTORE_DEBOUNCE_MS = 100;
export declare function createCanvasLifecycle(options: CanvasLifecycleOptions): CanvasLifecycleHandle;
