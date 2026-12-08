/**
 * Aurora WGSL uniform bridge — the typed-struct SOURCE OF TRUTH for the WebGPU primary.
 *
 * The WGSL `Uniforms` struct (`aurora.wgsl.ts`) and the JS `ArrayBuffer` write offsets
 * are generated from the SAME layout table here, so a std140-vs-WGSL alignment mismatch
 * is structurally impossible because field order and byte offsets share one declaration.
 *
 * The struct packs every scalar into a vec4 lane + every per-nucleus row, palette stop
 * into a vec4 so the array stride is the natural 16 bytes (no std140 16-byte-array-stride
 * surprise). The byte layout (all offsets in bytes, std140-compatible — vec4 align 16):
 *
 *   scalars0: vec4<f32>   off   0   (uTime, uSoftmaxBeta, uValueVariance, uWarpAmount)
 *   scalars1: vec4<f32>   off  16   (uWarpScale, uWarpDrift, uSaturation, uPaperGrain)
 *   scalars2: vec4<f32>   off  32   (uAlpha, uNucleiDrift, uPaletteDrift, uBreathDepth)
 *   scalars3: vec4<f32>   off  48   (uBreathPeriod, uCursorStrength, uCursorRadius, uVividness)
 *   cursor: vec4<f32>   off  64   (uCursor.x, uCursor.y, uMetalPolish, uMetalHeightScale)
 *   ints0: vec4<i32>   off  80   (uStopCount, uNucleiCount, uWarpMode, uNoiseOctaves)
 *   ints1: vec4<i32>   off  96   (uMedium, uHuePath, _, _)
 *   palette: array<vec4<f32>, 8>  off 112  (rgb linear-sRGB stop + pad)
 *   nuc0: array<vec4<f32>, 8>  off 240  (pos.x, pos.y, radius, paletteBias)
 *   nuc1: array<vec4<f32>, 8>  off 368  (valueBias, driftRadius, driftPhase, elong)
 *   nuc2: array<vec4<f32>, 8>  off 496  (angle, _, _, _)
 *   scalars4: vec4<f32>   off 624  (uStrokeAmount, uStrokeScale, uStrokeAnisotropy, uCanvasGrain)
 *   scalars5: vec4<f32>   off 640  (uWetEdge, uGranulation, uBrokenColor, uKuwaharaQ)
 *   kuwahara: vec4<f32>   off 656  (uKuwaharaRadius, uKuwaharaSectors, _, _)
 *   total: 672 bytes (16-aligned)
 *
 * The painterly-medium scalar lanes (scalars4/scalars5/kuwahara)
 * are APPENDED after the arrays, so EVERY pre-existing offset is byte-identical and the
 * smooth-default parity capture is byte-equivalent (these lanes pack 0 on a smooth config).
 * The WGSL `Uniforms` struct (`aurora.wgsl.ts`) carries the SAME three trailing lanes —
 * the typed-struct lockstep.
 *
 * Y-origin: config authoring is CSS-top-origin (0 = top); the bridge flips Y at the
 * uniform boundary (`flipY`), exactly as the GLSL `uniformBridge` does.
 */
import { type AuroraConfig } from "../constants/presets.js";
import type { AuroraCursorUniforms } from "./uniformBridge.js";
/** The total uniform-buffer byte size (16-aligned). */
export declare const AURORA_WGPU_UNIFORM_BYTES = 672;
/**
 * The packed scratch buffer + the dual ArrayBuffer views. A slider drag refills this
 * in place (no per-frame allocation) — mirroring the GLSL bridge's pre-allocated
 * upload buffers. The Float32 view writes the float lanes; the Int32 view writes the
 * two int lanes (a WGSL `i32` shares the buffer at the 16-byte-aligned offsets).
 */
export interface AuroraWGPUUniformScratch {
    buffer: ArrayBuffer;
    f32: Float32Array;
    i32: Int32Array;
    paletteScratch: Float32Array;
}
export declare function createAuroraWGPUUniformScratch(): AuroraWGPUUniformScratch;
/**
 * Pack an {@link AuroraConfig} + the live cursor + the frame time into the uniform
 * scratch buffer. The byte layout mirrors the WGSL `Uniforms` struct EXACTLY. Returns
 * the same scratch (the caller `queue.writeBuffer`s `scratch.buffer`).
 */
export declare function packAuroraWGPUUniforms(scratch: AuroraWGPUUniformScratch, cfg: AuroraConfig, cursor: AuroraCursorUniforms, timeSec: number, outputAlpha?: number): AuroraWGPUUniformScratch;
