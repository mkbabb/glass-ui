// The fit-parity witness: glass's 11.x mint (the base tree, B) against the mint that computes
// through @mkbabb/fourier (the cure tree, C), on every figure in FOURIER_FIGURES, the story's
// three traced shapes, the story's generated figure, and the generated figure FourierField
// mints for a seed (glass's default, the smoke test's, and slides' two decks).
// Round 2 adds R, round 1's cure (trees/c1): the spectra with terms that share an index,
// RED on R and GREEN on C against B; R against C on every row above (the fold changes
// nothing where each index is unique); and the cost of a sparse spectrum with a high index.
// Round 3 adds the order rows: the package truncates in amplitude order and glass in the
// array's order, so a truncated read differs while the full sum agrees; the mint's fit walks
// the full sum, and the field's drawn partial sums read the minted terms in glass's order.
import { FOURIER_FIGURES, FOURIER_FIGURE_KEYS, comp, dftFromPoints as dftB, makeEllipticSpectrum, makeHarmonicFigure, partialSumAt as partialSumAtB, positionsAt as positionsAtB } from "B/src/components/fourier-field/math";
import { chainAt, evaluateAt, fromComponents, spectrumOf, toComponents } from "@mkbabb/fourier";
import { mintSpectrum as mintR } from "R/src/components/fourier-field/renderer/mint";
import { DEFAULT_FOURIER_CONFIG } from "B/src/components/fourier-field/constants";
import { hashString, mulberry32 } from "B/src/composables/glass/procedural/prng";
import { mintSpectrum as mintB, type MintedSpectrum } from "B/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintC } from "C/src/components/fourier-field/renderer/mint";
import { FOURIER_SHAPES as shapesB } from "B/demo/stories/substrates/fourier-field/fourier-paths";
import { FOURIER_SHAPES as shapesC } from "C/demo/stories/substrates/fourier-field/fourier-paths";
import { mintFor as mintForB } from "B/demo/stories/substrates/fourier-field/studio";
import { mintFor as mintForC } from "C/demo/stories/substrates/fourier-field/studio";
import { mintFor as mintForR } from "R/demo/stories/substrates/fourier-field/studio";

type Term = { index: number; coefficient: readonly [number, number] | [number, number]; amplitude: number; phase: number };

const SCALARS = ["halfSpanX", "halfSpanY", "centerX", "centerY", "diagonal", "chainReach"] as const;

