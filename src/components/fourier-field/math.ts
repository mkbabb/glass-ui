// The field's own spectra: the elliptic generator and the closed figures. The transform and
// the sums are `@mkbabb/fourier`'s. No Vue, no DOM: a test imports it without a render
// context.

import type { BasisComponent } from "@mkbabb/fourier";

/**
 * Build a {@link BasisComponent} from a frequency index and its rectangular coefficient,
 * deriving the polar `amplitude`/`phase`.
 */
function comp(index: number, re: number, im: number): BasisComponent {
    return {
        index,
        coefficient: [re, im],
        amplitude: Math.hypot(re, im),
        phase: Math.atan2(im, re),
    };
}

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
export function makeEllipticSpectrum(
    rng: () => number,
    richness = 0.5,
): BasisComponent[] {
    const r = Math.min(Math.max(richness, 0), 1);
    // The offered harmonic count and their peak magnitude both ride `richness`. The
    // offer is generous; the paint floor is what truncates it.
    const offered = 2 + Math.round(r * 22);
    const harmonicScale = 0.06 + r * 0.34;

    // The dominant counter-rotating pair. Unequal magnitudes => a tilted ellipse.
    const major = 0.62 + rng() * 0.18;
    const minor = major * (0.34 + rng() * 0.3);
    const tilt = rng() * Math.PI * 2;
    const tiltMinus = rng() * Math.PI * 2;

    const components: BasisComponent[] = [
        comp(1, major * Math.cos(tilt), major * Math.sin(tilt)),
        comp(-1, minor * Math.cos(tiltMinus), minor * Math.sin(tiltMinus)),
    ];

    // Alternating outer indices (+2, -2, +3, -3, …) with a `1/order` magnitude falloff.
    for (let i = 0; i < offered; i++) {
        const order = 2 + Math.floor(i / 2);
        const index = i % 2 === 0 ? order : -order;
        const mag = (harmonicScale / order) * (0.4 + rng() * 0.6);
        const phase = rng() * Math.PI * 2;
        components.push(comp(index, mag * Math.cos(phase), mag * Math.sin(phase)));
    }

    return components;
}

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
export function makeHarmonicFigure(terms: readonly HarmonicTerm[]): BasisComponent[] {
    return terms.map((t) => {
        const a = 2 * Math.PI * t.phase;
        return comp(t.index, t.mag * Math.cos(a), t.mag * Math.sin(a));
    });
}

/**
 * The curated closed-figure catalogue — few-term integer-ratio harmonic stacks, each a
 * deliberate figure (the symmetry order is `|p − q|` for the dominant pair). Every entry
 * states its own honest term count: two terms draw a foil, three draw a spirograph.
 */
export const FOURIER_FIGURES = {
    // 3-fold deltoid flower (|1 − (−2)| = 3).
    trefoil: [
        { index: 1, mag: 0.72, phase: 0 },
        { index: -2, mag: 0.34, phase: 0 },
    ],
    // 4-fold astroid flower (|1 − (−3)| = 4).
    quatrefoil: [
        { index: 1, mag: 0.7, phase: 0 },
        { index: -3, mag: 0.3, phase: 0 },
    ],
    // 5-fold flower (|1 − (−4)| = 5).
    pentafoil: [
        { index: 1, mag: 0.7, phase: 0 },
        { index: -4, mag: 0.26, phase: 0 },
    ],
    // 6-fold flower (|1 − (−5)| = 6).
    hexafoil: [
        { index: 1, mag: 0.68, phase: 0 },
        { index: -5, mag: 0.24, phase: 0 },
    ],
    // A richer 3-term spirograph — the dominant pair plus one high harmonic.
    spiro: [
        { index: 1, mag: 0.64, phase: 0 },
        { index: -4, mag: 0.28, phase: 0.12 },
        { index: 7, mag: 0.1, phase: 0.33 },
    ],
} satisfies Record<string, HarmonicTerm[]>;

/** The ordered figure keys (the demo/consumer cycle order). */
export const FOURIER_FIGURE_KEYS = Object.keys(FOURIER_FIGURES) as (keyof typeof FOURIER_FIGURES)[];
