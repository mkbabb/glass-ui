// Critic round 1: the 11.x mint (base tree) against the cure's mint on inputs the build's
// witness did not try, plus the build's own rows re-run on the critic's trees.
import { makeHarmonicFigure, comp } from "B/src/components/fourier-field/math";
import { mintSpectrum as mintB, type MintedSpectrum } from "B/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintC } from "C/src/components/fourier-field/renderer/mint";
import { spectrumOf, toComponents } from "@mkbabb/fourier";
import { run as buildRows } from "../../proof/fit-entry";

const SCALARS = ["halfSpanX", "halfSpanY", "centerX", "centerY", "diagonal", "chainReach"] as const;

function diff(name: string, raw: any[], note: string) {
    const t0 = performance.now();
    const b = mintB(raw);
    const t1 = performance.now();
    const c = mintC(raw);
    const t2 = performance.now();
    let maxScalar = 0;
    const scalars: Record<string, [number, number]> = {};
    for (const k of SCALARS) {
        scalars[k] = [b[k], c[k]];
        maxScalar = Math.max(maxScalar, Math.abs(b[k] - c[k]) / Math.max(1e-300, Math.abs(b[k])));
    }
    const order = (m: MintedSpectrum) => m.terms.map((t) => t.index).join(",");
    return {
        name, note,
        terms: [b.terms.length, c.terms.length],
        order: [order(b), order(c)],
        sameOrder: order(b) === order(c),
        maxRelScalarDiff: maxScalar,
        scalars,
        ms: [+(t1 - t0).toFixed(2), +(t2 - t1).toFixed(2)],
    };
}

const circle = (n: number, f: (t: number) => [number, number]) => {
    const pts: number[] = [];
    for (let i = 0; i < n; i++) pts.push(...f(i / n));
    return Float64Array.from(pts);
};

export function run() {
    const rows = [];
    // A recipe with two terms at one index (legal in HarmonicTerm's type; a summed pair).
    rows.push(diff("duplicate index (recipe 1, 1, -2)", makeHarmonicFigure([
        { index: 1, mag: 0.6, phase: 0 }, { index: 1, mag: 0.3, phase: 0.25 }, { index: -2, mag: 0.25, phase: 0 },
    ]), "the GPU sums both index-1 terms; the fit should bound that"));
    // A naive crossfade by concatenation: two figures' terms, scaled, in one array.
    const a = makeHarmonicFigure([{ index: 1, mag: 0.72, phase: 0 }, { index: -2, mag: 0.34, phase: 0 }]);
    const b = makeHarmonicFigure([{ index: 1, mag: 0.7, phase: 0 }, { index: -4, mag: 0.26, phase: 0 }]);
    const u = 0.5;
    const scale = (cs: any[], s: number) => cs.map((c) => comp(c.index, c.coefficient[0] * s, c.coefficient[1] * s));
    rows.push(diff("concatenated crossfade trefoil+pentafoil at 0.5", [...scale(a, 1 - u), ...scale(b, u)], "duplicate index 1"));
    rows.push(diff("fractional index 1.5", [comp(1, 0.6, 0), comp(1.5, 0.2, 0)], "out of the closure contract"));
    // Sparse high index: few terms, a large max |index|.
    for (const k of [64, 512, 4096, 32768]) {
        rows.push(diff(`sparse high index ${k}`, [comp(1, 0.6, 0), comp(-1, 0.2, 0.1), comp(k, 0.01, 0)], "cost grows with max|index| in the cure"));
    }
    // Exact amplitude ties, given in the anti-frequency order.
    rows.push(diff("exact tie, -2 listed before +2", [comp(1, 0.6, 0), comp(-2, 0.2, 0), comp(2, 0, 0.2)], "summation order differs"));
    // A consumer passing the package's own components (amplitude order) as the prop.
    const ell = spectrumOf(circle(256, (t) => [Math.cos(2 * Math.PI * t) * 0.6 + 0.1 * Math.cos(6 * Math.PI * t), Math.sin(2 * Math.PI * t) * 0.3]), 128);
    rows.push(diff("package toComponents as the prop", toComponents(ell), "a fourier consumer's spectrum"));
    // Larger DFT: 1024-point star-ish trace through the package, both mints.
    const big = spectrumOf(circle(1024, (t) => { const r = 0.4 + 0.1 * Math.cos(10 * Math.PI * t); return [r * Math.cos(2 * Math.PI * t), r * Math.sin(2 * Math.PI * t)]; }), 512);
    rows.push(diff("1024-sample trace (package transform)", toComponents(big), "cost at scale"));
    return { adversarial: rows, build: buildRows() };
}
