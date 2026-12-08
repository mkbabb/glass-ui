/**
 * One Fourier phasor. `index` is the integer frequency (a counter-rotating pair is `+1`
 * and `-1`); `coefficient` is the complex coefficient `[re, im]`; `amplitude`/`phase` are
 * its polar form (the reconstruction uses the rectangular `coefficient`).
 */
export interface BasisComponent {
    index: number;
    coefficient: [number, number];
    amplitude: number;
    phase: number;
}
/**
 * Build a {@link BasisComponent} from a frequency index and its rectangular coefficient,
 * deriving the polar `amplitude`/`phase`.
 */
export declare function comp(index: number, re: number, im: number): BasisComponent;
/**
 * The epicycle chain at parameter `t`: the running tip of each phasor stacked on the
 * last, starting at the origin. `positions[0]` is `[0, 0]`; the final entry is the curve
 * point. `maxCircles` truncates the chain.
 */
export declare function positionsAt(components: readonly BasisComponent[], t: number, maxCircles?: number): [number, number][];
/**
 * The PARTIAL-SUM curve point at `t` over the first `maxTerms` phasors — the truncated
 * inverse DFT `Σ_{k<maxTerms} c_k · e^{2πi·k·t}`. It is {@link positionsAt} read at its
 * final tip without building the chain, so the fit pass and the N axis share one
 * evaluator. Sweeping `t` over `[0,1)` traces the partial-sum curve: at `maxTerms = 1` a
 * single ellipse, growing toward the full reconstruction as `maxTerms` climbs.
 */
export declare function partialSumAt(components: readonly BasisComponent[], t: number, maxTerms?: number): [number, number];
/**
 * The forward DFT — the inverse of {@link positionsAt}. Takes a closed sequence of
 * `[x, y]` samples around a curve (the complex signal `x + i·y`, uniformly spaced in
 * `t ∈ [0, 1)`) and returns the spectrum {@link positionsAt} reconstructs.
 *
 * Frequencies run symmetrically around 0 — `0, +1, -1, +2, -2, …` up to Nyquist. The DC
 * term (`index 0`) is the curve's centroid; the mint hoists it out as the fit anchor.
 * Any point set drives it: a glyph outline, a hand-traced path, a digitized signature.
 */
export declare function dftFromPoints(points: readonly [number, number][]): BasisComponent[];
/**
 * Emit a procedural elliptic spectrum: a DOMINANT counter-rotating pair (index `+1` and
 * `-1`) of UNEQUAL magnitude — the inequality is what draws a tilted ellipse rather than
 * a circle — plus higher-order harmonics with a `1/order` falloff.
 *
 * `richness` ∈ `[0,1]` is the ONE character knob: 0 is a clean ellipse, 1 a crinkled
 * figure. It drives both how many harmonics are offered and how loud they are; the mint's
 * paint floor then decides how many of them survive, so the axis maximum is honest
 * per-seed rather than pinned to a constant.
 *
 * Deterministic in `rng`: the same seeded `() => number` yields the same spectrum.
 */
export declare function makeEllipticSpectrum(rng: () => number, richness?: number): BasisComponent[];
/** One integer-index harmonic term of a {@link FOURIER_FIGURES} recipe (polar form). */
export interface HarmonicTerm {
    /** The INTEGER frequency index — a closed figure requires integers (the period-1 fence). */
    index: number;
    /** The phasor magnitude (relative; the figure is scale-fit at render). */
    mag: number;
    /** The phase offset in TURNS (0..1 — multiplied by 2π). */
    phase: number;
}
/**
 * Build a spectrum from a closed-figure recipe. Because every index is an INTEGER,
 * `e^{2πi·k·t}` has period 1, so the sum CLOSES at `t = 1` by construction — no term can
 * leave the figure open. Two counter-rotating integer phasors trace an epicycloid whose
 * symmetry order is `|p − q|`; a third small term adds character without breaking closure.
 */
export declare function makeHarmonicFigure(terms: readonly HarmonicTerm[]): BasisComponent[];
/**
 * The curated closed-figure catalogue — few-term integer-ratio harmonic stacks, each a
 * deliberate figure (the symmetry order is `|p − q|` for the dominant pair). Every entry
 * states its own honest term count: two terms draw a foil, three draw a spirograph.
 */
export declare const FOURIER_FIGURES: {
    trefoil: {
        index: number;
        mag: number;
        phase: number;
    }[];
    quatrefoil: {
        index: number;
        mag: number;
        phase: number;
    }[];
    pentafoil: {
        index: number;
        mag: number;
        phase: number;
    }[];
    hexafoil: {
        index: number;
        mag: number;
        phase: number;
    }[];
    spiro: {
        index: number;
        mag: number;
        phase: number;
    }[];
};
/** The ordered figure keys (the demo/consumer cycle order). */
export declare const FOURIER_FIGURE_KEYS: (keyof typeof FOURIER_FIGURES)[];
