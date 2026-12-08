import { type BasisComponent } from "../math.js";
/**
 * The reference stage diagonal in device px — the derivation is on the line above. Every
 * axis maximum in the tree is this number's consequence, so it is declared once.
 */
export declare const FOURIER_REFERENCE_DIAGONAL_PX = 856;
/** A term survives the mint iff it moves the curve at least this far at the reference stage. */
export declare const FOURIER_PAINT_FLOOR_PX = 0.5;
/**
 * A minted spectrum: the DC anchor, the amplitude-ordered surviving terms, and the model
 * geometry the fit and the ring law both read. Immutable and reference-stable — the
 * renderer's re-upload guard is an identity check against this object.
 */
export interface MintedSpectrum {
    /** The amplitude-ordered, paint-floored terms. `length` IS the N axis maximum. */
    readonly terms: readonly BasisComponent[];
    /** The hoisted DC term (the curve's centroid) — the anchor the scene is centred on. */
    readonly dc: readonly [number, number];
    /** The full reconstruction's bbox half-extents in model units (DC removed). */
    readonly halfSpanX: number;
    readonly halfSpanY: number;
    /** The bbox centre in model units (DC removed) — the fit's centre. */
    readonly centerX: number;
    readonly centerY: number;
    /** The bbox diagonal in model units — the reference-stage mapping's denominator. */
    readonly diagonal: number;
    /** `Σ|c_k|` over the terms — the chain's maximum reach from the centre. */
    readonly chainReach: number;
}
/**
 * Mint a raw spectrum into the shipped one. The input is anything `dftFromPoints`,
 * `makeHarmonicFigure` or `makeEllipticSpectrum` produced; the output is what the GPU
 * ever sees.
 *
 * Deterministic: the same input array yields the same output, term for term. An empty or
 * all-sub-floor input still emits its single largest term — a spectrum that draws nothing
 * is not a fallback, it is a blank stage, and the machine must always have one ring.
 */
export declare function mintSpectrum(raw: readonly BasisComponent[]): MintedSpectrum;
/**
 * THE RING LAW. A ring is DRAWN iff its own diameter reaches the mark's stroke at the
 * LIVE stage: `2·|c_k| ≥ markStroke`, both sides in device pixels. Below that rung the
 * term is still SUMMED and still CHAINED — the scaffold arm and the joint dot stay — only
 * the circle outline elides, because a circle narrower than the line drawing it is a blob,
 * not a circle.
 *
 * This is why the machine reads at every size with ZERO media queries: the question is
 * asked of the stage the component is actually in.
 */
export declare function ringsAt(minted: MintedSpectrum, stageDiagonalDevicePx: number, markStrokeDevicePx: number): number;
