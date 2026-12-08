import { type BackingSize, type DprPolicy } from "./createCanvasLifecycle.js";
export type { BackingSize, DprPolicy } from "./createCanvasLifecycle.js";
/**
 * The one `getContext("webgl2")` capability probe. A throwaway WebGL2 context is
 * created here in the substrate,
 * so a consumer feature-detecting WebGL2, reading the unmasked renderer string
 * NEVER creates a second context of its own. The probe canvas is detached, its
 * context released via `WEBGL_lose_context` under the per-page context cap; the
 * read is one-shot (a mount-time device-tier decision, not a reactive one).
 *
 * Returns the lower-cased `UNMASKED_RENDERER_WEBGL` string (e.g.
 * `"google swiftshader"`), or `null` when WebGL2, the debug-renderer extension
 * is unavailable or the probe throws — the caller treats `null` as "cannot prove"
 * (the conservative-but-lossy fall-back). SSR-safe (returns `null` with no
 * `document`).
 */
export declare function probeWebGL2Renderer(): string | null;
export type WebGLSuspendReason = "tab-hidden" | "off-screen" | "off-screen-io" | "manual";
/** The per-frame hooks a consumer's `setup(gl)` returns. */
export interface WebGLCanvasFrame {
    /** Draw one frame at `timeSec`. The consumer uploads its uniforms + draws. */
    frame: (timeSec: number) => void;
    /** Demand-gate: is there live motion to render next frame? `false` → park. */
    shouldContinue: () => boolean;
    /** A change still easing in; the loop draws until it lands (`CanvasFrameHooks`). */
    settling?: () => boolean;
    /**
     * Upload the backing geometry to the viewport/uniforms. The leaf MEASURES + sizes
     * the backing and passes the live `BackingSize` here, so the consumer body is
     * upload-only (`gl.viewport(0,0,s.w,s.h)`).
     */
    resize: (s: BackingSize) => void;
    /** Frame time from elapsed seconds — the consumer owns frozen/reduced-motion. */
    time?: (elapsedSec: number) => number;
    /** Delete GL resources (program/buffers/VAO). Runs on dispose + before a restore re-setup. */
    teardown?: () => void;
}
export interface WebGLCanvasOptions {
    /** `getContext("webgl2", …)` attributes (the consumer's — e.g. premultiplied alpha). */
    contextAttrs?: WebGLContextAttributes;
    /** `"capture"` pre-seeds the `manual` suspension (renderAt-only). Default `"live"`. */
    mode?: "live" | "capture";
    /**
     * Honor `prefers-reduced-motion: reduce` by painting ONE static frame then
     * parking the loop. The shared lifecycle core live-monitors the query via a
     * `matchMedia` `change` listener and re-arms (one static frame) on un-reduce.
     * Default `true` for live mode, `false` for capture mode (a capture runtime
     * draws deterministic frames via `renderAt`, never the live loop). A consumer
     * reads the live value via `handle.reducedMotion` (e.g. aurora's frozen-t).
     */
    respectReducedMotion?: boolean;
    /**
     * The consumer's DPR policy. REQUIRED: the leaf owns the backing-store measurement
     * + sizing (the ONE sizer, sized synchronously at mount before any acquire) and
     * hands the live `BackingSize` to `resize(s)`.
     */
    dprPolicy: DprPolicy;
    /** Compose the leaf IO park. Default `false`; see createCanvasLifecycle. */
    composeIntersectionPark?: boolean;
    /** `rootMargin` for the leaf IO park. */
    intersectionRootMargin?: string;
    /** Fire the one-shot cold-first-visible entrance bloom via `data-substrate-reveal`. Default `false`. */
    revealBloom?: boolean;
    /**
     * Build the program + geometry on a fresh context. Called on `arm()` AND on
     * every `webglcontextrestored`. Returns the per-frame hooks.
     */
    setup: (gl: WebGL2RenderingContext) => WebGLCanvasFrame;
    /** Internal lifecycle projection used by the shared renderer-status owner. */
    onContextStateChange?: (state: "lost" | "restored") => void;
    /** Surface a failed context restore or a bounded loss storm. */
    onContextError?: (error: Error) => void;
}
export interface WebGLCanvasHandle {
    /** Run the expensive init (context + `setup` + arm the loop). Idempotent; no-op post-dispose. */
    arm: () => void;
    /** Size the backing and start the leaf RO synchronously before acquire. */
    presize: () => void;
    suspend: (reason?: WebGLSuspendReason) => void;
    resume: (reason?: WebGLSuspendReason) => void;
    /** Re-arm a parked loop (a setter that re-introduced motion calls this). */
    wake: () => void;
    /** Draw one frame at `timeSec` out-of-loop (capture, thumbnail). */
    renderAt: (timeSec: number) => void;
    dispose: () => void;
    /** The live context (null before arm, after dispose, mid-loss). */
    readonly gl: WebGL2RenderingContext | null;
    /**
     * The live `prefers-reduced-motion: reduce` state. The shared lifecycle core
     * owns + re-monitors it; consumers read it (e.g. aurora freezes its frame time
     * at the authored offset while this is `true`). `false` when
     * `respectReducedMotion` is off.
     */
    readonly reducedMotion: boolean;
}
export declare function createWebGLCanvas(canvas: HTMLCanvasElement, options: WebGLCanvasOptions): WebGLCanvasHandle;
