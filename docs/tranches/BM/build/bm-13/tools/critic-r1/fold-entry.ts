// The duplicate-index fold (trees/k1d's mint, which adds terms that share an index before
// fromComponents) against the 11.x mint (k1b) and the cure (k1c): every row of the build's
// witness and the critic's adversarial inputs.
import { FOURIER_FIGURES, FOURIER_FIGURE_KEYS, makeEllipticSpectrum, makeHarmonicFigure, comp } from "B/src/components/fourier-field/math";
import { DEFAULT_FOURIER_CONFIG } from "B/src/components/fourier-field/constants";
import { hashString, mulberry32 } from "B/src/composables/glass/procedural/prng";
import { mintSpectrum as mintB } from "B/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintC } from "C/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintD } from "D/src/components/fourier-field/renderer/mint";
import { FOURIER_SHAPES as shapesC } from "C/demo/stories/substrates/fourier-field/fourier-paths";
const K = ["halfSpanX", "halfSpanY", "centerX", "centerY", "diagonal", "chainReach"] as const;
const same = (x: any, y: any) => x.terms.length === y.terms.length && x.terms.every((t: any, i: number) => t === y.terms[i] || (t.index === y.terms[i].index && t.coefficient[0] === y.terms[i].coefficient[0] && t.coefficient[1] === y.terms[i].coefficient[1])) && K.every((k) => x[k] === y[k]);
const rel = (x: any, y: any) => Math.max(...K.map((k) => Math.abs(x[k] - y[k]) / Math.max(1e-300, Math.abs(x[k]))));
export function run() {
    const inputs: [string, any[]][] = [];
    for (const k of FOURIER_FIGURE_KEYS) inputs.push([`figure:${k}`, makeHarmonicFigure(FOURIER_FIGURES[k])]);
    for (const s of shapesC) inputs.push([`shape(package):${s.key}`, s.spectrum]);
    for (const seed of ["", "smoke", "hero", "final"]) inputs.push([`seed:${seed}`, makeEllipticSpectrum(mulberry32(hashString(`fourier-field/${seed}`)), DEFAULT_FOURIER_CONFIG.richness)]);
    inputs.push(["blank", []]);
    inputs.push(["duplicate index", makeHarmonicFigure([{ index: 1, mag: 0.6, phase: 0 }, { index: 1, mag: 0.3, phase: 0.25 }, { index: -2, mag: 0.25, phase: 0 }])]);
    const a = makeHarmonicFigure(FOURIER_FIGURES.trefoil), b = makeHarmonicFigure(FOURIER_FIGURES.pentafoil);
    const sc = (cs: any[], s: number) => cs.map((c) => comp(c.index, c.coefficient[0] * s, c.coefficient[1] * s));
    inputs.push(["concatenated crossfade", [...sc(a, 0.5), ...sc(b, 0.5)]]);
    return inputs.map(([name, raw]) => {
        const B = mintB(raw), C = mintC(raw), D = mintD(raw);
        return { name, foldEqualsCureBits: same(C, D), relFold11x: rel(B, D), relCure11x: rel(B, C) };
    });
}
