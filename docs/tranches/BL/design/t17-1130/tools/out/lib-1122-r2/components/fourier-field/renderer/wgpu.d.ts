import type { WebGPUCanvasFrame } from "../../../composables/glass/webgpu/useWebGPUCanvas.js";
import type { WebGLCanvasFrame } from "../../../composables/glass/webgl/useWebGLCanvas.js";
import type { OklchStop } from "../../../composables/color/index.js";
import { type FourierFieldConfig } from "../constants.js";
import type { MintedSpectrum } from "./mint.js";
export interface FourierRendererDeps {
    canvas: HTMLCanvasElement;
    config: FourierFieldConfig;
    /** The minted spectrum — re-read each frame; identity change triggers the re-upload. */
    getSpectrum: () => MintedSpectrum;
    /** The resolved palette stops, re-read each frame so a live edit reaches the ramp. */
    getPalette: () => OklchStop[];
    /** The single loop parameter `head_t ∈ [0,1)`. */
    getHeadT: () => number;
    /** Demand-gate (the renderer's quiescence layer). */
    shouldContinue: () => boolean;
    /** A change still easing in (`CanvasFrameHooks.settling`). */
    settling?: () => boolean;
    /** The per-frame hook — the clock advances here, inside the substrate's own frame. */
    onFrame?: (timeSec: number) => void;
}
/** Build the fourier-field `setupWGPU(device, context, format)` callback. */
export declare function createFourierWGPUSetup(deps: FourierRendererDeps): (device: GPUDevice, context: GPUCanvasContext, format: GPUTextureFormat) => WebGPUCanvasFrame;
/**
 * The WebGL2 seam, declared closed. The substrate picker requires a `setupGL`; this one
 * acquires nothing and draws nothing — it throws the sentence above, which the picker
 * surfaces as a renderer error. The result is exactly what the law asks for: no second
 * renderer, zero canvas pixels, and a status a consumer can read and show.
 */
export declare function createFourierUnsupportedSetup(): (gl: WebGL2RenderingContext) => WebGLCanvasFrame;