function compare(name: string, b: MintedSpectrum, c: MintedSpectrum) {
    const sameCount = b.terms.length === c.terms.length;
    let sameIndices = sameCount;
    let maxTerm = 0;
    let maxPhase = 0;
    for (let i = 0; i < Math.min(b.terms.length, c.terms.length); i++) {
        const x = b.terms[i] as Term;
        const y = c.terms[i] as Term;
        if (x.index !== y.index) sameIndices = false;
        maxTerm = Math.max(
            maxTerm,
            Math.abs(x.coefficient[0] - y.coefficient[0]),
            Math.abs(x.coefficient[1] - y.coefficient[1]),
            Math.abs(x.amplitude - y.amplitude),
        );
        let dp = Math.abs(x.phase - y.phase);
        if (dp > Math.PI) dp = 2 * Math.PI - dp;
        maxPhase = Math.max(maxPhase, dp);
    }
    const scalars: Record<string, number> = {};
    let maxScalar = 0;
    for (const k of SCALARS) {
        scalars[k] = Math.abs(b[k] - c[k]);
        maxScalar = Math.max(maxScalar, scalars[k]);
    }
    const maxDc = Math.max(Math.abs(b.dc[0] - c.dc[0]), Math.abs(b.dc[1] - c.dc[1]));
    const pass = sameCount && sameIndices && maxTerm <= 1e-9 && maxPhase <= 1e-9 && maxScalar <= 1e-9 && maxDc <= 1e-9;
    // The same terms matched by index rather than by place: the kept set, and each value.
    const byIndex = new Map(c.terms.map((t) => [t.index, t as Term]));
    let setEqual = sameCount;
    let maxByIndex = 0;
    for (const t of b.terms as readonly Term[]) {
        const u = byIndex.get(t.index);
        if (!u) {
            setEqual = false;
            continue;
        }
        maxByIndex = Math.max(maxByIndex, Math.abs(t.coefficient[0] - u.coefficient[0]), Math.abs(t.coefficient[1] - u.coefficient[1]), Math.abs(t.amplitude - u.amplitude));
    }
    // Where the order differs, how far the partial-sum curve moves at each N, in device px
    // at the reference stage (the mint's own 856 px diagonal), and the chain's joints at t = 0.
    const gapPx: number[] = [];
    let jointPx = 0;
    if (!sameIndices && setEqual) {
        const px = 856 / b.diagonal;
        for (let n = 1; n <= b.terms.length; n++) {
            let worst = 0;
            for (let i = 0; i < 720; i++) {
                const [x0, y0] = sum(b.terms as readonly Term[], i / 720, n);
                const [x1, y1] = sum(c.terms as readonly Term[], i / 720, n);
                worst = Math.max(worst, Math.hypot(x0 - x1, y0 - y1));
            }
            gapPx.push(+(worst * px).toFixed(3));
            const [jx0, jy0] = sum(b.terms as readonly Term[], 0, n);
            const [jx1, jy1] = sum(c.terms as readonly Term[], 0, n);
            jointPx = Math.max(jointPx, Math.hypot(jx0 - jx1, jy0 - jy1) * px);
        }
    }
    // The partial sums the field draws: the GPU sums the minted terms in their array order up
    // to N, so for every N from 1 to the term count, the worst gap between the trees' curves.
    let maxDrawnDiff = sameCount ? 0 : NaN;
    if (sameCount) {
        for (let n = 1; n <= b.terms.length; n++) {
            for (let i = 0; i < 720; i++) {
                const [x0, y0] = partialSumAtB(b.terms as never, i / 720, n);
                const [x1, y1] = partialSumAtB(c.terms as never, i / 720, n);
                maxDrawnDiff = Math.max(maxDrawnDiff, Math.abs(x0 - x1), Math.abs(y0 - y1));
            }
        }
    }
    return {
        name,
        pass,
        maxDrawnDiff,
        setEqual,
        maxValueDiffByIndex: maxByIndex,
        terms: [b.terms.length, c.terms.length],
        sameIndices,
        indices: b.terms.map((t) => t.index).join(","),
        indicesCure: c.terms.map((t) => t.index).join(","),
        amplitudes: b.terms.map((t) => +t.amplitude.toPrecision(6)).join(","),
        partialSumGapPxByN: gapPx,
        jointGapPxAtT0: +jointPx.toFixed(3),
        maxTermDiff: maxTerm,
        maxPhaseDiff: maxPhase,
        maxDcDiff: maxDc,
        maxScalarDiff: maxScalar,
        scalars,
        diagonal: [b.diagonal, c.diagonal],
        identicalBits: maxTerm === 0 && maxPhase === 0 && maxScalar === 0 && maxDc === 0,
    };
}

/** The partial sum of the first `n` terms at `t`, in the terms' own order. */
function sum(terms: readonly Term[], t: number, n: number): [number, number] {
    let x = 0;
    let y = 0;
    for (let i = 0; i < n && i < terms.length; i++) {
        const a = 2 * Math.PI * terms[i].index * t;
        x += terms[i].coefficient[0] * Math.cos(a) - terms[i].coefficient[1] * Math.sin(a);
        y += terms[i].coefficient[0] * Math.sin(a) + terms[i].coefficient[1] * Math.cos(a);
    }
    return [x, y];
}

/** The raw spectra the story's shapes hand the mint: glass's DFT against the package's transform. */
function rawShape(key: string) {
    const b = shapesB.find((s) => s.key === key)!.spectrum;
    const c = shapesC.find((s) => s.key === key)!.spectrum;
    const byIndex = new Map(c.map((t) => [t.index, t]));
    let max = 0;
    let missing = 0;
    for (const t of b) {
        const u = byIndex.get(t.index);
        if (!u) {
            missing++;
            continue;
        }
        max = Math.max(max, Math.abs(t.coefficient[0] - u.coefficient[0]), Math.abs(t.coefficient[1] - u.coefficient[1]));
    }
    const extra = c.filter((t) => !b.some((s) => s.index === t.index)).map((t) => ({ index: t.index, amplitude: t.amplitude }));
    const sameOrder = b.every((t, i) => c[i]?.index === t.index);
    return { key, points: shapesB.find((s) => s.key === key)!.points.length, termsB: b.length, termsC: c.length, missing, extra, sameOrder, maxCoefficientDiff: max };
}

const fieldElliptic = (mint: (raw: readonly Term[]) => MintedSpectrum, seed: string) =>
    mint(makeEllipticSpectrum(mulberry32(hashString(`fourier-field/${seed}`)), DEFAULT_FOURIER_CONFIG.richness));

