import { type MaybeRefOrGetter } from "vue";
import { type DprPolicy } from "../webgl/createCanvasLifecycle.js";
/**
 * The suspend reasons that gate the loop. Twins the WebGL substrate's union
 * (`createCanvasLifecycle.CanvasSuspendReason`): the `"off-screen-io"`
 * key is the IntersectionObserver fallback's OWN reason, distinct from the
 * content-visibility path's `"off-screen"`, so the two offscreen detectors never
 * cross-lift each other's suspend.
 */
export type Canvas2DSuspendReason = "tab-hidden" | "off-screen" | "off-screen-io" | "manual";
/** The per-frame hooks a consumer's `setup(ctx)` returns. */
export interface Canvas2DFrame {
    /**
     * Draw one frame. `ctx` is pre-transformed for CSS px (the dpr scale is
     * applied by the substrate's resize), `now` is `performance.now()` ms. The
     * consumer steps + clears + paints — the substrate clears nothing.
     */
    render: (ctx: CanvasRenderingContext2D, now: number) => void;
    /**
     * A change the field is still easing in. While it returns `true` the loop keeps
     * drawing, under reduced motion and while paused as well, and parks once it lands.
     */
    settling?: () => boolean;
    /** Release per-instance resources. Runs on dispose. */
    teardown?: () => void;
}
export interface Canvas2DOptions {
    /** The canvas element ref (or getter). The substrate observes + sizes it. */
    canvas: MaybeRefOrGetter<HTMLCanvasElement | null>;
    /** Build per-instance state on a fresh 2D context; returns the frame hooks. */
    setup: (ctx: CanvasRenderingContext2D) => Canvas2DFrame;
    /** Auto-`arm()` once the canvas resolves (default `true`). */
    autoStart?: boolean;
    /**
     * Honor `prefers-reduced-motion: reduce` by painting ONE static frame then
     * parking the loop. Live-monitored via a `matchMedia` `change` listener;
     * re-arms (one static frame) on un-reduce. Default `true`.
     */
    respectReducedMotion?: boolean;
    /** `getContext("2d", …)` attributes. */
    contextAttrs?: CanvasRenderingContext2DSettings;
    /**
     * Backing-store DPR policy. Defaults to the existing Canvas2D ceiling:
     * `min(devicePixelRatio, 2)`.
     */
    dprPolicy?: DprPolicy;
    /** IntersectionObserver `rootMargin` for the offscreen seam. Default `200px`. */
    rootMargin?: string;
}
export interface Canvas2DHandle {
    /** Run the cheap init (2D context + `setup` + arm the loop). Idempotent; no-op post-dispose. */
    arm: () => void;
    suspend: (reason?: Canvas2DSuspendReason) => void;
    resume: (reason?: Canvas2DSuspendReason) => void;
    /** Re-arm a parked loop on demand (a setter that re-introduced motion calls this). */
    wake: () => void;
    dispose: () => void;
    /** `true` while the suspend set is empty (the loop is live). */
    isRunning: () => boolean;
    /** The live 2D context (null before arm / after dispose). */
    readonly ctx: CanvasRenderingContext2D | null;
    /** The live `prefers-reduced-motion: reduce` state (consumers read it to skip stepping). */
    readonly reducedMotion: boolean;
}
/**
 * The Canvas2D lifecycle substrate — the park/freeze/dispose twin of
 * `useWebGLCanvas`, a thin Canvas2D backend over the shared
 * `createCanvasLifecycle` core. Returns an imperative {@link Canvas2DHandle} (the
 * same handle idiom the WebGL twin uses — an imperative canvas seam is NOT a
 * ref-bundle).
 */
export declare function useCanvas2D(options: Canvas2DOptions): Canvas2DHandle;
