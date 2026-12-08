import type { BlobConfig } from "../types.js";
import type { BlobPointer } from "./useBlobPointer.js";
import type { BlobSatelliteSystem } from "./useBlobSatellites.js";
import type { BlobFrameState } from "./blobSimulation.js";
/** The total uniform-buffer byte size (16-aligned). */
export declare const BLOB_WGPU_UNIFORM_BYTES: number;
/**
 * The packed scratch buffer + the dual ArrayBuffer views. A frame refills this in place
 * (no per-frame allocation) — mirroring the GLSL bridge's per-frame `gl.uniformNf` writes.
 */
export interface BlobWGPUUniformScratch {
    buffer: ArrayBuffer;
    f32: Float32Array;
    i32: Int32Array;
}
export declare function createBlobWGPUUniformScratch(): BlobWGPUUniformScratch;
/**
 * Pack the resolved blob frame state into the uniform scratch buffer. The byte layout
 * mirrors the WGSL `Uniforms` struct EXACTLY, and the resolved-value math is the
 * BYTE-IDENTICAL twin of `uploadBlobUniforms.ts` (the same `* 0.5 * POS_SCALE` mapping,
 * the same `reachFactor`/`orbitWiden`/`maxReach` derivations). Returns the same scratch
 * (the caller `queue.writeBuffer`s `scratch.buffer`).
 */
export declare function packBlobWGPUUniforms(scratch: BlobWGPUUniformScratch, canvas: HTMLCanvasElement, config: BlobConfig, pointer: BlobPointer, satellites: BlobSatelliteSystem, frame: BlobFrameState): BlobWGPUUniformScratch;
