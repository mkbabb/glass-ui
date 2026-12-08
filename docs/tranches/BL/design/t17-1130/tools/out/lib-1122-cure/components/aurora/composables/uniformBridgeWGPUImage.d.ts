/**
 * Aurora WGSL IMAGE uniform bridge — the typed-struct source-of-truth for the
 * `source:"image"` WebGPU program.
 *
 * DISTINCT from `uniformBridgeWGPU.ts` (the 672-byte palette struct): the image program
 * is a SEPARATE compiled pipeline with its OWN, smaller uniform buffer + its own bind
 * group (uniform + texture + sampler). The image lane never touches the palette struct —
 * the construction-time permutation's isolation, so the palette parity capture is
 * byte-untouched.
 *
 * The byte layout (all offsets in bytes, std140-compatible — vec4 align 16) MIRRORS the
 * `ImageUniforms` WGSL struct (`aurora-image.wgsl.ts`) EXACTLY:
 *
 *   scalars0: vec4<f32>            off   0   (uTime, uWarpAmount, uWarpScale, uWarpDrift)
 *   scalars1: vec4<f32>            off  16   (uSoftmaxBeta, uNucleiDrift, uCursorStrength, uCursorRadius)
 *   scalars2: vec4<f32>            off  32   (uSaturation, uPaperGrain, uAlpha, uVividness)
 *   image: vec4<f32>            off  48   (uBlurMin, uBlurMax, uImageAspect, _)
 *   cursor: vec4<f32>            off  64   (uCursor.x, uCursor.y, _, _)
 *   ints: vec4<i32>            off  80   (uNucleiCount, uNoiseOctaves, _, _)
 *   nuc0: array<vec4<f32>, 8>  off  96   (pos.x, pos.y, radius, valueBias)
 *   nuc1: array<vec4<f32>, 8>  off 224   (driftRadius, driftPhase, elong, angle)
 *   total: 352 bytes (16-aligned)
 */
import { type AuroraConfig } from "../constants/presets.js";
import type { AuroraCursorUniforms } from "./uniformBridge.js";
/** The total image-uniform-buffer byte size (16-aligned). */
export declare const AURORA_IMAGE_WGPU_UNIFORM_BYTES = 352;
export interface AuroraImageWGPUScratch {
    buffer: ArrayBuffer;
    f32: Float32Array;
    i32: Int32Array;
}
export declare function createAuroraImageWGPUScratch(): AuroraImageWGPUScratch;
/**
 * Pack an {@link AuroraConfig} + the live cursor + the frame time + the live canvas
 * aspect into the image-uniform scratch buffer. The byte layout mirrors the
 * `ImageUniforms` WGSL struct EXACTLY.
 */
export declare function packAuroraImageWGPUUniforms(scratch: AuroraImageWGPUScratch, cfg: AuroraConfig, cursor: AuroraCursorUniforms, timeSec: number, aspect: number, outputAlpha?: number): AuroraImageWGPUScratch;
