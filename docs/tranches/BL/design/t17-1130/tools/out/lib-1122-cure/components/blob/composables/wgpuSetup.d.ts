import type { WebGPUCanvasFrame, BackingSize } from "../../../composables/glass/webgpu/useWebGPUCanvas.js";
import type { BlobConfig } from "../types.js";
import type { BlobPointer } from "./useBlobPointer.js";
import type { BlobSatelliteSystem } from "./useBlobSatellites.js";
import type { BlobFrameState } from "./blobSimulation.js";
export interface BlobWGPUSetupDeps {
    canvas: HTMLCanvasElement;
    config: BlobConfig;
    pointer: BlobPointer;
    satellites: BlobSatelliteSystem;
    /** Resolve the per-frame state (advances the sim, returns the settled values). */
    resolveFrame: (timeSec: number) => BlobFrameState;
    /** Demand-gate (the renderer's quiescence layer — substrate-agnostic). */
    shouldContinue: () => boolean;
    /** A config still easing in (`CanvasFrameHooks.settling`). */
    settling: () => boolean;
    /** Records the backing geometry already measured by the shared lifecycle. */
    onResize: (size: BackingSize) => void;
    /** Records a frame only after its draw submission succeeds. */
    onDraw: (frame: BlobFrameState) => void;
}
/**
 * Build the goo-blob `setupWGPU(device, context, format)` callback. Closes over the
 * blob-specific state (config/pointer/satellites + the renderer's resolveFrame) — the
 * same closures the WebGL2 `setup` threads.
 */
export declare function createBlobWGPUSetup(deps: BlobWGPUSetupDeps): (device: GPUDevice, context: GPUCanvasContext, format: GPUTextureFormat) => WebGPUCanvasFrame;
