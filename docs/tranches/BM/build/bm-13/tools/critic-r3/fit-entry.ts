// Critic round 3's own fit witness. B is the base tree (trees/k3b, release/11.2.0 24cb192d1),
// C the cure tree (trees/k3c, the same with cure.patch). Every row mints through both trees'
// mintSpectrum and compares the whole MintedSpectrum: each term by place (index, coefficient,
// amplitude, phase), the DC, and the six fit scalars. "bits" means every number is the same
// double (Object.is, so NaN equals NaN); "close" means within 1e-9.
import {
    FOURIER_FIGURES,
    comp,
    dftFromPoints as dftB,
    makeEllipticSpectrum,
    makeHarmonicFigure,
    partialSumAt as sumB,
} from "B/src/components/fourier-field/math";
import { hashString, mulberry32 } from "B/src/composables/glass/procedural/prng";
import { mintSpectrum as mintB } from "B/src/components/fourier-field/renderer/mint";
import { mintSpectrum as mintC } from "C/src/components/fourier-field/renderer/mint";
import { FOURIER_SHAPES as shapesB } from "B/demo/stories/substrates/fourier-field/fourier-paths";
import { FOURIER_SHAPES as shapesC } from "C/demo/stories/substrates/fourier-field/fourier-paths";
import { mintFor as mintForB, FOURIER_PRESETS } from "B/demo/stories/substrates/fourier-field/studio";
import { mintFor as mintForC } from "C/demo/stories/substrates/fourier-field/studio";
import { spectrumOf, toComponents } from "@mkbabb/fourier";

type Term = { index: number; coefficient: readonly number[]; amplitude: number; phase: number };
type Minted = {
    terms: readonly Term[];
    dc: readonly number[];
    halfSpanX: number;
    halfSpanY: number;
    centerX: number;
    centerY: number;
    diagonal: number;
    chainReach: number;
};
const SCALARS = ["halfSpanX", "halfSpanY", "centerX", "centerY", "diagonal", "chainReach"] as const;

const d = (a: number, b: number) => (Object.is(a, b) ? 0 : Number.isNaN(a) || Number.isNaN(b) ? Infinity : Math.abs(a - b));

function cmp(b: Minted, c: Minted) {
    let sameOrder = b.terms.length === c.terms.length;
    let worst = 0;
    for (let i = 0; i < Math.min(b.terms.length, c.terms.length); i++) {
        const x = b.terms[i]!;
        const y = c.terms[i]!;
        if (!Object.is(x.index, y.index)) sameOrder = false;
        worst = Math.max(worst, d(x.coefficient[0]!, y.coefficient[0]!), d(x.coefficient[1]!, y.coefficient[1]!), d(x.amplitude, y.amplitude), d(x.phase, y.phase));
    }
    for (const k of SCALARS) worst = Math.max(worst, d(b[k], c[k]));
    worst = Math.max(worst, d(b.dc[0]!, c.dc[0]!), d(b.dc[1]!, c.dc[1]!));
    const bits = sameOrder && worst === 0;
    return { sameOrder, worst, bits, close: sameOrder && worst <= 1e-9, n: [b.terms.length, c.terms.length] };
}

function both(name: string, raw: Term[]) {
    let b: Minted | null = null;
    let c: Minted | null = null;
    let eb: string | null = null;
    let ec: string | null = null;
    try {
        b = mintB(raw as never) as never;
    } catch (e) {
        eb = String(e);
    }
    try {
        c = mintC(raw as never) as never;
    } catch (e) {
        ec = String(e);
    }
    if (!b || !c) return { name, error: [eb, ec] };
    const r = cmp(b, c);
    return {
        name,
        ...r,
        scalarsB: SCALARS.map((k) => b![k]),
        scalarsC: SCALARS.map((k) => c![k]),
        orderB: b.terms.map((t) => t.index).join(","),
        orderC: c.terms.map((t) => t.index).join(","),
    };
}

// The cure's story transform, as fourier-paths.ts writes it, for any point set.
function transformC(points: [number, number][]): Term[] {
    const flat = Float64Array.from(points.flat());
    return toComponents(spectrumOf(flat, points.length / 2)).sort(
        (a, b) => Math.abs(a.index) - Math.abs(b.index) || b.index - a.index,
    );
}

function median(xs: number[]) {
    const s = xs.slice().sort((a, b) => a - b);
    return s[s.length >> 1]!;
}
function time(f: () => unknown, reps: number) {
    const ts: number[] = [];
    for (let i = 0; i < reps; i++) {
        const t0 = performance.now();
        f();
        ts.push(performance.now() - t0);
    }
    return +median(ts).toFixed(4);
}

