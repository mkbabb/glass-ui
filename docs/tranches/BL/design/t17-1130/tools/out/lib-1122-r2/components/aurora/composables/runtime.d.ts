/**
 * Aurora runtime over the shared WebGPU/WebGL2 substrate.
 *
 * This module composes four cohesive seams atop the substrate:
 *   - engine setup  — WebGPU or WebGL2 program resources
 *   - uniform bridges — reactive config translated to the selected engine
 *   - pointerField  — shared `usePointerVelocityField`: mass-spring attraction and
 *                     engagement projected by `auroraCursorMapping` onto `uCursor*`
 *   - frameLoop     — the per-frame draw + the render-demand gate
 *
 * It owns only Aurora-specific configuration, pointer state, frame work, and
 * imperative controls. Context/device acquisition, resize, suspension, reduced
 * motion, visibility, scheduling, recovery, and disposal belong to the substrate.
 *
 * Y-origin convention: config authoring is CSS-top-origin (0 = top). The seams
 * flip Y at the uniform boundary (`flipY` in uniformBridge/frameLoop).
 */
import { type RendererStatus } from "../../../composables/glass/webgpu/useGpuSubstrate.js";
import type { AuroraConfig, AuroraInstance } from "../constants/presets.js";
export type AuroraRuntimeMode = "live" | "capture";
/**
 * The three independent reasons the frame loop may be suspended. Owned by the
 * shared lifecycle as a `Set<reason>`: the loop runs IFF the set is
 * empty and each reason is cleared ONLY by the source that set it. This makes
 * resume-while-still-suspended structurally unreachable — a `resume("tab-hidden")`
 * cannot lift an `"off-screen"` suspension.
 *
 * - `"tab-hidden"` — the substrate's `document.visibilitychange` owner.
 * - `"off-screen"` — the shared content-visibility owner.
 * - `"off-screen-io"` — the deferred pre-arm intersection owner.
 * - `"manual"` — the public `pause()`/`resume()` API (and capture-mode seed).
 */
export type SuspendReason = "tab-hidden" | "off-screen" | "off-screen-io" | "manual";
/**
 * When expensive GPU initialization actually runs.
 *
 * - `"deferred"` (default) — `createAurora` constructs a cheap, un-armed instance
 *   and returns immediately; GPU work is invoked later via `instance.armAsync()`.
 *   The Vue wrapper `useAurora` schedules that acquisition past first paint on an idle
 *   tick, gated on canvas visibility — so the shader compile-link never lands on
 *   the consumer's first-paint critical path.
 * - `"eager"` — acquisition starts immediately. Capture, thumbnail-baking
 *   consumers then await `armAsync()` before `renderAt`. `mode: "capture"`
 *   forces eager regardless.
 */
export type AuroraInitStrategy = "eager" | "deferred";
export interface AuroraRuntimeOptions {
    mode?: AuroraRuntimeMode;
    preserveDrawingBuffer?: boolean;
    /**
     * When to run expensive GPU initialization. Defaults to `"deferred"`.
     * `mode: "capture"` forces `"eager"` (a capture runtime must be able to
     * `renderAt` synchronously). See {@link AuroraInitStrategy}.
     */
    initStrategy?: AuroraInitStrategy;
    /**
     * Optional attributed init-failure callback. Runtime status remains the
     * always-available failure surface; `Aurora.vue` additionally adapts Vue's
     * app error handler here when installed. `armAsync()` rejects so imperative
     * consumers can own failure directly.
     *
     * A direct runtime that cannot animate under software rasterization reports
     * that capability failure here and rejects `armAsync()`. `Aurora.vue` resolves
     * the same host to its explicit CSS surface before constructing the runtime.
     */
    onInitError?: (err: Error) => void;
    onRendererStatus?: (status: RendererStatus) => void;
    /**
     * Opt out of the runtime software-raster wedge catch.
     * Default `false`: `createAurora` recognizes a software renderer and surfaces
     * an attributed unavailable error rather than arming the page-wedging live GL
     * layer. `true` is the named escape for a deterministic test that accepts the cost and
     * arms WebGL even under a detected software renderer. Mirrors the
     * `resolveRenderMode` escape of the same name — ONE consumer-facing flag,
     * threaded through both seams.
     */
    forceWebGLUnderSoftwareRaster?: boolean;
    /**
     * Pin the render backend instead of letting the substrate picker choose.
     *
     * `"webgl2"` withholds the WGSL setup from `createGpuSubstrate`, which is the ONLY
     * honest way to reach the WebGL2 arm in-app: the picker's `attemptWebGPU` reads
     * `supportsWebGPU() && setupWGPU != null`, so a browser flag cannot express this and
     * `renderMode: "webgl"` is a MODE (animate at all / never), not a backend.
     *
     * The capture harness drives it as `?engine=webgl2` so the GL arm can be archived
     * before it is deleted. There is no `"webgpu"` member: forcing WebGPU on a host
     * without an adapter would be a masking fallback — the picker already prefers it and
     * falls loud when it cannot arm.
     */
    forceBackend?: "webgl2";
    /**
     * Reveal-bloom consumer door.
     *
     * The one-shot cold-first-VISIBLE `filter`-bloom (`data-substrate-reveal` →
     * `@keyframes substrate-reveal-bloom`, viz-reveal.css). It defaults `false` for
     * the aurora: the aurora already materializes as the palette-derived GROUND
     * (Aurora.vue's `auroraFallbackGround` placeholder) with the live canvas
     * OPACITY cross-fading over it — a same-palette dissolve, the "defined bloom
     * choreography". Arming the `filter`-bloom ON TOP of that opacity cross-fade
     * was the gray stage: the bloom stamped at first-visible while the canvas
     * still sat at `opacity: 0`, so the visible arrival opened inside the
     * `brightness(0.54–0.83)` dim floor. The door is the opt-out (default) and
     * the arrival-sync seam: a consumer who wants the bloom passes `true` (the
     * keyframe is now palette-honest — brightness/saturate never dip below 1). The
     * palette-derived first paint is the floor either way.
     */
    revealBloom?: boolean;
}
/**
 * The canvas-present contract is mode-owned, not engine-owned. A live Aurora covers its
 * stage, so both GPU backends present an opaque drawing buffer and the public pigment alpha
 * is applied once by CSS over the palette ground. Capture keeps the historical transparent,
 * premultiplied buffer so readback bytes retain their authored alpha.
 */
