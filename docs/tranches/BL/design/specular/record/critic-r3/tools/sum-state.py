# sum-state.py <state-engine.json>: round 2's state.mjs cells as ranges over the grounds.
import json, sys
d = json.load(open(sys.argv[1])); G = list(d["grounds"])
print(d["engine"], d["version"])
def rng(xs):
    xs = [x for x in xs if isinstance(x, (int, float))]
    return f"{min(xs)} to {max(xs)}" if xs else "-"
for t in ("base", "cure"):
    for cell in ("select-away", "deselect-away", "select-on", "deselect-on", "card"):
        ss = [d["grounds"][g][t].get(cell) for g in G]; ss = [s for s in ss if isinstance(s, dict)]
        if not ss: continue
        print(f"  {t} {cell}: frames {rng([s.get('frames') for s in ss])}, share60 {rng([s.get('largestShare60') for s in ss])}, max {rng([s.get('max') for s in ss])}, first {rng([s.get('opacities', [None])[0] for s in ss])}")
    for cell in ("flash", "mount", "touch"):
        vs = [d["grounds"][g][t].get(cell) for g in G]
        print(f"  {t} {cell}:", "; ".join(json.dumps(v)[:150] for v in vs))
