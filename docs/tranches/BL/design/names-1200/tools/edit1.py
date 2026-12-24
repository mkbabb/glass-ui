import json,re,sys,pathlib
R=pathlib.Path(sys.argv[1])
def sub(p,a,b,n=1):
    f=R/p; s=f.read_text(); assert s.count(a)>=1,(p,a[:60]); assert n==0 or s.count(a)==n,(p,a[:60],s.count(a)); f.write_text(s.replace(a,b))
# package.json
def drop_pkg(name):
    f=R/"package.json"; s=f.read_text()
    s,c=re.subn(r'            "%s": \[\n[^\]]*\],\n'%re.escape(name),'',s); assert c==1
    s,c=re.subn(r'        "\./%s": \{\n[^}]*\},\n'%re.escape(name),'',s); assert c==1
    json.loads(s); f.write_text(s)
drop_pkg("fourier-math")
sub("scripts/data/payload.json",'    "@mkbabb/glass-ui/fourier-math": 1280,\n','')
f=R/"scripts/data/surface.json"; s=f.read_text()
s,c=re.subn(r'    "@mkbabb/glass-ui/fourier-math": \[\n[^\]]*\],\n','',s); assert c==1
m=re.search(r'    "@mkbabb/glass-ui/fourier-field": \[\n[^\]]*\]',s); b=m.group(0)
for n in ("dftFromPoints","partialSumAt","positionsAt"): b=re.sub(r',?\n        "%s"(?=[,\n])'%n,'',b)
s=s[:m.start()]+b+s[m.end():]; json.loads(s); f.write_text(s)
sub("scripts/lib/subpath-policy.mjs",'    "fourier-math": "src/components/fourier-field/math.ts", // nested, name ≠ leaf\n','')
sub("scripts/lib/subpath-policy.mjs",'    // (the `canvas`/`fourier-math` name≠leaf pattern). A config-only consumer imports\n','    // (its name is not its source file\'s). A config-only consumer imports\n')
p=R/"src/components/fourier-field/math.ts"; s=p.read_text()
a=s.index("/**\n * One Fourier phasor."); b=s.index("/**\n * Build a {@link BasisComponent}"); s=s[:a]+'import type { BasisComponent } from "@mkbabb/fourier";\n\n'+s[b:]
a=s.index("/**\n * The epicycle chain at parameter"); b=s.index("/**\n * Emit a procedural elliptic spectrum"); s=s[:a]+s[b:]
s=s.replace("""// The pure Fourier math leaf: the forward DFT, the truncated inverse, the epicycle
// chain, and the two spectrum generators. No Vue, no DOM — a test or a worker imports it
// without a render context.
""","""// The field's own spectra: the elliptic generator and the closed figures. The transform and
// the sums are `@mkbabb/fourier`'s. No Vue, no DOM: a test imports it without a render
// context.
""")
s=s.replace("function comp(index","function comp(index").replace("export function comp(","function comp(")
p.write_text(s)
sub("src/components/fourier-field/index.ts","    dftFromPoints,\n    partialSumAt,\n    positionsAt,\n","")
sub("src/components/fourier-field/index.ts","    type BasisComponent,\n","    type HarmonicTerm,\n")
sub("src/components/fourier-field/renderer/mint.ts","The input is anything `dftFromPoints`,\n * `makeHarmonicFigure` or `makeEllipticSpectrum` produced;","The input is anything `makeHarmonicFigure`\n * or `makeEllipticSpectrum` produced, or a list in `@mkbabb/fourier`'s `BasisComponent`;")
sub("src/components/fourier-field/shaders/compute.wgsl.ts","// math.ts partialSumAt:  c +=","// The partial sum:  c +=")
p=R/"tests/components/fourier-field/FourierField.smoke.test.ts"; s=p.read_text()
s=s.replace("//   /fourier-math — the published subpath still reconstructs what it transformed.\n","//   THE MATHS  — the transform is the package's, and its terms feed the field unchanged.\n")
s=s.replace('import * as fourierMath from "@mkbabb/glass-ui/fourier-math";\nimport { dftFromPoints, makeEllipticSpectrum, positionsAt } from "@mkbabb/glass-ui/fourier-math";\n','import { chainAt, spectrumOf, toComponents } from "@mkbabb/fourier";\nimport * as fourierField from "@glass/components/fourier-field";\n')
s=s.replace("    FOURIER_FIGURES,\n    makeHarmonicFigure,","    FOURIER_FIGURES,\n    makeEllipticSpectrum,\n    makeHarmonicFigure,",1)
a=s.index('describe("/fourier-math leaf'); b=s.index("// ── local helpers for the ordering claim ──")
s=s[:a]+'''describe("the maths is @mkbabb/fourier's", () => {
    // The transform and the truncated sum as glass published them, in frequency order
    // (0, +1, -1, +2, -2, ...): what a page that imported them has to get from the package.
    const N = 64;
    const points = Array.from({ length: N }, (_, n): [number, number] => {
        const t = (2 * Math.PI * n) / N;
        return [
            2 * Math.cos(t) + 0.3 * Math.cos(2 * t) + 0.1,
            0.7 * Math.sin(t) + 0.2 * Math.sin(2 * t),
        ];
    });
    const order = [0];
    for (let f = 1; f <= N / 2; f++) order.push(f, ...(f === N - f ? [] : [-f]));
    const glassTerms = order.map((k) => {
        let re = 0;
        let im = 0;
        points.forEach(([x, y], n) => {
            const a = (-2 * Math.PI * k * n) / N;
            re += (x * Math.cos(a) - y * Math.sin(a)) / N;
            im += (x * Math.sin(a) + y * Math.cos(a)) / N;
        });
        return { index: k, coefficient: [re, im] as [number, number], amplitude: Math.hypot(re, im), phase: Math.atan2(im, re) };
    });

    it("exports no transform and no sum of its own", () => {
        for (const name of ["dftFromPoints", "partialSumAt", "positionsAt", "comp"])
            expect(fourierField, name).not.toHaveProperty(name);
    });

    it("spectrumOf and chainAt in frequency order give the sums the removed names gave", () => {
        const spectrum = spectrumOf(Float64Array.from(points.flat()), Math.floor(N / 2));
        for (const t of [0, 0.11, 0.25, 0.7])
            for (const k of [1, 2, 3, 5, 9]) {
                const chain = chainAt(spectrum, t, k, { order: "frequency" });
                const [x, y] = evaluate(glassTerms, t, k);
                expect(chain.at(-2)).toBeCloseTo(x, 9);
                expect(chain.at(-1)).toBeCloseTo(y, 9);
            }
    });

    it("a transformed curve's terms mint and draw", () => {
        const spectrum = spectrumOf(Float64Array.from(points.flat()), 8);
        expect(mintSpectrum(toComponents(spectrum)).terms.length).toBeGreaterThan(1);
        expect(makeEllipticSpectrum(() => 0.5, 0.4).map((c) => c.index)).toEqual(expect.arrayContaining([1, -1]));
    });
});

'''+s[b:]
p.write_text(s)