export function run() {
    const out: Record<string, unknown> = {};

    // 1. The field's own figures, and the generated figure over a seed sweep.
    out.figures = Object.entries(FOURIER_FIGURES).map(([k, v]) => both(k, makeHarmonicFigure(v) as never));
    const named = ["", "smoke", "hero", "final"];
    const richness = Array.from({ length: 11 }, (_, i) => i / 10);
    let sweep = 0;
    let sweepBits = 0;
    let sweepClose = 0;
    const sweepFails: unknown[] = [];
    for (let s = 0; s < 1000 + named.length; s++) {
        const seed = s < named.length ? named[s]! : `critic-${s}`;
        for (const r of richness) {
            const raw = makeEllipticSpectrum(mulberry32(hashString(`fourier-field/${seed}`)), r);
            const row = both(`${seed}@${r}`, raw as never) as { bits?: boolean; close?: boolean };
            sweep++;
            if (row.bits) sweepBits++;
            if (row.close) sweepClose++;
            else if (sweepFails.length < 5) sweepFails.push(row);
        }
    }
    out.seedSweep = { mints: sweep, bits: sweepBits, close: sweepClose, fails: sweepFails };
    out.namedSeeds = named.map((s) => both(`seed "${s}"`, makeEllipticSpectrum(mulberry32(hashString(`fourier-field/${s}`)), 0.5) as never));

    // 2. The story: every preset at every richness step, through each tree's own studio.
    const story: unknown[] = [];
    for (const p of FOURIER_PRESETS) {
        const src = p.config.source;
        for (const r of src === "elliptic" ? richness : [0.5]) {
            const b = mintForB(src, r) as never as Minted;
            const c = mintForC(src, r) as never as Minted;
            const row = cmp(b, c);
            story.push({ src, r, ...row, orderB: row.sameOrder ? undefined : b.terms.map((t) => t.index).join(","), orderC: row.sameOrder ? undefined : c.terms.map((t) => t.index).join(",") });
        }
    }
    out.story = story;
    // The shapes' raw spectra, matched by index.
    out.shapeSpectra = shapesB.map((sb, i) => {
        const sc = shapesC[i]!;
        const m = new Map(sc.spectrum.map((t) => [t.index, t]));
        let worst = 0;
        let missing = 0;
        for (const t of sb.spectrum) {
            const u = m.get(t.index);
            if (!u) {
                missing++;
                continue;
            }
            worst = Math.max(worst, Math.abs(t.coefficient[0] - u.coefficient[0]), Math.abs(t.coefficient[1] - u.coefficient[1]));
        }
        const extra = sc.spectrum.filter((t) => !sb.spectrum.some((u) => u.index === t.index)).map((t) => [t.index, t.amplitude]);
        const freqOrder = sc.spectrum.every((t, j) => j === 0 || Math.abs(sc.spectrum[j - 1]!.index) < Math.abs(t.index) || (Math.abs(sc.spectrum[j - 1]!.index) === Math.abs(t.index) && sc.spectrum[j - 1]!.index > t.index));
        return { key: sb.key, lenB: sb.spectrum.length, lenC: sc.spectrum.length, missing, extra, worst, freqOrderC: freqOrder };
    });

    // 3. Random point sets of many sizes through glass's DFT and the cure's transform.
    const rng = mulberry32(0xc0ffee);
    out.transforms = [1, 2, 3, 4, 5, 7, 8, 15, 16, 17, 31, 32, 33, 64, 100, 127, 128, 160, 255, 256, 257, 500, 512].map((N) => {
        const pts: [number, number][] = Array.from({ length: N }, () => [rng() - 0.5, rng() - 0.5]);
        const sb = dftB(pts) as Term[];
        const sc = transformC(pts);
        const m = new Map(sc.map((t) => [t.index, t]));
        let worst = 0;
        let missing = 0;
        for (const t of sb) {
            const u = m.get(t.index);
            if (!u) {
                missing++;
                continue;
            }
            worst = Math.max(worst, Math.abs(t.coefficient[0]! - u.coefficient[0]!), Math.abs(t.coefficient[1]! - u.coefficient[1]!));
        }
        const extra = sc.filter((t) => !m.has(t.index) || !sb.some((u) => u.index === t.index)).map((t) => [t.index, t.amplitude]);
        const mb = mintB(sb as never) as never as Minted;
        const mc = mintC(sc as never) as never as Minted;
        const mr = cmp(mb, mc);
        return { N, lenB: sb.length, lenC: sc.length, missing, extra, worst, mint: { sameOrder: mr.sameOrder, worst: mr.worst, n: mr.n } };
    });

    // 4. Inputs a caller can pass through the public `spectrum` prop or mintSpectrum.
    const rows: unknown[] = [];
    const add = (name: string, raw: Term[]) => rows.push(both(name, raw));
    add("shared index: (1,.6),(1,.3i),(-2,.25)", [comp(1, 0.6, 0), comp(1, 0, 0.3), comp(-2, 0.25, 0)] as never);
    add("shared index cancelling: (1,.5),(1,-.5),(2,.3),(-1,.2)", [comp(1, 0.5, 0), comp(1, -0.5, 0), comp(2, 0.3, 0), comp(-1, 0.2, 0)] as never);
    add("trefoil + pentafoil crossfade by concatenation", [...makeHarmonicFigure(FOURIER_FIGURES.trefoil).map((t) => comp(t.index, t.coefficient[0] * 0.5, t.coefficient[1] * 0.5)), ...makeHarmonicFigure(FOURIER_FIGURES.pentafoil).map((t) => comp(t.index, t.coefficient[0] * 0.5, t.coefficient[1] * 0.5))] as never);
    add("NaN coefficient at index 1", [comp(1, NaN, 0), comp(-1, 0.3, 0.1), comp(2, 0.1, 0)] as never);
    add("NaN coefficient at index 9 with a small term at 2", [comp(1, 0.6, 0), comp(-1, 0.2, 0), comp(9, NaN, 0), comp(2, 1e-4, 0)] as never);
    add("NaN coefficient at index 40 behind zero slots", [comp(1, 0.6, 0), comp(-1, 0.2, 0), comp(2, 1e-4, 0), comp(40, NaN, NaN)] as never);
    add("Infinity coefficient", [comp(1, 0.6, 0), comp(3, Infinity, 0)] as never);
    add("all zero amplitude", [comp(1, 0, 0), comp(2, 0, 0)] as never);
    add("zero terms beside real ones", [comp(1, 0.6, 0), comp(5, 0, 0), comp(-3, 0, 0), comp(-1, 0.2, 0.05)] as never);
    add("amplitude fields all 1 (disagree with coefficients)", [1, -1, 2, -2, 3].map((k, i) => ({ index: k, coefficient: [0.5 / (i + 1), 0.1 * i], amplitude: 1, phase: 0 })) as never);
    add("tiny amplitudes 1e-300", [comp(1, 1e-300, 0), comp(-1, 3e-301, 0)] as never);
    add("index -0 as DC", [comp(-0, 0.2, 0.1), comp(1, 0.6, 0), comp(-1, 0.2, 0)] as never);
    add("runtime string index '1' beside 1 (untyped JS caller)", [comp(1, 0.6, 0), { ...comp(1, 0.3, 0), index: "1" as never }, comp(-1, 0.2, 0)] as never);
    add("fractional 1.5 beside -1", [comp(1, 0.6, 0), comp(-1, 0.2, 0), comp(1.5, 0.1, 0)] as never);
    {
        const r2 = mulberry32(7);
        const dense: Term[] = [];
        for (let k = -2048; k <= 2048; k++) if (k !== 0) dense.push(comp(k, (r2() - 0.5) / (1 + Math.abs(k)), (r2() - 0.5) / (1 + Math.abs(k))) as never);
        add("dense 4096 terms to |k| 2048", dense);
    }
    add("sparse top index 2^20", [comp(1, 0.6, 0), comp(-1, 0.2, 0.1), comp(1 << 20, 0.01, 0)] as never);
    out.adversarial = rows;

    // 5. The mint's time on the paths a page takes (median of reps, ms).
    const hero = makeEllipticSpectrum(mulberry32(hashString("fourier-field/hero")), 0.5);
    const rich = makeEllipticSpectrum(mulberry32(hashString("fourier-field/hero")), 1);
    const fB = shapesB[0]!.spectrum;
    const fC = shapesC[0]!.spectrum;
    out.timing = {
        heroB: time(() => mintB(hero as never), 200),
        heroC: time(() => mintC(hero as never), 200),
        richB: time(() => mintB(rich as never), 200),
        richC: time(() => mintC(rich as never), 200),
        fMarkB: time(() => mintB(fB as never), 50),
        fMarkC: time(() => mintC(fC as never), 50),
        trefoilB: time(() => mintB(makeHarmonicFigure(FOURIER_FIGURES.trefoil) as never), 200),
        trefoilC: time(() => mintC(makeHarmonicFigure(FOURIER_FIGURES.trefoil) as never), 200),
    };
    // A sanity read that the comparison bites: the base mint against a copy with one term nudged.
    const nudged = hero.map((t, i) => (i === 3 ? comp(t.index, t.coefficient[0] + 1e-6, t.coefficient[1]) : t));
    out.bite = cmp(mintB(hero as never) as never, mintB(nudged as never) as never);
    void sumB;
    return out;
}