export function run() {
    const rows = [];
    for (const key of FOURIER_FIGURE_KEYS) {
        rows.push(compare(`figure:${key}`, mintB(makeHarmonicFigure(FOURIER_FIGURES[key])), mintC(makeHarmonicFigure(FOURIER_FIGURES[key]))));
    }
    for (const s of shapesB) {
        rows.push(compare(`shape:${s.key}`, mintB(s.spectrum), mintC(shapesC.find((t) => t.key === s.key)!.spectrum)));
    }
    // The mint alone: glass's own DFT spectrum of each shape through both mints.
    for (const s of shapesB) rows.push(compare(`mint only, glass's DFT input:${s.key}`, mintB(s.spectrum), mintC(s.spectrum)));
    // The transform alone: the package's spectrum of each shape through glass's 11.x mint.
    for (const s of shapesC) rows.push(compare(`transform only, 11.x mint:${s.key}`, mintB(shapesB.find((t) => t.key === s.key)!.spectrum), mintB(s.spectrum)));
    for (const source of ["elliptic", "f-mark", "heart", "star", ...FOURIER_FIGURE_KEYS]) {
        rows.push(compare(`story:${source}`, mintForB(source, 0.5), mintForC(source, 0.5)));
    }
    for (const r of [0, 1]) rows.push(compare(`story:elliptic@richness=${r}`, mintForB("elliptic", r), mintForC("elliptic", r)));
    for (const seed of ["", "smoke", "hero", "final"]) {
        rows.push(compare(`field:elliptic seed="${seed}"`, fieldElliptic(mintB as never, seed), fieldElliptic(mintC as never, seed)));
    }
    rows.push(compare("blank input", mintB([]), mintC([])));
    const raw = shapesB.map((s) => rawShape(s.key));

    // Round 1 against round 2 on every glass input: the same inputs as the rows above.
    const glassInputs: [string, readonly Term[]][] = [];
    for (const key of FOURIER_FIGURE_KEYS) glassInputs.push([`figure:${key}`, makeHarmonicFigure(FOURIER_FIGURES[key])]);
    for (const s of shapesC) glassInputs.push([`shape(package):${s.key}`, s.spectrum]);
    for (const s of shapesB) glassInputs.push([`shape(glass DFT):${s.key}`, s.spectrum]);
    for (const seed of ["", "smoke", "hero", "final"]) glassInputs.push([`seed:"${seed}"`, makeEllipticSpectrum(mulberry32(hashString(`fourier-field/${seed}`)), DEFAULT_FOURIER_CONFIG.richness)]);
    glassInputs.push(["blank", []]);
    const round1 = glassInputs.map(([name, x]) => {
        const r = compare(name, mintR(x as never), mintC(x as never));
        return { name, identicalBits: r.identicalBits, sameIndices: r.sameIndices, terms: r.terms };
    });
    for (const [source, r] of [["elliptic", 0], ["elliptic", 0.5], ["elliptic", 1], ["f-mark", 0.5], ["heart", 0.5], ["star", 0.5]] as const) {
        const x = compare(`story:${source}@${r}`, mintForR(source, r), mintForC(source, r));
        round1.push({ name: x.name, identicalBits: x.identicalBits, sameIndices: x.sameIndices, terms: x.terms });
    }

    // Terms that share an index. 11.x bounds every term as given, as the GPU sums them; the
    // spectrum prop takes any array, and HarmonicTerm asks for an integer index, not a unique one.
    const scale = (cs: readonly Term[], k: number) => cs.map((c) => comp(c.index, c.coefficient[0] * k, c.coefficient[1] * k));
    const tre = makeHarmonicFigure(FOURIER_FIGURES.trefoil);
    const pen = makeHarmonicFigure(FOURIER_FIGURES.pentafoil);
    const hero = makeEllipticSpectrum(mulberry32(hashString("fourier-field/hero")), DEFAULT_FOURIER_CONFIG.richness);
    const shared: [string, readonly Term[]][] = [
        ["recipe (1, 0.6, 0), (1, 0.3, 0.25), (-2, 0.25, 0)", makeHarmonicFigure([{ index: 1, mag: 0.6, phase: 0 }, { index: 1, mag: 0.3, phase: 0.25 }, { index: -2, mag: 0.25, phase: 0 }])],
        ["the trefoil and the pentafoil crossfaded at 0.5 by concatenation", [...scale(tre, 0.5), ...scale(pen, 0.5)]],
        ["the hero seed's figure listed twice", [...hero, ...hero]],
    ];
    const sharedIndex = shared.map(([name, x]) => {
        const round2 = compare(`shared index, round 2: ${name}`, mintB(x as never), mintC(x as never));
        const round1 = compare(`shared index, round 1: ${name}`, mintB(x as never), mintR(x as never));
        const rel = (m: MintedSpectrum, n: MintedSpectrum) => Math.max(...SCALARS.map((k) => Math.abs(m[k] - n[k]) / Math.max(1e-300, Math.abs(m[k]))));
        return { name, round2Pass: round2.pass, round1Pass: round1.pass, round2MaxScalarDiff: round2.maxScalarDiff, round1MaxRelScalarDiff: rel(mintB(x as never), mintR(x as never)), round2, round1 };
    });

    // Outside the integer contract, read and not judged: a fractional index.
    const frac = [comp(1, 0.6, 0), comp(1.5, 0.2, 0)];
    const fractional = { round2: compare("fractional index 1.5, round 2", mintB(frac), mintC(frac)).maxScalarDiff, round1: compare("fractional index 1.5, round 1", mintB(frac), mintR(frac)).maxScalarDiff };

    // A sparse spectrum with a high index: equal fits, and each mint's time.
    const now = () => (globalThis as { performance?: { now(): number } }).performance?.now() ?? Date.now();
    const timed = (m: (x: never) => MintedSpectrum, x: readonly Term[]) => {
        const t0 = now();
        for (let i = 0; i < 3; i++) m(x as never);
        return +((now() - t0) / 3).toFixed(3);
    };
    const sparse = [64, 512, 4096, 32768].map((k) => {
        const x = [comp(1, 0.6, 0), comp(-1, 0.2, 0.1), comp(k, 0.01, 0)];
        const r = compare(`sparse, top index ${k}`, mintB(x as never), mintC(x as never));
        return { top: k, pass: r.pass, identicalBits: r.identicalBits, ms11x: timed(mintB as never, x), msRound1: timed(mintR as never, x), msRound2: timed(mintC as never, x) };
    });

    // The order rows. The package's evaluateAt and chainAt take the largest vectors first and
    // fromComponents keeps no order, while glass's partialSumAt and positionsAt take the
    // array's first terms; so a truncated read differs and the full sum agrees.
    const curve = (n: number) =>
        Array.from({ length: n }, (_, j): [number, number] => {
            const a = (2 * Math.PI * j) / n;
            return [Math.cos(a) + 0.4 * Math.cos(2 * a) + 0.2 * Math.sin(3 * a), 0.7 * Math.sin(a) - 0.3 * Math.sin(2 * a) + 0.15 * Math.cos(5 * a)];
        });
    const flat = (pts: readonly [number, number][]) => Float64Array.from(pts.flat());
    const tip = (a: Float64Array): [number, number] => [a[a.length - 2], a[a.length - 1]];
    const g = dftB(curve(16));
    const gs = fromComponents(g as never);
    const t37 = 0.37;
    const truncation = {
        input: "16 samples of x = cos θ + 0.4 cos 2θ + 0.2 sin 3θ, y = 0.7 sin θ − 0.3 sin 2θ + 0.15 cos 5θ; t = 0.37; 3 terms",
        indicesGlass: g.map((c) => c.index).join(","),
        indicesPackage: toComponents(spectrumOf(flat(curve(16)), 8)).map((c) => c.index).join(","),
        glassPartialSumAt: partialSumAtB(g, t37, 3),
        glassPositionsAtTip: positionsAtB(g, t37, 3).at(-1),
        packageEvaluateAt: evaluateAt(gs, t37, 3),
        packageChainAmplitudeTip: tip(chainAt(gs, t37, 3)),
        packageChainFrequencyTip: tip(chainAt(gs, t37, 3, { order: "frequency" })),
        glassFullSum: partialSumAtB(g, t37),
        packageFullSum: evaluateAt(gs, t37),
    };
    // Every k from 1 to the term count, over 720 samples: the frequency-order chain against
    // glass's array-order sum, and the amplitude-order evaluator against it.
    let freqVsGlass = 0;
    const amplitudeVsGlassByK: number[] = [];
    for (let k = 1; k <= g.length; k++) {
        let worst = 0;
        for (let i = 0; i < 720; i++) {
            const [x0, y0] = partialSumAtB(g, i / 720, k);
            const [x1, y1] = tip(chainAt(gs, i / 720, k, { order: "frequency" }));
            const [x2, y2] = evaluateAt(gs, i / 720, k);
            freqVsGlass = Math.max(freqVsGlass, Math.abs(x0 - x1), Math.abs(y0 - y1));
            worst = Math.max(worst, Math.abs(x0 - x2), Math.abs(y0 - y2));
        }
        amplitudeVsGlassByK.push(+worst.toPrecision(3));
    }

    // The mint's fit reads only the full sum: its walk takes as many vectors as distinct
    // indices, which covers every nonzero slot, so it equals the walk over every slot and
    // glass's untruncated sum over the amplitude-ordered terms. The fold is boundCurve's.
    const fold = (terms: readonly Term[]) => {
        const by = new Map<number, Term>();
        for (const c of terms) {
            const p = by.get(c.index);
            if (!p) {
                by.set(c.index, c);
                continue;
            }
            const re = p.coefficient[0] + c.coefficient[0];
            const im = p.coefficient[1] + c.coefficient[1];
            by.set(c.index, { index: c.index, coefficient: [re, im], amplitude: Math.hypot(re, im), phase: Math.atan2(im, re) });
        }
        return [...by.values()];
    };
    const walkInputs: [string, readonly Term[]][] = [
        ...glassInputs,
        ...shared,
        ...[64, 512, 4096, 32768].map((k): [string, readonly Term[]] => [`sparse, top index ${k}`, [comp(1, 0.6, 0), comp(-1, 0.2, 0.1), comp(k, 0.01, 0)]]),
    ];
    const untruncated = walkInputs.map(([name, x]) => {
        const ordered = x.filter((c) => c.index !== 0).slice().sort((a, b) => b.amplitude - a.amplitude);
        if (ordered.length === 0) return { name, terms: 0, walk: 0, nonzeroSlots: 0, walkVsEverySlot: 0, walkVsGlassFullSum: 0 };
        const folded = fold(ordered);
        const s = fromComponents(folded as never);
        let nonzero = 0;
        for (let j = 0; 2 * j + 1 < s.c.length; j++) if (s.c[2 * j] !== 0 || s.c[2 * j + 1] !== 0) nonzero++;
        let vsAll = 0;
        let vsGlass = 0;
        for (let i = 0; i < 720; i++) {
            const [x0, y0] = evaluateAt(s, i / 720, folded.length);
            const [x1, y1] = evaluateAt(s, i / 720);
            const [x2, y2] = partialSumAtB(ordered as never, i / 720);
            vsAll = Math.max(vsAll, Math.abs(x0 - x1), Math.abs(y0 - y1));
            vsGlass = Math.max(vsGlass, Math.abs(x0 - x2), Math.abs(y0 - y2));
        }
        return { name, terms: ordered.length, walk: folded.length, nonzeroSlots: nonzero, walkVsEverySlot: vsAll, walkVsGlassFullSum: vsGlass };
    });

    // harmonics: the story passes N / 2, and spectrumOf floors it and clamps it to N / 2, so
    // it is floor(N / 2) for odd N too; against glass's DFT in its frequency order.
    const byFrequency = (a: Term, b: Term) => Math.abs(a.index) - Math.abs(b.index) || b.index - a.index;
    const harmonics = [15, 16, 17, 160, 256].map((n) => {
        const pts = curve(n);
        const half = spectrumOf(flat(pts), n / 2);
        const floored = spectrumOf(flat(pts), Math.floor(n / 2));
        const sameSpectrum = half.c.length === floored.c.length && half.c.every((v, i) => Object.is(v, floored.c[i]));
        const glass = dftB(pts);
        const pkg = toComponents(half).sort(byFrequency);
        const extra = pkg.filter((c) => !glass.some((d) => d.index === c.index));
        const kept = pkg.filter((c) => glass.some((d) => d.index === c.index));
        const sameOrder = kept.length === glass.length && glass.every((c, i) => kept[i].index === c.index);
        let maxDiff = 0;
        for (let i = 0; i < Math.min(kept.length, glass.length); i++) {
            maxDiff = Math.max(maxDiff, Math.abs(kept[i].coefficient[0] - glass[i].coefficient[0]), Math.abs(kept[i].coefficient[1] - glass[i].coefficient[1]));
        }
        return { samples: n, halfEqualsFloor: sameSpectrum, termsGlass: glass.length, termsPackage: pkg.length, extra: extra.map((c) => ({ index: c.index, amplitude: c.amplitude })), sameOrder, maxCoefficientDiff: maxDiff };
    });

    return {
        pass: rows.every((r) => r.pass),
        rows,
        raw,
        round1,
        sharedIndex,
        sharedIndexPass: sharedIndex.every((r) => r.round2Pass && !r.round1Pass),
        fractional,
        sparse,
        order: {
            truncation,
            frequencyChainVsGlassEveryK: freqVsGlass,
            amplitudeVsGlassByK,
            untruncated,
            untruncatedPass: untruncated.every((r) => r.walk >= r.nonzeroSlots && r.walkVsEverySlot === 0 && r.walkVsGlassFullSum <= 1e-9),
            harmonics,
        },
    };
}
