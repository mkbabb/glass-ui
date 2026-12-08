/**
 * Aurora WGSL setup seam — the WebGPU twin of `glSetup` + `frameLoop`.
 *
 * `createAuroraWGPUSetup` returns a `setupWGPU(device, context, format)` callback the
 * `useGpuSubstrate` picker invokes on the async arm (AND on every device-restore). It
 * builds the render pipeline (the `aurora.wgsl` full-screen-triangle pass), the uniform
 * buffer (the `uniformBridgeWGPU` typed-struct source-of-truth), and the bind group, then
 * returns the substrate's per-frame hooks (`frame`/`shouldContinue`/`resize`/`time`/
 * `teardown`).
 *
 * The render-demand gate + the cursor-advance + the DPR resize mirror the WebGL2
 * `frameLoop`/`runtime.resize` exactly — the loop is substrate-AGNOSTIC, so the same
 * `getConfig`/`getReducedMotion`/`cursor` closures drive both backends.
 */
import type { WebGPUCanvasFrame } from "../../../composables/glass/webgpu/useWebGPUCanvas.js";
import { type AuroraCursorScalars } from "./frameLoop.js";
import { type UploadableImageSource } from "./textureUpload.js";
import { type AuroraConfig } from "../constants/presets.js";
import type { UsePointerVelocityField } from "../../../composables/motion/pointer/usePointerVelocityField.js";
export interface AuroraWGPUSetupDeps {
    canvas: HTMLCanvasElement;
    /** Live canvases present opaque; capture canvases retain premultiplied alpha. */
    opaquePresentation: boolean;
    /** The cursor strength ceiling + radius (the runtime's imperative setters write these). */
    getCursorScalars: () => AuroraCursorScalars;
    getConfig: () => AuroraConfig;
    getReducedMotion: () => boolean;
    /** Resolve shader time while pointer physics retain the real frame delta. */
    getRenderTime: (elapsedSec: number) => number;
    /**
     * Shared viz-pointer-physics field. The WGPU frame callback feeds
     * `tick(deltaMs)` on the same field instance as WebGL2; it owns no rAF.
     */
    pointerField: UsePointerVelocityField;
    /**
     * the decoded photo the `source:"image"` program samples (or
     * `null` before decode, on a palette config). Read at setup + on re-upload.
     */
    getDecodedImage: () => UploadableImageSource | null;
    /**
     * register the backend's texture uploader with the runtime so
     * a late-arriving decode re-uploads into the live GPU texture. Passing `null` clears
     * it (teardown). The runtime calls the registered fn when a decode resolves.
     */
    registerImageUploader: (fn: ((src: UploadableImageSource) => void) | null) => void;
}
/**
 * Build the aurora `setupWGPU(device, context, format)` callback. Closes over the
 * aurora-specific state (cursor/config/reduced-motion) the runtime owns — identical to
 * the closures the WebGL2 `setup` threads.
 */
export declare function createAuroraWGPUSetup(deps: AuroraWGPUSetupDeps): (device: GPUDevice, context: GPUCanvasContext, format: GPUTextureFormat) => WebGPUCanvasFrame;
