// The record's witness rows, re-run on the critic's trees, and the critic's adversarial rows.
import { run as recordRun } from "../../proof/fit-entry";
import { comp, makeEllipticSpectrum, makeHarmonicFigure, FOURIER_FIGURES } from "B/src/components/fourier-field/math";
import { mulberry32, hashString } from "B/src/composables/glass/procedural/prng";
import { mintSpectrum as mintB, type MintedSpectrum } from "B/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintC } from "C/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintR } from "R/src/components/fourier-field/renderer/mint";
import { mintFor as mintForB } from "B/demo/stories/substrates/fourier-field/studio";
import { mintFor as mintForC } from "C/demo/stories/substrates/fourier-field/studio";

type Term = { index: number; coefficient: [number, number]; amplitude: number; phase: number };
const SCALARS = ["halfSpanX", "halfSpanY", "centerX", "centerY", "diagonal", "chainReach"] as const;

function diff(b: MintedSpectrum, c: MintedSpectrum) {
    let sameIdx = b.terms.length === c.terms.length;
    let maxTerm = 0;
    for (let i = 0; i < Math.min(b.terms.length, c.terms.length); i++) {
        if (b.terms[i].index !== c.terms[i].index) sameIdx = false;
        maxTerm = Math.max(maxTerm, Math.abs(b.terms[i].coefficient[0] - c.terms[i].coefficient[0]), Math.abs(b.terms[i].coefficient[1] - c.terms[i].coefficient[1]));
    }
    let maxScalar = 0;
    let maxRel = 0;
    for (const k of SCALARS) {
        const d = Math.abs(b[k] - c[k]);
        if (Number.isNaN(b[k]) !== Number.isNaN(c[k])) maxScalar = Infinity;
        else if (!Number.isNaN(d)) maxScalar = Math.max(maxScalar, d);
        if (!Number.isNaN(d)) maxRel = Math.max(maxRel, d / Math.max(1e-300, Math.abs(b[k])));
    }
    const bits = sameIdx && maxTerm === 0 && SCALARS.every((k) => Object.is(b[k], c[k]));
    return { terms: [b.terms.length, c.terms.length], sameIdx, maxTerm, maxScalar, maxRel: +maxRel.toPrecision(3), bits, pass: sameIdx && maxTerm <= 1e-9 && maxScalar <= 1e-9 };
}
const scalars = (m: MintedSpectrum) => Object.fromEntries(SCALARS.map((k) => [k, m[k]]));

export function run() {
    const record = recordRun();
    const adv: Record<string, unknown>[] = [];
    const row = (name: string, x: readonly Term[], note = "") => {
        const b = mintB(x as never), c = mintC(x as never), r = mintR(x as never);
        adv.push({ name, note, cureVs11x: diff(b, c), round1Vs11x: diff(b, r), b: scalars(b), c: scalars(c) });
    };
    // In the integer contract.
    row("shared index that cancels: (1, .5), (1, -.5), (2, .3), (-1, .2)", [comp(1, 0.5, 0), comp(1, -0.5, 0), comp(2, 0.3, 0), comp(-1, 0.2, 0)]);
    const tre = makeHarmonicFigure(FOURIER_FIGURES.trefoil);
    row("the trefoil listed three times", [...tre, ...tre, ...tre]);
    row("exact ties out of frequency order: (2, .3), (1, 0+.3i), (-1, .3)", [comp(2, 0.3, 0), comp(1, 0, 0.3), comp(-1, 0.3, 0)]);
    row("amplitude fields that disagree with the coefficients (all 0)", [
        { index: 1, coefficient: [0.6, 0], amplitude: 0, phase: 0 },
        { index: -2, coefficient: [0.2, 0.1], amplitude: 0, phase: 0 },
        { index: 3, coefficient: [0.05, 0], amplitude: 0, phase: 0 },
    ]);
    row("a shared index whose earlier term is the smaller", [comp(-2, 0.05, 0), comp(1, 0.6, 0), comp(-2, 0.3, 0.1)]);
    // Outside the contract, read and not judged.
    row("a NaN term among good ones", [comp(1, 0.6, 0), { index: 2, coefficient: [NaN, 0], amplitude: NaN, phase: NaN }, comp(-1, 0.2, 0)], "outside the contract");
    row("a fractional index beside a real -1: (1, .6), (-1, .2), (1.5, .1)", [comp(1, 0.6, 0), comp(-1, 0.2, 0), comp(1.5, 0.1, 0)], "outside the contract");

    // The generated figures, wide: 1,000 seeds at three richnesses through both mints.
    const sweep = { cases: 0, bitIdentical: 0, pass: 0, worstScalar: 0, firstNonBit: null as null | string, duplicateIndexCases: 0 };
    for (let s = 0; s < 1000; s++) {
        for (const richness of [0, 0.5, 1]) {
            const raw = makeEllipticSpectrum(mulberry32(hashString(`critic/${s}`)), richness) as Term[];
            if (new Set(raw.map((t) => t.index)).size !== raw.length) sweep.duplicateIndexCases++;
            const d = diff(mintB(raw as never), mintC(raw as never));
            sweep.cases++;
            if (d.bits) sweep.bitIdentical++;
            else if (!sweep.firstNonBit) sweep.firstNonBit = `seed ${s} richness ${richness}: ${JSON.stringify(d)}`;
            if (d.pass) sweep.pass++;
            sweep.worstScalar = Math.max(sweep.worstScalar, d.maxScalar);
        }
    }
    // The story's own mint over its richness axis.
    const story = { cases: 0, bitIdentical: 0, pass: 0, nonBit: [] as string[] };
    for (const source of ["elliptic", "trefoil", "quatrefoil", "pentafoil", "hexafoil", "spiro"]) {
        for (let k = 0; k <= 20; k++) {
            const d = diff(mintForB(source, k / 20), mintForC(source, k / 20));
            story.cases++;
            if (d.bits) story.bitIdentical++;
            else story.nonBit.push(`${source}@${k / 20}`);
            if (d.pass) story.pass++;
        }
    }
    return { record, adv, sweep, story };
}

// Timing and memory for a high index (node only: run with TIME=1).
export function timeHigh(k: number) {
    const x = [comp(1, 0.6, 0), comp(-1, 0.2, 0.1), comp(k, 0.01, 0)];
    const now = () => performance.now();
    let t0 = now();
    mintB(x as never);
    const ms11x = now() - t0;
    t0 = now();
    let err = null;
    try { mintC(x as never); } catch (e) { err = String(e).slice(0, 120); }
    const msCure = now() - t0;
    return { top: k, ms11x: +ms11x.toFixed(3), msCure: +msCure.toFixed(1), err };
}
