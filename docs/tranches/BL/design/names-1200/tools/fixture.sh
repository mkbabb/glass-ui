#!/usr/bin/env bash
# fixture.sh <label>: typechecks one import a line for every removed name, through the package's own entries and
# its built types (run after lib.sh at the same ref). Every line compiles on the base and errors on the cure.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t; X=$T/__fixture
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; mkdir -p "$X"
python3 - "$X/removed.ts" "$X/kept.ts" <<'PY'
import sys
P="@mkbabb/glass-ui"
types=set("BasisComponent Frame HandShape Point LiquidRevealPreset UseLiquidRevealOptions UseLiquidRevealReturn MetricDensity MetricRowProps MetricStackProps DissolveDialect DissolveDialectRow".split())
R=[("fourier-math","dftFromPoints partialSumAt positionsAt comp makeEllipticSpectrum makeHarmonicFigure FOURIER_FIGURES FOURIER_FIGURE_KEYS BasisComponent"),
("fourier-field","dftFromPoints partialSumAt positionsAt BasisComponent"),
("handmark","HandMark SHAPES handBand handLine handRing markDuration minJerk serialize strokeRibbon Frame HandShape Point"),
("motion","useLiquidReveal LiquidRevealPreset UseLiquidRevealOptions UseLiquidRevealReturn"),
("metric","MetricStack MetricRow MetricDensity MetricRowProps MetricStackProps"),
("constellation","WARP_RESPONSE WARP_ZETA"),
("motion-core","DISSOLVE_DIALECTS dissolveDialect DissolveDialect DissolveDialectRow")]
L=[];n=0
for s,ns in R:
    for k in ns.split():
        n+=1; L.append(f'import {{ {"type " if k in types else ""}{k} as r{n} }} from "{P}/{s}";')
L+=[f'import {{ Slider }} from "{P}/slider"; const p1: InstanceType<typeof Slider>["$props"] = {{ loupe: true }};',
f'import {{ EasingCurve }} from "{P}/easing"; const p2: InstanceType<typeof EasingCurve>["$props"] = {{ strokes: [], travel: 0.5 }};',
f'import type {{ ConstellationWarpConfig as W1 }} from "{P}/constellation"; const p3: W1 = {{ response: 0.5, zeta: 1 }};']
open(sys.argv[1],"w").write("\n".join(L)+"\n")
K=[("fourier-field","FourierField makeEllipticSpectrum makeHarmonicFigure FOURIER_FIGURES FOURIER_FIGURE_KEYS mintSpectrum HarmonicTerm"),("text-mark","TextMark"),("motion","useElementMorph"),("metric","Metric coalesceMetric metricPolarity"),("motion-core","VAPORIZE_CONSTANTS")]
types.add("HarmonicTerm"); L=[];n=0
for s,ns in K:
    for k in ns.split(): n+=1; L.append(f'import {{ {"type " if k in types else ""}{k} as k{n} }} from "{P}/{s}";')
L+=[f'import {{ spectrumOf, chainAt, type BasisComponent }} from "@mkbabb/fourier";',f'import type {{ ConstellationWarpConfig as W2 }} from "{P}/constellation"; const p4: W2 = {{ spring: "world" }};']
open(sys.argv[2],"w").write("\n".join(L)+"\n")
PY
cat > "$X/tsconfig.json" <<'J'
{ "compilerOptions": { "target": "ESNext", "module": "ESNext", "moduleResolution": "bundler", "strict": true, "noEmit": true, "skipLibCheck": true, "lib": ["ESNext", "DOM", "DOM.Iterable"], "types": [] }, "files": ["removed.ts", "kept.ts"] }
J
( cd "$T" && node node_modules/typescript/bin/tsc -p __fixture/tsconfig.json --pretty false ) > "$X/out" 2>&1 || true
python3 - "$X" "$S/readings/fixture-$1.txt" "$1" <<'PY'
import re,sys
X,o,l=sys.argv[1:]; out=open(X+"/out").read(); w=[]
for f in ("removed.ts","kept.ts"):
    lines=open(f"{X}/{f}").read().splitlines(); err={}
    for m in re.finditer(re.escape(f)+r"\((\d+),\d+\): error (TS\d+): (.*)",out): err.setdefault(int(m[1]),f"{m[2]} {m[3]}")
    w.append(f"{l} {f}: {len(err)} of {len(lines)} lines error")
    w+= [f"  {'error' if i in err else 'compiles'}\t{t}\t{err.get(i,'')[:140]}" for i,t in enumerate(lines,1)]
open(o,"w").write("\n".join(w)+"\n"); print("\n".join(x for x in w if not x.startswith("  ")))
PY
rm -r "$X"
