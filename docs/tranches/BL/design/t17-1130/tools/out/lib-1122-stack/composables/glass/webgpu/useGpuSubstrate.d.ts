import { type WebGLCanvasFrame, type WebGLCanvasOptions } from "../webgl/useWebGLCanvas.js";
import type { DprPolicy } from "../webgl/createCanvasLifecycle.js";
export type { BackingSize, DprPolicy } from "../webgl/createCanvasLifecycle.js";
import { type WebGPUCanvasFrame, type WebGPUCanvasOptions } from "./useWebGPUCanvas.js";
import { type RendererStatus } from "./rendererStatus.js";
export type { RendererStatus, RendererEngine } from "./rendererStatus.js";
/** Which backend the picker resolved. */
export type GpuBackend = "webgpu" | "webgl2";
export interface GpuSubstrateOptions {
    /** `"capture"` → renderAt-only (no auto-loop). Default `"live"`. */
    mode?: "live" | "capture";
    /** Honor `prefers-reduced-motion: reduce` (one static frame then park). Default `true`. */
    respectReducedMotion?: boolean;
    /**
     * The WGSL pipeline builder (the WebGPU primary path). Omitting it forces the
     * WebGL2 fallback even where WebGPU is supported (a viz with no WGSL path yet).
     */
    setupWGPU?: WebGPUCanvasOptions["setup"];
    /** The GLSL program builder (the WebGL2 fallback path — always required). */
    setupGL: WebGLCanvasOptions["setup"];
    /**
     * Awaited before a backend arms, with the backend about to run its `setup`. A viz
     * whose setup lives in a dynamically imported module loads it here, so only the
     * backend the host resolves is fetched (atlas U/B7 F6: the aurora WebGL and WebGPU
     * paths are separate chunks). Each setup callback is still synchronous; this hook
     * makes sure it can be. A rejection is that backend's arm failure.
     */
    prepare?: (backend: GpuBackend) => Promise<void>;
    /**
     * The consumer's DPR policy: a flat multiplier
     * or a box-aware resolver). REQUIRED: the leaf owns the backing-store measurement
     * + sizes it SYNCHRONOUSLY at mount (the ONE sizer; before the async acquire on the
     * WebGPU path), handing the live `BackingSize` to each `setup`'s `resize(s)`.
     */
    dprPolicy: DprPolicy;
    /**
     * Compose the leaf IntersectionObserver park so a consumer inherits the
     * off-screen IO-park ORed with content-visibility, no per-viz `useIntersectionPause`
     * wiring). Default `false` (OPT-IN): several consumers already write `"off-screen-io"`
     * from their own `useIntersectionPause` and a leaf IO default-on would double-write
     * that reason. A viz with NO IO wiring (concentric/fourier/dot-flow) opts IN.
     */
    composeIntersectionPark?: boolean;
    /** `rootMargin` for the leaf IO park. Default `"256px"`. */
    intersectionRootMargin?: string;
    /**
     * fire the one-shot cold-first-VISIBLE entrance bloom (a
     * one-shot `data-substrate-reveal` attr on the canvas the CSS `@keyframes
     * substrate-reveal-bloom` reads to lift `filter: brightness()` to the keyframe's
     * lit peak on a monotone `--ease-out`, then settle). Fires at first-visible,
     * one-shot (zero second bloom), PRM-instant. Default `false` (opt-in per viz).
     */
    revealBloom?: boolean;
    /** WebGPU `context.configure` alpha mode (default `"premultiplied"`). */
    alphaMode?: WebGPUCanvasOptions["alphaMode"];
    /** WebGPU adapter/device request options. */
    adapterOptions?: WebGPUCanvasOptions["adapterOptions"];
    deviceDescriptor?: WebGPUCanvasOptions["deviceDescriptor"];
    /** WebGL2 `getContext("webgl2", …)` attributes. */
    contextAttrs?: WebGLCanvasOptions["contextAttrs"];
    /** Surface a device-init, validation failure (the WebGPU path). */
    onInitError?: WebGPUCanvasOptions["onInitError"];
    /**
     * Notified when the picker FALLS from WebGPU to the WebGL2 net (the invisible
     * insurance fired). The user never sees a "downgrade" — this is a diagnostic hook
     * (e.g. record the tier-readout for the substrate DELTA), NOT an error. The error
     * (if any) that triggered the fall is passed for telemetry.
     */
    onBackendFallback?: (info: {
        from: "webgpu";
        to: "webgl2";
        error: unknown;
    }) => void;
    onStatus?: (status: RendererStatus) => void;
}
/**
 * The uniform substrate handle. A viz consumer wires its lifecycle (offscreen pause,
 * pause/resume, pointer-`wake`, capture-`renderAt`) against THIS — identical across the
 * WebGPU and WebGL2 backends. `armAsync` is the start seam (it tries WebGPU then falls
 * to the WebGL2 net on a no-adapter/init failure); `arm` is the synchronous twin (it
 * arms the WebGL2 net immediately so a consumer that does not await still paints).
 */
export interface GpuSubstrateHandle {
    /**
     * The resolved backend. Starts at the OPTIMISTIC choice (`"webgpu"` where the
     * platform allows it + a WGSL path is provided, else `"webgl2"`); after
     * `armAsync()` it reflects the ACTUAL backend (it falls to `"webgl2"` if the
     * WebGPU init failed — the no-adapter/device-lost-at-birth tail).
     */
    readonly backend: GpuBackend;
    /** Acquire the device/context + `setup` + arm the loop (try WebGPU, fall to the WebGL2 net). Resolves once armed. */
    armAsync: () => Promise<void>;
    /** Synchronous arm (the WebGL2 net arms immediately; the WebGPU path is a no-op until the device resolves). */
    arm: () => void;
    /**
     * Size the backing store and start the leaf RO
     * SYNCHRONOUSLY, decoupled from the (async) backend acquire. Call it the instant the
     * canvas is in the DOM so the field is sharp from frame 0 while the device resolves
     * (the ≤6s blurry-flash close). `armAsync` already calls it internally on both legs;
     * exposed so a consumer can presize even earlier (e.g. immediately on mount, before
     * the awaited `armAsync`). Idempotent — a no-op once the backing is already sized.
     */
    presize: () => void;
    suspend: (reason?: "tab-hidden" | "off-screen" | "off-screen-io" | "manual") => void;
    resume: (reason?: "tab-hidden" | "off-screen" | "off-screen-io" | "manual") => void;
    wake: () => void;
    renderAt: (timeSec: number) => void;
    dispose: () => void;
    readonly reducedMotion: boolean;
}
/**
 * Pick the backend + return the uniform handle. WebGPU-first (`supportsWebGPU()` AND a
 * `setupWGPU` callback is provided); otherwise the WebGL2 net. The decision is NO
 * LONGER committed at construction off a presence check — `armAsync()` ATTEMPTS the
 * WebGPU init and falls to WebGL2 only for recognized acquisition failures that occur
 * before a WebGPU context is acquired. Setup/pipeline validation stays an explicit
 * WebGPU error. The WebGL2 leaf is built lazily, so a Baseline host pays no fallback
 * context cost.
 */
export declare function createGpuSubstrate(canvas: HTMLCanvasElement, options: GpuSubstrateOptions): GpuSubstrateHandle;
export type { WebGPUCanvasFrame, WebGLCanvasFrame };