export declare function resolveAuroraPresentation(mode?: AuroraRuntimeMode): {
    readonly opaque: boolean;
    readonly alphaMode: "opaque" | "premultiplied";
    readonly contextAlpha: boolean;
};
/**
 * The concrete `createAurora` return shape. It IS an {@link AuroraInstance}
 * (structurally assignable — every member matches) but widens `pause`/`resume` to
 * carry an optional {@link SuspendReason}, defaulting to `"manual"`. The Vue
 * wrapper passes `"off-screen"` for the intersection seam; a bare
 * `pause()`/`resume()` reads identically to the `AuroraInstance` contract.
 */
export interface AuroraRuntime extends Omit<AuroraInstance, "pause" | "resume"> {
    pause(reason?: SuspendReason): void;
    resume(reason?: SuspendReason): void;
    /**
     * Device-resolved arm promise. On the WebGPU
     * backend `renderAt`/`arm` are NO-OPS until `armAsync()` resolves the async
     * adapter→device→configure→setup prelude (`useGpuSubstrate.armAsync` tries
     * WebGPU then falls to the WebGL2 net). A CAPTURE consumer (`renderAt(t)` +
     * `toDataURL`) MUST `await armAsync()` before the first `renderAt` — the
     * synchronous `arm()` cannot guarantee the WebGPU device is present, so a
     * synchronous `renderAt` right after `createAurora(…,{mode:"capture"})` paints
     * a blank frame. Resolves once the backend is armed;
     * the WebGL2 fallback resolves immediately. Idempotent + safe post-dispose.
     */
    armAsync(): Promise<void>;
    /** Drive the opt-in scroll-linked palette/breath phase in normalized 0..1 space. */
    setScrollProgress(progress: number): void;
    /** Live reduced-motion state; the cursor listener early-outs on it. */
    readonly reducedMotion: boolean;
    /** Whether the frames are still easing to the last config set (`update`). */
    readonly settling: boolean;
}
/**
 * One impasto-keyed predicate shared by pointer writes and uniform projection.
 *
 * `swirl` is the DEFAULT-ON axis: every aurora shapes under the pointer unless its
 * config says `swirl: false`. Suppression is not this predicate's job — the master
 * tempo scalar zeroes the field tick under reduced motion and under the background
 * pause, so a PRM reader never sees the cursor regardless of what this returns.
 *
 * `light` stays an explicit opt-in AND is keyed on the impasto AMOUNT, not the medium
 * name: it steers `uLightDir`, which only `relightImpasto` reads, and every term there is
 * multiplied by `uImpasto`. `impasto` defaults to 0, so `light` alone paints nothing on
 * crayon or pastel exactly as it paints nothing on smooth, and must not arm a pointer
 * path that provably cannot change a pixel.
 */
export declare function isAuroraPointerEnabled(config: AuroraConfig): boolean;
/** One shader-time projection shared by the WebGPU and WebGL2 bridges. */
export declare function resolveAuroraRenderTime(config: AuroraConfig, elapsedSec: number, progress: number, reducedMotion: boolean): number;
export declare function createAurora(canvas: HTMLCanvasElement, initial: AuroraConfig, options?: AuroraRuntimeOptions): AuroraRuntime;
