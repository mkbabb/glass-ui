import { type OklchStop } from "../../../composables/color/index.js";
import type { BasisComponent } from "../math.js";
import type { MintedSpectrum } from "./mint.js";
/** One phasor lane in the storage buffer: (re, im, index, _pad). */
export declare const FOURIER_PHASOR_BYTES = 16;
export interface FourierUniformScratch {
    buffer: ArrayBuffer;
    f32: Float32Array;
    i32: Int32Array;
}
export declare function createFourierComputeScratch(): FourierUniformScratch;
export declare function packFourierComputeUniforms(scratch: FourierUniformScratch, headT: number, trailArc: number, harmonicN: number, sampleCount: number, termCount: number): FourierUniformScratch;
export declare function createFourierRenderScratch(): FourierUniformScratch;
/** The model→clip fit transform — computed once per spectrum, never per N edit. */
export interface FourierFit {
    centerX: number;
    centerY: number;
    /** The uniform scale s mapping (model − center)·s into clip [-1,1] with margin. */
    scale: number;
}
/**
 * The view fit, read straight off the mint. It unions the curve's own bbox with the
 * chain's reach when the machine shows, because a chain that leaves the stage is a
 * machine you cannot check. It is FIXED under N: the mint is the only input, so an N edit
 * never rescales the figure and the "N=1 is genuinely this big" claim stays true.
 */
export declare function computeFourierFit(minted: MintedSpectrum, showMachine: boolean): FourierFit;
/**
 * Convert a CSS-px stroke to MODEL units. The fit maps model → clip; clip spans [-1,1]
 * over the min CSS dimension, so cssPx-per-clip is `canvasCssMin/2`.
 */
export declare function strokeToModel(strokePx: number, scale: number, canvasCssMin: number): number;
/**
 * The resolved ramp: a linear-sRGB LUT plus the two derived pigments the paint law names.
 * Rebuilt only when the palette itself changes.
 */
export interface FourierRamp {
    /** `FOURIER_LUT_SIZE` linear-sRGB entries, index 0 the ramp head. */
    readonly lut: Float32Array;
    /** The ink: the ramp head one step DOWN in L, gamut-mapped at fixed L and hue. */
    readonly ink: [number, number, number];
    /** The head core: the ramp head lifted by half a step, chroma preserved. */
    readonly head: [number, number, number];
}
/**
 * Resolve a palette into the shipped ramp. Chroma is floored at every entry — a ramp that
 * falls to grey paints a smear where the tail should still be pigment — and every entry
 * is gamut-mapped, so an out-of-gamut author stop becomes a real colour rather than a
 * clipped one.
 */
export declare function resolveFourierRamp(palette: readonly OklchStop[]): FourierRamp;
export interface FourierRenderPack {
    fit: FourierFit;
    aspect: number;
    markHalfModel: number;
    inkOffsetStrokes: number;
    scaffoldFrac: number;
    edgeMargin: number;
    peakAlpha: number;
    glow: number;
    squash: number;
    trailFadeExp: number;
    trailFloor: number;
    hueSweep: number;
    ringStrokeModel: number;
    showMachine: boolean;
    rainbowChain: boolean;
    sampleCount: number;
    /** The number of chain arms this frame draws — the hue sweep's denominator. */
    chainCount: number;
    ramp: FourierRamp;
}
/**
 * Pack the render uniforms in place. `peakAlpha` arrives already multiplied by the
 * intensity envelope and CLAMPED here — the one place loudness can leave the legal range,
 * closed at pack time so no fragment can composite past 1.
 */
export declare function packFourierRenderUniforms(scratch: FourierUniformScratch, p: FourierRenderPack): FourierUniformScratch;
/**
 * Pack the phasor storage table (re, im, index, _pad) from the minted spectrum. The
 * buffer is sized per-spectrum by the caller — there is no table ceiling, so a 61-term ℱ
 * and a 2-term foil each pay for exactly what they carry.
 */
export declare function packPhasorTable(terms: readonly BasisComponent[]): Float32Array;
